// github.io 위에서 공식 페이지 코드가 가리키는 경로를 어디로 보낼지 정한다.
// LOCAL_ROUTES 에 있는 경로는 이 사이트(github.io)의 페이지로, 나머지는 aipro.ai 로 보낸다.
export const ORIGIN = 'https://www.aipro.ai';

/** 공식 경로 -> github.io 안의 폴더 (한국어 기준, 영어는 앞에 en/) */
export const LOCAL_ROUTES = {
  '/download': '',
  '/download/features': 'features/',
};

// 진입 스크립트가 docs/app/app.js 이므로 그 한 단계 위가 사이트 루트다 (로컬: /, github.io: /VistaLite/).
// 이 파일은 분할된 청크(app/chunks/)에 들어갈 수 있어 import.meta.url 대신 진입 스크립트 주소를 쓴다.
const entryScript = document.querySelector('script[type="module"][src$="app/app.js"]');
const SITE_ROOT = new URL('..', entryScript ? entryScript.src : new URL('app/app.js', document.baseURI)).pathname;

export function currentLocale() {
  return document.documentElement.lang === 'en' ? 'en' : 'ko';
}

/** 지금 페이지가 흉내 내는 공식 경로 (<html data-route>) */
export function currentRoute() {
  return document.documentElement.dataset.route || '/download';
}

function splitHref(href) {
  if (href && typeof href === 'object') {
    const query = href.query ? `?${new URLSearchParams(href.query)}` : '';
    const hash = href.hash ? (href.hash.startsWith('#') ? href.hash : `#${href.hash}`) : '';
    return `${href.pathname ?? ''}${query}${hash}`;
  }
  return href ?? '';
}

export function resolveHref(href, locale = currentLocale()) {
  const raw = splitHref(href);
  if (!raw.startsWith('/') || raw.startsWith('//')) return raw;
  const [, path, rest] = raw.match(/^([^?#]*)(.*)$/);
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path;
  if (clean in LOCAL_ROUTES) {
    // 같은 페이지 안 앵커는 그대로 둔다 (스크롤 이동)
    if (clean === currentRoute() && locale === currentLocale() && rest.startsWith('#')) return rest;
    return `${SITE_ROOT}${locale === 'en' ? 'en/' : ''}${LOCAL_ROUTES[clean]}${rest}`;
  }
  if (clean.startsWith('/api/')) return `${ORIGIN}${raw}`;
  const prefix = locale === 'en' ? '/en' : '';
  return `${ORIGIN}${prefix}${clean === '/' ? '' : clean}${rest}`;
}
