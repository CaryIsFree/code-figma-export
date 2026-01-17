import * as esbuild from 'esbuild'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isWatch = process.argv.includes('--watch')
const isProd = process.env.NODE_ENV === 'production'

const buildOptions = {
  entryPoints: [path.resolve(__dirname, '../src/main/index.ts')],
  bundle: true,
  outfile: path.resolve(__dirname, '../dist/main.js'),
  format: 'iife',
  target: ['es2020'],
  minify: isProd,
  sourcemap: !isProd,
  logLevel: 'info',
}

async function build() {
  if (isWatch) {
    const ctx = await esbuild.context(buildOptions)
    await ctx.watch()
    console.log('Watching for main thread changes...')
  } else {
    await esbuild.build(buildOptions)
    console.log('Main thread built successfully')
  }
}

build().catch((err) => {
  console.error(err)
  process.exit(1)
})
