/**
 * Build-time pre-render into dist/index.html (scripts/prerender.mjs).
 * Only the header + hero (and the below-the-fold placeholder) are emitted; the client hydrates them,
 * keeping the already-painted hero image, then mounts the lazy below-the-fold chunk when idle.
 */
import { renderToString } from 'react-dom/server'
import App from '@/App'

export function render() {
  return renderToString(<App />)
}
