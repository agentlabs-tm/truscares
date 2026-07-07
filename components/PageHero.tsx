'use client'

import { Box, Button, Container, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import NextLink from 'next/link'
import Stack from './ui/Stack'
import WhatsappButton from './WhatsappButton'
import { eyebrowColor } from './Section'
import type { WhatsappSource } from '@/lib/utils/whatsapp'

/**
 * Shared page header for non-homepage routes: a single H1, optional eyebrow and
 * intro paragraphs, and consistent CTAs. Keeps heading structure correct
 * (exactly one H1 per page) across the site.
 */
export default function PageHero({
  eyebrow,
  title,
  intro = [],
  source,
}: {
  eyebrow?: string
  title: string
  intro?: string[]
  source: WhatsappSource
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
          <Button
            variant="outlined"
            size="large"
            component={NextLink}
            href="/treatments"
            sx={{
              borderColor: alpha(theme.palette.text.primary, 0.2),
              color: 'text.primary',
              '&:hover': {
                borderColor: 'text.primary',
                backgroundColor: alpha(theme.palette.text.primary, 0.04),
              },
            }}
          >
            Explore Treatment Options
          </Button>
        </Stack>
      </Container>
    </Box>
  )
}
