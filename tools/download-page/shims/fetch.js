// 공식 페이지가 브라우저에서 부르는 /api/* 를 빌드 때 받아 둔 응답으로 돌려준다.
// aipro.ai API는 다른 도메인 호출(CORS)을 허용하지 않으므로 github.io에서는 직접 부를 수 없다.
export function installFetchShim(snapshot) {
  const realFetch = window.fetch.bind(window);
  const json = (body, status = 200) =>
    Promise.resolve(new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));

  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const parsed = new URL(url, window.location.href);
    const sameSite = parsed.origin === window.location.origin || parsed.origin === 'https://www.aipro.ai';
    if (!sameSite || !parsed.pathname.includes('/api/')) return realFetch(input, init);

    const path = parsed.pathname.slice(parsed.pathname.indexOf('/api/'));
    if (path === '/api/auth/me') return json({ user: null }, 401);
    if (path === '/api/pricing/starting') return json({ price: snapshot.startingPrice ?? null });
    if (path === '/api/pricing') return snapshot.pricing ? json(snapshot.pricing) : json({ error: 'unavailable' }, 503);
    return json({ error: 'not available on this mirror' }, 404);
  };
}
