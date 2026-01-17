import type { IRNode, LayoutInfo, StyleMap } from '@shared/types'

export function traverseNode(node: SceneNode): IRNode | null {
  if (!node.visible) {
    return null
  }

  if (node.type === 'TEXT') {
    return createTextNode(node)
  }

  if (isContainerNode(node)) {
    return createContainerNode(node)
  }

  if (isShapeNode(node)) {
    return createShapeNode(node)
  }

  return null
}

function createTextNode(node: TextNode): IRNode {
  return {
    id: node.id,
    type: 'text',
    figmaType: 'TEXT',
    name: node.name,
    styles: extractTextStyles(node),
    layout: extractLayout(node),
    children: [],
  }
}

function createContainerNode(
  node: FrameNode | ComponentNode | InstanceNode | GroupNode
): IRNode {
  const children: IRNode[] = []

  if ('children' in node) {
    for (const child of node.children) {
      const childNode = traverseNode(child)
      if (childNode) {
        children.push(childNode)
      }
    }
  }

  return {
    id: node.id,
    type: 'element',
    figmaType: node.type,
    name: node.name,
    styles: extractContainerStyles(node),
    layout: extractLayout(node),
    children,
  }
}

function createShapeNode(
  node:
    | RectangleNode
    | EllipseNode
    | PolygonNode
    | StarNode
    | LineNode
    | VectorNode
): IRNode {
  return {
    id: node.id,
    type: 'element',
    figmaType: node.type,
    name: node.name,
    styles: extractShapeStyles(node),
    layout: extractLayout(node),
    children: [],
  }
}

function extractLayout(node: SceneNode): LayoutInfo {
  const baseLayout: LayoutInfo = {
    width: 'width' in node ? node.width : 0,
    height: 'height' in node ? node.height : 0,
    x: 'x' in node ? node.x : 0,
    y: 'y' in node ? node.y : 0,
    rotation: 'rotation' in node ? node.rotation : 0,
    constraint: 'AUTO',
  }

  if (isAutoLayoutFrame(node)) {
    baseLayout.layoutMode = node.layoutMode
    baseLayout.itemSpacing = node.itemSpacing
    baseLayout.padding = {
      top: node.paddingTop,
      right: node.paddingRight,
      bottom: node.paddingBottom,
      left: node.paddingLeft,
    }
  }

  if ('constraints' in node) {
    baseLayout.constraint = mapConstraint(node.constraints)
  }

  return baseLayout
}

function extractTextStyles(node: TextNode): StyleMap {
  const styles: StyleMap = new Map()

  const fontSize = node.fontSize
  if (typeof fontSize === 'number') {
    styles.set('fontSize', fontSize)
  }

  const fontName = node.fontName
  if (typeof fontName === 'object' && 'family' in fontName) {
    styles.set('fontFamily', fontName.family)
    styles.set('fontWeight', mapFontWeight(fontName.style))
  }

  const lineHeight = node.lineHeight
  if (typeof lineHeight === 'object' && 'value' in lineHeight) {
    styles.set('lineHeight', lineHeight)
  }

  const letterSpacing = node.letterSpacing
  if (typeof letterSpacing === 'object' && 'value' in letterSpacing) {
    styles.set('letterSpacing', letterSpacing)
  }

  if (typeof node.textAlignHorizontal === 'string') {
    styles.set('textAlign', node.textAlignHorizontal.toLowerCase())
  }

  styles.set('characters', node.characters)

  const fills = node.fills
  if (Array.isArray(fills) && fills.length > 0) {
    const firstFill = fills[0]
    if (firstFill.type === 'SOLID' && firstFill.visible !== false) {
      styles.set('color', rgbToHex(firstFill.color, firstFill.opacity))
    }
  }

  return styles
}

