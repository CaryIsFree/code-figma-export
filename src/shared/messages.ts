import type { IRNode } from './types'

export interface SelectionInfo {
  id: string
  name: string
  type: 'FRAME' | 'COMPONENT' | 'INSTANCE'
  width: number
  height: number
}

export interface ExportResult {
  code: string
  warnings: string[]
}

export type PluginMessage =
  | { type: 'ready' }
  | { type: 'selection-changed'; payload: SelectionInfo | null }
  | { type: 'export-request' }
  | { type: 'export-complete'; payload: ExportResult }
  | { type: 'error'; payload: { message: string } }
