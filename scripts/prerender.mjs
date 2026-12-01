// Inject the server-rendered header + hero into dist/index.html (see src/entry-server.tsx).
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = path.join(root, 'dist', 'index.html')
const ssrEntry = pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href

const { render } = await import(ssrEntry)
const html = render()
const template = readFileSync(indexPath, 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('root container not found in dist/index.html')
writeFileSync(indexPath, template.replace('<div id="root"></div>', `<div id="root">${html}</div>`))
rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered header + hero into dist/index.html (${(html.length / 1024).toFixed(1)} KB)`)
