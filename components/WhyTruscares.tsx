'use client';

import { Box, Card, CardContent, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import ConnectingAirportsOutlinedIcon from '@mui/icons-material/ConnectingAirportsOutlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import { Section, SectionHeading } from './Section';
import { brand, interactiveCardSx } from '@/lib/theme';

interface Item {
  icon: ReactNode;
  title: string;
  desc: string;
}

const ITEMS: Item[] = [
  {
    icon: <HubOutlinedIcon />,
    title: 'Curated clinic network',
    desc: 'We work with clinics chosen for their standards, experience, and consistent patient care - not the longest list.',
  },
  {
    icon: <FactCheckOutlinedIcon />,
    title: 'Transparent treatment planning',
    desc: 'You see the proposed approach, what to expect, and the questions worth asking before any decision is made.',
  },
  {
    icon: <VideocamOutlinedIcon />,
    title: 'Remote pre-assessment',
    desc: 'Share your goals and records from home. Initial guidance helps you understand your options before you travel.',
  },
  {
    icon: <ConnectingAirportsOutlinedIcon />,
    title: 'Travel coordination support',
    desc: 'Guidance on timing, logistics, and on-the-ground arrangements so your focus stays on your health.',
  },
  {
    icon: <ForumOutlinedIcon />,
    title: 'Multilingual communication',
    desc: 'Conversations in a language you are comfortable with, from first enquiry to follow-up.',
  },
  {
    icon: <VolunteerActivismOutlinedIcon />,
    title: 'Aftercare guidance',
    desc: 'Support does not end at discharge. We help you follow recovery instructions and stay connected with your clinic.',
  },
];

export default function WhyTruscares() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Section id="why-truscares">
      <SectionHeading
        eyebrow="Why Truscares"
        title="What Truscares does for you"
        subtitle="Treatment in another country raises real questions: logistics, language, and knowing what to expect. We handle the coordination so your attention stays on the care itself."
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {ITEMS.map((item) => (
          <Card
            key={item.title}
            sx={{
              height: '100%',
              backgroundColor: 'background.default',
              ...interactiveCardSx(isDark),
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  display: 'grid',
                  placeItems: 'center',
                  mb: 2,
                  color: 'secondary.main',
                  backgroundColor: alpha(brand.gold, isDark ? 0.18 : 0.1),
                }}
              >
                {item.icon}
              </Box>
              <Typography variant="h4" component="h3" sx={{ mb: 1 }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.desc}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Section>
  );
}
