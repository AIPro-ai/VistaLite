// aipro.ai 다운로드 페이지(/download)를 공식 웹 코드(2024AIProWeb) 그대로 번들해
// GitHub Pages(docs/)용 정적 페이지로 내보낸다.
//
//   AIPRO_WEB=C:/2024AIProWeb/frontend npm run build
//
// - 화면 코드는 공식 컴포넌트를 그대로 쓴다. Next 전용 모듈만 shims/ 로 바꿔 끼운다.
// - 서버가 그리던 값(FAQ 목록)과 브라우저가 부르던 가격 API 응답은
//   빌드할 때 aipro.ai에서 받아 스냅숏으로 넣는다. 다시 빌드하면 최신 값으로 바뀐다.
// - 영상·이미지는 저장소에 복사하지 않고 aipro.ai 원본 주소(ASSET_BASE)에서 불러온다.
// - 번들에 들어가는 환경 변수는 아래 PUBLIC_ENV 뿐이다. .env 파일은 읽지 않는다.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(process.env.AIPRO_WEB ?? 'C:/2024AIProWeb/frontend');
const SRC = path.join(WEB, 'src');
const ASSET_BASE = process.env.ASSET_BASE ?? 'https://www.aipro.ai';
const SITE_URL = 'https://aipro-ai.github.io/VistaLite';
const DOCS = path.resolve(here, '../../docs');
const OUT = path.join(DOCS, 'app');
const TMP = path.join(here, '.build');
const shim = (name) => path.join(here, 'shims', name);

const PUBLIC_ENV = {
  NODE_ENV: 'production',
  NEXT_PUBLIC_APP_URL: ASSET_BASE,
  NEXT_PUBLIC_USE_CDN: 'false',
};

if (!existsSync(SRC)) throw new Error(`공식 웹 코드를 찾을 수 없습니다: ${SRC} (AIPRO_WEB 환경 변수로 지정)`);
const webRequire = createRequire(path.join(WEB, 'package.json'));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

// 1) 스냅숏: 공식 페이지와 공개 API에서 서버 값 받기
async function getText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'vistalite-docs-build' } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}
async function getJson(url) {
  try {
    return JSON.parse(await getText(url));
  } catch (error) {
    console.warn(`[snapshot] ${url}: ${error.message}`);
    return null;
  }
}
const stripTags = (html) =>
  html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

const read = (locale, ns) => JSON.parse(readFileSync(path.join(WEB, 'messages', locale, `${ns}.json`), 'utf8'));
const NAMESPACES = ['common', 'navigation', 'download', 'products', 'account', 'company'];

