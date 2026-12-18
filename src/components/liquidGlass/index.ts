import {onCleanup} from 'solid-js';

export type GlassSurface = 'bar' | 'card' | 'button' | 'tinted';

export function mountGlass(host: HTMLElement, surface: GlassSurface) {
  let disposed = false;
  let unmount: () => void;
  import('@components/liquidGlass/render').then(({renderGlass}) => {
    if(!disposed) unmount = renderGlass(host, surface);
  }).catch((error) => console.warn('Liquid Glass', error));

  return () => {
    disposed = true;
    unmount?.();
  };
}

export function glassRef(surface: GlassSurface) {
  return (host: HTMLElement) => onCleanup(mountGlass(host, surface));
}
