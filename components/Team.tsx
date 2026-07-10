'use client';

import { Box, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import Stack from './ui/Stack';
import { Section, eyebrowColor } from './Section';
import FeatureImage from './FeatureImage';

const POINTS = [
  'One dedicated coordinator, from first question to aftercare',
  'Multilingual support for patients from the USA, Europe & beyond',
  'A real person to answer questions in your timezone',
];

export default function Team() {
  return (
    <Section id="team">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' },
          gap: { xs: 4, md: 6 },
          alignItems: 'center',
        }}
      >
        <FeatureImage
          src="/content-img/TeamCoordinators.webp"
          alt="The Truscares patient coordination team supporting international patients"
          ratio="1 / 1"
          sizes="(max-width: 900px) 100vw, 480px"
        />

        <Box>
          <Typography variant="overline" sx={{ color: eyebrowColor, display: 'block' }}>
            Our Team
          </Typography>
          <Typography variant="h2" component="h2" sx={{ mt: 1.5, mb: 2.5 }}>
            The people guiding your care
          </Typography>
          <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 3, maxWidth: 560 }}>
            From your first message to your recovery back home, a dedicated Truscares coordinator
            stays with you - answering questions, coordinating with clinics, and making sure nothing
            falls through the cracks.
          </Typography>

          <Stack spacing={1.5}>
            {POINTS.map((p) => (
              <Stack key={p} direction="row" spacing={1.25} alignItems="center">
                <CheckRoundedIcon sx={{ fontSize: 18, color: 'success.main', flexShrink: 0 }} />
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {p}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
    </Section>
  );
}
