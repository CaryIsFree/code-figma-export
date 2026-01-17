import type { PluginMessage } from '@shared/messages'
import { useEffect } from 'react'

export function usePlugin(callback: (msg: PluginMessage) => void): void {
  useEffect(() => {
    function handleMessage(event: MessageEvent<PluginMessage>): void {
      callback(event.data)
    }

    window.addEventListener('message', handleMessage)

    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [callback])
}

export function postMessage(message: PluginMessage): void {
  parent.postMessage(message, '*')
}
