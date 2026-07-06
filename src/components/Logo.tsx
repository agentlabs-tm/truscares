import { Box, useTheme } from '@mui/material'

/**
 * Official TRUS Care horizontal logo lockup (emblem + "TRUS Care" wordmark).
 * Uses the navy artwork on light surfaces and a light-recolored variant in
 * dark mode so the wordmark stays legible. Pass `compact` for the icon-only
 * emblem (tight spaces).
 */
const HORIZONTAL_LIGHT = '/PNG/horizontal-compact/truscares-horizontal-compact-master.png'
const HORIZONTAL_DARK = '/PNG/horizontal-compact/truscares-horizontal-compact-dark-master.png'
const ICON = '/PNG/icon/truscares-icon-128x128.png'

export default function Logo({ compact = false }: { compact?: boolean }) {
  const isDark = useTheme().palette.mode === 'dark'
  const src = compact ? ICON : isDark ? HORIZONTAL_DARK : HORIZONTAL_LIGHT

  return (
    <Box
      component="a"
      href="#top"
      aria-label="TRUS Care home"
      sx={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
    >
      <Box
        component="img"
        src={src}
        alt="TRUS Care"
        sx={{
          display: 'block',
          height: compact ? 38 : { xs: 34, md: 40 },
          width: 'auto',
        }}
      />
    </Box>
  )
}