function extractContainerStyles(
  node: FrameNode | ComponentNode | InstanceNode | GroupNode
): StyleMap {
  const styles: StyleMap = new Map()

  if ('fills' in node && Array.isArray(node.fills) && node.fills.length > 0) {
    const firstFill = node.fills[0]
    if (firstFill.type === 'SOLID' && firstFill.visible !== false) {
      styles.set(
        'backgroundColor',
        rgbToHex(firstFill.color, firstFill.opacity)
      )
    }
  }

  if ('cornerRadius' in node) {
    if (typeof node.cornerRadius === 'number') {
      styles.set('borderRadius', node.cornerRadius)
    } else {
      styles.set('borderRadius', {
        topLeft: node.topLeftRadius,
        topRight: node.topRightRadius,
        bottomRight: node.bottomRightRadius,
        bottomLeft: node.bottomLeftRadius,
      })
    }
  }

  if (
    'strokes' in node &&
    Array.isArray(node.strokes) &&
    node.strokes.length > 0
  ) {
    const firstStroke = node.strokes[0]
    if (firstStroke.type === 'SOLID' && firstStroke.visible !== false) {
      styles.set(
        'borderColor',
        rgbToHex(firstStroke.color, firstStroke.opacity)
      )
      if ('strokeWeight' in node && typeof node.strokeWeight === 'number') {
        styles.set('borderWidth', node.strokeWeight)
      }
    }
  }

  if ('effects' in node && Array.isArray(node.effects)) {
    const shadows = node.effects.filter(
      (e): e is DropShadowEffect | InnerShadowEffect =>
        (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') && e.visible
    )
    if (shadows.length > 0) {
      styles.set('shadows', shadows.map(shadowToCSS))
    }
  }

  if ('opacity' in node && node.opacity < 1) {
    styles.set('opacity', node.opacity)
  }

  if ('clipsContent' in node) {
    styles.set('overflow', node.clipsContent ? 'hidden' : 'visible')
  }

  return styles
}

function extractShapeStyles(
  node:
    | RectangleNode
    | EllipseNode
    | PolygonNode
    | StarNode
    | LineNode
    | VectorNode
): StyleMap {
  const styles: StyleMap = new Map()

  if ('fills' in node && Array.isArray(node.fills) && node.fills.length > 0) {
    const firstFill = node.fills[0]
    if (firstFill.type === 'SOLID' && firstFill.visible !== false) {
      styles.set(
        'backgroundColor',
        rgbToHex(firstFill.color, firstFill.opacity)
      )
    }
  }

  if ('cornerRadius' in node && typeof node.cornerRadius === 'number') {
    styles.set('borderRadius', node.cornerRadius)
  }

  if (
    'strokes' in node &&
    Array.isArray(node.strokes) &&
    node.strokes.length > 0
  ) {
    const firstStroke = node.strokes[0]
    if (firstStroke.type === 'SOLID' && firstStroke.visible !== false) {
      styles.set(
        'borderColor',
        rgbToHex(firstStroke.color, firstStroke.opacity)
      )
      if ('strokeWeight' in node && typeof node.strokeWeight === 'number') {
        styles.set('borderWidth', node.strokeWeight)
      }
    }
  }

  return styles
}

function isContainerNode(
  node: SceneNode
): node is FrameNode | ComponentNode | InstanceNode | GroupNode {
  return (
    node.type === 'FRAME' ||
    node.type === 'COMPONENT' ||
    node.type === 'INSTANCE' ||
    node.type === 'GROUP'
  )
}

function isShapeNode(
  node: SceneNode
): node is
  | RectangleNode
  | EllipseNode
  | PolygonNode
  | StarNode
  | LineNode
  | VectorNode {
  return (
    node.type === 'RECTANGLE' ||
    node.type === 'ELLIPSE' ||
    node.type === 'POLYGON' ||
    node.type === 'STAR' ||
    node.type === 'LINE' ||
    node.type === 'VECTOR'
  )
}

function isAutoLayoutFrame(
  node: SceneNode
): node is FrameNode & { layoutMode: 'HORIZONTAL' | 'VERTICAL' } {
  return (
    (node.type === 'FRAME' ||
      node.type === 'COMPONENT' ||
      node.type === 'INSTANCE') &&
    'layoutMode' in node &&
    (node.layoutMode === 'HORIZONTAL' || node.layoutMode === 'VERTICAL')
  )
}

function rgbToHex(color: RGB, opacity?: number): string {
  const r = Math.round(color.r * 255)
  const g = Math.round(color.g * 255)
  const b = Math.round(color.b * 255)

  if (opacity !== undefined && opacity < 1) {
    const a = Math.round(opacity * 255)
    return `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(a)}`
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function toHex(n: number): string {
  return n.toString(16).padStart(2, '0')
}

function mapFontWeight(style: string): number {
  const s = style.toUpperCase()

  if (s.includes('THIN')) return 100
  if (s.includes('EXTRALIGHT') || s.includes('ULTRA LIGHT')) return 200
  if (s.includes('LIGHT')) return 300
  if (s.includes('REGULAR') || s.includes('NORMAL')) return 400
  if (s.includes('MEDIUM')) return 500
  if (s.includes('SEMIBOLD') || s.includes('DEMI')) return 600
  if (s.includes('BOLD') && !s.includes('EXTRA')) return 700
  if (s.includes('EXTRABOLD') || s.includes('ULTRA BOLD')) return 800
  if (s.includes('BLACK') || s.includes('HEAVY')) return 900

  return 400
}

function mapConstraint(constraints: Constraints): LayoutInfo['constraint'] {
  const { horizontal, vertical } = constraints

  if (horizontal === 'STRETCH' && vertical === 'STRETCH') return 'STRETCH'
  if (horizontal === 'CENTER' && vertical === 'CENTER') return 'CENTER'
  if (horizontal === 'MIN' && vertical === 'MIN') return 'TOPLEFT'
  if (horizontal === 'MAX' && vertical === 'MIN') return 'TOPRIGHT'
  if (horizontal === 'MIN' && vertical === 'MAX') return 'BOTTOMLEFT'
  if (horizontal === 'MAX' && vertical === 'MAX') return 'BOTTOMRIGHT'
  if (horizontal === 'MIN') return 'LEFT'
  if (horizontal === 'MAX') return 'RIGHT'
  if (vertical === 'MIN') return 'TOP'
  if (vertical === 'MAX') return 'BOTTOM'

  return 'AUTO'
}

function shadowToCSS(shadow: DropShadowEffect | InnerShadowEffect): {
  type: 'drop' | 'inner'
  x: number
  y: number
  blur: number
  spread: number
  color: string
} {
  return {
    type: shadow.type === 'DROP_SHADOW' ? 'drop' : 'inner',
    x: shadow.offset.x,
    y: shadow.offset.y,
    blur: shadow.radius,
    spread: shadow.spread ?? 0,
    color: rgbToHex(shadow.color, shadow.color.a),
  }
}
