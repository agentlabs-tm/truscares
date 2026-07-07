import { createTheme, type ThemeOptions, alpha } from '@mui/material/styles';

/**
 * Truscares design tokens - derived from the TRUS Care logo.
 * Deep indigo brand (#20125B, the "TRUS" wordmark) paired with the logo's
 * warm gold accent (the "Care" wordmark + emblem crescent).
 * Tuned for a premium, Apple-inspired healthcare feel in both light and dark.
 */

export const brand = {
  purple: '#20125B',
  purpleSoft: '#3A2A8C',
  purpleTint: '#EDEAF7',
  // Gold accent sampled from the logo: deep amber "Care" text → bright crescent.
  gold: '#D19311',
  goldSoft: '#F2B23C',
  goldTint: '#FBF1DA',
  // Deeper amber used ONLY for small gold text on light surfaces - meets WCAG AA
  // (~4.9:1 on white); the bright gold above stays for buttons/icons/decoration.
  goldText: '#9A6A0C',
  green: '#2FA37C',
};

const fontStack = [
  'var(--font-inter)',
  'Inter',
  '"SF Pro Display"',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  'system-ui',
  'sans-serif',
].join(',');

const shared: ThemeOptions = {
  shape: { borderRadius: 20 },
  typography: {
    fontFamily: fontStack,
    // Hero: clamp between mobile (~40px) and desktop (~68px)
    h1: {
      fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)',
      fontWeight: 700,
      lineHeight: 1.05,
      letterSpacing: '-0.03em',
    },
    h2: {
      fontSize: 'clamp(1.85rem, 3.6vw, 3rem)',
      fontWeight: 700,
      lineHeight: 1.12,
      letterSpacing: '-0.025em',
    },
    h3: {
      fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)',
      fontWeight: 650,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h4: {
      fontSize: '1.2rem',
      fontWeight: 650,
      lineHeight: 1.3,
      letterSpacing: '-0.015em',
    },
    h5: { fontSize: '1.05rem', fontWeight: 650, letterSpacing: '-0.01em' },
    h6: { fontSize: '0.95rem', fontWeight: 650, letterSpacing: '-0.01em' },
    subtitle1: { fontSize: '1.125rem', lineHeight: 1.6, fontWeight: 400 },
    body1: { fontSize: '1.0625rem', lineHeight: 1.65 },
    body2: { fontSize: '0.95rem', lineHeight: 1.6 },
    button: { fontSize: '0.9375rem', fontWeight: 600, letterSpacing: '0' },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.14em',
      lineHeight: 1.6,
    },
  },
};

export const getTheme = (mode: 'light' | 'dark') => {
  const isLight = mode === 'light';

  const palette = isLight
    ? {
        mode,
        primary: { main: brand.purple, light: brand.purpleSoft, contrastText: '#FFFFFF' },
        secondary: { main: brand.gold, light: brand.goldSoft, contrastText: '#241704' },
        success: { main: brand.green },
        background: { default: '#F7F8FC', paper: '#FFFFFF' },
        text: { primary: '#12131A', secondary: '#5F6472' },
        divider: alpha('#20125B', 0.09),
      }
    : {
        mode,
        primary: { main: '#8E7DF0', light: '#A99CF6', contrastText: '#0A0B14' },
        secondary: { main: brand.goldSoft, light: '#F8C766', contrastText: '#241704' },
        success: { main: '#43C89E' },
        background: { default: '#080A14', paper: '#111425' },
        text: { primary: '#F2F3F9', secondary: '#9AA0B4' },
        divider: alpha('#FFFFFF', 0.1),
      };

  return createTheme({
    ...shared,
    palette,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          body: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
          '::selection': {
            background: alpha(brand.gold, 0.22),
          },
          // Visible keyboard-focus ring for interactive elements (mouse clicks
          // are unaffected - :focus-visible only triggers for keyboard/AT).
          'a:focus-visible, button:focus-visible, [role="button"]:focus-visible, [tabindex]:focus-visible, .MuiButtonBase-root:focus-visible, .MuiInputBase-root:focus-visible':
            {
              outline: `2px solid ${palette.primary.main}`,
              outlineOffset: 2,
              borderRadius: 6,
            },
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: alpha(isLight ? '#20125B' : '#FFFFFF', 0.18),
            borderRadius: 8,
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 999,
            textTransform: 'none',
            fontWeight: 600,
            paddingInline: 22,
            paddingBlock: 10,
            transition: 'transform .18s ease, box-shadow .25s ease, background-color .2s ease',
            '&:hover': { transform: 'translateY(-1px)' },
          },
          sizeLarge: { paddingInline: 30, paddingBlock: 14, fontSize: '1rem' },
          contained: {
            '&.MuiButton-colorPrimary': {
              boxShadow: isLight
                ? `0 8px 24px ${alpha(brand.purple, 0.28)}`
                : `0 8px 24px ${alpha('#000', 0.5)}`,
              '&:hover': {
                boxShadow: isLight
                  ? `0 12px 30px ${alpha(brand.purple, 0.36)}`
                  : `0 12px 30px ${alpha('#000', 0.6)}`,
                transform: 'translateY(-2px)',
              },
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 24,
            border: `1px solid ${isLight ? alpha('#20125B', 0.08) : alpha('#FFFFFF', 0.08)}`,
            backgroundColor: isLight ? '#FFFFFF' : '#111425',
            transition:
              'transform .28s cubic-bezier(.2,.7,.3,1), box-shadow .28s ease, border-color .28s ease',
          },
        },
      },
      MuiAccordion: {
        defaultProps: { disableGutters: true, elevation: 0, square: false },
        styleOverrides: {
          root: {
            borderRadius: 20,
            border: `1px solid ${isLight ? alpha('#20125B', 0.1) : alpha('#FFFFFF', 0.1)}`,
            backgroundColor: isLight ? '#FFFFFF' : '#111425',
            '&:before': { display: 'none' },
            '&.Mui-expanded': {
              borderColor: alpha(brand.gold, 0.5),
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 600, borderRadius: 999 },
        },
      },
      MuiContainer: {
        defaultProps: { maxWidth: 'lg' },
      },
    },
  });
};
