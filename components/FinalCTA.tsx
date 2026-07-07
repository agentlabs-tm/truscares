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
      sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.paper', scrollMarginTop: 80 }}
    >
      <Container>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: { xs: 6, md: 8 },
            px: { xs: 4, md: 10 },
            py: { xs: 6, md: 10 },
            textAlign: 'center',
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
              top: -100,
              right: -80,
              width: 360,
              height: 360,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${alpha(brand.goldSoft, 0.4)} 0%, transparent 65%)`,
            }}
          />
          <Stack spacing={3} alignItems="center" sx={{ position: 'relative', maxWidth: 680, mx: 'auto' }}>
            <Typography variant="h2" component="h2" sx={{ color: '#fff' }}>
              Ready to Begin Your Healthcare Journey?
            </Typography>
            <Typography variant="subtitle1" sx={{ color: alpha('#fff', 0.85) }}>
              Speak with a Truscares coordinator today. We’ll help you understand your
              options before you travel.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.75} sx={{ mt: 1 }}>
              <WhatsappButton
                source="final-cta"
                variant="contained"
                size="large"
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
                size="large"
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
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.6), mt: 1 }}>
              No obligation · Free initial guidance · Multilingual support
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}