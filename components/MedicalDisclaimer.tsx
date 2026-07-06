'use client'

import { Container, Stack, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import HealthAndSafetyOutlinedIcon from '@mui/icons-material/HealthAndSafetyOutlined'
import { brand } from '@/lib/theme'

/**
 * E-E-A-T medical disclaimer. Reused across service pages so the trust language
 * is consistent everywhere. Set `contained={false}` when the parent already
 * provides a Container.
 */
export default function MedicalDisclaimer({ contained = true }: { contained?: boolean }) {
  const isDark = useTheme().palette.mode === 'dark'

  const inner = (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        p: 2.5,
        borderRadius: 4,
        backgroundColor: alpha(brand.gold, isDark ? 0.12 : 0.07),
        border: `1px solid ${alpha(brand.gold, 0.25)}`,
      }}
    >
      <HealthAndSafetyOutlinedIcon sx={{ color: 'secondary.main', mt: 0.25, flexShrink: 0 }} />
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Information on this website is for general guidance only and does not replace
        consultation with a licensed healthcare professional. Final diagnosis, treatment
        plans, and medical decisions are made by licensed medical providers.
      </Typography>
    </Stack>
  )

  return contained ? <Container sx={{ mb: { xs: 6, md: 8 } }}>{inner}</Container> : inner
}
