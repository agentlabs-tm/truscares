'use client';

import { Box, Button, Container, Typography } from '@mui/material';
import Stack from './ui/Stack';
import Image from 'next/image';
import { alpha, useTheme } from '@mui/material/styles';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { brand } from '@/lib/theme';
import WhatsappButton from './WhatsappButton';
import { useHashLink } from '@/lib/useHashLink';

const TRUST = [
  'Carefully selected clinic network',
  'Coordination through every stage of your visit',
  'Multilingual patient coordination',
  'Treatment plans reviewed before you travel',
];

export default function Hero() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const hashLink = useHashLink();

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 13, md: 17 },
        pb: { xs: 8, md: 13 },
        backgroundColor: 'background.default',
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
            gap: { xs: 5, md: 7 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 2.5 }}>
              <Box sx={{ width: 26, height: 2, backgroundColor: 'secondary.main', borderRadius: 1 }} />
              <Typography
                variant="overline"
                sx={{ color: isDark ? 'secondary.main' : brand.goldText, letterSpacing: '0.06em' }}
              >
                Medical travel, coordinated from consultation to aftercare
              </Typography>
            </Stack>

            <Typography variant="h1" component="h1" sx={{ mb: 2.5, maxWidth: 620 }}>
              Plan your treatment in{' '}
              <Box component="span" sx={{ color: 'secondary.main' }}>
                Turkey
              </Box>{' '}
              with guidance at every step
            </Typography>

            <Typography variant="subtitle1" sx={{ color: 'text.secondary', maxWidth: 560, mb: 4 }}>
              Truscares helps patients from abroad understand their treatment options, connect with
              vetted clinics, coordinate the details of their trip, and stay supported after they
              return home.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.75}>
              <WhatsappButton source="hero" variant="contained" color="primary" size="large">
                Start Free Consultation
              </WhatsappButton>
              <Button
                variant="outlined"
                size="large"
                href="#treatments"
                onClick={hashLink('#treatments')}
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

            <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 2.5 }}>
              No obligation · Multilingual guidance · Your information is handled confidentially
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.5,
                mt: 5,
                maxWidth: 540,
              }}
            >
              {TRUST.map((t) => (
                <Stack key={t} direction="row" spacing={1} alignItems="center">
                  <CheckRoundedIcon sx={{ fontSize: 18, color: 'success.main', flexShrink: 0 }} />
                  <Typography sx={{ fontSize: '.92rem', fontWeight: 500 }}>{t}</Typography>
                </Stack>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              position: 'relative',
              width: '100%',
              aspectRatio: { xs: '4 / 3', md: '5 / 6' },
              borderRadius: { xs: 6, md: 7 },
              overflow: 'hidden',
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: isDark ? '0 30px 70px rgba(0,0,0,.5)' : '0 24px 60px rgba(32,18,91,.14)',
              background: isDark
                ? 'linear-gradient(160deg, #1A1F38 0%, #0E1122 100%)'
                : `linear-gradient(160deg, ${brand.purpleTint} 0%, ${brand.goldTint} 100%)`,
            }}
          >
            <Image
              src="/content-img/Hero.webp"
              alt="A patient coordinator reviewing treatment options with an international patient at a clinic in Turkey"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 560px"
              style={{ objectFit: 'cover' }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
