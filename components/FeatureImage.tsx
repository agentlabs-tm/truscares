'use client'

import Image from 'next/image'
import { Box } from '@mui/material'
import { useTheme, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Reusable rounded, elevated content image. Uses next/image `fill` inside a
 * fixed-aspect box so it optimizes, stays responsive, and never shifts layout.
 */
export default function FeatureImage({
  src,
  alt,
  ratio = '16 / 9',
  sizes = '100vw',
  priority = false,
  sx,
}: {
  src: string
  alt: string
  ratio?: string | Record<string, string>
  sizes?: string
  priority?: boolean
  sx?: SxProps<Theme>
}) {
  const isDark = useTheme().palette.mode === 'dark'
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: ratio,
        borderRadius: 6,
        overflow: 'hidden',
        border: (t) => `1px solid ${t.palette.divider}`,
        boxShadow: isDark ? '0 30px 70px rgba(0,0,0,.45)' : '0 24px 60px rgba(32,18,91,.14)',
        ...sx,
      }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
    </Box>
  )
}
