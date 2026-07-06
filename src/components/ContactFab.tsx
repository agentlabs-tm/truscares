import { Fab, Tooltip, Zoom } from '@mui/material'
import { useEffect, useState } from 'react'
import ChatRoundedIcon from '@mui/icons-material/ChatRounded'
import { CONTACT } from '../site'

/**
 * Floating consultation button — placeholder for WhatsApp/contact integration.
 * When CONTACT.whatsappNumber is set later, this can point straight to wa.me.
 */
export default function ContactFab() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const href = CONTACT.whatsappNumber
    ? `https://wa.me/${CONTACT.whatsappNumber}`
    : CONTACT.consultationHref

  return (
    <Zoom in={show}>
      <Tooltip title="Start free consultation" placement="left">
        <Fab
          color="secondary"
          href={href}
          aria-label="Start free consultation"
          sx={{
            position: 'fixed',
            bottom: { xs: 20, md: 32 },
            right: { xs: 20, md: 32 },
            zIndex: 1200,
            color: '#fff',
            boxShadow: '0 12px 30px rgba(23,167,155,.45)',
          }}
        >
          <ChatRoundedIcon />
        </Fab>
      </Tooltip>
    </Zoom>
  )
}
