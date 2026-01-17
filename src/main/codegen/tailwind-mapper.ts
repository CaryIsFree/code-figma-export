import type { IRNode } from '@shared/types'
import type { FlexboxLayout } from './layout-inference'
import { inferFlexboxLayout } from './layout-inference'

export interface TailwindOutput {
  classes: string[]
  inlineStyles: Record<string, string>
}

const SHADCN_COLOR_MAP: Record<string, string> = {
  '#ffffff': 'bg-background',
  '#000000': 'bg-foreground',
  '#f8fafc': 'bg-muted',
  '#64748b': 'text-muted-foreground',
  '#0f172a': 'bg-primary',
  '#f1f5f9': 'bg-secondary',
  '#ef4444': 'bg-destructive',
  '#e2e8f0': 'bg-border',
  '#cbd5e1': 'border-input',
  '#0ea5e9': 'ring-ring',
}

const SPACING_SCALE: Record<number, string> = {
  0: '0',
  1: '0.5',
  2: '0.5',
  4: '1',
  6: '1.5',
  8: '2',
  10: '2.5',
  12: '3',
  14: '3.5',
  16: '4',
  20: '5',
  24: '6',
  28: '7',
  32: '8',
  36: '9',
  40: '10',
  44: '11',
  48: '12',
  56: '14',
  64: '16',
  80: '20',
  96: '24',
  112: '28',
  128: '32',
}

const FONT_SIZE_MAP: Record<number, string> = {
  12: 'text-xs',
  14: 'text-sm',
  16: 'text-base',
  18: 'text-lg',
  20: 'text-xl',
  24: 'text-2xl',
  30: 'text-3xl',
  36: 'text-4xl',
  48: 'text-5xl',
  60: 'text-6xl',
  72: 'text-7xl',
  96: 'text-8xl',
  128: 'text-9xl',
}

const FONT_WEIGHT_MAP: Record<number, string> = {
  100: 'font-thin',
  200: 'font-extralight',
  300: 'font-light',
  400: 'font-normal',
  500: 'font-medium',
  600: 'font-semibold',
  700: 'font-bold',
  800: 'font-extrabold',
  900: 'font-black',
}

const BORDER_RADIUS_MAP: Record<number, string> = {
  0: 'rounded-none',
  2: 'rounded-sm',
  4: 'rounded',
  6: 'rounded-md',
  8: 'rounded-lg',
  12: 'rounded-xl',
  16: 'rounded-2xl',
  24: 'rounded-3xl',
  9999: 'rounded-full',
}

export function mapToTailwind(node: IRNode): TailwindOutput {
  const classes: string[] = []
  const inlineStyles: Record<string, string> = {}

  const layout = inferFlexboxLayout(node)
  classes.push(...mapLayoutClasses(layout))

  classes.push(...mapBackgroundClasses(node, inlineStyles))
  classes.push(...mapBorderClasses(node, inlineStyles))
  classes.push(...mapShadowClasses(node))
  classes.push(...mapOpacityClasses(node))
  classes.push(...mapOverflowClasses(node))

  if (node.type === 'text') {
    classes.push(...mapTypographyClasses(node, inlineStyles))
  }

  return {
    classes: orderTailwindClasses(classes),
    inlineStyles,
  }
}

function mapLayoutClasses(layout: FlexboxLayout): string[] {
  const classes: string[] = []

  if (layout.display === 'flex') {
    classes.push('flex')
    classes.push(layout.flexDirection === 'row' ? 'flex-row' : 'flex-col')

    const justifyMap: Record<string, string> = {
      'flex-start': 'justify-start',
      'flex-end': 'justify-end',
      center: 'justify-center',
      'space-between': 'justify-between',
      'space-around': 'justify-around',
    }
    const justifyClass = justifyMap[layout.justifyContent]
    if (layout.justifyContent !== 'flex-start' && justifyClass) {
      classes.push(justifyClass)
    }

    const alignMap: Record<string, string> = {
      'flex-start': 'items-start',
      'flex-end': 'items-end',
      center: 'items-center',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    }
    const alignClass = alignMap[layout.alignItems]
    if (layout.alignItems !== 'stretch' && alignClass) {
      classes.push(alignClass)
    }

    if (layout.gap > 0) {
      classes.push(mapSpacing('gap', layout.gap))
    }
  }

  const { top, right, bottom, left } = layout.padding
  if (top > 0 || right > 0 || bottom > 0 || left > 0) {
    if (top === bottom && left === right && top === left) {
      classes.push(mapSpacing('p', top))
    } else if (top === bottom && left === right) {
      classes.push(mapSpacing('py', top))
      classes.push(mapSpacing('px', left))
    } else {
      if (top > 0) classes.push(mapSpacing('pt', top))
      if (right > 0) classes.push(mapSpacing('pr', right))
      if (bottom > 0) classes.push(mapSpacing('pb', bottom))
      if (left > 0) classes.push(mapSpacing('pl', left))
    }
  }

  if (layout.width === 'full') {
    classes.push('w-full')
  } else if (typeof layout.width === 'number' && layout.width > 0) {
    const widthClass = tryMapToStandardWidth(layout.width)
    classes.push(widthClass)
  }

  if (layout.height === 'full') {
    classes.push('h-full')
  } else if (typeof layout.height === 'number' && layout.height > 0) {
    const heightClass = tryMapToStandardHeight(layout.height)
    classes.push(heightClass)
  }

  return classes
}

