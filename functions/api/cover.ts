export const onRequestGet = async (context: { request: Request }) => {
  const url = new URL(context.request.url);
  const id = (url.searchParams.get('id') || '').replace(/[^a-zA-Z0-9_-]/g, '');

  if (!id) {
    return new Response('Missing cover id', { status: 400 });
  }

  const upstreamUrl = `https://images.igdb.com/igdb/image/upload/t_cover_big/${id}.jpg`;
  const upstream = await fetch(upstreamUrl);

  if (!upstream.ok) {
    return new Response('Cover not found', { status: 404 });
  }

  const headers = new Headers(upstream.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Cache-Control', 'public, max-age=2592000, immutable');

  return new Response(upstream.body, {
    status: 200,
    headers,
  });
};