for (const locale of ['ko', 'en']) {
  const pageUrl = `${ASSET_BASE}${locale === 'en' ? '/en' : ''}/download`;
  const html = await getText(pageUrl);
  const faqQuestions = [...html.matchAll(/href="(?:\/en)?\/download\/faq#faq-([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map((m) => ({ id: m[1], q: stripTags(m[2]).replace(/\s+/g, ' ') }))
    .filter((f, i, all) => f.q && all.findIndex((g) => g.id === f.id) === i);

  // 가격은 접속 국가 통화로 나온다. 빌드 PC가 한국이라 한국어판에만 넣고, 영문판은 가격 줄을 숨긴다
  const startingPrice = locale === 'ko' ? ((await getJson(`${ASSET_BASE}/api/pricing/starting?locale=ko`))?.price ?? null) : null;
  const pricing = locale === 'ko' ? await getJson(`${ASSET_BASE}/api/pricing`) : null;

  const messages = Object.fromEntries(NAMESPACES.map((ns) => [ns, read(locale, ns)]));
  const data = {
    messages,
    // 버전·용량은 넣지 않는다 — 설치 파일은 /api/download가 늘 최신을 주지만, 화면 글자는 다시 빌드해야 바뀌어
    // 실제 파일과 어긋날 수 있다. 공식 컴포넌트는 값이 없으면 그 항목을 표시하지 않는다
    build: { url: `${ASSET_BASE}/api/download?locale=${locale}`, size: null, version: null },
    faqQuestions,
    startingPrice,
    pricing,
  };
  writeFileSync(path.join(TMP, `data.${locale}.json`), JSON.stringify(data));
  console.log(`[snapshot] ${locale}: FAQ ${faqQuestions.length} · price ${startingPrice ? JSON.stringify(startingPrice) : '-'}`);
}

// 2) JS 번들
const ASSET_DIRS = ['dashboard', 'certifications', 'images', 'icons', 'products', 'solutions', 'industries', 'videos', 'og', 'download', 'company', 'events', 'Partners_and_Clients'];
const assetPattern = new RegExp(
  `(['"\`(])/((?:${ASSET_DIRS.join('|')})/[^'"\`)\\s]*\\.(?:svg|png|webp|jpe?g|gif|mp4|webm|pdf)|[\\w-]+-logo(?:-dark)?\\.svg|logo(?:-dark)?\\.svg|favicon\\.svg|grid\\.svg|person-standing\\.png)`,
  'g',
);

// github.io 사본은 VistaLite 다운로드만 다룬다. 공식 코드는 고치지 않고 번들할 때만 아래를 덜어 낸다.
// 대상 개수(count)가 맞지 않으면 빌드를 멈춘다 — 공식 코드가 바뀌어 조용히 다시 나타나는 일을 막는다.
const contactLink = /\s*<Link\s+ref=\{inquiryRef\}\s+href="\/contact"[\s\S]*?<\/Link>/g;
const PATCHES = [
  { file: 'components/layout/header/Header.tsx', why: '로그인 메뉴 제거', find: /\s*<AccountMenu [^>]*\/>/g, replace: '', count: 3 },
  { file: 'components/layout/header/Header.tsx', why: '문의하기 버튼 제거', find: contactLink, replace: '', count: 3 },
  {
    file: 'components/layout/header/Header.tsx',
    why: '메뉴를 가운데에서 오른쪽(언어 전환 왼쪽)으로 옮기기',
    find: /(<MainNav [^>]*\/>)([\s\S]*?)(<LanguageSwitcher )/g,
    replace: '$2$1\n          $3',
    count: 3,
  },
  {
    file: 'components/layout/footer/Footer.tsx',
    why: '푸터 아래쪽(회사 정보 · 저작권 · 약관 링크) 제거',
    find: /\s*<div className="mt-8 pt-8 border-t border-border">[\s\S]*?<\/CookieSettingsButton>\s*<\/div>\s*<\/div>\s*<\/div>/g,
    replace: '',
    count: 1,
  },
  { file: 'components/layout/header/MobileNav.tsx', why: '모바일 메뉴의 문의하기 버튼 제거', find: contactLink, replace: '', count: 1 },
  {
    file: 'lib/navigation.ts',
    why: '메뉴를 VistaLite 다운로드 하위 항목(무료 다운로드·상세 기능 소개·FAQ)만 펼쳐 남기기',
    find: /export function getNavigationConfig\(/g,
    replace: `export function getNavigationConfig(locale: string, user?: { email?: string | null } | null): NavigationConfig {
  const group = officialGetNavigationConfig(locale, user).mainNav.find((g) => g.brand === 'vistalite');
  // 플랜은 무료 다운로드 페이지에 이미 나오므로 '플랜 확인'(/plans)은 뺀다
  const items = (group?.items ?? []).filter((item) => item.href !== '/plans');
  return { mainNav: items.map(({ title, titleEn, href }) => ({ title, titleEn, href })) as NavigationConfig['mainNav'] };
}

function officialGetNavigationConfig(`,
    count: 1,
  },
];
const applied = new Set();

const plugin = {
  name: 'aipro-web',
  setup(build) {
    const map = {
      'next-intl': 'next-intl.js',
      'next/dynamic': 'next-dynamic.js',
      'next/image': 'next-image.js',
      'next/link': 'next-link.js',
      'next/navigation': 'next-navigation.js',
      '@/i18n/navigation': 'i18n-navigation.js',
    };
    build.onResolve({ filter: /^(next-intl|next\/(dynamic|image|link|navigation)|@\/i18n\/navigation)$/ }, (args) => ({ path: shim(map[args.path]) }));
    build.onResolve({ filter: /^@\// }, (args) =>
      build.resolve(`./${args.path.slice(2)}`, { resolveDir: SRC, kind: args.kind, importer: args.importer }),
    );
    // 공식 사이트 기준 절대 경로(/dashboard/... 등)를 aipro.ai 주소로 바꾸고, PATCHES의 부분 수정을 적용한다
    build.onLoad({ filter: /\.(tsx?|jsx?)$/ }, (args) => {
      if (!args.path.startsWith(SRC)) return undefined;
      let text = readFileSync(args.path, 'utf8').replace(assetPattern, `$1${ASSET_BASE}/$2`);
      const rel = path.relative(SRC, args.path).replaceAll('\\', '/');
      for (const patch of PATCHES.filter((p) => p.file === rel)) {
        const count = (text.match(patch.find) ?? []).length;
        if (count !== patch.count) {
          throw new Error(`[patch] ${rel}: "${patch.why}" 대상이 ${patch.count}곳이어야 하는데 ${count}곳입니다. 공식 코드가 바뀌었는지 확인하세요.`);
        }
        text = text.replace(patch.find, patch.replace);
        applied.add(patch);
      }
      return { contents: text, loader: path.extname(args.path).slice(1), resolveDir: path.dirname(args.path) };
    });
  },
};

const result = await esbuild.build({
  entryPoints: { app: path.join(here, 'entry.tsx') },
  bundle: true,
  splitting: true,
  format: 'esm',
  outdir: OUT,
  minify: true,
  target: ['es2020'],
  jsx: 'automatic',
  nodePaths: [path.join(WEB, 'node_modules')],
  define: {
    'process.env': JSON.stringify(PUBLIC_ENV),
    'process.env.NODE_ENV': '"production"',
  },
  loader: { '.svg': 'file', '.png': 'file', '.webp': 'file', '.woff2': 'file' },
  assetNames: 'assets/[name]-[hash]',
  chunkNames: 'chunks/[name]-[hash]',
  plugins: [plugin],
  metafile: true,
  logLevel: 'warning',
});

const missed = PATCHES.filter((p) => !applied.has(p));
if (missed.length) throw new Error(`[patch] 적용되지 않은 수정: ${missed.map((p) => `${p.file} (${p.why})`).join(', ')}`);

// 3) Tailwind: 공식 globals.css 를 그대로 쓰되 스캔 범위는 번들에 들어간 코드로 좁힌다
const postcss = webRequire('postcss');
const tailwind = webRequire('@tailwindcss/postcss');
const globals = readFileSync(path.join(SRC, 'app', 'globals.css'), 'utf8');
const sources = Object.keys(result.metafile.inputs)
  .map((p) => path.resolve(here, p))
  .filter((p) => p.startsWith(SRC))
  .map((p) => `@source "${p.replaceAll('\\', '/')}";`);
const css = globals
  .replace('@import "tailwindcss";', `@import "tailwindcss" source(none);\n${sources.join('\n')}`)
  .replace(/@plugin "@tailwindcss\/typography";\n?/, '');
const compiled = await postcss([tailwind({ base: WEB })]).process(css, { from: path.join(SRC, 'app', '__mirror.css') });
writeFileSync(path.join(OUT, 'tailwind.css'), compiled.css.replace(assetPattern, `$1${ASSET_BASE}/$2`));

// 4) 페이지: 검색 원본은 aipro.ai(canonical). 이 페이지들은 GitHub 방문자용 사본이다
const ROUTES = [
  { route: '/download', dir: '', meta: (m) => m.download.meta },
  { route: '/download/features', dir: 'features/', meta: (m) => m.download.features.meta },
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const locale of ['ko', 'en']) {
  const messages = { download: read(locale, 'download') };
  for (const { route, dir, meta } of ROUTES) {
    const rel = `${locale === 'en' ? 'en/' : ''}${dir}`;
    const up = '../'.repeat(rel.split('/').filter(Boolean).length);
    const official = (loc) => `${ASSET_BASE}${loc === 'en' ? '/en' : ''}${route}`;
    const { title: rawTitle, description } = meta(messages);
    const title = `${rawTitle} | AIPro`;
    const page = `<!DOCTYPE html>
<html lang="${locale}" data-route="${route}" style="color-scheme: light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <!-- 이 파일은 tools/download-page 가 만든다. 직접 고치지 말 것 -->
  <!-- 검색 원본은 aipro.ai 공식 페이지다. 이 페이지는 GitHub 방문자용 사본이므로 검색 점수를 공식 페이지로 모은다 -->
  <link rel="canonical" href="${official(locale)}">
  <link rel="alternate" hreflang="ko" href="${official('ko')}">
  <link rel="alternate" hreflang="en" href="${official('en')}">
  <link rel="alternate" hreflang="x-default" href="${official('ko')}">
  <link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="VistaLite">
  <meta property="og:locale" content="${locale === 'en' ? 'en_US' : 'ko_KR'}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${official(locale)}">
  <meta property="og:image" content="${SITE_URL}/assets/og-${locale}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400..900&amp;display=swap">
  <link rel="stylesheet" href="${up}app/tailwind.css">
  ${existsSync(path.join(OUT, 'app.css')) ? `<link rel="stylesheet" href="${up}app/app.css">` : ''}
  <link rel="modulepreload" href="${up}app/app.js">
  <style>body{font-family:"Noto Sans KR","NotoSansKR Fallback",sans-serif}</style>
</head>
<body class="font-medium">
  <div id="root"></div>
  <noscript><p style="padding:24px;text-align:center"><a href="${official(locale)}">${locale === 'en' ? 'Open this page on aipro.ai' : 'aipro.ai에서 이 페이지 보기'}</a></p></noscript>
  <script type="module" src="${up}app/app.js"></script>
</body>
</html>
`;
    const file = path.join(DOCS, rel, 'index.html');
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, page);
  }
}

const files = Object.keys(result.metafile.outputs);
console.log(`built ${files.length} files -> docs/app + ${ROUTES.length * 2} pages`);
