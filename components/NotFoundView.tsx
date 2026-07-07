'use client'

import NextLink from 'next/link'
import { Box, Button, Container, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import Stack from './ui/Stack'

/** Branded 404 body. Rendered by app/not-found.tsx inside the site chrome. */
export default function NotFoundView() {
  const theme = useTheme()

  return (
    <Box
      component="section"
      sx={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 13, md: 16 },
        pb: { xs: 8, md: 12 },
        backgroundColor: 'background.default',
      }}
    >
      <Container>
        <Typography
          sx={{
            fontSize: 'clamp(3.5rem, 12vw, 7rem)',
            fontWeight: 750,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            color: alpha(theme.palette.primary.main, 0.85),
          }}
        >
          404
        </Typography>
        <Typography variant="h2" component="h1" sx={{ mt: 2, mb: 2 }}>
          This page couldn’t be found
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary', maxWidth: 560, mb: 4 }}>
          The page you’re looking for may have moved. Explore our treatments or head back to the
          homepage to continue.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.75}>
          <Button component={NextLink} href="/" variant="contained" color="primary" size="large">
            Back to Home
          </Button>
          <Button
            component={NextLink}
            href="/treatments"
            variant="outlined"
            size="large"
            sx={{
              borderColor: alpha(theme.palette.text.primary, 0.2),
              color: 'text.primary',
              '&:hover': {
                borderColor: 'text.primary',
                backgroundColor: alpha(theme.palette.text.primary, 0.04),
              },
            }}
          >
            Explore Treatments
          </Button>
        </Stack>
      </Container>
    </Box>
  )
}
