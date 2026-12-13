# Plan: Digital Wedding Invitations for WishMitra

Status: built as a working standalone Next.js app in this folder (app/, lib/wedding/
and components/wedding/). Paths below use this layout.

## Goal

Add a separate wedding-invitation product inside WishMitra. It must not mix with
greeting cards. It needs its own form, six designs, a shareable URL route and an
SEO landing page.

Definition of done: 11 occasions, 31 templates (6 wedding), full generator,
Hindi and English, countdown, maps, ICS, WhatsApp, landing page, safe handling
of bad URLs.

---

## 1. Build order

The order keeps each step shippable.

| Step | Work | Result |
|---|---|---|
| 1 | Types, defaults, validation | One source of truth for invitation data |
| 2 | URL encode/decode + limits | Shareable link works, bad links fail safely |
| 3 | Helpers: maps, ICS, WhatsApp, countdown, i18n strings | Pure functions, easy to test |
| 4 | `WeddingTemplateRenderer` + 6 template skins | Preview and real page use the same renderer |
| 5 | `WeddingInvitationPreview` | Reusable preview panel for form and page |
| 6 | `WeddingInvitationForm` (6 steps + live preview) | Generator at `/wedding-invitations/create` |
| 7 | Route `/invite/wedding/[slug]` | Public invitation page, noindex |
| 8 | Landing page `/wedding-invitations` | SEO content + template previews |
| 9 | Homepage category card | 11th category with Hindi text |
| 10 | Checks and limits | URL length, reduced motion, no autoplay |

Ship steps 1 to 7 as the MVP. Steps 8 to 9 can follow in the same branch.

---

## 2. File layout

Keep wedding code in its own folder. Do not touch greeting-card template code.

```
src/
  types/
    wedding.ts                    # WeddingInvitation, WeddingEvent, enums
  lib/
    wedding/
      defaults.ts                 # empty draft, template list, language list
      validate.ts                 # field + event validation, error messages
      serialize.ts                # encode/decode, size limits, version byte
      templates.ts                # template meta: id, name, palette, fonts
      maps.ts                     # Google Maps directions URL
      ics.ts                      # .ics file text builder
      share.ts                    # WhatsApp text + copy helper
      countdown.ts                # pure date maths for the timer
      i18n.ts                     # Hindi/English UI strings for the invitation
      index.ts                    # public wedding API (barrel)
  components/
    wedding/
      WeddingInvitationForm.tsx
      WeddingInvitationPreview.tsx
      WeddingTemplateRenderer.tsx
      steps/ (CoupleStep, DetailsStep, VenueStep, PersonalizeStep, DesignStep, ReviewStep)
      parts/ (Countdown, VenueCard, ActionBar, OpeningAnimation, FloralCorner)
  app/
    wedding-invitations/
      page.tsx                    # SEO landing page
      create/page.tsx             # form page
    invite/wedding/[slug]/
      page.tsx                    # invitation page, noindex
      not-found.tsx               # malformed data
```

If the repo uses `components/` at the root or a different alias, keep the same
shape and only change the prefix.

---

## 3. Data model

```ts
type WeddingLanguage = "hi" | "en";

type WeddingEventKind = "haldi" | "mehendi" | "sangeet" | "reception" | "other";

type WeddingEvent = {
  kind: WeddingEventKind;
  label?: string;      // used when kind is "other"
  date: string;        // ISO yyyy-mm-dd
  time: string;        // HH:mm, 24h
};

type WeddingTemplateId =
  | "royal-wedding" | "traditional-hindu" | "minimal-elegant"
  | "floral-wedding" | "modern-wedding" | "royal-palace";

type WeddingInvitation = {
  v: 1;                        // schema version
  bride: string;
  groom: string;
  brideParents?: string;
  groomParents?: string;
  date: string;                // yyyy-mm-dd
  time: string;                // HH:mm
  events: WeddingEvent[];       // max 4
  venue: { name: string; address: string; city: string; mapsUrl?: string };
  message: string;             // main invitation line
  familyMessage?: string;      // optional custom note
  language: WeddingLanguage;
  template: WeddingTemplateId;
};
```

Rules:
- No photos, phone numbers, emails or guest names in the type. This keeps the URL safe.
- `v` allows a later schema change without breaking old links.
- `events` counts toward the URL size, so cap at 4.

---

## 4. URL data architecture

Route: `/invite/wedding/[slug]` where `slug` is the encoded payload.

Encoding plan:
1. Drop empty optional fields.
2. Store as a short ordered array, not a JSON object with keys.
3. Convert to JSON, then to bytes, then base64url (no `+`, `/`, `=`).
4. Optional: gzip via `CompressionStream` when available, with a one-byte flag.

