type EventParams = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
}

/**
 * Provider-agnostic event seam. Forwards to whatever analytics is present on the
 * page — Google Tag Manager (`dataLayer`), GA4 (`gtag`), or Meta Pixel (`fbq`) —
 * and no-ops silently when none is configured. Nothing is logged and no tracking
 * runs until a provider is added, so this stays privacy-neutral by default.
 *
 * To enable analytics, load your provider's script (deferred) and the events
 * below start flowing with no further code changes.
 */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as AnalyticsWindow;
  try {
    w.dataLayer?.push({ event: name, ...params });
    w.gtag?.('event', name, params);
    w.fbq?.('trackCustom', name, params);
  } catch {
    // Analytics must never break the UI.
  }
}
