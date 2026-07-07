'use client';

import { Box, Chip, Stack, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import { Section, SectionHeading } from './Section';
import { brand } from '@/lib/theme';

// Intentionally no invented names or reviews - placeholders only.
const PLACEHOLDERS = [
  {
    icon: <FormatQuoteRoundedIcon />,
    label: 'Patient stories',
    text: 'Real patient stories coming soon.',
  },
  {
    icon: <PhotoLibraryOutlinedIcon />,
    label: 'Results gallery',
    text: 'Before / after gallery coming soon.',
  },
];

export default function Testimonials() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Section id="stories" tinted>
      <SectionHeading
        eyebrow="Patient Voices"
        title="Experiences worth sharing"
        subtitle="We are gathering verified patient stories and results. In the meantime, we would rather show you nothing than anything that isn’t genuine."
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {PLACEHOLDERS.map((p) => (
          <Box
            key={p.label}
            sx={{
              position: 'relative',
              p: { xs: 4, md: 5 },
              minHeight: 200,
              borderRadius: 6,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              backgroundColor: 'background.paper',
              border: `1.5px dashed ${isDark ? alpha('#fff', 0.16) : alpha(brand.purple, 0.18)}`,
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 3,
                display: 'grid',
                placeItems: 'center',
                mb: 2,
                color: 'secondary.main',
                backgroundColor: alpha(brand.gold, isDark ? 0.16 : 0.1),
              }}
            >
              {p.icon}
            </Box>
            <Typography variant="h4" component="p" sx={{ mb: 1 }}>
              {p.text}
            </Typography>
            <Stack direction="row">
              <Chip
                label="Placeholder"
                size="small"
                sx={{
                  fontWeight: 700,
                  color: 'text.secondary',
                  backgroundColor: alpha(theme.palette.text.primary, 0.06),
                }}
              />
            </Stack>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