Budget:
- Soft limit 1200 chars for the encoded slug.
- Hard limit 1800 chars. Above it, the form shows a shortener-style error and asks
  the user to shorten the message or remove events.
- Show a live character meter in Step 6.

Decoding must never throw into the UI:
1. Length check.
2. base64url decode, wrapped in try/catch.
3. JSON parse, wrapped in try/catch.
4. Version check.
5. Run the same `validateInvitation` used by the form.
6. On any failure, render a friendly page: "This invitation link is incomplete or
   damaged." with a button to create a new one. Use `not-found.tsx` plus a custom
   error panel. Never show a half-broken invitation page.

Isolation for a future database:
- `serialize.ts` exposes `encodeInvitation(v)`, `decodeInvitation(slug)` and
  `loadInvitation(slug)`.
- The page calls only `loadInvitation`. Later, that function can read the database
  first and fall back to the slug, without changing the page or components.

Do not use localStorage as the source of truth. Keep a draft in sessionStorage only
for the form, clearly optional, and never required to open an invitation.

---

## 5. Form behaviour

Mobile-first, one step at one screen, sticky Back/Next bar.

Common rules:
- Progress bar with step numbers and names.
- Required fields marked and validated on Next, not on each keystroke.
- Errors shown next to the field, with simple wording, in the chosen language.
- Inputs are controlled, with a single `WeddingInvitation` draft in state (or
  `useReducer`). No form library unless the repo already has one.
- Step 6 shows the live preview, the URL, the length meter, and the actions.

Step 1 Couple:
- Bride and groom names required.
- Parents optional, two separate optional fields.

Step 2 Details:
- Date required, not in the past.
- Time required.
- "Add event" adds Haldi, Mehendi, Sangeet, Reception or Other with its own date
  and time. Max 4. Each event can be removed.
- All event dates must be on or before the wedding date, and not in the past.

Step 3 Venue:
- Venue name and city required. Full address required.
- Maps URL optional. Accept only `https://` links on google maps hosts. If it is
  invalid, drop it and show a note instead of blocking Next.

Step 4 Personalization:
- Message with a sensible default per language.
- Language toggle updates the default message and UI strings, but does not
  overwrite a message the user already edited.
- Family message optional, with a character counter.

Step 5 Design:
- Six cards, each a small live thumbnail rendered by `WeddingTemplateRenderer`
  with placeholder names. This makes the choice real, not a colour swatch.

Step 6 Review:
- Full preview in the selected template.
- "Edit" jumps back to the matching step.
- Generate button produces the URL and enables share, copy and download.
- Actions: WhatsApp, Copy link, Download .ics, Maps, Create another.

---

## 6. Template renderer

One component, six skins. The layout and data are shared. Only styling changes.

```tsx
<WeddingTemplateRenderer inv={invitation} mode="full" | "preview" />
```

Shared parts, styled by CSS variables from the template meta:
- opening animation wrapper
- ornamental frame and floral corners (SVG, inline)
- couple names block (bride and groom, with "weds" / "विवाह" divider)
- date, time, weekday
- venue block with maps button
- events list
- countdown
- family message
- action bar

Template meta in `templates.ts` holds: id, English and Hindi name, palette
(background, ink, accent, gold), font pairing from `next/font`, frame style key,
and decoration key. This keeps six designs data-driven and avoids six copies of
the layout.

Design notes:
- **Royal Wedding**: deep red `#7B1E24` background, gold `#D4AF37` ornamental
  double border, serif display font, gold divider motifs.
- **Traditional Hindu**: warm marigold and red, mandap arch SVG, marigold and
  mango-leaf floral rows, Devanagari display font for Hindi.
- **Minimal Elegant**: ivory `#FAF7F0`, thin gold rules, wide letter spacing,
  lots of white space, no ornaments.
- **Floral Wedding**: pastel pink and sage, watercolour-style flower corners,
  soft script accents.
- **Modern Wedding**: white, large geometric sans type, thin line grid, single
  accent colour, no ornaments, left-aligned composition.
- **Royal Palace**: sandstone, jharokha arch and jaali pattern motifs, deep
  maroon and gold, heritage border, heavier premium frame.

Decorations are inline SVG or CSS, not image files, so the page stays fast and
sharp on mobile.

---

## 7. Invitation page behaviour

- Server component that calls `loadInvitation(slug)`, then renders the renderer.
- Opening animation: a short (about 1.2 s) curtain or envelope reveal. Skip it
  fully when `prefers-reduced-motion: reduce`, and always show content without
  animation on a second visit in the same session.
