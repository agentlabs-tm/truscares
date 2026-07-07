'use client'

import { Box, Container, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import Stack from './ui/Stack'
import AppLink from './ui/AppLink'
import type { ReactNode } from 'react'

/**
 * Shared layout for legal/policy pages (Privacy, Terms, …).
 * Renders the single H1 + effective date, then applies readable "prose" styling
 * to plain semantic children (<h2>/<p>/<ul>/<li>/<a>/<strong>) so each document
 * stays simple, semantic, and indexable.
 */
export default function LegalPageView({
  title,
  effectiveDate,
  breadcrumbLabel,
  children,
}: {
  title: string
  effectiveDate?: string
  breadcrumbLabel: string
  children: ReactNode
}) {
  const theme = useTheme()

  return (
    <>
      <Box
        component="section"
        sx={{
          pt: { xs: 13, md: 16 },
          pb: { xs: 4, md: 6 },
          backgroundColor: 'background.default',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="md">
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 3, color: 'text.secondary', fontSize: '.85rem', flexWrap: 'wrap' }}
          >
            <AppLink href="/" underline="hover" color="inherit">
              Home
            </AppLink>
            <Box component="span" aria-hidden>
              /
            </Box>
            <Box component="span" sx={{ color: 'text.primary' }}>
              {breadcrumbLabel}
            </Box>
          </Stack>
          <Typography variant="h1" component="h1" sx={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            {title}
          </Typography>
          {effectiveDate && (
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
              Effective Date: {effectiveDate}
            </Typography>
          )}
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'background.paper' }}>
        <Container maxWidth="md">
          <Box
            sx={{
              color: 'text.secondary',
              fontSize: '1rem',
              lineHeight: 1.7,
              '& h2': {
                ...theme.typography.h4,
                color: 'text.primary',
                mt: { xs: 5, md: 6 },
                mb: 1.5,
              },
              '& h2:first-of-type': { mt: 0 },
              '& h3': {
                ...theme.typography.h6,
                color: 'text.primary',
                mt: 3,
                mb: 1,
              },
              '& p': { my: 1.5 },
              '& ul': { my: 1.5, pl: 3 },
              '& li': { mb: 0.75 },
              '& strong': { color: 'text.primary', fontWeight: 650 },
              '& a': {
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': { color: 'secondary.main', textDecoration: 'underline' },
              },
              '& hr': {
                border: 'none',
                borderTop: `1px solid ${theme.palette.divider}`,
                my: 4,
              },
              '& .note': {
                p: 2.5,
                borderRadius: 3,
                backgroundColor: alpha(theme.palette.secondary.main, 0.08),
                border: `1px solid ${alpha(theme.palette.secondary.main, 0.25)}`,
              },
            }}
          >
            {children}
          </Box>
        </Container>
      </Box>
    </>
  )
}
