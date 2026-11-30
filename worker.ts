export interface Env {
  TWITCH_CLIENT_ID: string;
  TWITCH_CLIENT_SECRET: string;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(env: Env): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.token;
  }
  if (!env.TWITCH_CLIENT_ID || !env.TWITCH_CLIENT_SECRET) {
    throw new Error('Missing TWITCH_CLIENT_ID or TWITCH_CLIENT_SECRET environment variables');
  }
  const url = new URL('https://id.twitch.tv/oauth2/token');
  url.searchParams.set('client_id', env.TWITCH_CLIENT_ID);
  url.searchParams.set('client_secret', env.TWITCH_CLIENT_SECRET);
  url.searchParams.set('grant_type', 'client_credentials');

  const res = await fetch(url.toString(), { method: 'POST' });
  if (!res.ok) {
    throw new Error(`Twitch OAuth error: ${res.status}`);
  }
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return cachedToken.token;
}

const RELEASE_CATEGORY_LABELS: Record<number, string> = {
  0: 'Original Release',
  1: 'DLC / Add-on',
  2: 'Expansion',
  4: 'Standalone Expansion',
  8: 'Remake',
  9: 'Remaster',
  10: 'Expanded Edition',
  11: 'Port',
};

async function handleGames(request: Request, env: Env): Promise<Response> {
  try {
    const url = new URL(request.url);
    const year = Number(url.searchParams.get('year') || '1998');
    const platformsParam = url.searchParams.get('platforms') || '';
    const search = (url.searchParams.get('q') || '').trim().replace(/"/g, '');
    const page = Math.max(0, Number(url.searchParams.get('page') || '0'));
    const limit = Math.min(120, Math.max(12, Number(url.searchParams.get('limit') || '60')));

    const startUnix = Math.floor(Date.UTC(year, 0, 1, 0, 0, 0) / 1000);
    const endUnix = Math.floor(Date.UTC(year, 11, 31, 23, 59, 59) / 1000);

    const token = await getAccessToken(env);

    const filters: string[] = [
      `date >= ${startUnix}`,
      `date <= ${endUnix}`,
      `game.version_parent = null`,
      `game.cover != null`,
    ];

    if (platformsParam && platformsParam !== 'ALL') {
      const cleanIds = platformsParam
        .split(',')
        .map((n) => Number(n.trim()))
        .filter((n) => Number.isInteger(n) && n > 0);
      if (cleanIds.length > 0) {
        filters.push(`platform = (${cleanIds.join(',')})`);
      }
    }

    if (search.length >= 2) {
      filters.push(`game.name ~ *"${search}"*`);
    }

    const apicalypseBody = `
      fields
        id,
        date,
        y,
        platform.id,
        platform.name,
        platform.abbreviation,
        game.id,
        game.name,
        game.category,
        game.first_release_date,
        game.total_rating,
        game.total_rating_count,
        game.cover.image_id,
        game.genres.name,
        game.involved_companies.developer,
        game.involved_companies.company.name;
      where ${filters.join(' & ')};
      sort game.total_rating_count desc;
      limit ${limit};
      offset ${page * limit};
    `;

    const igdbRes = await fetch('https://api.igdb.com/v4/release_dates', {
      method: 'POST',
      headers: {
        'Client-ID': env.TWITCH_CLIENT_ID,
        Authorization: `Bearer ${token}`,
        'Content-Type': 'text/plain',
      },
      body: apicalypseBody,
    });

    if (!igdbRes.ok) {
      const errTxt = await igdbRes.text();
      return new Response(JSON.stringify({ error: errTxt }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const rawReleases = (await igdbRes.json()) as any[];
    const groupedByGameInYear = new Map<number, any>();

    for (const rel of rawReleases) {
      if (!rel.game || !rel.game.id) continue;
      const g = rel.game;
      const platName = rel.platform?.abbreviation || rel.platform?.name || 'Unknown';
      const firstRelYear = g.first_release_date
        ? new Date(g.first_release_date * 1000).getUTCFullYear()
        : year;

      const isReReleaseOrPort =
        year > firstRelYear || [8, 9, 10, 11].includes(g.category ?? 0);

      const devCompany =
        (g.involved_companies || []).find((ic: any) => ic.developer)?.company?.name ||
        g.involved_companies?.[0]?.company?.name ||
        'Independent Studio';

      const genres = (g.genres || []).map((gn: any) => gn.name);
      const coverId = g.cover?.image_id || '';

      if (!groupedByGameInYear.has(g.id)) {
        groupedByGameInYear.set(g.id, {
          uid: `${year}-${g.id}`,
          gameId: g.id,
          year,
          firstReleaseYear: firstRelYear,
          title: g.name,
          platforms: [platName],
          genres: genres.length ? genres : ['Action'],
          studio: devCompany,
          coverId,
          coverUrl: coverId
            ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${coverId}.jpg`
            : '',
          rating: g.total_rating ? Math.round(g.total_rating) : null,
          ratingCount: g.total_rating_count || 0,
          isReRelease: isReReleaseOrPort,
          releaseTypeLabel: isReReleaseOrPort
            ? g.category && RELEASE_CATEGORY_LABELS[g.category] && g.category !== 0
              ? RELEASE_CATEGORY_LABELS[g.category]
              : `Port / Re-release (orig. ${firstRelYear})`
            : 'Original Release',
        });
      } else {
        const existing = groupedByGameInYear.get(g.id);
        if (!existing.platforms.includes(platName)) {
          existing.platforms.push(platName);
        }
      }
    }

    const items = Array.from(groupedByGameInYear.values());

    return new Response(
      JSON.stringify({
        year,
        page,
        hasMore: rawReleases.length === limit,
        items,
      }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=86400',
        },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

async function handleCover(request: Request): Promise<Response> {
  const url = new URL(request.url);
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
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/games') {
      if (request.method !== 'GET') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      return handleGames(request, env);
    }

    if (url.pathname === '/api/cover') {
      if (request.method !== 'GET') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      return handleCover(request);
    }

    if (url.pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ error: 'Not Found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
