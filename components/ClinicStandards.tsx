'use client';

import { Box, Typography } from '@mui/material';
import Stack from './ui/Stack';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { Section, SectionHeading } from './Section';

const CRITERIA: { title: string; desc: string }[] = [
  {
    title: 'Provider licensing',
    desc: 'Treating providers hold the licenses required to practise in their field.',
  },
  {
    title: 'Facility standards',
    desc: 'Clinics are reviewed for equipment, hygiene, and the standards expected of a modern facility.',
  },
  {
    title: 'Relevant treatment experience',
    desc: 'Demonstrated experience with the specific procedures a patient is considering.',
  },
  {
    title: 'Diagnostics and planning',
    desc: 'Access to imaging and structured treatment planning before any decision is made.',
  },
  {
    title: 'International patient support',
    desc: 'Established processes for patients travelling from abroad, including scheduling and interpretation.',
  },
  {
    title: 'Communication and aftercare',
    desc: 'A clear point of contact and a defined path for follow-up questions after treatment.',
  },
  {
    title: 'Transparent documentation',
    desc: 'Written treatment plans and estimates you can review before you commit.',
  },
];

export default function ClinicStandards() {
  return (
    <Section id="standards">
      <SectionHeading
        align="left"
        eyebrow="Clinic selection standards"
        title="How we evaluate clinic partners"
        subtitle="These are the criteria we use when reviewing clinics and matching patients. They describe our selection process, not a guarantee of any outcome — every case is assessed individually by the treating provider."
        maxWidth={680}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          columnGap: { xs: 3, md: 6 },
          rowGap: { xs: 2.5, md: 3 },
        }}
      >
        {CRITERIA.map((c) => (
          <Stack key={c.title} direction="row" spacing={1.5} alignItems="flex-start">
            <CheckRoundedIcon sx={{ fontSize: 20, color: 'success.main', flexShrink: 0, mt: '2px' }} />
            <Box>
              <Typography sx={{ fontWeight: 600, mb: 0.25 }}>{c.title}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {c.desc}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Box>
      <Typography
        variant="body2"
        sx={{ color: 'text.secondary', mt: { xs: 4, md: 5 }, maxWidth: 680 }}
      >
        The specific accreditations and certifications that apply to your care are shared during
        your consultation, based on the clinic matched to your treatment.
      </Typography>
    </Section>
  );
}
