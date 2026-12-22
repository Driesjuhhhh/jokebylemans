// The browser cannot call the CMS itself (no CORS), so the draft goes through here.
export async function onRequestGet({ request, env }: { request: Request; env: { ARECA_CMS_URL: string } }) {
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
  const token = new URL(request.url).searchParams.get('token')
  if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401, headers })

  const cms = new URL(env.ARECA_CMS_URL).origin
  const draft = await fetch(`${cms}/api/sites/preview?token=${encodeURIComponent(token)}`)
  if (!draft.ok) return Response.json({ error: 'Preview unavailable' }, { status: draft.status, headers })

  return Response.json({ cmsOrigin: cms, result: await draft.json() }, { headers })
}
