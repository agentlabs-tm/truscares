import type { NextConfig } from 'next';

/**
 * Security headers ported from the previous Vite deployment
 * (index.html CSP + public/_headers + vercel.json).
 *
 * NOTE on CSP `script-src`: the old Vite build could use a strict
 * `script-src 'self'` because its output had no inline scripts. Next.js
 * injects inline hydration/bootstrap scripts, which a statically generated
 * (SSG) site cannot cover with a per-request nonce. We therefore allow
 * `'unsafe-inline'` for scripts here - the documented trade-off for
 * SSG + Next. A strict nonce-based CSP is available by moving CSP into
 * `middleware.ts` and rendering routes dynamically. `style-src` keeps
 * `'unsafe-inline'` because MUI/Emotion injects inline styles.
 */
const isDev = process.env.NODE_ENV !== 'production';

// React/Next dev mode requires eval() (HMR, source-mapped stack traces) and
// websocket HMR. Production uses neither, so those relaxations are dev-only.
const scriptSrc = isDev
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";
const connectSrc = isDev ? "connect-src 'self' ws:" : "connect-src 'self'";

const ContentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  scriptSrc,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  connectSrc,
  "form-action 'self'",
  // Upgrade would also force the HMR ws:// socket to wss:// in dev - prod only.
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
