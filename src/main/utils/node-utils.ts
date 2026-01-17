export function isVisible(node: SceneNode): boolean {
  return node.visible !== false
}

export function isFrame(node: SceneNode): node is FrameNode {
  return node.type === 'FRAME'
}

export function isComponent(node: SceneNode): node is ComponentNode {
  return node.type === 'COMPONENT'
}

export function isInstance(node: SceneNode): node is InstanceNode {
  return node.type === 'INSTANCE'
}

export function sanitizeName(name: string): string {
  return (
    name
      .replace(/[^a-zA-Z0-9]/g, '_')
      .replace(/^(\d)/, '_$1')
      .replace(/_{2,}/g, '_')
      .trim() || 'unnamed'
  )
}
