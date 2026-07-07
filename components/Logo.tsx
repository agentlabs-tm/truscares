'use client';

import { Box, useTheme } from '@mui/material';
import Image from 'next/image';
import NextLink from 'next/link';

/**
 * Official Truscares horizontal logo lockup (emblem + wordmark).
 * Navy artwork on light surfaces, a light-recolored variant in dark mode so the
 * wordmark stays legible. Pass `compact` for the icon-only emblem (tight spaces).
 * Uses next/image for automatic optimization, correct sizing, and no layout shift.
 */
const HORIZONTAL_LIGHT = '/PNG/horizontal-compact/truscares-horizontal-compact-master.png';
const HORIZONTAL_DARK = '/PNG/horizontal-compact/truscares-horizontal-compact-dark-master.png';
const ICON = '/PNG/icon/truscares-icon-128x128.png';

// Intrinsic pixel dimensions of the source PNGs (preserve aspect ratio).
const HORIZONTAL = { w: 892, h: 203 };
const SQUARE = { w: 128, h: 128 };

export default function Logo({ compact = false }: { compact?: boolean }) {
  const isDark = useTheme().palette.mode === 'dark';
  const src = compact ? ICON : isDark ? HORIZONTAL_DARK : HORIZONTAL_LIGHT;
  const dims = compact ? SQUARE : HORIZONTAL;
  const displayHeight = compact ? 38 : 40;

  return (
    <Box
      component={NextLink}
      href="/"
      aria-label="Truscares home"
      sx={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
    >
      <Image
        src={src}
        alt="Truscares - trusted healthcare and medical travel in Turkey"
        width={dims.w}
        height={dims.h}
        priority
        sizes={`${Math.round(displayHeight * (dims.w / dims.h))}px`}
        style={{ display: 'block', height: displayHeight, width: 'auto' }}
      />
    </Box>
  );
}
