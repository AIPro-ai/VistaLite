// next/dynamic 대체: React.lazy + Suspense. loader는 컴포넌트나 { default } 모듈을 돌려준다
import { createElement, lazy, Suspense } from 'react';

export default function dynamic(loader, options = {}) {
  const Lazy = lazy(async () => {
    const mod = await loader();
    return { default: mod && mod.default ? mod.default : mod };
  });
  const fallback = options.loading ? createElement(options.loading) : null;
  return function DynamicComponent(props) {
    return createElement(Suspense, { fallback }, createElement(Lazy, props));
  };
}
