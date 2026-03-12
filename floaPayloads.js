
export async function onRequestOptions(context) {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    }
  });
}

export async function onRequestPost({ env, request }) {
  const BACKEND = env.BACKEND_URL; // configurar en Settings > Environment Variables
  if (!BACKEND) {
    return new Response(JSON.stringify({ error: 'BACKEND_URL no configurado' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
  try {
    const upstream = new URL('/api/start-payment', BACKEND).toString();
    const res = await fetch(upstream, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: await request.text() });
    const body = await res.text();
    return new Response(body, { status: res.status, headers: { 'Content-Type': res.headers.get('content-type') || 'application/json', 'Access-Control-Allow-Origin': '*' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Bad Gateway', detail: String(e && e.message || e) }), { status: 502, headers: { 'Content-Type': 'application/json' } });
  }
}
