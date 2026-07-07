'use client'

import { Box, Button, Container, Typography } from '@mui/material'
import Stack from './ui/Stack'
import { alpha, useTheme } from '@mui/material/styles'
import NextLink from 'next/link'
import { brand } from '@/lib/theme'
import WhatsappButton from './WhatsappButton'

export default function FinalCTA() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Box
      id="consultation"
      component="section"
      sx={{ py: { xs: 6, md: 9 }, backgroundColor: 'background.paper', scrollMarginTop: 80 }}
    >
      <Container>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: { xs: 4, md: 5 },
            px: { xs: 3.5, md: 6 },
            py: { xs: 4.5, md: 5 },
            color: '#fff',
            background: isDark
              ? `linear-gradient(150deg, #241C57 0%, #0E1122 100%)`
              : `linear-gradient(150deg, ${brand.purple} 0%, ${brand.purpleSoft} 100%)`,
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              top: -80,
              right: -60,
              width: 260,
              height: 260,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${alpha(brand.goldSoft, 0.4)} 0%, transparent 65%)`,
            }}
          />
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: { xs: 3, md: 5 },
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            <Box sx={{ maxWidth: 560 }}>
              <Typography
                variant="h2"
                component="h2"
                sx={{ color: '#fff', fontSize: 'clamp(1.5rem, 2.6vw, 2.05rem)', mb: 1.25 }}
              >
                Ready to Begin Your Healthcare Journey?
              </Typography>
              <Typography variant="body1" sx={{ color: alpha('#fff', 0.85) }}>
                Speak with a Truscares coordinator today — we’ll help you understand your
                options before you travel.
              </Typography>
              <Typography
                variant="caption"
                sx={{ display: 'block', color: alpha('#fff', 0.6), mt: 1.5 }}
              >
                No obligation · Free initial guidance · Multilingual support
              </Typography>
            </Box>

            <Stack
              direction={{ xs: 'column', sm: 'row', md: 'column' }}
              spacing={1.5}
              sx={{ flexShrink: 0, width: { xs: '100%', sm: 'auto' }, alignItems: 'stretch' }}
            >
              <WhatsappButton
                source="final-cta"
                variant="contained"
                sx={{
                  backgroundColor: '#fff',
                  color: brand.purple,
                  '&:hover': { backgroundColor: alpha('#fff', 0.9) },
                }}
              >
                Chat on WhatsApp
              </WhatsappButton>
              <Button
                variant="outlined"
                component={NextLink}
                href="/treatments"
                sx={{
                  borderColor: alpha('#fff', 0.5),
                  color: '#fff',
                  '&:hover': { borderColor: '#fff', backgroundColor: alpha('#fff', 0.1) },
                }}
              >
                Explore Treatments
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}