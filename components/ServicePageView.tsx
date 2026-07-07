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

/**
 * Renders a full dedicated treatment/service page from a ServiceContent entry:
 * breadcrumb, single H1, intro, H3 highlight cards, cross-links to the other
 * services (descriptive anchors, good internal linking), and the disclaimer.
 * The route wrapper adds Navbar, Footer, FinalCTA, and Service JSON-LD.
 */
export default function ServicePageView({ service }: { service: ServiceContent }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const related = SERVICES.filter((s) => s.path !== service.path);
  const source = `treatment-${service.path.slice(1)}`;

  return (
    <>
      {/* Hero header */}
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

            {/* Service imagery */}
            <Box
              sx={{
                position: 'relative',
                display: { xs: 'none', md: 'block' },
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

      {/* Highlights */}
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

      {/* Cross-links to other services */}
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
