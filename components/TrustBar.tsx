'use client'

import { Box, Container, Typography } from '@mui/material'
import Stack from './ui/Stack'
import { alpha, useTheme } from '@mui/material/styles'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded'
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded'
import HealthAndSafetyRoundedIcon from '@mui/icons-material/HealthAndSafetyRounded'

const ITEMS = [
  {
    icon: <PublicRoundedIcon />,
    title: 'Patients from the USA, Europe & beyond',
    caption: 'Global reach, local care',
  },
  {
    icon: <LocalHospitalRoundedIcon />,
    title: 'Carefully selected partner clinics',
    caption: 'Quality before quantity',
  },
  {
    icon: <TranslateRoundedIcon />,
    title: 'Multilingual guidance',
    caption: 'Clear communication throughout',
  },
  {
    icon: <HealthAndSafetyRoundedIcon />,
    title: 'Treatment-first, travel-second',
    caption: 'Your health leads every decision',
  },
]

export default function TrustBar() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Box
      sx={{
        py: { xs: 4, md: 5 },
        backgroundColor: 'background.paper',
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 2 },
          }}
        >
          {ITEMS.map((item, i) => (
            <Stack
              key={item.title}
              direction="row"
              spacing={1.75}
              alignItems="center"
              sx={{
                px: { md: 2 },
                borderLeft: {
                  md: i === 0 ? 'none' : `1px solid ${theme.palette.divider}`,
                },
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  color: 'primary.main',
                  backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.18 : 0.09),
                }}
              >
                {item.icon}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 650, fontSize: '.95rem', lineHeight: 1.25 }}>
                  {item.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '.82rem' }}>
                  {item.caption}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Container>
    </Box>
  )
}