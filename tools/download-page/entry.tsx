// aipro.ai 의 VistaLite 페이지(/download, /download/features)를 공식 코드 그대로 띄운다.
// 레이아웃(app/[locale]/layout.tsx)의 Header · main · Footer 구성을 따르고,
// 서버에서 받던 값(릴리스 정보 · FAQ 목록 · 가격)은 build.mjs가 빌드 때 받아 둔 스냅숏을 쓴다.
import { lazy, Suspense, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { IntlProvider } from 'use-intl';
import { Header } from '@/components/layout/header/Header';
import { Footer } from '@/components/layout/footer/Footer';
import { installFetchShim } from './shims/fetch.js';
import { currentLocale, currentRoute } from './shims/site.js';

type PageData = {
  messages: Record<string, unknown>;
  build: { url: string | null; size: string | null; version: string | null };
  faqQuestions: Array<{ id: string; q: string }>;
  startingPrice: unknown;
  pricing: unknown;
};

// 페이지마다 필요한 코드만 내려받는다
const FireFocusDownload = lazy(() => import('@/features/download/components/FireFocusDownload').then((m) => ({ default: m.FireFocusDownload })));
const FireFocusFeatures = lazy(() => import('@/features/download/components/FireFocusFeatures').then((m) => ({ default: m.FireFocusFeatures })));

function Page({ route, data }: { route: string; data: PageData }): ReactNode {
  if (route === '/download/features') return <FireFocusFeatures />;
  return <FireFocusDownload build={data.build} faqQuestions={data.faqQuestions} />;
}

async function main() {
  const locale = currentLocale();
  const route = currentRoute();
  const data: PageData = (locale === 'en' ? await import('./.build/data.en.json') : await import('./.build/data.ko.json')).default;

  installFetchShim(data);

  createRoot(document.getElementById('root')!).render(
    <IntlProvider
      locale={locale}
      messages={data.messages as never}
      timeZone="Asia/Seoul"
      onError={(error) => console.warn('[intl]', error.message)}
    >
      <Header />
      <Suspense fallback={<div className="min-h-screen" />}>
        <main><Page route={route} data={data} /></main>
      </Suspense>
      <Footer />
    </IntlProvider>,
  );
}

main();
