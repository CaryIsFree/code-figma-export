import React from 'react'
import type { SelectionInfo } from '@shared/messages'

interface SelectionPanelProps {
  selection: SelectionInfo | null
}

export function SelectionPanel({ selection }: SelectionPanelProps): React.JSX.Element {
  if (!selection) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center">
        <svg
          className="w-12 h-12 mb-3 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm text-gray-500">No selection</p>
        <p className="text-xs text-gray-400 mt-1">
          Select a frame to view details
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 p-4 overflow-y-auto">
      <h2 className="text-sm font-medium text-gray-700 mb-3">Selection Details</h2>
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 space-y-3">
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Name
          </label>
          <p className="text-sm text-gray-900 mt-1">{selection.name}</p>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Type
          </label>
          <p className="text-sm text-gray-900 mt-1">{selection.type}</p>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Dimensions
          </label>
          <p className="text-sm text-gray-900 mt-1">
            {Math.round(selection.width)} × {Math.round(selection.height)}
          </p>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            ID
          </label>
          <p className="text-xs text-gray-400 mt-1 break-all">{selection.id}</p>
        </div>
      </div>
    </div>
  )
}
