export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': '*'
      }
    });
  }

  const url = new URL(req.url);
  const target = 'https://supabase.co' + url.search;

  const headers = new Headers();
  ['apikey', 'authorization', 'content-type', 'prefer'].forEach(h => {
    if (req.headers.has(h)) headers.set(h, req.headers.get(h));
  });

  const res = await fetch(target, {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : req.body
  });

  const outHeaders = new Headers(res.headers);
  outHeaders.set('Access-Control-Allow-Origin', '*');
  return new Response(res.body, { status: res.status, headers: outHeaders });
}
