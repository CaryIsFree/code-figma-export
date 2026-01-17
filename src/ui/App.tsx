import React from 'react'
import type { PluginMessage, SelectionInfo } from '@shared/messages'
import { usePlugin } from './hooks/usePlugin'
import { Header } from './components/Header'
import { SelectionPanel } from './components/SelectionPanel'

export function App(): React.JSX.Element {
  const [selection, setSelection] = React.useState<SelectionInfo | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  usePlugin((msg: PluginMessage) => {
    if (msg.type === 'selection-changed') {
      setSelection(msg.payload)
      setError(null)
    } else if (msg.type === 'error') {
      setError(msg.payload.message)
    }
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#ffffff' }}>
      <Header error={error} />
      <SelectionPanel selection={selection} />
    </div>
  )
}
