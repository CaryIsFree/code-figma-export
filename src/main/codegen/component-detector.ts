import type { IRNode, ComponentMatch } from '@shared/types'

type ComponentType = ComponentMatch['component']

interface DetectorResult {
  component: ComponentType
  confidence: number
  props: Record<string, unknown>
  variant?: string | undefined
}

type Detector = (node: IRNode) => DetectorResult | null

const DETECTORS: Detector[] = [
  detectButton,
  detectCard,
  detectInput,
  detectBadge,
  detectAvatar,
]

export function detectComponent(node: IRNode): ComponentMatch | undefined {
  let bestMatch: DetectorResult | null = null

  for (const detector of DETECTORS) {
    const result = detector(node)
    if (result && result.confidence >= 0.75) {
      if (!bestMatch || result.confidence > bestMatch.confidence) {
        bestMatch = result
      }
    }
  }

  if (bestMatch) {
    return {
      component: bestMatch.component,
      confidence: bestMatch.confidence,
      props: bestMatch.props,
      variant: bestMatch.variant,
    }
  }

  return undefined
}

export function detectComponentRecursive(node: IRNode): IRNode {
  const match = detectComponent(node)

  const processedChildren = node.children.map(detectComponentRecursive)

  return {
    ...node,
    componentMatch: match,
    children: processedChildren,
  }
}

function detectButton(node: IRNode): DetectorResult | null {
  let score = 0
  const props: Record<string, unknown> = {}

  const hasText = node.children.some((c) => c.type === 'text')
  const hasBgColor = node.styles.has('backgroundColor')
  const hasBorderRadius = node.styles.has('borderRadius')
  const hasMinHeight = node.layout.height >= 32 && node.layout.height <= 56
  const isAutoLayout =
    node.layout.layoutMode === 'HORIZONTAL' ||
    node.layout.layoutMode === 'VERTICAL'
  const nameLooksLikeButton = /button|btn|cta/i.test(node.name)
  const isSingleTextChild =
    node.children.length === 1 && node.children[0]?.type === 'text'

  if (hasText) score += 0.2
  if (hasBgColor) score += 0.15
  if (hasBorderRadius) score += 0.1
  if (hasMinHeight) score += 0.15
  if (isAutoLayout) score += 0.1
  if (nameLooksLikeButton) score += 0.2
  if (isSingleTextChild) score += 0.1

  if (score < 0.5) return null

  const textNode = node.children.find((c) => c.type === 'text')
  if (textNode) {
    props.children = textNode.styles.get('characters')
  }

  const bgColor = node.styles.get('backgroundColor') as string | undefined
  if (bgColor) {
    props.variant = inferButtonVariant(bgColor, node)
  }

  const height = node.layout.height
  if (height <= 36) props.size = 'sm'
  else if (height >= 48) props.size = 'lg'

  return {
    component: 'Button',
    confidence: Math.min(score, 1),
    props,
    variant: props.variant as string | undefined,
  }
}

function detectCard(node: IRNode): DetectorResult | null {
  let score = 0
  const props: Record<string, unknown> = {}

  const hasBgColor = node.styles.has('backgroundColor')
  const hasBorderRadius = node.styles.has('borderRadius')
  const hasShadow = node.styles.has('shadows')
  const hasBorder = node.styles.has('borderWidth')
  const hasMultipleChildren = node.children.length >= 2
  const hasPadding =
    node.layout.padding &&
    (node.layout.padding.top > 0 ||
      node.layout.padding.right > 0 ||
      node.layout.padding.bottom > 0 ||
      node.layout.padding.left > 0)
  const nameLooksLikeCard = /card|panel|box|container|tile/i.test(node.name)
  const hasReasonableSize = node.layout.width >= 100 && node.layout.height >= 80

  if (hasBgColor) score += 0.15
  if (hasBorderRadius) score += 0.1
  if (hasShadow) score += 0.2
  if (hasBorder) score += 0.1
  if (hasMultipleChildren) score += 0.15
  if (hasPadding) score += 0.1
  if (nameLooksLikeCard) score += 0.15
  if (hasReasonableSize) score += 0.05

  if (score < 0.5) return null

  return {
    component: 'Card',
    confidence: Math.min(score, 1),
    props,
  }
}

function detectInput(node: IRNode): DetectorResult | null {
  let score = 0
  const props: Record<string, unknown> = {}

  const hasBorder =
    node.styles.has('borderWidth') || node.styles.has('borderColor')
  const hasBorderRadius = node.styles.has('borderRadius')
  const hasInputHeight = node.layout.height >= 32 && node.layout.height <= 48
  const isHorizontalLayout = node.layout.layoutMode === 'HORIZONTAL'
  const nameLooksLikeInput = /input|field|text.?box|search/i.test(node.name)
  const hasPlaceholderText = node.children.some((c) => {
    if (c.type !== 'text') return false
    const color = c.styles.get('color') as string | undefined
    return color && isGrayish(color)
  })

  if (hasBorder) score += 0.2
  if (hasBorderRadius) score += 0.1
  if (hasInputHeight) score += 0.2
  if (isHorizontalLayout) score += 0.1
  if (nameLooksLikeInput) score += 0.25
  if (hasPlaceholderText) score += 0.15

  if (score < 0.5) return null

  const textNode = node.children.find((c) => c.type === 'text')
  if (textNode) {
    props.placeholder = textNode.styles.get('characters')
  }

  return {
    component: 'Input',
    confidence: Math.min(score, 1),
    props,
  }
}

