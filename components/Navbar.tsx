'use client';

import { useContext, useEffect, useState } from 'react';
import NextLink from 'next/link';
import Stack from './ui/Stack';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Toolbar,
  Tooltip,
  useScrollTrigger,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import Logo from './Logo';
import { NAV_LINKS, CONTACT } from '@/lib/site';
import { ColorModeContext } from '@/lib/ColorModeContext';
import { useHashLink } from '@/lib/useHashLink';

export default function Navbar() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { toggle } = useContext(ColorModeContext);
  const [open, setOpen] = useState(false);
  const hashLink = useHashLink();

  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 20 });

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const bg = isDark ? '10,11,20' : '255,255,255';

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: 0,
          backgroundColor: scrolled ? `rgba(${bg}, ${isDark ? 0.7 : 0.72})` : `rgba(${bg}, 0)`,
          backdropFilter: scrolled ? 'saturate(180%) blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'saturate(180%) blur(20px)' : 'none',
          borderBottom: `1px solid ${scrolled ? theme.palette.divider : 'transparent'}`,
          transition: 'background-color .3s ease, border-color .3s ease',
          color: 'text.primary',
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 74 }, gap: 2 }}>
            <Logo />
            <Box sx={{ flexGrow: 1 }} />

            <Stack
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }}
            >
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.href}
                  component={NextLink}
                  href={link.href}
                  onClick={hashLink(link.href)}
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 550,
                    px: 1.5,
                    '&:hover': {
                      color: 'text.primary',
                      backgroundColor: alpha(theme.palette.text.primary, 0.05),
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Stack>

            <Tooltip title={isDark ? 'Light mode' : 'Dark mode'}>
              <IconButton
                onClick={toggle}
                aria-label="Toggle color mode"
                sx={{ color: 'text.secondary' }}
              >
                {isDark ? (
                  <LightModeRoundedIcon fontSize="small" />
                ) : (
                  <DarkModeRoundedIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>

            <Button
              variant="contained"
              color="primary"
              component={NextLink}
              href={CONTACT.consultationHref}
              onClick={hashLink(CONTACT.consultationHref)}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Start Free Consultation
            </Button>

            <IconButton
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              sx={{ display: { md: 'none' }, color: 'text.primary' }}
            >
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: '84vw', sm: 380 },
              p: 2.5,
              backgroundColor: 'background.paper',
              backgroundImage: 'none',
            },
          },
        }}
      >
        <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
          <Logo />
          <Box sx={{ flexGrow: 1 }} />
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
        <Divider sx={{ mb: 1 }} />
        <Stack spacing={0.5} sx={{ mt: 1 }}>
          {NAV_LINKS.map((link) => (
            <Button
              key={link.href}
              component={NextLink}
              href={link.href}
              onClick={(e) => {
                hashLink(link.href)?.(e);
                setOpen(false);
              }}
              fullWidth
              sx={{
                justifyContent: 'flex-start',
                py: 1.75,
                px: 2,
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'text.primary',
              }}
            >
              {link.label}
            </Button>
          ))}
        </Stack>
        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          component={NextLink}
          href={CONTACT.consultationHref}
          onClick={(e) => {
            hashLink(CONTACT.consultationHref)?.(e);
            setOpen(false);
          }}
          sx={{ mt: 3 }}
        >
          Start Free Consultation
        </Button>
      </Drawer>
    </>
  );
}