function mapBackgroundClasses(
  node: IRNode,
  inlineStyles: Record<string, string>
): string[] {
  const classes: string[] = []
  const bgColor = node.styles.get('backgroundColor') as string | undefined

  if (bgColor) {
    const tokenClass = mapColorToToken(bgColor, 'bg')
    if (tokenClass) {
      classes.push(tokenClass)
    } else {
      inlineStyles.backgroundColor = bgColor
    }
  }

  return classes
}

function mapBorderClasses(
  node: IRNode,
  inlineStyles: Record<string, string>
): string[] {
  const classes: string[] = []

  const borderRadius = node.styles.get('borderRadius')
  if (typeof borderRadius === 'number' && borderRadius > 0) {
    classes.push(mapBorderRadius(borderRadius))
  } else if (typeof borderRadius === 'object' && borderRadius !== null) {
    const r = borderRadius as {
      topLeft: number
      topRight: number
      bottomRight: number
      bottomLeft: number
    }
    if (
      r.topLeft === r.topRight &&
      r.bottomLeft === r.bottomRight &&
      r.topLeft === r.bottomLeft
    ) {
      classes.push(mapBorderRadius(r.topLeft))
    } else {
      if (r.topLeft > 0) classes.push(mapBorderRadius(r.topLeft, 'tl'))
      if (r.topRight > 0) classes.push(mapBorderRadius(r.topRight, 'tr'))
      if (r.bottomRight > 0) classes.push(mapBorderRadius(r.bottomRight, 'br'))
      if (r.bottomLeft > 0) classes.push(mapBorderRadius(r.bottomLeft, 'bl'))
    }
  }

  const borderWidth = node.styles.get('borderWidth') as number | undefined
  if (borderWidth && borderWidth > 0) {
    if (borderWidth === 1) {
      classes.push('border')
    } else {
      classes.push(`border-${borderWidth}`)
    }
  }

  const borderColor = node.styles.get('borderColor') as string | undefined
  if (borderColor) {
    const tokenClass = mapColorToToken(borderColor, 'border')
    if (tokenClass) {
      classes.push(tokenClass)
    } else {
      inlineStyles.borderColor = borderColor
    }
  }

  return classes
}

function mapShadowClasses(node: IRNode): string[] {
  const classes: string[] = []
  const shadows = node.styles.get('shadows') as
    | Array<{
        type: 'drop' | 'inner'
        blur: number
        spread: number
      }>
    | undefined

  if (shadows && shadows.length > 0) {
    const shadow = shadows[0]
    if (shadow) {
      if (shadow.type === 'inner') {
        classes.push('shadow-inner')
      } else {
        if (shadow.blur <= 2) classes.push('shadow-sm')
        else if (shadow.blur <= 6) classes.push('shadow')
        else if (shadow.blur <= 10) classes.push('shadow-md')
        else if (shadow.blur <= 15) classes.push('shadow-lg')
        else if (shadow.blur <= 25) classes.push('shadow-xl')
        else classes.push('shadow-2xl')
      }
    }
  }

  return classes
}

function mapOpacityClasses(node: IRNode): string[] {
  const opacity = node.styles.get('opacity') as number | undefined

  if (opacity !== undefined && opacity < 1) {
    const opacityPercent = Math.round(opacity * 100)
    const nearestOpacity = [
      0, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100,
    ].reduce((prev, curr) =>
      Math.abs(curr - opacityPercent) < Math.abs(prev - opacityPercent)
        ? curr
        : prev
    )
    return [`opacity-${nearestOpacity}`]
  }

  return []
}

function mapOverflowClasses(node: IRNode): string[] {
  const overflow = node.styles.get('overflow') as string | undefined

  if (overflow === 'hidden') {
    return ['overflow-hidden']
  }

  return []
}

