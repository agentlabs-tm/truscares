'use client';

import { Box, Card, CardContent, Chip, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import Stack from './ui/Stack';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { Section, SectionHeading } from './Section';
import FeatureImage from './FeatureImage';
import { brand } from '@/lib/theme';

interface Phase {
  icon: ReactNode;
  tag: string;
  title: string;
  items: string[];
}

const PHASES: Phase[] = [
  {
    icon: <FlightTakeoffRoundedIcon />,
    tag: 'Before arrival',
    title: 'Prepare with confidence',
    items: ['Online consultation', 'Document & photo review', 'Treatment estimate'],
  },
  {
    icon: <MedicalServicesOutlinedIcon />,
    tag: 'During visit',
    title: 'Care, coordinated',
    items: [
      'Clinic appointment',
      'Medical examination',
      'Procedure / treatment',
      'Hotel & transfer coordination',
    ],
  },
  {
    icon: <HomeRoundedIcon />,
    tag: 'After treatment',
    title: 'Supported back home',
    items: ['Recovery instructions', 'Follow-up support', 'Long-term care guidance'],
  },
];

export default function PatientJourney() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Section id="journey" tinted>
      <SectionHeading
        eyebrow="Patient Journey"
        title="Supported before, during, and after your trip"
        subtitle="Every stage is planned so you feel prepared and cared for - from the first message to your recovery at home."
      />

      <FeatureImage
        src="/content-img/PatientJourneyCardsC3.png"
        alt="A patient's journey to Turkey: online consultation before arrival, coordinated care during the visit, and follow-up support back home"
        sizes="(max-width: 1200px) 100vw, 1152px"
        sx={{ mb: { xs: 4, md: 6 } }}
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {PHASES.map((phase, i) => (
          <Card
            key={phase.tag}
            sx={{
              position: 'relative',
              height: '100%',
              overflow: 'visible',
              '&:hover': { transform: 'translateY(-5px)', borderColor: alpha(brand.gold, 0.45) },
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2.5 }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 3,
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                    background: `linear-gradient(135deg, ${brand.purpleSoft}, ${brand.gold})`,
                  }}
                >
                  {phase.icon}
                </Box>
                <Chip
                  label={`Step ${i + 1}`}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    color: 'secondary.main',
                    backgroundColor: alpha(brand.gold, isDark ? 0.18 : 0.1),
                  }}
                />
              </Stack>
              <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                {phase.tag}
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mb: 2 }}>
                {phase.title}
              </Typography>
              <Stack spacing={1.25}>
                {phase.items.map((item) => (
                  <Stack key={item} direction="row" spacing={1.25} alignItems="center">
                    <CheckCircleRoundedIcon sx={{ fontSize: 19, color: 'success.main' }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Section>
  );
}
