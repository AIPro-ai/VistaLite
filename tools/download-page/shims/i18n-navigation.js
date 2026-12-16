// @/i18n/navigation (next-intl createNavigation) 대체
import { createElement, forwardRef } from 'react';
import { useLocale } from 'use-intl';
import { resolveHref, currentRoute } from './site.js';

export const Link = forwardRef(function Link({ href, locale, prefetch, scroll, replace, shallow, passHref, legacyBehavior, ...rest }, ref) {
  const current = useLocale();
  return createElement('a', { ref, href: resolveHref(href, locale ?? current), ...rest });
});

export function usePathname() {
  return currentRoute();
}

export function useRouter() {
  const current = useLocale();
  const go = (href, options) => {
    window.location.href = resolveHref(href, options?.locale ?? current);
  };
  return { push: go, replace: go, back: () => history.back(), forward: () => history.forward(), refresh: () => location.reload(), prefetch: () => {} };
}

export function redirect(href) {
  window.location.href = resolveHref(href);
}

export function getPathname({ href, locale }) {
  return resolveHref(href, locale);
}
