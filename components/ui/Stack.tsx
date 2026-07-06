'use client'

import { Stack as MuiStack, type StackProps } from '@mui/material'
import type { CSSProperties } from 'react'

/** Alignment value: a plain CSS value or a responsive breakpoint map. */
type Align<K extends keyof CSSProperties> =
  | CSSProperties[K]
  | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', CSSProperties[K]>>

/**
 * Thin Stack wrapper.
 *
 * MUI v9 tightened `StackOwnProps` so flexbox alignment props are no longer
 * accepted directly on <Stack>. This wrapper keeps the familiar
 * `alignItems` / `justifyContent` props and folds them into `sx`, so call
 * sites read naturally while staying type-safe.
 */
type Props = Omit<StackProps, 'sx'> & {
  alignItems?: Align<'alignItems'>
  justifyContent?: Align<'justifyContent'>
  sx?: Record<string, unknown>
}

export default function Stack({ alignItems, justifyContent, sx, ...rest }: Props) {
  return <MuiStack sx={{ alignItems, justifyContent, ...sx }} {...rest} />
}