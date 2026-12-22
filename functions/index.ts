// Only a preview of "/" may be framed by the CMS; the public page is left as it is.
export async function onRequestGet({ request, env, next }: { request: Request; env: { ARECA_CMS_URL: string }; next: () => Promise<Response> }) {
  const response = await next()
  if (!new URL(request.url).searchParams.has('arecaPreview')) return response

  const headers = new Headers(response.headers)
  headers.delete('X-Frame-Options')
  headers.set('Content-Security-Policy', `frame-ancestors 'self' ${new URL(env.ARECA_CMS_URL).origin}`)
  headers.set('Cache-Control', 'no-store')
  headers.set('X-Robots-Tag', 'noindex, nofollow')
  return new Response(response.body, { status: response.status, headers })
}
