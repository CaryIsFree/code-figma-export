import type { PluginMessage } from '@shared/messages'
import { getCurrentSelectionInfo } from './selection'
import { runCodegen, validateSelection } from './codegen/pipeline'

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

async function handleExportRequest(): Promise<void> {
  const selection = figma.currentPage.selection

  const validation = validateSelection(selection)

  if (!validation.valid) {
    const errorMessage = validation.error ?? 'Invalid selection'
    postMessage({
      type: 'error',
      payload: { message: errorMessage },
    })
    return
  }

  try {
    const rootNode = selection[0]
    if (!rootNode) return

    const result = await runCodegen(rootNode)

    postMessage({
      type: 'export-complete',
      payload: {
        code: result.code,
        warnings: result.warnings,
      },
    })
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Unknown error occurred during export'

    postMessage({
      type: 'error',
      payload: { message: errorMessage },
    })
  }
}

figma.ui.onmessage = (msg: PluginMessage) => {
  if (msg.type === 'ready') {
    handleSelectionChange()
  } else if (msg.type === 'export-request') {
    handleExportRequest()
  }
}

figma.on('selectionchange', handleSelectionChange)
