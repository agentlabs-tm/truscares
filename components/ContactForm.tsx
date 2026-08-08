'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, MenuItem, TextField, Typography } from '@mui/material';
import Stack from './ui/Stack';
import { Section, SectionHeading } from './Section';
import { SERVICES } from '@/lib/services';

const TREATMENT_OPTIONS = [...SERVICES.map((s) => s.name), 'Other'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

type FieldErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'service' | 'message', string>
>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

// E.164: a leading '+' then up to 15 digits. We keep the '+' as a fixed prefix
// and strip everything else, so the field can only ever hold a dialable number.
const MAX_PHONE_DIGITS = 15;
const MIN_PHONE_DIGITS = 7;

const formatPhone = (raw: string) => {
  const digits = raw.replace(/\D/g, '').slice(0, MAX_PHONE_DIGITS);
  return digits ? `+${digits}` : '';
};

const phoneDigits = (value: string) => value.replace(/\D/g, '');

export default function ContactForm({
  showHeading = true,
  tinted = true,
}: {
  showHeading?: boolean;
  tinted?: boolean;
} = {}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState(''); // spam honeypot — should stay empty
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  // The success/error banner refers to the previous submission - drop it as soon
  // as the user starts typing a new enquiry, so it can't be read as feedback on
  // what they're currently entering.
  const clearBanner = () =>
    setStatus((s) => (s === 'success' || s === 'error' ? 'idle' : s));

  const resetFields = () => {
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setMessage('');
  };

  // Wipes the whole form including validation errors and the status banner.
  const handleClear = () => {
    resetFields();
    setErrors({});
    setStatus('idle');
  };

  const isDirty =
    !!name || !!email || !!phone || !!service || !!message || status !== 'idle';

  // Validate the email once the user leaves the field rather than on every
  // keystroke - flagging "invalid" while someone is still mid-address is noise.
  const handleEmailBlur = () => {
    const value = email.trim();
    if (!value) return;
    setErrors((prev) => ({
      ...prev,
      email: EMAIL_RE.test(value)
        ? undefined
        : 'Please enter a valid email address, or leave this blank.',
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;
    if (honey) return; // silently drop bots

    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (phoneDigits(phone).length < MIN_PHONE_DIGITS) {
      next.phone = 'Please enter a valid phone number, with country code.';
    }
    // Email stays optional, but a half-typed address is worse than none.
    if (email.trim() && !EMAIL_RE.test(email.trim())) {
      next.email = 'Please enter a valid email address, or leave this blank.';
    }
    if (!service) next.service = 'Please choose a treatment type.';
    if (!message.trim()) next.message = 'Please tell us a little about your enquiry.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Build from the form's named fields, then add the Web3Forms metadata.
    const formData = new FormData(event.currentTarget);
    formData.append('access_key', ACCESS_KEY ?? '');
    formData.append('subject', `New Truscares enquiry - ${name.trim()}`);
    formData.append('from_name', 'Truscares Website');

    try {
      setStatus('submitting');
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: formData });
      const result = await res.json();
      if (result.success) {
        setStatus('success');
        resetFields();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const submitting = status === 'submitting';

  return (
    <Section id="consultation" tinted={tinted}>
      {showHeading && (
        <SectionHeading
          eyebrow="Free consultation"
          title="Tell us what you’re considering"
          subtitle="Send us a few details and a coordinator will get back to you. There’s no obligation - and please don’t include detailed medical records here."
          maxWidth={640}
        />
      )}

      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{
          maxWidth: { xs: 640, md: 560 },
          mx: 'auto',
          p: { xs: 2.5, md: 4 },
          // NB: sx borderRadius is a multiplier of theme.shape.borderRadius (20),
          // so these are 30px / 32px, not 1.5px / 1.6px. Anything larger starts
          // cutting into the corner fields on a card this narrow.
          borderRadius: { xs: 1.5, md: 1.6 },
          backgroundColor: 'background.paper',
          border: (t) => `1px solid ${t.palette.divider}`,
        }}
      >
        <Stack spacing={{ xs: 2, md: 2.25 }}>
          <TextField
            name="name"
            label="Full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearBanner();
            }}
            required
            error={!!errors.name}
            helperText={errors.name}
            autoComplete="name"
            fullWidth
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
            <TextField
              name="phone"
              label="Phone number"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(formatPhone(e.target.value));
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                clearBanner();
              }}
              // Seed the '+' on focus so the country code is the obvious next
              // keystroke; drop it again on blur if nothing was typed, so an
              // untouched field submits empty rather than as "+".
              onFocus={() => setPhone((p) => (p ? p : '+'))}
              onBlur={() => setPhone((p) => (p === '+' ? '' : p))}
              required
              error={!!errors.phone}
              helperText={errors.phone ?? 'Digits only, with country code.'}
              autoComplete="tel"
              inputMode="tel"
              fullWidth
            />
            <TextField
              name="email"
              label="Email (optional)"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                // Drop a stale "invalid email" as soon as it becomes valid.
                if (errors.email && EMAIL_RE.test(e.target.value.trim())) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
                clearBanner();
              }}
              onBlur={handleEmailBlur}
              error={!!errors.email}
              helperText={errors.email}
              autoComplete="email"
              inputMode="email"
              fullWidth
            />
          </Stack>
          <TextField
            select
            name="service"
            label="Treatment type"
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              clearBanner();
            }}
            required
            error={!!errors.service}
            helperText={errors.service}
            fullWidth
          >
            {TREATMENT_OPTIONS.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            name="message"
            label="How can we help?"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearBanner();
            }}
            required
            error={!!errors.message}
            helperText={errors.message ?? 'A short note about what you’re looking for.'}
            multiline
            minRows={3}
            fullWidth
          />

          {/* Honeypot: hidden from users, catches bots. */}
          <TextField
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            sx={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}
          />

          {/* Submit sits right; Clear is the lower-emphasis sibling to its left.
              Reversed on mobile so the primary action is the full-width one on
              top and Clear can't be fat-fingered on the way to Send. */}
          <Stack
            direction={{ xs: 'column-reverse', sm: 'row' }}
            spacing={1.5}
            sx={{ justifyContent: 'flex-end', mt: { xs: 0.5, md: 1 } }}
          >
            <Button
              type="button"
              variant="text"
              color="inherit"
              size="large"
              onClick={handleClear}
              disabled={submitting || !isDirty}
              sx={{ color: 'text.secondary', minWidth: { sm: 120 } }}
            >
              Clear
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={submitting}
              sx={{ minWidth: { sm: 200 } }}
            >
              {submitting ? 'Sending…' : 'Send enquiry'}
            </Button>
          </Stack>

          {status === 'success' && (
            <Typography
              variant="body2"
              role="status"
              sx={{ color: 'success.main', textAlign: { xs: 'center', sm: 'right' } }}
            >
              Thanks - your enquiry has been sent. We’ll be in touch soon.
            </Typography>
          )}
          {status === 'error' && (
            <Typography
              variant="body2"
              role="alert"
              sx={{ color: 'error.main', textAlign: { xs: 'center', sm: 'right' } }}
            >
              Something went wrong. Please try again in a moment.
            </Typography>
          )}
        </Stack>
      </Box>
    </Section>
  );
}