function detectBadge(node: IRNode): DetectorResult | null {
  let score = 0
  const props: Record<string, unknown> = {}

  const hasBgColor = node.styles.has('backgroundColor')
  const hasBorderRadius = node.styles.has('borderRadius')
  const isSmall = node.layout.height <= 28 && node.layout.width <= 120
  const hasSingleTextChild =
    node.children.length === 1 && node.children[0]?.type === 'text'
  const nameLooksLikeBadge = /badge|tag|label|chip|pill|status/i.test(node.name)
  const hasRoundedCorners = (() => {
    const radius = node.styles.get('borderRadius')
    return typeof radius === 'number' && radius >= 4
  })()

  if (hasBgColor) score += 0.2
  if (hasBorderRadius) score += 0.15
  if (isSmall) score += 0.2
  if (hasSingleTextChild) score += 0.15
  if (nameLooksLikeBadge) score += 0.2
  if (hasRoundedCorners) score += 0.1

  if (score < 0.5) return null

  const textNode = node.children[0]
  if (textNode?.type === 'text') {
    props.children = textNode.styles.get('characters')
  }

  const bgColor = node.styles.get('backgroundColor') as string | undefined
  if (bgColor) {
    props.variant = inferBadgeVariant(bgColor)
  }

  return {
    component: 'Badge',
    confidence: Math.min(score, 1),
    props,
    variant: props.variant as string | undefined,
  }
}

function detectAvatar(node: IRNode): DetectorResult | null {
  let score = 0
  const props: Record<string, unknown> = {}

  const isSquarish = Math.abs(node.layout.width - node.layout.height) <= 4
  const isSmallToMedium = node.layout.width >= 24 && node.layout.width <= 128
  const hasRoundedCorners = (() => {
    const radius = node.styles.get('borderRadius')
    if (typeof radius === 'number') {
      return radius >= node.layout.width / 2 - 2
    }
    return false
  })()
  const nameLooksLikeAvatar = /avatar|profile|user|photo|pic|image/i.test(
    node.name
  )
  const hasBgColor = node.styles.has('backgroundColor')
  const hasInitialsText =
    node.children.length === 1 &&
    node.children[0]?.type === 'text' &&
    ((node.children[0].styles.get('characters') as string) || '').length <= 3

  if (isSquarish) score += 0.25
  if (isSmallToMedium) score += 0.15
  if (hasRoundedCorners) score += 0.25
  if (nameLooksLikeAvatar) score += 0.2
  if (hasBgColor) score += 0.1
  if (hasInitialsText) score += 0.15

  if (score < 0.5) return null

  if (hasInitialsText && node.children[0]) {
    props.fallback = node.children[0].styles.get('characters')
  }

  return {
    component: 'Avatar',
    confidence: Math.min(score, 1),
    props,
  }
}

function inferButtonVariant(bgColor: string, node: IRNode): string {
  const normalized = bgColor.toLowerCase()

  if (
    normalized === '#000000' ||
    normalized === '#0f172a' ||
    normalized === '#18181b'
  ) {
    return 'default'
  }

  if (normalized === '#ffffff' || normalized === '#fafafa') {
    const hasBorder = node.styles.has('borderWidth')
    return hasBorder ? 'outline' : 'ghost'
  }

  if (
    normalized.includes('ef4444') ||
    normalized.includes('dc2626') ||
    normalized.includes('b91c1c')
  ) {
    return 'destructive'
  }

  if (
    normalized === '#f1f5f9' ||
    normalized === '#f4f4f5' ||
    normalized === '#e2e8f0'
  ) {
    return 'secondary'
  }

  return 'default'
}

function inferBadgeVariant(bgColor: string): string {
  const normalized = bgColor.toLowerCase()

  if (normalized.includes('ef4444') || normalized.includes('dc2626')) {
    return 'destructive'
  }

  if (normalized === '#f1f5f9' || normalized === '#f4f4f5') {
    return 'secondary'
  }

  if (normalized === '#ffffff' || normalized === '#fafafa') {
    return 'outline'
  }

  return 'default'
}

function isGrayish(hexColor: string): boolean {
  const hex = hexColor.replace('#', '')
  if (hex.length < 6) return false

  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)

  const maxDiff = Math.max(Math.abs(r - g), Math.abs(g - b), Math.abs(r - b))
  const brightness = (r + g + b) / 3

  return maxDiff < 30 && brightness > 100 && brightness < 200
}
