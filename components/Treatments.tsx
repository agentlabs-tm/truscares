'use client';

import { Box, Card, CardContent, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import Stack from './ui/Stack';
import AppLink from './ui/AppLink';
import FeatureImage from './FeatureImage';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Diversity1RoundedIcon from '@mui/icons-material/Diversity1Rounded';
import { Section, SectionHeading } from './Section';
import { brand } from '@/lib/theme';
import { WHATSAPP_GREEN, WHATSAPP_GREEN_HOVER, treatmentMessage } from '@/lib/config/whatsapp';
import WhatsappButton from './WhatsappButton';

/** Stable analytics slug from a treatment title, e.g. "Hair Restoration" → "hair-restoration". */
const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Elegant line icons only - no cartoon glyphs.
import DentalOutlinedIcon from '@mui/icons-material/CleanHandsOutlined';
import SentimentSatisfiedAltRoundedIcon from '@mui/icons-material/SentimentSatisfiedAltRounded';
import ContentCutRoundedIcon from '@mui/icons-material/ContentCutRounded';
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined';
import HealingRoundedIcon from '@mui/icons-material/HealingRounded';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';

interface Treatment {
  icon: ReactNode;
  title: string;
  desc: string;
  points: string[];
  /** Dedicated service page, when one exists. */
  route?: string;
}

const TREATMENTS: Treatment[] = [
  {
    icon: <SentimentSatisfiedAltRoundedIcon />,
    title: 'Dental & Smile Design',
    desc: 'Restorative and cosmetic dentistry planned around a natural, healthy result.',
    points: ['Veneers & crowns', 'Implants', 'Full smile makeovers'],
    route: '/dental',
  },
  {
    icon: <DentalOutlinedIcon />,
    title: 'Orthodontics',
    desc: 'Alignment options for adults and teens, matched to your goals and timeline.',
    points: ['Clear aligners', 'Braces', 'Bite correction'],
    route: '/orthodontics',
  },
  {
    icon: <ContentCutRoundedIcon />,
    title: 'Hair Restoration',
    desc: 'Modern hair implantation techniques focused on density and natural hairlines.',
    points: ['FUE technique', 'Hairline design', 'Beard & eyebrow'],
    route: '/hair-transplant',
  },
  {
    icon: <MonitorHeartOutlinedIcon />,
    title: 'Full Health Checkups',
    desc: 'Comprehensive screening packages to understand your health with clarity.',
    points: ['Diagnostic imaging', 'Lab panels', 'Specialist review'],
    route: '/health-checkups',
  },
  {
    icon: <HealingRoundedIcon />,
    title: 'Surgical Treatments',
    desc: 'Coordination with hospitals and specialists for planned surgical care.',
    points: ['Plastic & reconstructive', 'General surgery', 'Specialty procedures'],
    route: '/surgery',
  },
  {
    icon: <SpaOutlinedIcon />,
    title: 'Aesthetic & Wellness Care',
    desc: 'Considered aesthetic and wellness options to support how you look and feel.',
    points: ['Skin treatments', 'Non-surgical care', 'Recovery & wellness'],
    route: '/aesthetics',
  },
];

function TreatmentCard({ t }: { t: Treatment }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Card
      sx={{
        height: '100%',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: alpha(brand.gold, 0.5),
          boxShadow: isDark ? '0 24px 50px rgba(0,0,0,.5)' : '0 24px 50px rgba(32,18,91,.12)',
        },
      }}
    >
      <CardContent
        sx={{ p: { xs: 3, md: 3.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        <Box
          sx={{
            width: 54,
            height: 54,
            borderRadius: 3,
            display: 'grid',
            placeItems: 'center',
            mb: 2.5,
            color: 'primary.main',
            background: `linear-gradient(135deg, ${alpha(
              brand.purple,
              isDark ? 0.28 : 0.1
            )}, ${alpha(brand.gold, isDark ? 0.24 : 0.12)})`,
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
        <Stack spacing={1} sx={{ mb: 3 }}>
          {t.points.map((p) => (
            <Stack key={p} direction="row" spacing={1} alignItems="center">
              <CheckRoundedIcon sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="body2">{p}</Typography>
            </Stack>
          ))}
        </Stack>
        <Box sx={{ mt: 'auto' }}>
          <WhatsappButton
            source={`treatment-${slugify(t.title)}`}
            message={treatmentMessage(t.title)}
            variant="outlined"
            fullWidth
            sx={{
              borderColor: alpha(WHATSAPP_GREEN, isDark ? 0.55 : 0.45),
              color: WHATSAPP_GREEN_HOVER,
              '&:hover': {
                borderColor: WHATSAPP_GREEN,
                backgroundColor: alpha(WHATSAPP_GREEN, isDark ? 0.14 : 0.08),
              },
            }}
          >
            Ask About This Treatment
          </WhatsappButton>
          {t.route && (
            <AppLink
              href={t.route}
              underline="none"
              sx={{
                mt: 1.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                fontSize: '.9rem',
                fontWeight: 600,
                color: 'primary.main',
                '&:hover': { color: 'secondary.main' },
              }}
            >
              Explore {t.title} in Turkey
              <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
            </AppLink>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Treatments() {
  return (
    <Section id="treatments" tinted>
      <SectionHeading
        eyebrow="Treatments"
        title="Dental, Hair, Checkup, and Surgical Treatment Options"
        subtitle="From a single procedure to a complete treatment plan, we help international patients understand their options and connect with clinics in Turkey suited to their needs."
      />
      <FeatureImage
        src="/content-img/TreatmentCardsX6.png"
        alt="Dental, hair restoration, health checkup, and surgical treatment options in Turkey"
        sizes="(max-width: 1200px) 100vw, 1152px"
        sx={{ mb: { xs: 4, md: 6 } }}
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
  );
}
