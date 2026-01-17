import React from 'react'

interface ExportButtonProps {
  onExport: () => void
  disabled?: boolean
  loading?: boolean
}

export function ExportButton({
  onExport,
  disabled,
  loading,
}: ExportButtonProps): React.JSX.Element {
  return (
    <button
      onClick={onExport}
      disabled={disabled || loading}
      style={{
        padding: '8px 16px',
        backgroundColor: loading ? '#94a3b8' : '#0f172a',
        color: '#ffffff',
        border: 'none',
        borderRadius: '6px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: '14px',
        fontWeight: 500,
        opacity: disabled ? 0.5 : 1,
        transition: 'background-color 150ms ease-in-out',
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.backgroundColor = '#1e293b'
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.backgroundColor = '#0f172a'
        }
      }}
    >
      {loading ? 'Exporting...' : 'Export to Code'}
    </button>
  )
}
