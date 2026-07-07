'use client'

import { Box, Stack, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined'
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined'
import { Section, SectionHeading } from './Section'
import FeatureImage from './FeatureImage'
import { brand } from '@/lib/theme'

const REASONS: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <WorkspacePremiumOutlinedIcon />,
    title: 'Experienced medical professionals',
    desc: 'A large community of doctors and specialists with significant experience treating international patients.',
  },
  {
    icon: <ApartmentOutlinedIcon />,
    title: 'Modern private clinics',
    desc: 'Contemporary facilities and technology across dental, hair, and surgical care.',
  },
  {
    icon: <PaymentsOutlinedIcon />,
    title: 'Competitive pricing',
    desc: 'Access to high-quality care at costs that are often more accessible than at home.',
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: 'Strong patient infrastructure',
    desc: 'An established ecosystem for medical travel, from transfers to translation and hospitality.',
  },
]

export default function WhyTurkey() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Section id="why-turkey">
      <SectionHeading
        eyebrow="Why Turkey"
        title="Why Patients Choose Turkey for Healthcare"
        subtitle="Turkey has become one of the world’s leading destinations for healthcare travel because of its experienced medical professionals, modern private clinics, competitive pricing, and strong international patient infrastructure."
      />
      <FeatureImage
        src="/content-img/WhyTurkey.png"
        alt="Turkey as a leading destination for international healthcare travel"
        ratio={{ xs: '16 / 10', md: '21 / 9' }}
        sizes="(max-width: 1200px) 100vw, 1152px"
        sx={{ mb: { xs: 4, md: 6 } }}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {REASONS.map((r) => (
          <Stack
            key={r.title}
            direction="row"
            spacing={2.5}
            sx={{
              p: { xs: 3, md: 3.5 },
              borderRadius: 5,
              backgroundColor: 'background.default',
              border: `1px solid ${theme.palette.divider}`,
              transition: 'border-color .28s ease, transform .28s ease',
              '&:hover': { borderColor: alpha(brand.gold, 0.4), transform: 'translateY(-3px)' },
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                flexShrink: 0,
                borderRadius: 3,
                display: 'grid',
                placeItems: 'center',
                color: 'primary.main',
                backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.18 : 0.09),
              }}
            >
              {r.icon}
            </Box>
            <Box>
              <Typography variant="h5" component="h3" sx={{ mb: 0.75 }}>
                {r.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {r.desc}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Box>
    </Section>
  )
}