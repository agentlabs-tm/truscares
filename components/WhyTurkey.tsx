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
import { interactiveCardSx } from '@/lib/theme'

const REASONS: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <WorkspacePremiumOutlinedIcon />,
    title: 'Experienced providers',
    desc: 'Many clinics have treated patients from abroad and are set up for their needs.',
  },
  {
    icon: <ApartmentOutlinedIcon />,
    title: 'Modern private facilities',
    desc: 'Contemporary equipment and technology across dental, hair, and surgical care.',
  },
  {
    icon: <PaymentsOutlinedIcon />,
    title: 'Cost differences',
    desc: 'Treatment costs can differ from those at home. Your estimate is confirmed by the clinic before you travel.',
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: 'Travel infrastructure',
    desc: 'An established ecosystem for medical travel, from transfers to interpretation and accommodation.',
  },
]

export default function WhyTurkey() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Section id="why-turkey">
      <SectionHeading
        eyebrow="Why Turkey"
        title="Why patients consider Turkey for treatment"
        subtitle="Turkey is a well-established destination for medical travel, with private facilities, experienced providers, and infrastructure built around patients arriving from abroad."
      />
      <FeatureImage
        src="/content-img/WhyTurkey.webp"
        alt="A modern private clinic in Turkey that treats patients travelling from abroad"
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
              ...interactiveCardSx(isDark),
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
      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          p: { xs: 2.5, md: 3 },
          borderRadius: 4,
          borderLeft: `3px solid ${theme.palette.secondary.main}`,
          backgroundColor: alpha(theme.palette.secondary.main, isDark ? 0.1 : 0.06),
        }}
      >
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Treatment suitability, provider qualifications, total cost, recovery needs, and travel
          risks should be weighed individually. Cost alone should not decide a healthcare choice.
        </Typography>
      </Box>
    </Section>
  )
}