- Countdown: client component, updates once per second, uses local time. Shows
  days, hours, minutes. At zero, swap to "Today is the day" / "आज ही शुभ दिन है".
  Hydrate with a fixed placeholder to avoid a mismatch.
- Maps: `https://www.google.com/maps/dir/?api=1&destination=<encoded venue>` when
  no custom URL is given; otherwise the supplied Maps link.
- ICS: build the file in the browser with `Blob` and a download link. One VEVENT
  for the wedding, one per added event. Include venue, city, a short description
  with the couple names, and a stable UID built from the payload hash.
- WhatsApp: `https://wa.me/?text=...` with the couple names, date, venue and URL.
  No phone numbers stored.
- Copy: `navigator.clipboard.writeText`, with a fallback to a hidden textarea and
  a clear "Copied" state.
- No audio anywhere. No autoplay.
- Language switch on the page if the invitation has both languages, or simply
  render in the chosen language with a small toggle that only changes UI labels.
- Honest wording: text such as "Anyone with this link can open this invitation."
  Never call it private or secure.
- Share buttons are normal buttons with labels, keyboard focus, and 44 px targets.

---

## 8. SEO

`/wedding-invitations`:
- Unique title and description for "digital wedding invitations", "online
  wedding invitations", "Indian wedding invitation cards", "Hindi wedding
  invitations" and "free wedding invitation maker", without keyword stuffing.
- Sections: what it is, how it works in 3 steps, six template previews, Hindi and
  English support, maps and calendar features, FAQ, and the generator CTA.
- FAQ structured data, canonical URL, Open Graph image.
- Internal links: homepage and related categories.

`/invite/wedding/[slug]`:
- `robots: { index: false, follow: true }` by default.
- Generic title, no personal names in metadata.
- No sitemap entries.

`/wedding-invitations/create`:
- `noindex` and kept out of the sitemap.

Homepage:
- New category card "Wedding Invitations" with the given English and Hindi text,
  linking to `/wedding-invitations`. Keep it visually separate from the greeting
  occasion grid, and update the category count to 11.

---

## 9. Shared code and reuse

Reuse from the design system: Button, Input, Select, Card, Stepper, Modal, toast
and the existing font setup. Do not import greeting-card templates.

New shared utilities that both products can use later: `ics.ts`, `share.ts`,
`maps.ts`. Keep them in `lib/wedding/` for now and move to `lib/shared/` only if
a second consumer appears.

---

## 10. Validation and failure cases

Cover with the existing test setup if one exists; otherwise add `node:test` or
Vitest only for `validate`, `serialize` and `ics` — pure functions, fast to test.

Cases to handle:
- missing bride or groom name
- impossible date (31 February), past date, event after wedding date
- time out of range
- 5 or more events
- unknown template id, unknown language, unknown schema version
- slug with invalid base64url characters, empty slug, slug over the hard limit
- non-HTTPS or non-Maps URL in the maps field
- message and family message over their limits
- very long Hindi text: Hindi characters cost more bytes in the URL, so the meter
  must count encoded bytes, not characters

---

## 11. Risks and decisions

- **URL size.** Every optional field grows the link. Mitigation: short keys,
  omitted empties, base64url, hard limit, live meter.
- **Hindi in URLs.** UTF-8 Hindi is 3 bytes per character. Gzip helps, but test
  with a realistic long Hindi message early.
- **Randomised hydration.** The countdown and "today" date must not render
  differently on server and client. Use a placeholder until mount.
- **Fonts.** Six designs need at most two font families plus one Devanagari face.
  Load with `next/font` and subset, or the page will be heavy.
- **Template drift.** Six skins sharing one renderer can tempt per-template
  layout hacks. Keep changes to CSS variables and decoration slots.
- **No RSVP.** Do not add a button that looks like a form. If needed later, add a
  clearly labelled external form link, or document the backend step in the plan.

---

## 12. Acceptance checklist

- [x] Homepage shows 11 categories, including Wedding Invitations with Hindi text
- [x] `/wedding-invitations` is a real, useful landing page with 6 previews
- [x] `/wedding-invitations/create` has 6 steps, mobile-first, with live preview
- [x] All six designs look clearly different
- [x] Generated link opens the same invitation on another device
- [x] Bad, empty, cut or over-long links show a friendly error, no crash
- [x] Opening animation, countdown, maps, ICS, WhatsApp, copy link work
- [x] Hindi and English both render correctly, including Devanagari
- [x] Reduced motion disables animation; no audio plays
- [x] Invite pages are `noindex,follow`
- [x] Build and typecheck pass; pure-function tests pass
