'use client';

import { Box, Button, Card, CardContent, Container, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import NextLink from 'next/link';
import Image from 'next/image';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import Stack from './ui/Stack';
import AppLink from './ui/AppLink';
import { Section, SectionHeading, eyebrowColor } from './Section';
import WhatsappButton from './WhatsappButton';
import MedicalDisclaimer from './MedicalDisclaimer';
import { brand } from '@/lib/theme';
import { treatmentMessage } from '@/lib/config/whatsapp';
import { SERVICES, type ServiceContent } from '@/lib/services';

const PLANNING_STEPS: { title: string; desc: string }[] = [
  { title: 'Share your goal', desc: 'Tell us what you are considering; we outline the options that fit.' },
  { title: 'Send details', desc: 'Photos, documents, or reports help the clinic assess your case.' },
  { title: 'Review a plan', desc: 'The clinic prepares a proposed plan and estimate for you to review.' },
  { title: 'Confirm and schedule', desc: 'When you are ready, we coordinate dates, travel, and appointments.' },
];

const TRAVEL_NOTES: string[] = [
  'Length of stay depends on the treatment and is confirmed in your plan.',
  'Some treatments involve follow-up visits or remote check-ins.',
  'We help coordinate airport transfers and accommodation near the clinic.',
  'Passports, visas, and travel insurance remain the patient’s responsibility.',
];

const AFTERCARE_NOTES: string[] = [
  'You receive recovery instructions from the treating clinic.',
  'Truscares stays in touch for follow-up questions once you are home.',
  'We help you keep your own doctor informed where useful.',
];

export default function ServicePageView({ service }: { service: ServiceContent }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const related = SERVICES.filter((s) => s.path !== service.path);
  const source = `treatment-${service.path.slice(1)}`;

  return (
    <>
      <Box
        component="section"
        sx={{
          pt: { xs: 13, md: 17 },
          pb: { xs: 6, md: 9 },
          backgroundColor: 'background.default',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
              gap: { xs: 4, md: 6 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 3, color: 'text.secondary', fontSize: '.85rem', flexWrap: 'wrap' }}
              >
                <AppLink href="/" underline="hover" color="inherit">
                  Home
                </AppLink>
                <Box component="span" aria-hidden>
                  /
                </Box>
                <AppLink href="/treatments" underline="hover" color="inherit">
                  Treatments
                </AppLink>
                <Box component="span" aria-hidden>
                  /
                </Box>
                <Box component="span" sx={{ color: 'text.primary' }}>
                  {service.name}
                </Box>
              </Stack>

              <Typography variant="overline" sx={{ color: eyebrowColor, display: 'block' }}>
                Treatments in Turkey
              </Typography>
              <Typography
                variant="h1"
                component="h1"
                sx={{ mt: 1.5, mb: 3, maxWidth: 780, fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)' }}
              >
                {service.h1}
              </Typography>
              {service.intro.map((p, i) => (
                <Typography
                  key={i}
                  variant="subtitle1"
                  sx={{ color: 'text.secondary', maxWidth: 720, mb: 2 }}
                >
                  {p}
                </Typography>
              ))}

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ mt: 3 }}
                alignItems={{ xs: 'stretch', sm: 'center' }}
              >
                <WhatsappButton
                  source={source}
                  message={treatmentMessage(service.name)}
                  variant="contained"
                  color="primary"
                >
                  Ask About {service.name}
                </WhatsappButton>
                <Button
                  variant="text"
                  component={NextLink}
                  href="/#how-it-works"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                >
                  See how it works
                </Button>
              </Stack>
            </Box>

            <Box
              sx={{
                position: 'relative',
                aspectRatio: '3 / 2',
                borderRadius: 6,
                overflow: 'hidden',
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: isDark ? '0 30px 70px rgba(0,0,0,.5)' : '0 30px 70px rgba(32,18,91,.15)',
              }}
            >
              <Image
                src={service.image}
                alt={`${service.h1} - Truscares partner clinic in Turkey`}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 480px"
                style={{ objectFit: 'cover' }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      <Section>
        <SectionHeading
          align="left"
          eyebrow="What's included"
          title="What your care can include"
          subtitle="Every plan is tailored by the clinic to your needs. These are the options we commonly help international patients explore."
          maxWidth={640}
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {service.highlights.map((h) => (
            <Card key={h.title} sx={{ height: '100%', backgroundColor: 'background.default' }}>
              <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 2,
                      flexShrink: 0,
                      display: 'grid',
                      placeItems: 'center',
                      color: 'success.main',
                      backgroundColor: alpha(theme.palette.success.main, isDark ? 0.2 : 0.12),
                    }}
                  >
                    <CheckRoundedIcon sx={{ fontSize: 18 }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" component="h3" sx={{ mb: 0.75 }}>
                      {h.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {h.desc}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Section>

      <Section tinted>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <SectionHeading
              align="left"
              eyebrow="Is this for you"
              title={`Who may consider ${service.name.toLowerCase()}`}
              maxWidth={460}
            />
            <Stack spacing={2}>
              {service.considerations.map((c) => (
                <Stack key={c} direction="row" spacing={1.5} alignItems="flex-start">
                  <CheckRoundedIcon
                    sx={{ fontSize: 20, color: 'success.main', flexShrink: 0, mt: '2px' }}
                  />
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    {c}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
          <Box>
            <SectionHeading
              align="left"
              eyebrow="The process"
              title="How planning works"
              maxWidth={460}
            />
            <Stack spacing={2.5}>
              {PLANNING_STEPS.map((s, i) => (
                <Stack key={s.title} direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      flexShrink: 0,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: '.85rem',
                      fontWeight: 700,
                      color: 'primary.main',
                      backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.2 : 0.09),
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 600, mb: 0.25 }}>{s.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {s.desc}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Box>
      </Section>

      <Section>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <SectionHeading
              align="left"
              eyebrow="Come prepared"
              title="Questions to ask your clinic"
              subtitle="Bring these to your consultation so you can compare options with confidence."
              maxWidth={460}
            />
            <Stack spacing={1.5}>
              {service.questions.map((q) => (
                <Box
                  key={q}
                  sx={{
                    p: { xs: 2.25, md: 2.5 },
                    borderRadius: 3,
                    backgroundColor: 'background.default',
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {q}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
          <Box>
            <SectionHeading
              align="left"
              eyebrow="Practicalities"
              title="Travel and aftercare"
              maxWidth={460}
            />
            <Typography variant="overline" sx={{ color: eyebrowColor, display: 'block', mb: 1 }}>
              Planning your visit
            </Typography>
            <Stack spacing={1.25} sx={{ mb: 3 }}>
              {TRAVEL_NOTES.map((t) => (
                <Stack key={t} direction="row" spacing={1.25} alignItems="flex-start">
                  <CheckRoundedIcon
                    sx={{ fontSize: 18, color: 'secondary.main', flexShrink: 0, mt: '2px' }}
                  />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {t}
                  </Typography>
                </Stack>
              ))}
            </Stack>
            <Typography variant="overline" sx={{ color: eyebrowColor, display: 'block', mb: 1 }}>
              After you return home
            </Typography>
            <Stack spacing={1.25}>
              {AFTERCARE_NOTES.map((t) => (
                <Stack key={t} direction="row" spacing={1.25} alignItems="flex-start">
                  <CheckRoundedIcon
                    sx={{ fontSize: 18, color: 'secondary.main', flexShrink: 0, mt: '2px' }}
                  />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {t}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Box>
      </Section>

      <Section tinted>
        <SectionHeading
          align="left"
          eyebrow="Explore more"
          title="Other treatments in Turkey"
          maxWidth={640}
        />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2,
          }}
        >
          {related.map((s) => (
            <AppLink
              key={s.path}
              href={s.path}
              underline="none"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                p: { xs: 2.5, md: 3 },
                borderRadius: 4,
                backgroundColor: 'background.paper',
                border: `1px solid ${theme.palette.divider}`,
                color: 'text.primary',
                transition: 'border-color .2s ease, transform .2s ease',
                '&:hover': {
                  borderColor: alpha(brand.gold, 0.5),
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box>
                <Typography variant="h6" component="span" sx={{ display: 'block' }}>
                  {s.name} in Turkey
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {s.serviceType}
                </Typography>
              </Box>
              <ArrowForwardRoundedIcon sx={{ color: 'secondary.main', flexShrink: 0 }} />
            </AppLink>
          ))}
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <MedicalDisclaimer contained={false} />
        </Box>
      </Section>
    </>
  );
}
