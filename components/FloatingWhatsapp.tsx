'use client'

import { Box, Typography, Zoom, useMediaQuery, useTheme } from '@mui/material'
import { alpha } from '@mui/material/styles'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { WHATSAPP_GREEN } from '@/lib/config/whatsapp'
import { buildWhatsappLink, openWhatsapp } from '@/lib/utils/whatsapp'

/**
 * The single, persistent WhatsApp affordance — a labeled pill in the
 * bottom-right corner. A visible label reads more clearly than a bare icon FAB.
 * iPhone safe-area insets keep it clear of the browser toolbar; on phones it
 * collapses to a compact single-line label so it never covers content.
 */
export default function FloatingWhatsapp() {
  const theme = useTheme()
  const isDark = theme.palette.mode === 'dark'
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Zoom in style={{ transitionDelay: '250ms' }}>
      <Box
        component="a"
        href={buildWhatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          event.preventDefault()
          openWhatsapp({ source: 'floating' })
        }}
        aria-label="Chat with us on WhatsApp"
        sx={{
          position: 'fixed',
          zIndex: 1150,
          right: 'calc(env(safe-area-inset-right, 0px) + 24px)',
          bottom: {
            xs: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
            md: 'calc(env(safe-area-inset-bottom, 0px) + 24px)',
          },
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1.25,
          pl: 1,
          pr: 2.25,
          py: 1,
          borderRadius: 999,
          textDecoration: 'none',
          color: 'text.primary',
          backgroundColor: isDark ? alpha('#161A2E', 0.9) : alpha('#FFFFFF', 0.92),
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: isDark
            ? '0 14px 34px rgba(0,0,0,.5)'
            : '0 14px 34px rgba(32,18,91,.16)',
          transition: 'transform .25s cubic-bezier(.2,.7,.3,1), box-shadow .25s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: isDark
              ? '0 20px 44px rgba(0,0,0,.6)'
              : '0 20px 44px rgba(32,18,91,.22)',
          },
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            backgroundColor: WHATSAPP_GREEN,
          }}
        >
          <WhatsAppIcon sx={{ fontSize: 22 }} />
        </Box>
        {isMobile ? (
          <Typography sx={{ fontWeight: 650, fontSize: '.92rem' }}>
            Chat with us
          </Typography>
        ) : (
          <Box sx={{ lineHeight: 1.1 }}>
            <Typography sx={{ color: 'text.secondary', fontSize: '.72rem', fontWeight: 600 }}>
              Need help?
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: '.95rem' }}>
              Chat on WhatsApp
            </Typography>
          </Box>
        )}
      </Box>
    </Zoom>
  )
}