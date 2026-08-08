'use client'

import { Box, Container, Divider, Link, Typography } from '@mui/material';
import Stack from './ui/Stack';
import AppLink from './ui/AppLink';
import { alpha, useTheme } from '@mui/material/styles';
import Logo from './Logo';
import WhatsappButton from './WhatsappButton';
import { WHATSAPP_GREEN, WHATSAPP_GREEN_HOVER } from '@/lib/config/whatsapp';
import { CONTACT } from '@/lib/site';

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Treatments',
    links: [
      { label: 'Dental & Smile Design', href: '/dental' },
      { label: 'Orthodontics', href: '/orthodontics' },
      { label: 'Hair Restoration', href: '/hair-transplant' },
      { label: 'Health Checkups', href: '/health-checkups' },
      { label: 'Surgical Treatments', href: '/surgery' },
      { label: 'Aesthetic & Wellness', href: '/aesthetics' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Clinic Standards', href: '/#standards' },
      { label: 'Patient Journey', href: '/#journey' },
      { label: 'Why Turkey', href: '/why-turkey' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Why Truscares', href: '/#why-truscares' },
      { label: 'Clinics', href: '/#clinics' },
      { label: 'All Treatments', href: '/treatments' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

export default function Footer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.default',
        borderTop: `1px solid ${theme.palette.divider}`,
        pt: { xs: 7, md: 9 },
        pb: 5,
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1.4fr 1fr', md: '1.6fr repeat(4, 1fr)' },
            gap: { xs: 5, md: 4 },
          }}
        >
          {/* Brand column */}
          <Box>
            <Logo />
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, maxWidth: 300 }}>
              Truscares helps patients from abroad plan treatment in Turkey: choosing a clinic,
              coordinating the trip, and staying in touch afterwards.
            </Typography>
          </Box>

          {COLUMNS.map((col) => (
            <Stack key={col.heading} spacing={1.25}>
              <Typography
                variant="overline"
                sx={{ color: 'text.primary', mb: 0.5, letterSpacing: '0.08em' }}
              >
                {col.heading}
              </Typography>
              {col.links.map((l) => (
                <AppLink
                  key={l.label}
                  href={l.href}
                  underline="none"
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: 'secondary.main' },
                  }}
                >
                  {l.label}
                </AppLink>
              ))}
            </Stack>
          ))}

          {/* Contact column */}
          <Stack spacing={1.25}>
            <Typography
              variant="overline"
              sx={{ color: 'text.primary', mb: 0.5, letterSpacing: '0.08em' }}
            >
              Contact
            </Typography>
            <Link
              href={CONTACT.phoneHref}
              underline="none"
              variant="body2"
              sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
            >
              {CONTACT.phone}
            </Link>
            <Link
              href={`mailto:${CONTACT.email}`}
              underline="none"
              variant="body2"
              sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
            >
              {CONTACT.email}
            </Link>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {CONTACT.location}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600, mt: 1.5 }}>
              Questions?
            </Typography>
            <WhatsappButton
              source="footer"
              variant="outlined"
              size="small"
              sx={{
                alignSelf: 'flex-start',
                mt: 0.5,
                px: 1.75,
                whiteSpace: 'nowrap',
                borderColor: alpha(WHATSAPP_GREEN, 0.5),
                color: isDark ? WHATSAPP_GREEN : WHATSAPP_GREEN_HOVER,
                '& .MuiButton-startIcon': { mr: 0.75 },
                '&:hover': {
                  borderColor: WHATSAPP_GREEN,
                  backgroundColor: alpha(WHATSAPP_GREEN, 0.08),
                },
              }}
            >
              Chat on WhatsApp
            </WhatsappButton>
          </Stack>
        </Box>

        <Divider sx={{ my: { xs: 4, md: 5 } }} />

        <Typography
          variant="caption"
          sx={{ display: 'block', color: 'text.secondary', maxWidth: 900, mb: 3 }}
        >
          Truscares is a healthcare coordination and patient guidance platform. Final diagnosis,
          treatment recommendations, and medical decisions are made by licensed healthcare
          providers. Information on this website is for general guidance only and does not replace
          consultation with a licensed medical professional.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            © {2026} Truscares. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            <AppLink
              href="/privacy"
              underline="none"
              variant="caption"
              sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
            >
              Privacy
            </AppLink>
            <AppLink
              href="/terms"
              underline="none"
              variant="caption"
              sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
            >
              Terms
            </AppLink>
            <AppLink
              href="/accessibility"
              underline="none"
              variant="caption"
              sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
            >
              Accessibility
            </AppLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}