'use client'

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Stack,
  Typography,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Section, SectionHeading } from './Section'
import AppLink from './ui/AppLink'
import { brand } from '@/lib/theme'
import WhatsappButton from './WhatsappButton'
import { HOME_FAQS, type Faq, type FaqCategory } from '@/lib/faqs'

function FaqItem({ f }: { f: Faq }) {
  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreRoundedIcon />}
        sx={{ px: 3, py: 0.5, '& .MuiAccordionSummary-content': { my: 2 } }}
      >
        <Typography variant="h6" component="h3">
          {f.q}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {f.a}
        </Typography>
      </AccordionDetails>
    </Accordion>
  )
}

export default function FAQ({
  categories,
  items = HOME_FAQS,
  showHeading = true,
  seeAll = false,
}: {
  /** Render grouped by category (used on the full /faq page). */
  categories?: FaqCategory[]
  /** Render a flat list (used on the homepage). Ignored when `categories` is set. */
  items?: Faq[]
  showHeading?: boolean
  seeAll?: boolean
}) {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'

  return (
    <Section id="faq">
      {showHeading && (
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="If something isn’t covered here, a quick consultation is the best way to get specifics for your situation."
        />
      )}

      <Box sx={{ maxWidth: 820, mx: 'auto' }}>
        {categories ? (
          <Stack spacing={{ xs: 4, md: 5 }}>
            {categories.map((cat) => (
              <Box key={cat.category}>
                <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
                  {cat.category}
                </Typography>
                <Stack spacing={1.5}>
                  {cat.items.map((f) => (
                    <FaqItem key={f.q} f={f} />
                  ))}
                </Stack>
              </Box>
            ))}
          </Stack>
        ) : (
          <Stack spacing={1.5}>
            {items.map((f) => (
              <FaqItem key={f.q} f={f} />
            ))}
          </Stack>
        )}

        {seeAll && (
          <Box sx={{ mt: 3.5, textAlign: 'center' }}>
            <AppLink
              href="/faq"
              underline="none"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                fontWeight: 600,
                color: 'primary.main',
                '&:hover': { color: 'secondary.main' },
              }}
            >
              See all questions
              <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </AppLink>
          </Box>
        )}

        <Box
          sx={{
            mt: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1.75,
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" component="p">
            Still have questions?
          </Typography>
          <WhatsappButton source="faq" variant="contained" color="secondary" size="large">
            Chat with our team on WhatsApp
          </WhatsappButton>
        </Box>

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            mt: 4,
            p: 2.5,
            borderRadius: 4,
            backgroundColor: alpha(brand.gold, isDark ? 0.12 : 0.07),
            border: `1px solid ${alpha(brand.gold, 0.25)}`,
          }}
        >
          <InfoOutlinedIcon sx={{ color: 'secondary.main', mt: 0.25 }} />
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Information on this website is for general guidance only and does not replace consultation
            with a licensed medical professional.
          </Typography>
        </Stack>
      </Box>
    </Section>
  )
}