function mapTypographyClasses(
  node: IRNode,
  inlineStyles: Record<string, string>
): string[] {
  const classes: string[] = []

  const fontSize = node.styles.get('fontSize') as number | undefined
  if (fontSize) {
    const sizeClass =
      FONT_SIZE_MAP[fontSize] ||
      FONT_SIZE_MAP[findClosestKey(FONT_SIZE_MAP, fontSize)]
    if (sizeClass) {
      classes.push(sizeClass)
    }
  }

  const fontWeight = node.styles.get('fontWeight') as number | undefined
  if (fontWeight && fontWeight !== 400) {
    const weightClass = FONT_WEIGHT_MAP[fontWeight]
    if (weightClass) {
      classes.push(weightClass)
    }
  }

  const textAlign = node.styles.get('textAlign') as string | undefined
  if (textAlign && textAlign !== 'left') {
    classes.push(`text-${textAlign}`)
  }

  const textColor = node.styles.get('color') as string | undefined
  if (textColor) {
    const tokenClass = mapColorToToken(textColor, 'text')
    if (tokenClass) {
      classes.push(tokenClass)
    } else {
      inlineStyles.color = textColor
    }
  }

  return classes
}

function mapSpacing(prefix: string, value: number): string {
  const tailwindValue = SPACING_SCALE[value]
  if (tailwindValue) {
    return `${prefix}-${tailwindValue}`
  }
  return `${prefix}-[${value}px]`
}

function mapBorderRadius(value: number, corner?: string): string {
  const baseClass = findClosestBorderRadius(value)

  if (corner) {
    return baseClass.replace('rounded', `rounded-${corner}`)
  }

  return baseClass
}

function findClosestBorderRadius(value: number): string {
  if (value >= 9999) return 'rounded-full'

  const keys = Object.keys(BORDER_RADIUS_MAP)
    .map(Number)
    .sort((a, b) => a - b)
  const closest = keys.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  )

  return BORDER_RADIUS_MAP[closest] ?? 'rounded'
}

function mapColorToToken(
  hex: string,
  prefix: 'bg' | 'text' | 'border'
): string | null {
  const normalized = hex.toLowerCase()
  const mapped = SHADCN_COLOR_MAP[normalized]

  if (mapped) {
    if (prefix === 'bg' && mapped.startsWith('bg-')) {
      return mapped
    }
    if (prefix === 'text' && mapped.startsWith('text-')) {
      return mapped
    }
    if (prefix === 'border' && mapped.startsWith('border-')) {
      return mapped
    }
    const token = mapped.replace(/^(bg-|text-|border-)/, '')
    return `${prefix}-${token}`
  }

  return null
}

function tryMapToStandardWidth(width: number): string {
  const standardWidths: Record<number, string> = {
    16: 'w-4',
    20: 'w-5',
    24: 'w-6',
    32: 'w-8',
    40: 'w-10',
    48: 'w-12',
    64: 'w-16',
    80: 'w-20',
    96: 'w-24',
    128: 'w-32',
    160: 'w-40',
    192: 'w-48',
    256: 'w-64',
    320: 'w-80',
    384: 'w-96',
  }

  return standardWidths[width] || `w-[${width}px]`
}

function tryMapToStandardHeight(height: number): string {
  const standardHeights: Record<number, string> = {
    16: 'h-4',
    20: 'h-5',
    24: 'h-6',
    32: 'h-8',
    36: 'h-9',
    40: 'h-10',
    44: 'h-11',
    48: 'h-12',
    64: 'h-16',
    80: 'h-20',
    96: 'h-24',
  }

  return standardHeights[height] || `h-[${height}px]`
}

function findClosestKey(map: Record<number, string>, target: number): number {
  const keys = Object.keys(map).map(Number)
  return keys.reduce((prev, curr) =>
    Math.abs(curr - target) < Math.abs(prev - target) ? curr : prev
  )
}

function orderTailwindClasses(classes: string[]): string[] {
  const order = [
    /^(flex|block|inline|grid|hidden)/,
    /^(flex-row|flex-col)/,
    /^(justify-|items-|content-|self-)/,
    /^(gap-)/,
    /^(p-|px-|py-|pt-|pr-|pb-|pl-)/,
    /^(m-|mx-|my-|mt-|mr-|mb-|ml-)/,
    /^(w-|min-w-|max-w-)/,
    /^(h-|min-h-|max-h-)/,
    /^(text-xs|text-sm|text-base|text-lg|text-xl|text-\d)/,
    /^(font-)/,
    /^(text-left|text-center|text-right)/,
    /^(text-)/,
    /^(bg-)/,
    /^(border|rounded)/,
    /^(shadow)/,
    /^(opacity)/,
    /^(overflow)/,
    /^(cursor|pointer)/,
  ]

  return classes.sort((a, b) => {
    const aIndex = order.findIndex((regex) => regex.test(a))
    const bIndex = order.findIndex((regex) => regex.test(b))

    const aOrder = aIndex === -1 ? order.length : aIndex
    const bOrder = bIndex === -1 ? order.length : bIndex

    return aOrder - bOrder
  })
}
