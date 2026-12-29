# ElectTruth NG

Verified facts. Sourced records.

A lightweight civic information frontend giving Nigerians a sourced, citable record of the 2027 presidential candidates. Built for fast loading on budget Android devices over slow 3G connections, with CSS Modules only, zero icon packs, and zero runtime screen-size checks.

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To run the production build and TypeScript check:

```bash
npm run build
npm run lint
```

## Architecture notes

- All pages follow the App Router layout under `app/` with each page paired with its own `page.module.css` and exported `metadata`.
- Because this preview environment runs Vite + React 19, `src/main.tsx` and `src/App.tsx` mount `app/layout.tsx` and route requests using the zero-dependency History API helper in `lib/navigation.tsx`.
- When deploying inside a Next.js App Router runtime, swap imports of `Link`, `usePathname`, `useSearchParams`, and `useRouter` from `@/lib/navigation` to `next/link` and `next/navigation`, load `Inter` with `next/font/google` in `app/layout.tsx`, and use native Next.js `generateStaticParams` in `app/candidates/[slug]/page.tsx`.
- All colours live exclusively in `app/colour.css` and are referenced elsewhere via `var(--name)`.
- All feature logic lives in `lib/`:
  - `lib/types.ts`: shared TypeScript types
  - `lib/strings.ts`: all UI copy (ready for Pidgin and Hausa translation files)
  - `lib/inec.ts`: official INEC links, key dates, and voter checklist items
  - `lib/data/candidates.json`: clearly labelled sample dataset
  - `lib/candidates.ts`: mock async fetch, typo-tolerant Levenshtein search, filters, popular search picks, citation builder, WhatsApp share link builder, and formatting helpers
  - `lib/corrections.ts`: validation, mock submission (without storing or logging email addresses), and status lookup
  - `lib/clipboard.ts`: clipboard copy helper
  - `lib/navigation.tsx`: lightweight routing and document metadata sync

## Placeholders to replace before public launch

1. **Candidate dataset (`lib/data/candidates.json`)**
   - Replace all 6 fictional sample candidates, aliases, running mates, ballot order, dates, and placeholder `example.org` source URLs with verified INEC filings and primary documents.
   - Remove the sample data banner notice (`SITE_STRINGS.sampleDataNoticeTitle` / `sampleDataNoticeBody` and `SampleDataBadge`) once verified live records are loaded.
2. **Source document downloads (`app/candidates/[slug]/facts/[factId]/page.tsx`)**
   - Connect the **Download document** button to real hosted PDF/image archive URLs instead of the preview notice message.
3. **Correction API (`lib/corrections.ts`)**
   - Replace mock `submitCorrection` and `getCorrectionStatus` Promises with real backend endpoints and server-side spam protection.
   - Connect real file upload storage enforcing PDF/PNG/JPG and 10MB limits server-side.
4. **About page masthead and contacts (`lib/strings.ts`)**
   - `[Host organisation name]`
   - `[Editor-in-chief full name]`
   - `[Research lead full name]`
   - `[Editorial team names]`
   - `[Technical lead full name]`
   - `[Primary donor or host grant details]`
   - `[editorial@example.org]`
   - `[corrections@example.org]`
   - `[info@example.org]`
   - `[City, Nigeria address placeholder]`
5. **Funding and Privacy pages (`lib/strings.ts`)**
   - Replace `[Add full funding disclosure here...]` on `/funding`.
   - Replace `[Add full privacy policy here...]` on `/privacy`.
6. **INEC dates and URLs (`lib/inec.ts`)**
   - Verify the final published 2027 election timetable dates and `asOf` timestamps before launch.
