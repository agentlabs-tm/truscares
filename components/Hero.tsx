'use client'

import { Box, Button, Chip, Container, Typography } from '@mui/material'
import Stack from './ui/Stack'
import { alpha, useTheme } from '@mui/material/styles'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded'
import { brand } from '@/lib/theme'
import WhatsappButton from './WhatsappButton'

const TRUST = [
  'Trusted Turkish clinics',
  'Personalized treatment planning',
  'International patient support',
  'Care before and after arrival',
]

function FloatCard({
  icon,
  title,
  caption,
  sx,
}: {
  icon: React.ReactNode
  title: string
  caption: string
  sx?: object
}) {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Stack
      direction="row"
      spacing={1.5}
      alignItems="center"
      sx={{
        position: 'absolute',
        px: 2,
        py: 1.5,
        borderRadius: 3,
        backgroundColor: isDark
          ? alpha('#161A2E', 0.82)
          : alpha('#FFFFFF', 0.82),
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: isDark
          ? '0 18px 40px rgba(0,0,0,.5)'
          : '0 18px 40px rgba(32,18,91,.14)',
        ...sx,
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: 2,
          display: 'grid',
          placeItems: 'center',
          color: 'secondary.main',
          backgroundColor: alpha(brand.gold, 0.14),
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, fontSize: '.92rem', lineHeight: 1.2 }}>
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: '.78rem' }}>
          {caption}
        </Typography>
      </Box>
    </Stack>
  )
}

export default function Hero() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 13, md: 18 },
        pb: { xs: 8, md: 14 },
        overflow: 'hidden',
        backgroundColor: 'background.default',
      }}
    >
      {/* soft ambient wash — subtle, not an AI blob */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: -220,
          right: -160,
          width: 620,
          height: 620,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(brand.gold, isDark ? 0.16 : 0.14)} 0%, transparent 62%)`,
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: -260,
          left: -180,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(brand.purple, isDark ? 0.32 : 0.1)} 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      <Container sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
            gap: { xs: 6, md: 6 },
            alignItems: 'center',
          }}
        >
          {/* Copy column */}
          <Box>
            <Chip
              icon={<VerifiedRoundedIcon />}
              label="Medical travel, guided end to end"
              sx={{
                mb: 3,
                py: 2.2,
                px: 0.5,
                fontWeight: 600,
                color: 'secondary.main',
                backgroundColor: alpha(brand.gold, isDark ? 0.16 : 0.1),
                '& .MuiChip-icon': { color: 'secondary.main' },
              }}
            />
            <Typography variant="h1" component="h1" sx={{ mb: 2.5 }}>
              Trusted Healthcare and{' '}
              <Box component="span" sx={{ color: 'secondary.main' }}>
                Medical Travel in Turkey
              </Box>
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: 'text.secondary', maxWidth: 560, mb: 4 }}
            >
              Truscares helps international patients connect with carefully
              selected clinics in Turkey for dental care, hair restoration,
              checkups, surgeries, and personalized treatment journeys.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.75}>
              <WhatsappButton
                source="hero"
                variant="contained"
                color="primary"
                size="large"
              >
                Start Free Consultation
              </WhatsappButton>
              <Button
                variant="outlined"
                size="large"
                href="#treatments"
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

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.5,
                mt: 5,
                maxWidth: 520,
              }}
            >
              {TRUST.map((t) => (
                <Stack key={t} direction="row" spacing={1} alignItems="center">
                  <Box
                    sx={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      color: '#fff',
                      backgroundColor: 'success.main',
                    }}
                  >
                    <CheckRoundedIcon sx={{ fontSize: 14 }} />
                  </Box>
                  <Typography sx={{ fontSize: '.92rem', fontWeight: 550 }}>
                    {t}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Box>

          {/* Visual column */}
          <Box
            sx={{
              position: 'relative',
              minHeight: { xs: 420, md: 520 },
              display: { xs: 'none', sm: 'block' },
            }}
          >
            <HeroComposition />
            <FloatCard
              icon={<DescriptionOutlinedIcon fontSize="small" />}
              title="Treatment Plan"
              caption="Prepared before you travel"
              sx={{ top: { md: 24, sm: 8 }, left: -18 }}
            />
            <FloatCard
              icon={<FlightTakeoffRoundedIcon fontSize="small" />}
              title="Airport Transfer"
              caption="Coordinated on arrival"
              sx={{ top: '46%', right: -22 }}
            />
            <FloatCard
              icon={<FavoriteBorderRoundedIcon fontSize="small" />}
              title="Aftercare Support"
              caption="Follow-up from home"
              sx={{ bottom: 18, left: 6 }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

/** Original layered card composition suggesting a modern clinic + Istanbul skyline. */
function HeroComposition() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        borderRadius: 7,
        overflow: 'hidden',
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: isDark
          ? '0 40px 90px rgba(0,0,0,.6)'
          : '0 40px 90px rgba(32,18,91,.18)',
        background: isDark
          ? `linear-gradient(160deg, #1A1F38 0%, #0E1122 100%)`
          : `linear-gradient(160deg, ${brand.purpleTint} 0%, ${brand.goldTint} 100%)`,
      }}
    >
      {/* stylized Istanbul skyline silhouette */}
      <Box
        component="svg"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '55%',
          opacity: isDark ? 0.5 : 0.42,
        }}
      >
        <path
          d="M0 220 V150 H30 V120 Q40 100 50 120 V150 H80 V90 H110 V150 H130 L145 60 L160 150 H185 V110 Q200 88 215 110 V150 H245 V95 H275 V150 H300 V125 Q312 108 324 125 V150 H360 V135 H400 V220 Z"
          fill={isDark ? '#8E7DF0' : brand.purple}
          opacity="0.7"
        />
        {/* minaret domes */}
        <circle cx="145" cy="52" r="9" fill={brand.gold} opacity="0.8" />
        <circle cx="215" cy="100" r="6" fill={brand.gold} opacity="0.7" />
      </Box>

      {/* consultation "photo" plate — abstract, no stock imagery */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '12%',
          right: '12%',
          height: '40%',
          borderRadius: 4,
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#FFFFFF', 0.6),
          backdropFilter: 'blur(6px)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <Stack alignItems="center" spacing={1}>
          <Box
            sx={{
              width: 66,
              height: 66,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${brand.gold}, ${brand.purpleSoft})`,
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: '1.4rem',
              boxShadow: '0 10px 24px rgba(0,0,0,.2)',
            }}
          >
            +
          </Box>
          <Typography sx={{ fontSize: '.8rem', fontWeight: 600, color: 'text.secondary' }}>
            Doctor consultation
          </Typography>
        </Stack>
      </Box>
    </Box>
  )
}