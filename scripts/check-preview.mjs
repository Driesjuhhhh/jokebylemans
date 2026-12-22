// Self-check of the two preview functions: node scripts/check-preview.mjs
import assert from 'node:assert/strict'
import { onRequestGet as page } from '../functions/index.ts'
import { onRequestGet as health } from '../functions/api/health.ts'
import { onRequestGet as api } from '../functions/api/preview.ts'

const env = { ARECA_CMS_URL: 'https://cms.example.com' }
const next = async () => new Response('ok', { headers: { 'X-Frame-Options': 'DENY' } })

const plain = await page({ request: new Request('https://site.test/'), env, next })
assert.equal(plain.headers.get('Content-Security-Policy'), null)

const preview = await page({ request: new Request('https://site.test/?arecaPreview=t'), env, next })
assert.equal(preview.headers.get('Content-Security-Policy'), "frame-ancestors 'self' https://cms.example.com")
assert.equal(preview.headers.get('X-Frame-Options'), null)

assert.equal((await api({ request: new Request('https://site.test/api/preview'), env })).status, 401)
assert.equal(health({ env: {} }).status, 503)
assert.deepEqual(await health({ env: { ARECA_SNAPSHOT_ID: 'p1' } }).json(), { ok: true, publicationId: 'p1' })
console.log('preview functions ok')
