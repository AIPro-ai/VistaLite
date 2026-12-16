// next/link 대체
import { createElement, forwardRef } from 'react';
import { resolveHref } from './site.js';

const Link = forwardRef(function Link({ href, locale, prefetch, scroll, replace, shallow, passHref, legacyBehavior, ...rest }, ref) {
  return createElement('a', { ref, href: resolveHref(href, locale), ...rest });
});
export default Link;
