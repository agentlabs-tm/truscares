import { Box, Card, CardContent, Link, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import Stack from './ui/Stack'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import Diversity1RoundedIcon from '@mui/icons-material/Diversity1Rounded'
import { Section, SectionHeading } from './Section'
import { brand } from '../theme'

// Elegant line icons only — no cartoon glyphs.
import DentalOutlinedIcon from '@mui/icons-material/CleanHandsOutlined'
import SentimentSatisfiedAltRoundedIcon from '@mui/icons-material/SentimentSatisfiedAltRounded'
import ContentCutRoundedIcon from '@mui/icons-material/ContentCutRounded'
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined'
import HealingRoundedIcon from '@mui/icons-material/HealingRounded'
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined'

interface Treatment {
  icon: ReactNode
  title: string
  desc: string
  points: string[]
}

const TREATMENTS: Treatment[] = [
  {
    icon: <SentimentSatisfiedAltRoundedIcon />,
    title: 'Dental & Smile Design',
    desc: 'Restorative and cosmetic dentistry planned around a natural, healthy result.',
    points: ['Veneers & crowns', 'Implants', 'Full smile makeovers'],
  },
  {
    icon: <DentalOutlinedIcon />,
    title: 'Orthodontics',
    desc: 'Alignment options for adults and teens, matched to your goals and timeline.',
    points: ['Clear aligners', 'Braces', 'Bite correction'],
  },
  {
    icon: <ContentCutRoundedIcon />,
    title: 'Hair Restoration',
    desc: 'Modern hair implantation techniques focused on density and natural hairlines.',
    points: ['FUE technique', 'Hairline design', 'Beard & eyebrow'],
  },
  {
    icon: <MonitorHeartOutlinedIcon />,
    title: 'Full Health Checkups',
    desc: 'Comprehensive screening packages to understand your health with clarity.',
    points: ['Diagnostic imaging', 'Lab panels', 'Specialist review'],
  },
  {
    icon: <HealingRoundedIcon />,
    title: 'Surgical Treatments',
    desc: 'Coordination with hospitals and specialists for planned surgical care.',
    points: ['Plastic & reconstructive', 'General surgery', 'Specialty procedures'],
  },
  {
    icon: <SpaOutlinedIcon />,
    title: 'Aesthetic & Wellness Care',
    desc: 'Considered aesthetic and wellness options to support how you look and feel.',
    points: ['Skin treatments', 'Non-surgical care', 'Recovery & wellness'],
  },
]

function TreatmentCard({ t }: { t: Treatment }) {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Card
      sx={{
        height: '100%',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: alpha(brand.gold, 0.5),
          boxShadow: isDark
            ? '0 24px 50px rgba(0,0,0,.5)'
            : '0 24px 50px rgba(32,18,91,.12)',
        },
        '&:hover .tc-arrow': { transform: 'translateX(4px)' },
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
        <Box
          sx={{
            width: 54,
            height: 54,
            borderRadius: 3,
            display: 'grid',
            placeItems: 'center',
            mb: 2.5,
            color: 'primary.main',
            background: `linear-gradient(135deg, ${alpha(brand.purple, isDark ? 0.28 : 0.1)}, ${alpha(brand.gold, isDark ? 0.24 : 0.12)})`,
          }}
        >
          {t.icon}
        </Box>
        <Typography variant="h4" component="h3" sx={{ mb: 1 }}>
          {t.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          {t.desc}
        </Typography>
        <Stack spacing={1} sx={{ mb: 2.5 }}>
          {t.points.map((p) => (
            <Stack key={p} direction="row" spacing={1} alignItems="center">
              <CheckRoundedIcon sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="body2">{p}</Typography>
            </Stack>
          ))}
        </Stack>
        <Link
          href="#consultation"
          underline="none"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            fontWeight: 650,
            fontSize: '.9rem',
            color: 'secondary.main',
          }}
        >
          Learn more
          <ArrowForwardRoundedIcon
            className="tc-arrow"
            sx={{ fontSize: 17, transition: 'transform .2s ease' }}
          />
        </Link>
      </CardContent>
    </Card>
  )
}

export default function Treatments() {
  return (
    <Section id="treatments" tinted>
      <SectionHeading
        eyebrow="Treatments"
        title="Care Options Designed Around Your Health Goals"
        subtitle="From a single procedure to a complete treatment plan, we help you understand your options and connect with clinics suited to your needs."
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {TREATMENTS.map((t) => (
          <TreatmentCard key={t.title} t={t} />
        ))}
      </Box>

      <Stack
        direction="row"
        spacing={1.25}
        alignItems="center"
        justifyContent="center"
        sx={{ mt: 5, color: 'text.secondary' }}
      >
        <Diversity1RoundedIcon sx={{ fontSize: 20, color: 'secondary.main' }} />
        <Typography variant="body2">
          Not sure where to start? A free consultation helps you find the right path.
        </Typography>
      </Stack>
    </Section>
  )
}
