'use client'

import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import Image from 'next/image'
import type { ReactNode } from 'react'
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded'
import BiotechOutlinedIcon from '@mui/icons-material/BiotechOutlined'
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import { Section, SectionHeading } from './Section'
import { brand, interactiveCardSx } from '@/lib/theme'

const FEATURES: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <ApartmentRoundedIcon />,
    title: 'Modern dental & hair centers',
    desc: 'Purpose-built clinics with contemporary equipment and dedicated international patient teams.',
  },
  {
    icon: <LocalHospitalOutlinedIcon />,
    title: 'Hospitals & specialty clinics',
    desc: 'Access to broader surgical and specialist care through established medical facilities.',
  },
  {
    icon: <BiotechOutlinedIcon />,
    title: 'Digital imaging & diagnostics',
    desc: 'Imaging, diagnostics, and digital treatment planning that inform clearer decisions.',
  },
  {
    icon: <PublicRoundedIcon />,
    title: 'International patient experience',
    desc: 'Clinics accustomed to welcoming patients from abroad, with support built around them.',
  },
]

export default function ClinicExperience() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'

  return (
    <Section id="clinics">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' },
          gap: { xs: 5, md: 8 },
          alignItems: 'center',
        }}
      >
        {/* Left: visual panel */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: 7,
            overflow: 'hidden',
            minHeight: { xs: 300, md: 420 },
            p: { xs: 4, md: 5 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            border: `1px solid ${theme.palette.divider}`,
            background: isDark
              ? `linear-gradient(155deg, #1A1F38 0%, #0E1122 100%)`
              : `linear-gradient(155deg, ${brand.purple} 0%, ${brand.purpleSoft} 100%)`,
            color: '#fff',
          }}
        >
          <Image
            src="/content-img/ClinicExperience.webp"
            alt="A modern clinic interior in Turkey set up for patients travelling from abroad"
            fill
            sizes="(max-width: 900px) 100vw, 520px"
            style={{ objectFit: 'cover' }}
          />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              background: `linear-gradient(180deg, ${alpha('#0E1122', 0.2)} 0%, ${alpha('#0E1122', 0.78)} 100%)`,
            }}
          />
          <Stack spacing={1.5} sx={{ position: 'relative', zIndex: 2, mt: 'auto' }}>
            <Typography variant="overline" sx={{ color: alpha('#fff', 0.75) }}>
              The clinic experience
            </Typography>
            <Typography variant="h3" component="p" sx={{ color: '#fff', maxWidth: 340 }}>
              Modern facilities, organised around visiting patients
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.82), maxWidth: 360 }}>
              We work with clinics in Turkey that pair current technology with care structured for
              people travelling for treatment.
            </Typography>
          </Stack>
        </Box>

        {/* Right: feature cards */}
        <Box>
          <SectionHeading
            align="left"
            eyebrow="Clinics"
            title="What a Truscares clinic partner looks like"
            subtitle="We prioritize environments where quality of care and patient experience come together."
            maxWidth={520}
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 2.5,
            }}
          >
            {FEATURES.map((f) => (
              <Card
                key={f.title}
                sx={{
                  height: '100%',
                  backgroundColor: 'background.default',
                  ...interactiveCardSx(isDark),
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: 'grid',
                      placeItems: 'center',
                      mb: 1.75,
                      color: 'secondary.main',
                      backgroundColor: alpha(brand.gold, isDark ? 0.18 : 0.1),
                    }}
                  >
                    {f.icon}
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ mb: 0.75 }}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {f.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
          <Typography
            variant="caption"
            sx={{ display: 'block', mt: 3, color: 'text.secondary' }}
          >
            Specific accreditations and certifications are shared during your consultation
            based on the clinic matched to your care.
          </Typography>
        </Box>
      </Box>
    </Section>
  )
}