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

type FieldErrors = Partial<Record<'name' | 'email' | 'service' | 'message', string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;
    if (honey) return; // silently drop bots

    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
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
        setName('');
        setEmail('');
        setPhone('');
        setService('');
        setMessage('');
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
          maxWidth: 640,
          mx: 'auto',
          p: { xs: 3, md: 4 },
          borderRadius: 5,
          backgroundColor: 'background.paper',
          border: (t) => `1px solid ${t.palette.divider}`,
        }}
      >
        <Stack spacing={2.5}>
          <TextField
            name="name"
            label="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            error={!!errors.name}
            helperText={errors.name}
            autoComplete="name"
            fullWidth
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
            <TextField
              name="email"
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              error={!!errors.email}
              helperText={errors.email}
              autoComplete="email"
              fullWidth
            />
            <TextField
              name="phone"
              label="Phone number (optional)"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              fullWidth
            />
          </Stack>
          <TextField
            select
            name="service"
            label="Treatment type"
            value={service}
            onChange={(e) => setService(e.target.value)}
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
            onChange={(e) => setMessage(e.target.value)}
            required
            error={!!errors.message}
            helperText={errors.message ?? 'A short note about what you’re looking for.'}
            multiline
            minRows={4}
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

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            disabled={submitting}
          >
            {submitting ? 'Sending…' : 'Send enquiry'}
          </Button>

          {status === 'success' && (
            <Typography
              variant="body2"
              role="status"
              sx={{ color: 'success.main', textAlign: 'center' }}
            >
              Thanks — your enquiry has been sent. We’ll reply to your email soon.
            </Typography>
          )}
          {status === 'error' && (
            <Typography
              variant="body2"
              role="alert"
              sx={{ color: 'error.main', textAlign: 'center' }}
            >
              Something went wrong. Please try again in a moment.
            </Typography>
          )}
        </Stack>
      </Box>
    </Section>
  );
}
