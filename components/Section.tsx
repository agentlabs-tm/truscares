'use client'

import { Box, Container, Stack, Typography } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import { brand } from '@/lib/theme'

/** Contrast-safe gold for small eyebrow text: deep amber on light, bright on dark. */
export const eyebrowColor = (theme: Theme) =>
  theme.palette.mode === 'dark' ? theme.palette.secondary.main : brand.goldText

interface SectionProps {
  id?: string
  children: ReactNode
  /** subtle alternating background */
  tinted?: boolean
  sx?: object
}

/** Consistent vertical rhythm + max width for every marketing section. */
export function Section({ id, children, tinted = false, sx }: SectionProps) {
  return (
    <Box
      id={id}
      component="section"
      sx={{
        scrollMarginTop: 88,
        py: { xs: 8, md: 13 },
        backgroundColor: tinted ? 'background.default' : 'background.paper',
        ...sx,
      }}
    >
      <Container>{children}</Container>
    </Box>
  )
}

interface HeadingProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  maxWidth?: number
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  maxWidth = 760,
}: HeadingProps) {
  return (
    <Stack
      spacing={2}
      sx={{
        mb: { xs: 5, md: 8 },
        textAlign: align,
        mx: align === 'center' ? 'auto' : 0,
        maxWidth,
        alignItems: align === 'center' ? 'center' : 'flex-start',
      }}
    >
      {eyebrow && (
        <Typography
          variant="overline"
          sx={{ color: eyebrowColor, display: 'block' }}
        >
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h2" component="h2">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  )
}