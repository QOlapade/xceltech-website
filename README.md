# xceltech.com.ng — Xcel Tech marketing & lead-gen site

Done-for-you websites and managed web hosting. Xcel Tech is owned and run by Excel Palace Global Concept, Port Harcourt, Nigeria.

**Status: local review build only.** No deploy, no public URL, no DNS changes until Quadri clears the publish gate. The site went live for indexing on 16 Dec 2026: `robots` now allows indexing, and `src/app/sitemap.ts` and `src/app/robots.ts` generate the sitemap and robots.txt.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · local fonts via `next/font/local`.

## Commands
```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build
npx next start -H 127.0.0.1 -p 3055
```

## Sources (verbatim)
- Brand kit: `/workspace/brand/xceltech/` (Signet logo SVGs in `public/brand/`, favicons in `src/app/`, Cinzel + Source Sans 3 TTFs in `src/app/fonts/` with OFL licences).
- Copy: `/workspace/pm/copy/bola-copy-pack.md` (v2, 27 Nov 2026). Business facts live in `src/lib/site.ts`.
- Visuals: Femi's `v4_agency` portraits and creatives in `public/images/` (resized/re-encoded only).

## Lead form → `POST /api/lead`
Body: `{ fullName, email, phone?, interest, note?, consent: true }`, where `interest` is one of
`Done-for-You Website | Managed Hosting | Website + Hosting | Business Network | Managed Wi-Fi | IT Support | Software Products | Newsletter / Updates`.
- 400 `{ ok:false, errors }` on invalid input · 200 `{ ok:true, mode:"stub"|"live", ... }` on success · 502 if Brevo is configured and rejects.
- `src/lib/brevo.ts` is a stub until `BREVO_API_KEY` + `BREVO_LIST_ID` are set (see `.env.example`).

## Services and products
Networks, Wi-Fi, IT support and the software products live in `src/lib/catalogue.ts`. Keep each product's status true to what a
visitor can use today. These services and the hosting-only plans show no prices ("Request quote") until Quadri approves them.
