import { copyFileSync, mkdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const manifestSrc = path.resolve(__dirname, '../manifest.json')
const manifestDest = path.resolve(distDir, 'manifest.json')

if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true })
}

copyFileSync(manifestSrc, manifestDest)
console.log('Copied manifest.json to dist/')
