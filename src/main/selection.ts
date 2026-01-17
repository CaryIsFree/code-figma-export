import type { SelectionInfo } from '@shared/messages'
import { isFrame, isComponent, isInstance, isVisible } from './utils/node-utils'

export function getSelectedNodes(): readonly SceneNode[] {
  const selection = figma.currentPage.selection

  if (selection.length === 0) {
    throw new Error('No selection: Please select a frame to export')
  }

  return selection.filter(isVisible)
}

export function getSelectionInfo(node: SceneNode): SelectionInfo | null {
  if (!isFrame(node) && !isComponent(node) && !isInstance(node)) {
    return null
  }

  return {
    id: node.id,
    name: node.name,
    type: isFrame(node)
      ? 'FRAME'
      : isComponent(node)
        ? 'COMPONENT'
        : 'INSTANCE',
    width: node.width,
    height: node.height,
  }
}

export function getCurrentSelectionInfo(): SelectionInfo | null {
  const nodes = getSelectedNodes()

  for (const node of nodes) {
    const info = getSelectionInfo(node)
    if (info) {
      return info
    }
  }

  return null
}
