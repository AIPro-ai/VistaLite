// next/image 대체: 최적화 없이 <img>를 그린다. fill은 부모를 가득 채우는 절대 배치
import { createElement, forwardRef } from 'react';

const Image = forwardRef(function Image(
  { src, alt = '', width, height, fill, priority, quality, sizes, placeholder, blurDataURL, loader, unoptimized, style, loading, ...rest },
  ref,
) {
  const url = typeof src === 'object' && src !== null ? src.src : src;
  const fillStyle = fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : null;
  return createElement('img', {
    ref,
    src: url,
    alt,
    width: fill ? undefined : width,
    height: fill ? undefined : height,
    loading: priority ? 'eager' : loading || 'lazy',
    decoding: 'async',
    style: { ...fillStyle, ...style },
    ...rest,
  });
});

export default Image;
