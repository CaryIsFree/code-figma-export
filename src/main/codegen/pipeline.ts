import type { IRNode } from '@shared/types'
import { traverseNode } from './traverser'
import { detectComponentRecursive } from './component-detector'
import { emitCompleteModule } from './jsx-emitter'

export interface CodeGenerationResult {
  code: string
  nodeCount: number
  componentsDetected: number
  warnings: string[]
}

export interface PipelineOptions {
  skipComponentDetection?: boolean
  emitFullModule?: boolean
}

export async function runCodegen(
  rootNode: SceneNode,
  options: PipelineOptions = {}
): Promise<CodeGenerationResult> {
  const startTime = Date.now()
  const warnings: string[] = []

  let irNode = traverseNode(rootNode)

  if (!irNode) {
    return {
      code: '// No valid Figma node found',
      nodeCount: 0,
      componentsDetected: 0,
      warnings: ['Root node is null or unsupported'],
    }
  }

  if (!options.skipComponentDetection) {
    irNode = detectComponentRecursive(irNode)
  }

  const nodeCount = countNodes(irNode)
  const componentsDetected = countComponents(irNode)

  const code = options.emitFullModule
    ? emitCompleteModule(irNode)
    : emitSnippet(irNode)

  const duration = Date.now() - startTime

  if (duration > 2000) {
    warnings.push(
      `Export took ${duration}ms (target: <2000ms for ${nodeCount} nodes)`
    )
  }

  if (nodeCount > 50 && duration > 2000) {
    warnings.push('Large selection (>50 nodes) may slow down export')
  }

  const hasAutoLayoutFrame = hasAutoLayout(irNode)
  if (!hasAutoLayoutFrame && nodeCount > 5) {
    warnings.push(
      'Selection contains no auto-layout frames. Output may not be optimal.'
    )
  }

  return {
    code,
    nodeCount,
    componentsDetected,
    warnings,
  }
}

function emitSnippet(node: IRNode): string {
  const { jsx } = require('./jsx-emitter')
  return jsx.emitComponentSnippet(node)
}

function countNodes(node: IRNode): number {
  let count = 1
  for (const child of node.children) {
    count += countNodes(child)
  }
  return count
}

function countComponents(node: IRNode): number {
  let count = node.componentMatch ? 1 : 0
  for (const child of node.children) {
    count += countComponents(child)
  }
  return count
}

function hasAutoLayout(node: IRNode): boolean {
  const isAutoLayout =
    node.layout.layoutMode === 'HORIZONTAL' ||
    node.layout.layoutMode === 'VERTICAL'

  return isAutoLayout || node.children.some(hasAutoLayout)
}

export async function runCodegenBatch(
  nodes: readonly SceneNode[],
  options: PipelineOptions = {}
): Promise<CodeGenerationResult[]> {
  return Promise.all(nodes.map((node) => runCodegen(node, options)))
}

export function validateSelection(nodes: readonly SceneNode[]): {
  valid: boolean
  error?: string
} {
  if (nodes.length === 0) {
    return {
      valid: false,
      error: 'No selection: Please select a frame to export',
    }
  }

  const invalidTypes = nodes.filter(
    (node) =>
      node.type !== 'FRAME' &&
      node.type !== 'COMPONENT' &&
      node.type !== 'INSTANCE' &&
      node.type !== 'GROUP'
  )

  if (invalidTypes.length > 0) {
    const names = invalidTypes.map((n) => n.name).join(', ')
    return {
      valid: false,
      error: `Invalid selection: ${names} (only frames, components, and groups are supported)`,
    }
  }

  return { valid: true }
}
