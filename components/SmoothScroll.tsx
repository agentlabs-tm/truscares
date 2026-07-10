'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const HEADER_OFFSET = 88;

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    const scrollToId = (rawId: string): boolean => {
      const id = decodeURIComponent(rawId);
      const el = id ? document.getElementById(id) : null;
      if (!el) return false;
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior });
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest('a');
      const href = anchor?.getAttribute('href');
      if (!anchor || !href || anchor.target === '_blank') return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (!url.hash || url.hash === '#') return;
      if (url.pathname !== window.location.pathname) return;

      if (scrollToId(url.hash.slice(1))) {
        e.preventDefault();
        history.pushState(null, '', url.hash);
      }
    };

    const onHashChange = () => {
      if (window.location.hash) scrollToId(window.location.hash.slice(1));
    };

    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
      })
    );
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
