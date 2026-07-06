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
import { brand } from '../theme'
import WhatsappButton from './WhatsappButton'

const FAQS = [
  {
    q: 'Is the consultation free?',
    a: 'Yes. Your initial consultation with Truscares is free and carries no obligation. It is a chance to understand your options and ask questions before making any decision.',
  },
  {
    q: 'Which treatments can Truscares help with?',
    a: 'We help with dental and smile design, orthodontics, hair restoration, full health checkups, surgical treatments, and a range of aesthetic and wellness care. If you are unsure, we can help you find the right direction.',
  },
  {
    q: 'Do I choose the clinic?',
    a: 'Yes. We match you with suitable clinics from our network based on your needs, but the final choice is always yours. We are here to inform your decision, not make it for you.',
  },
  {
    q: 'Can I get an estimate before traveling?',
    a: 'In most cases, yes. After reviewing your goals and any documents or photos you share, the clinic can prepare a treatment estimate so you understand the plan before you travel.',
  },
  {
    q: 'Does Truscares arrange flights or hotels?',
    a: 'We provide travel coordination support and guidance, including help with timing and on-the-ground arrangements. Specific booking arrangements are confirmed during your planning process.',
  },
  {
    q: 'Is medical advice provided online?',
    a: 'Truscares offers general guidance and helps you connect with clinics. Diagnosis and medical advice are provided by licensed healthcare professionals at the clinic, not as a replacement for an in-person assessment.',
  },
  {
    q: 'What happens after treatment?',
    a: 'You receive recovery instructions and continued follow-up support. We help you stay connected with your clinic for long-term care guidance once you are back home.',
  },
]

export default function FAQ() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions, answered clearly"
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
