'use client';

import { forwardRef } from 'react';
import NextLink from 'next/link';
import { Link as MuiLink, type LinkProps } from '@mui/material';

const AppLink = forwardRef<HTMLAnchorElement, LinkProps>(function AppLink(props, ref) {
  return <MuiLink component={NextLink} ref={ref} {...props} />;
});

export default AppLink;
