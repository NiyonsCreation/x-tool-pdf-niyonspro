# X Tool PDF By NiyonsPro

বাংলা-first, responsive PDF ও Image processing web app starter. React + Vite + TypeScript + Supabase.

## বর্তমান বাস্তবায়ন
- Bengali-first UI, instant English switch (localStorage preference), dark/light theme.
- Animated reusable brand wordmark, responsive desktop navigation and mobile drawer.
- Browser-side PDF: merge, split selected pages, rotate, text watermark, page numbers, PDF re-save/structural optimization.
- Browser-side images: compress/re-encode, resize, crop from top-left, rotate 90°, text watermark, convert JPG/PNG/WebP; images-to-PDF.
- Tool-specific routes, upload validation (25 MB per file), preview metadata, output downloads.
- Supabase email/password and Google OAuth UI, user profile SQL starter, server-side AI Edge Function starter.
- PWA manifest/service worker, basic offline app-shell fallback.

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এটি deployable foundation এবং implemented toolset; আপনার master prompt-এর সব advanced feature production-ready নয়:
- PDF to Word/Excel/PowerPoint, Office to PDF, OCR, background removal, repair, metadata editor, unlock/protect/encryption are not implemented. These need reliable conversion/OCR engines or paid/managed services and must not be represented as working.
- `Compress PDF` currently re-saves the PDF and optimizes object streams; it does **not** promise meaningful size reduction for embedded images.
- Passport photo tool currently resizes to entered dimensions; it does not detect face, guarantee biometric framing, or produce a jurisdiction-compliant photo.
- Image crop is a simple top-left crop; interactive crop selection is not yet included.
- No server-side quota enforcement, admin panel, ad provider integration, billing, file history, social providers except Google OAuth starter, or automated cleanup pipeline is enabled yet. SQL provides initial profile/usage schema only; do not claim quotas are enforced.
- PDF.js dependency is reserved for future rendering/OCR preview; current app does not perform OCR.
- Offline cache is best-effort; processing still requires the app and its JS dependencies to have been cached. AI/auth require internet.
- `Privacy`, `Terms`, and `Contact` pages contain wording/placeholders that must be reviewed before commercial launch.
- External provider fallback is intentionally not embedded: providers commonly block iframes and terms/pricing vary.

## Local installation
1. Install Node.js 20+.
2. Extract ZIP and open this folder in terminal.
3. Run:
   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Supabase setup
1. Create a project at https://supabase.com.
2. Copy Project URL and anon/public key into `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. In SQL Editor run `supabase/migrations/001_initial.sql`.
4. In Authentication > Providers enable Email. For Google, create OAuth credentials in Google Cloud and paste them into Supabase Google provider settings. Add local and production callback URLs as Supabase instructs.
5. Deploy AI function:
   ```bash
   npm install -g supabase
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase secrets set OPENAI_API_KEY=YOUR_SECRET OPENAI_MODEL=gpt-4o-mini SITE_URL=https://YOUR_DOMAIN
   supabase functions deploy assistant
   ```
   Keep OpenAI key in Edge Function secrets only. Never add it to VITE_ variables.
6. Add your production domain to Supabase Auth URL configuration and allowed redirect URLs.

## GitHub
```bash
git init
git add .
git commit -m "Initial X Tool PDF app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/x-tool-pdf-niyonspro.git
git push -u origin main
```
Create an empty GitHub repository first. Never commit `.env`.

## Vercel deployment
1. Sign in at https://vercel.com and choose Add New > Project.
2. Import the GitHub repository.
3. Framework preset: Vite. Build command `npm run build`; output directory `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Project Settings > Environment Variables.
5. Deploy. Add your custom domain in Settings > Domains.
6. Update Supabase Auth redirect URLs and Edge Function `SITE_URL` to the production domain, then redeploy function if needed.

## Picture-based setup guide (illustrative, not screenshots)
The following simplified diagrams are illustrative UI maps, not real screenshots.

### GitHub repository
`GitHub → New repository → Repository name → Create repository → push code`

### Supabase database
`Supabase Dashboard → Project → SQL Editor → New query → paste 001_initial.sql → Run`

### Supabase authentication
`Authentication → Providers → Email ON / Google ON → callback URL configure`

### Vercel deployment
`Vercel → Add New → Project → Import Git Repository → Configure Environment Variables → Deploy`

## Environment variables
See `.env.example`. Only public Supabase URL and anon key belong in Vite client config. Service role and AI API keys must remain server-side.

## Commercial distribution and licenses
Review each dependency's license before redistribution and retain notices as required. Main libraries: React (MIT), Vite (MIT), TypeScript (Apache-2.0), pdf-lib (MIT), pdfjs-dist (Apache-2.0), Supabase JS (MIT), lucide-react (ISC). Google Fonts are served by Google Fonts under their respective font licenses. Verify current package metadata and transitive dependency licenses before a paid resale. The included `LICENSE` covers only this project source, not third-party packages or any external service.
