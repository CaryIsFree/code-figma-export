import React from 'react'
import type {
  PluginMessage,
  SelectionInfo,
  ExportResult,
} from '@shared/messages'
import { usePlugin } from './hooks/usePlugin'
import { Header } from './components/Header'
import { SelectionPanel } from './components/SelectionPanel'
import { ExportButton } from './components/ExportButton'
import { CodePreview } from './components/CodePreview'

export function App(): React.JSX.Element {
  const [selection, setSelection] = React.useState<SelectionInfo | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [exportResult, setExportResult] = React.useState<ExportResult | null>(
    null
  )
  const [loading, setLoading] = React.useState(false)

  usePlugin((msg: PluginMessage) => {
    if (msg.type === 'selection-changed') {
      setSelection(msg.payload)
      setError(null)
      setExportResult(null)
    } else if (msg.type === 'export-complete') {
      setExportResult(msg.payload)
      setLoading(false)
    } else if (msg.type === 'error') {
      setError(msg.payload.message)
      setLoading(false)
    }
  })

  const handleExport = React.useCallback(() => {
    if (!selection) return

    setLoading(true)
    setError(null)
    setExportResult(null)

    window.parent.postMessage(
      { pluginMessage: { type: 'export-request' } },
      '*'
    )
  }, [selection])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
      }}
    >
      <Header error={error} />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <SelectionPanel selection={selection} />

        {selection && (
          <div style={{ padding: '12px', borderTop: '1px solid #e2e8f0' }}>
            <ExportButton
              onExport={handleExport}
              disabled={loading}
              loading={loading}
            />
          </div>
        )}

        {exportResult && (
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <CodePreview
              code={exportResult.code}
              warnings={exportResult.warnings}
            />
          </div>
        )}

        {!exportResult && selection && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <div
              style={{
                textAlign: 'center',
                color: '#64748b',
                fontSize: '14px',
              }}
            >
              <div style={{ marginBottom: '8px' }}>{selection.name}</div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                {selection.width} × {selection.height}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
