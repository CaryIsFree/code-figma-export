import type { IRNode } from '@shared/types'
import { mapToTailwind } from './tailwind-mapper'

interface EmitterConfig {
  componentImports: boolean
  useClientDirective: boolean
}

export interface CodeOutput {
  code: string
  imports: string[]
}

const DEFAULT_CONFIG: EmitterConfig = {
  componentImports: true,
  useClientDirective: true,
}

export function emitJSX(node: IRNode, config = DEFAULT_CONFIG): CodeOutput {
  const imports = new Set<string>()
  const code = emitNode(node, imports, config)

  return {
    code,
    imports: Array.from(imports),
  }
}

function emitNode(
  node: IRNode,
  imports: Set<string>,
  config: EmitterConfig
): string {
  if (node.componentMatch) {
    return emitComponentNode(node, imports, config)
  }

  if (node.type === 'text') {
    return emitTextNode(node)
  }

  return emitElementNode(node, imports, config)
}

function emitComponentNode(
  node: IRNode,
  imports: Set<string>,
  config: EmitterConfig
): string {
  const match = node.componentMatch!
  const { classes, inlineStyles } = mapToTailwind(node)
  const className = classes.join(' ')

  const importPath = `@/components/ui/${match.component.toLowerCase()}`
  imports.add(`import { ${match.component} } from "${importPath}"`)

  const props: string[] = []

  if (className) {
    props.push(`className="${className}"`)
  }

  for (const [key, value] of Object.entries(match.props)) {
    if (key === 'children') continue
    props.push(`${key}={${JSON.stringify(value)}}`)
  }

  const children = node.children
    .map((child) => emitNode(child, imports, config))
    .join('')

  if (children) {
    return `<${match.component} ${props.join(' ')}>${children}</${match.component}>`
  }

  return `<${match.component} ${props.join(' ')} />`
}

function emitTextNode(node: IRNode): string {
  const text = node.styles.get('characters') as string
  return text
}

function emitElementNode(
  node: IRNode,
  imports: Set<string>,
  config: EmitterConfig
): string {
  const { classes, inlineStyles } = mapToTailwind(node)
  const className = classes.join(' ')

  const tag = inferTag(node)

  const props: string[] = []

  if (className) {
    props.push(`className="${className}"`)
  }

  for (const [key, value] of Object.entries(inlineStyles)) {
    props.push(`style={{ ${key}: '${value}' }}`)
  }

  const children = node.children
    .map((child) => emitNode(child, imports, config))
    .join('')

  if (children) {
    return `<${tag} ${props.join(' ')}>${children}</${tag}>`
  }

  return `<${tag} ${props.join(' ')} />`
}

function inferTag(node: IRNode): string {
  const name = node.name.toLowerCase()

  if (name.includes('button')) return 'button'
  if (name.includes('link')) return 'a'
  if (name.includes('image') || name.includes('icon')) return 'img'
  if (name.includes('list')) return 'ul'
  if (name.includes('item')) return 'li'

  return 'div'
}

export function emitCompleteModule(node: IRNode): string {
  const { code, imports } = emitJSX(node)

  const header = imports.length > 0 ? imports.join('\n') + '\n\n' : ''
  const useClient = 'use client'

  return `${header}${useClient}\n\nexport default function ExportedComponent() {\n  return (\n    ${code}\n  )\n}`
}

export function emitComponentSnippet(node: IRNode): string {
  const { code } = emitJSX(node)
  return code
}
