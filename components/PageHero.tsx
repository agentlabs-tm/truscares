'use client'

import { Fragment } from 'react'
import { Box, Button, Container, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import NextLink from 'next/link'
import Stack from './ui/Stack'
import AppLink from './ui/AppLink'
import WhatsappButton from './WhatsappButton'
import { eyebrowColor } from './Section'
import type { WhatsappSource } from '@/lib/utils/whatsapp'

export default function PageHero({
  eyebrow,
  title,
  intro = [],
  source,
  breadcrumb,
  secondaryCta = { label: 'Explore Treatment Options', href: '/treatments' },
}: {
  eyebrow?: string
  title: string
  intro?: string[]
  source: WhatsappSource
  /** Visible breadcrumb trail; the last item is the current page. */
  breadcrumb?: { name: string; href: string }[]
  secondaryCta?: { label: string; href: string } | null
}) {
  const theme = useTheme()

  return (
    <Box
      component="section"
      sx={{
        pt: { xs: 13, md: 17 },
        pb: { xs: 6, md: 9 },
        backgroundColor: 'background.default',
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container>
        {breadcrumb && breadcrumb.length > 0 && (
          <Stack
            component="nav"
            aria-label="Breadcrumb"
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 2.5, color: 'text.secondary', fontSize: '.85rem', flexWrap: 'wrap' }}
          >
            {breadcrumb.map((b, i) => (
              <Fragment key={b.href}>
                {i > 0 && (
                  <Box component="span" aria-hidden>
                    /
                  </Box>
                )}
                {i < breadcrumb.length - 1 ? (
                  <AppLink href={b.href} underline="hover" color="inherit">
                    {b.name}
                  </AppLink>
                ) : (
                  <Box component="span" aria-current="page" sx={{ color: 'text.primary' }}>
                    {b.name}
                  </Box>
                )}
              </Fragment>
            ))}
          </Stack>
        )}
        {eyebrow && (
          <Typography variant="overline" sx={{ color: eyebrowColor, display: 'block' }}>
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h1"
          component="h1"
          sx={{ mt: 1.5, mb: 3, maxWidth: 820, fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)' }}
        >
          {title}
        </Typography>
        {intro.map((p, i) => (
          <Typography
            key={i}
            variant="subtitle1"
            sx={{ color: 'text.secondary', maxWidth: 720, mb: 2 }}
          >
            {p}
          </Typography>
        ))}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.75} sx={{ mt: 3 }}>
          <WhatsappButton source={source} variant="contained" color="primary" size="large">
            Start Free Consultation
          </WhatsappButton>
          {secondaryCta && (
            <Button
              variant="outlined"
              size="large"
              component={NextLink}
              href={secondaryCta.href}
              sx={{
                borderColor: alpha(theme.palette.text.primary, 0.2),
                color: 'text.primary',
                '&:hover': {
                  borderColor: 'text.primary',
                  backgroundColor: alpha(theme.palette.text.primary, 0.04),
                },
              }}
            >
              {secondaryCta.label}
            </Button>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
