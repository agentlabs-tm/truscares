'use client';

import { useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { getTheme } from '@/lib/theme';
import { ColorModeContext } from '@/lib/ColorModeContext';
import SmoothScroll from '@/components/SmoothScroll';
import { subscribe, getSnapshot, getServerSnapshot, toggleColorMode } from '@/lib/colorMode';

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const colorMode = useMemo(() => ({ mode, toggle: toggleColorMode }), [mode]);
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <AppRouterCacheProvider options={{ key: 'mui' }}>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </AppRouterCacheProvider>
  );
}
