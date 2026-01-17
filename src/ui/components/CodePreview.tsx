import React from 'react'

interface CodePreviewProps {
  code: string | null
  warnings: string[]
}

export function CodePreview({
  code,
  warnings,
}: CodePreviewProps): React.JSX.Element {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = React.useCallback(() => {
    if (!code) return

    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [code])

  if (!code) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8fafc',
          color: '#64748b',
          fontSize: '14px',
        }}
      >
        Select a frame in Figma to export code
      </div>
    )
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
      }}
    >
      {warnings.length > 0 && (
        <div
          style={{
            padding: '12px',
            backgroundColor: '#fef3c7',
            border: '1px solid #fde68a',
            color: '#92400e',
            fontSize: '12px',
            lineHeight: '1.5',
          }}
        >
          <strong>Warnings:</strong>
          <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
            {warnings.map((warning, i) => (
              <li key={i}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            backgroundColor: '#f1f5f9',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 500, color: '#475569' }}>
            Generated Code
          </span>
          <button
            onClick={handleCopy}
            style={{
              padding: '4px 12px',
              backgroundColor: copied ? '#22c55e' : '#0ea5e9',
              color: '#ffffff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              transition: 'background-color 150ms ease-in-out',
            }}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <pre
          style={{
            flex: 1,
            margin: 0,
            padding: '16px',
            backgroundColor: '#1e293b',
            color: '#e2e8f0',
            fontSize: '12px',
            fontFamily: "'Menlo', 'Monaco', 'Courier New', monospace",
            lineHeight: '1.5',
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
          }}
        >
          {code}
        </pre>
      </div>
    </div>
  )
}
