'use client';

import { forwardRef } from 'react';
import NextLink from 'next/link';
import { Link as MuiLink, type LinkProps } from '@mui/material';

/**
 * MUI Link bound to Next.js Link - gives internal navigation instant,
 * prefetched client-side transitions (no full-page reload) while keeping MUI
 * styling. Use for internal routes ("/dental", "/#faq"); for mailto:/tel:/wa.me
 * or `target="_blank"`, use a plain MUI <Link> instead.
 */
const AppLink = forwardRef<HTMLAnchorElement, LinkProps>(function AppLink(props, ref) {
  return <MuiLink component={NextLink} ref={ref} {...props} />;
});

export default AppLink;
