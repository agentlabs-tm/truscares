'use client';

import { usePathname } from 'next/navigation';
import { useCallback } from 'react';
import type { MouseEvent } from 'react';

const normalize = (path: string) => {
  const p = path || '/';
  return p.endsWith('/') ? p : `${p}/`;
};

/**
 * Returns a factory that builds click handlers for in-page hash links
 * (e.g. `/#consultation`).
 *
 * A plain anchor only scrolls when the hash actually *changes*. If the user is
 * already at `/#consultation` and scrolls away, clicking the link again is a
 * same-document no-op and the page stays put. This intercepts that case and
 * scrolls explicitly.
 *
 * The factory returns undefined for cross-page links so Next's client router
 * handles them normally, including scrolling to the hash on arrival.
 *
 * It's a factory rather than a per-href hook so components that map over a list
 * of links call it once, instead of once per item.
 */
export function useHashLink() {
  const pathname = usePathname();

  return useCallback(
    (href: string) => {
      const [path, hash] = href.split('#');
      if (!hash) return undefined;
      if (normalize(path) !== normalize(pathname)) return undefined;

      return (event: MouseEvent<HTMLElement>) => {
        // Let the browser own modified clicks (new tab/window, middle-click).
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }

        const target = document.getElementById(hash);
        if (!target) return; // hash isn't on this page after all - let it navigate

        event.preventDefault();

        // Deferred by two frames: a caller may close a menu in the same click
        // (the mobile drawer holds `body { overflow: hidden }` while open), and
        // scrolling before that unwinds does nothing. Two rAFs put us after
        // React's effects and the ensuing paint.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            target.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
              block: 'start',
            });
            // Keep the URL in sync without pushing a duplicate history entry.
            window.history.replaceState(null, '', `#${hash}`);
          });
        });
      };
    },
    [pathname],
  );
}
