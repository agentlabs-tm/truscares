'use client'

import { type MouseEvent } from 'react'
import { Button, type ButtonProps } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { buildWhatsappLink, openWhatsapp, type WhatsappSource } from '@/lib/utils/whatsapp'

export interface WhatsappButtonProps extends Omit<ButtonProps, 'href' | 'onClick'> {
  /** Click origin for analytics (e.g. 'hero', 'navbar', 'treatment-dental'). */
  source: WhatsappSource
  /** Optional context-specific message; defaults to the standard enquiry. */
  message?: string
  /** Hide the leading WhatsApp glyph (default: shown). */
  hideIcon?: boolean
  /** Runs after the WhatsApp action (e.g. to close a drawer). */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

/**
 * Theme-aware WhatsApp CTA. Renders a real anchor (crawlable, right-click /
 * open-in-new-tab friendly) whose left-click funnels through `openWhatsapp`
 * so analytics fire exactly once. Any consumer `onClick` (e.g. closing a
 * drawer) runs after the WhatsApp action. All MUI Button props pass through.
 */
export default function WhatsappButton({
  source,
  message,
  hideIcon = false,
  children,
  startIcon,
  onClick,
  ...rest
}: WhatsappButtonProps) {
  return (
    <Button
      component="a"
      href={buildWhatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        openWhatsapp({ source, message })
        onClick?.(event)
      }}
      startIcon={startIcon ?? (hideIcon ? undefined : <WhatsAppIcon />)}
      {...rest}
    >
      {children ?? 'Chat on WhatsApp'}
    </Button>
  )
}