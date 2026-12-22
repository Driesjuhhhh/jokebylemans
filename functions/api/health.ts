// Areca's Go live waits until this reports the release it deployed. Pages binds
// variables per deployment, so the previous deployment keeps reporting its own ID.
export function onRequestGet({ env }: { env: { ARECA_SNAPSHOT_ID?: string } }) {
  const publicationId = env.ARECA_SNAPSHOT_ID
  const headers = { 'Cache-Control': 'no-store' }
  return publicationId
    ? Response.json({ ok: true, publicationId }, { headers })
    : Response.json({ ok: false }, { status: 503, headers })
}
