'use client'

import { Box, Button, Typography } from '@mui/material';
import Stack from './ui/Stack';
import { alpha, useTheme } from '@mui/material/styles';
import { Section, SectionHeading } from './Section';
import { brand } from '@/lib/theme';
import { CONTACT } from '@/lib/site';

const STEPS = [
  {
    n: '01',
    title: 'Share your health goal',
    desc: 'Tell us what you are looking for. No commitment - just a clear starting point.',
  },
  {
    n: '02',
    title: 'Receive initial guidance',
    desc: 'We help you understand your options and what a suitable treatment path may involve.',
  },
  {
    n: '03',
    title: 'Match with suitable clinics',
    desc: 'We connect you with clinics from our network that fit your needs and preferences.',
  },
  {
    n: '04',
    title: 'Review your treatment plan',
    desc: 'See the proposed approach, timeline, and estimate before you commit to anything.',
  },
  {
    n: '05',
    title: 'Travel with support',
    desc: 'Arrive with logistics coordinated and a clear plan for your time in Turkey.',
  },
  {
    n: '06',
    title: 'Continue aftercare remotely',
    desc: 'Follow-up guidance and clinic contact continue once you are back home.',
  },
];

export default function HowItWorks() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Section id="how-it-works" tinted>
      <SectionHeading
        eyebrow="How It Works"
        title="How Truscares Supports Your Treatment Journey"
        subtitle="Six clear steps — a simple, guided path from your first question to care, designed so you always know what comes next."
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {STEPS.map((s, i) => (
          <Box
            key={s.n}
            sx={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              p: { xs: 3.5, md: 4 },
              borderRadius: '24px',
              backgroundColor: 'background.paper',
              border: `1px solid ${theme.palette.divider}`,
              transition: 'transform .28s ease, border-color .28s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                borderColor: alpha(brand.gold, 0.5),
              },
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
              <Typography
                sx={{
                  fontSize: '2rem',
                  fontWeight: 750,
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  color: alpha(theme.palette.primary.main, isDark ? 0.9 : 0.85),
                }}
              >
                {s.n}
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  height: 2,
                  borderRadius: 2,
                  background: `linear-gradient(90deg, ${alpha(brand.gold, 0.6)}, transparent)`,
                  display: i === STEPS.length - 1 ? 'none' : 'block',
                }}
              />
            </Stack>
            <Typography
              variant="h4"
              component="h3"
              sx={{ mb: 1, overflowWrap: 'anywhere' }}
            >
              {s.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', overflowWrap: 'anywhere' }}
            >
              {s.desc}
            </Typography>
          </Box>
        ))}
      </Box>

      <Stack alignItems="center" sx={{ mt: 6 }}>
        <Button variant="contained" color="primary" size="large" href={CONTACT.consultationHref}>
          Start Free Consultation
        </Button>
      </Stack>
    </Section>
  );
}