export type NodeType = 'element' | 'component' | 'text'

export type FigmaConstraint =
  | 'MIN'
  | 'CENTER'
  | 'MAX'
  | 'STRETCH'
  | 'SCALE'
  | 'TOP'
  | 'BOTTOM'
  | 'LEFT'
  | 'RIGHT'
  | 'TOPLEFT'
  | 'TOPRIGHT'
  | 'BOTTOMLEFT'
  | 'BOTTOMRIGHT'
  | 'SCALE'
  | 'AUTO'
  | 'FIXED'

export interface LayoutInfo {
  width: number
  height: number
  x: number
  y: number
  rotation: number
  constraint: FigmaConstraint
  layoutMode?: 'NONE' | 'HORIZONTAL' | 'VERTICAL'
  itemSpacing?: number
  padding?: {
    top: number
    right: number
    bottom: number
    left: number
  }
}

export type StyleMap = Map<string, unknown>

export interface ComponentMatch {
  component: 'Button' | 'Card' | 'Input' | 'Badge' | 'Avatar'
  confidence: number
  props: Record<string, unknown>
  variant?: string | undefined
}

export interface IRNode {
  id: string
  type: NodeType
  figmaType: string
  name: string
  styles: StyleMap
  layout: LayoutInfo
  children: IRNode[]
  componentMatch?: ComponentMatch | undefined
}
