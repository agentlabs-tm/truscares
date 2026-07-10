'use client'

import { type MouseEvent } from 'react'
import { Button, type ButtonProps } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { buildWhatsappLink, openWhatsapp, type WhatsappSource } from '@/lib/utils/whatsapp'

export interface WhatsappButtonProps extends Omit<ButtonProps, 'href' | 'onClick'> {
  source: WhatsappSource
  message?: string
  hideIcon?: boolean
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export default function WhatsappButton({
  source,
  message,
  hideIcon = false,
  children,
  startIcon,
  onClick,
  ...rest
}: WhatsappButtonProps) {
  const label = typeof children === 'string' ? children : undefined
  return (
    <Button
      component="a"
      href={buildWhatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? `${label} — opens WhatsApp in a new tab` : undefined}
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