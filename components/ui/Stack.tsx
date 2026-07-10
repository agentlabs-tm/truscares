'use client'

import { Stack as MuiStack, type StackProps } from '@mui/material'
import type { CSSProperties } from 'react'

type Align<K extends keyof CSSProperties> =
  | CSSProperties[K]
  | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', CSSProperties[K]>>

type Props = Omit<StackProps, 'sx'> & {
  alignItems?: Align<'alignItems'>
  justifyContent?: Align<'justifyContent'>
  sx?: Record<string, unknown>
}

export default function Stack({ alignItems, justifyContent, sx, ...rest }: Props) {
  return <MuiStack sx={{ alignItems, justifyContent, ...sx }} {...rest} />
}