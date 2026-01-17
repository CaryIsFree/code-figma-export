import type { IRNode, LayoutInfo } from '@shared/types'

export interface FlexboxLayout {
  display: 'flex' | 'block' | 'inline-flex'
  flexDirection: 'row' | 'column'
  justifyContent:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
  alignItems: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'
  gap: number
  padding: { top: number; right: number; bottom: number; left: number }
  width: 'auto' | 'full' | number
  height: 'auto' | 'full' | number
}

export function inferFlexboxLayout(node: IRNode): FlexboxLayout {
  const layout = node.layout

  const isAutoLayout =
    layout.layoutMode === 'HORIZONTAL' || layout.layoutMode === 'VERTICAL'

  if (!isAutoLayout) {
    return createBlockLayout(layout)
  }

  return {
    display: 'flex',
    flexDirection: layout.layoutMode === 'HORIZONTAL' ? 'row' : 'column',
    justifyContent: inferJustifyContent(node),
    alignItems: inferAlignItems(node),
    gap: layout.itemSpacing ?? 0,
    padding: layout.padding ?? { top: 0, right: 0, bottom: 0, left: 0 },
    width: inferWidth(layout),
    height: inferHeight(layout),
  }
}

function createBlockLayout(layout: LayoutInfo): FlexboxLayout {
  return {
    display: 'block',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    gap: 0,
    padding: layout.padding ?? { top: 0, right: 0, bottom: 0, left: 0 },
    width: inferWidth(layout),
    height: inferHeight(layout),
  }
}

function inferJustifyContent(node: IRNode): FlexboxLayout['justifyContent'] {
  const primaryAlign = node.styles.get('primaryAxisAlignItems') as
    | string
    | undefined

  switch (primaryAlign) {
    case 'MIN':
      return 'flex-start'
    case 'CENTER':
      return 'center'
    case 'MAX':
      return 'flex-end'
    case 'SPACE_BETWEEN':
      return 'space-between'
    default:
      return 'flex-start'
  }
}

function inferAlignItems(node: IRNode): FlexboxLayout['alignItems'] {
  const counterAlign = node.styles.get('counterAxisAlignItems') as
    | string
    | undefined

  switch (counterAlign) {
    case 'MIN':
      return 'flex-start'
    case 'CENTER':
      return 'center'
    case 'MAX':
      return 'flex-end'
    case 'BASELINE':
      return 'baseline'
    default:
      return 'stretch'
  }
}

function inferWidth(layout: LayoutInfo): FlexboxLayout['width'] {
  if (layout.constraint === 'STRETCH') {
    return 'full'
  }

  if (layout.width > 0) {
    return layout.width
  }

  return 'auto'
}

function inferHeight(layout: LayoutInfo): FlexboxLayout['height'] {
  if (layout.constraint === 'STRETCH') {
    return 'full'
  }

  if (layout.height > 0) {
    return layout.height
  }

  return 'auto'
}

export function isFlexContainer(node: IRNode): boolean {
  return (
    node.layout.layoutMode === 'HORIZONTAL' ||
    node.layout.layoutMode === 'VERTICAL'
  )
}

export function hasAutoLayoutChildren(node: IRNode): boolean {
  return node.children.some(
    (child) =>
      child.layout.layoutMode === 'HORIZONTAL' ||
      child.layout.layoutMode === 'VERTICAL'
  )
}
