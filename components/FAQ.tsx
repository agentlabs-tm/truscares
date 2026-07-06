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
import { Section, SectionHeading } from './Section'
import { brand } from '@/lib/theme'
import WhatsappButton from './WhatsappButton'
import { FAQS } from '@/lib/faqs'

export default function FAQ() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="If something isn’t covered here, a quick consultation is the best way to get specifics for your situation."
      />

      <Box sx={{ maxWidth: 820, mx: 'auto' }}>
        <Stack spacing={1.5}>
          {FAQS.map((f) => (
            <Accordion key={f.q}>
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
          ))}
        </Stack>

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
            Information on this website is for general guidance only and does not replace
            consultation with a licensed medical professional.
          </Typography>
        </Stack>
      </Box>
    </Section>
  )
}