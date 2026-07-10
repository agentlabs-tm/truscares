# Content & data still required

The site is deliberately built to show *process and coordination* rather than
invented specifics. Nothing below is fabricated — each item is a placeholder or
a deferred section waiting on verified business information. Replace these before
making stronger public claims.

## 1. Confirmed contact details
| Item | Where | Current state |
| --- | --- | --- |
| WhatsApp business number | `lib/site.ts` → `CONTACT.whatsappNumber` | Placeholder, marked `// TODO`. Drives every WhatsApp CTA and the phone field in Organization/MedicalBusiness schema. |
| Email | `lib/site.ts` → `CONTACT.email` | `info@truscares.com` — confirm it is monitored. |
| Base location | `lib/site.ts` → `CONTACT.location` | `Istanbul, Türkiye`, shown in the footer only. **No formal postal address is published in schema** (removed) until a verified business address exists. |

## 2. Clinic partner proof
- **Status:** No clinic profiles are published. The homepage shows the
  *clinic selection standards* (`components/ClinicStandards.tsx`) instead.
- **To publish a clinics section, provide per clinic:** name, city, treatment
  specialties, facility photos, accreditation/certification, languages
  supported, years operating, and a link. Do not publish until verified.

## 3. Team / coordinator profiles
- **Status:** `components/Team.tsx` describes the coordinator role generically —
  no names, photos, or titles (intentional; none are invented).
- **To personalise, provide per person:** professional photo, full name, role,
  languages, short professional bio. Never use fictional or AI-generated staff.

## 4. Testimonials & case studies
- **Status:** `components/Testimonials.tsx` exists as an honest "coming soon"
  placeholder and is **not** on the homepage (omitted rather than faked).
- **To enable, provide per testimonial:** patient first name/initials, country,
  treatment category, verified quote, optional image, **consent status**, and
  keep the "individual results vary" disclaimer. Only publish consented, real ones.

## 5. Accreditations & certifications
- **Status:** Deferred to the consultation (stated in `ClinicExperience` and
  `ClinicStandards`). No certification logos are shown.
- **To display:** documented certification/membership evidence **and** written
  permission to show each logo.

## 6. Analytics wiring
- **Status:** `lib/utils/whatsapp.ts` → `trackWhatsappClick` is a `console.log`
  stub. All CTAs already pass a `source`.
- **To enable:** forward to GA4 / Meta Pixel / a dataLayer push / CRM using your
  measurement IDs. Load analytics deferred; keep it out of the critical path.

## 7. Claims to keep out until verified
Do **not** add without documented proof: doctor/clinic names, licenses,
accreditations, patient reviews, statistics, prices, success/complication rates,
savings percentages, "world-class / best / leading" superlatives, or any
Physician / MedicalClinic / Hospital / Review / AggregateRating / LocalBusiness
structured data. The current schema is limited to Organization, MedicalBusiness
(no address), WebSite, Service, BreadcrumbList, and FAQPage — all matching
visible, defensible content.

## 8. Business registration & social
- Add business registration details to the footer **only** when verified.
- Add social links **only** when the accounts are real and active.

## Verification still owed (needs a browser / deploy preview)
- Run **Lighthouse** on the homepage and a service page; confirm LCP < 2.5s,
  CLS < 0.1, and the Performance/A11y/Best-Practices/SEO targets.
- Spot-check layout at 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 px and in both
  light and dark themes on real devices.
