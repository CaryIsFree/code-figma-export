import type { PluginMessage } from '@shared/messages'
import { getCurrentSelectionInfo } from './selection'

figma.showUI(__html__, { width: 400, height: 600 })

function postMessage(message: PluginMessage): void {
  figma.ui.postMessage(message)
}

function handleSelectionChange(): void {
  const selectionInfo = getCurrentSelectionInfo()
  postMessage({
    type: 'selection-changed',
    payload: selectionInfo,
  })
}

figma.ui.onmessage = (msg: PluginMessage) => {
  if (msg.type === 'ready') {
    handleSelectionChange()
  }
}

figma.on('selectionchange', handleSelectionChange)
