import React from 'react'
import type { SelectionInfo } from '@shared/messages'

interface HeaderProps {
  error: string | null
}

export function Header({ error }: HeaderProps): React.JSX.Element {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
      <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>FigmaExport</h1>
      {error && (
        <span style={{ padding: '8px 16px', fontSize: '14px', color: '#dc2626', backgroundColor: '#fef2f2', borderRadius: '8px' }}>
          {error}
        </span>
      )}
    </div>
  )
}
