// next/navigation 대체
import { resolveHref, currentLocale, currentRoute } from './site.js';

export function usePathname() {
  return (currentLocale() === 'en' ? '/en' : '') + currentRoute();
}
export function useSearchParams() {
  return new URLSearchParams(window.location.search);
}
export function useParams() {
  return { locale: currentLocale() };
}
export function useRouter() {
  const go = (href) => { window.location.href = resolveHref(href); };
  return { push: go, replace: go, back: () => history.back(), forward: () => history.forward(), refresh: () => location.reload(), prefetch: () => {} };
}
export function notFound() {}
export function redirect(href) { window.location.href = resolveHref(href); }
