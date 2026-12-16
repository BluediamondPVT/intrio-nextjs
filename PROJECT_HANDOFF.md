# Eagle Interior Wala (`eagleinteriorwala.com`) — Complete Project Handoff & Future Roadmap

> **Note for Next Agent / Developer:** Is file mein abhi tak banaye gaye poore project ka architecture, verified features, MongoDB models, API endpoints, SEO automations, aur future launch roadmap Hinglish mein documented hai. Codebase **Next.js 16 App Router (`cacheComponents: true`)** par chalta hai — editing se pahle `AGENTS.md` aur `node_modules/next/dist/docs/` rules zaroor follow karein. (`AGENTS.md` ko manually delete ya overwrite na karein.)

---

## 1. Business & Brand Identity

- **Brand Name:** Eagle Interior Wala *(Turnkey Interior Division of **Eagle 3D Flooring**)*
- **Final Production Domain:** `https://eagleinteriorwala.com`
- **Old Domain (Redirect karna hai):** `https://eagle3d.in/` *(is par purana wrong phone number hai — live jaate hi 301 Permanent Redirect lagana hai)*
- **Google Business Profile:** [Eagle 3D Flooring — Google Maps](https://share.google/1S3IzasAcZ5s1UiDE) (`4.9 ★ Rated · 129+ Reviews`)
- **Primary Address:** Chamunda Complex, Narpoli Gaon, Narpoli, Bhiwandi, Maharashtra 421305
- **Call / WhatsApp Number:** `+91 81800 11030` (`whatsappDigits: 918180011030`)
- **Public Contact Email:** `contact@eagleinteriorwala.com`
- **Primary Ranking Goal:** Bhiwandi mein already No.1 local authority hai — ab **Thane (Thane West, Ghodbunder Road, Hiranandani Estate, Majiwada, Kolshet)** aur MMR mein Top #1 rank karna aur high-intent turnkey interior leads convert karna.

---

## 2. Tech Stack & Critical Next.js 16 Conventions

- **Framework:** `next` `16.5.1` (Turbopack, `cacheComponents: true`, `partialPrefetching: true`) + `react` `19.3.1`
- **Styling & UI:** `tailwindcss` `4.3.3` + `framer-motion` `15.0.2` + `swiper` `14.5.0` + `lenis` `1.3.30` + `lucide-react` `1.92.0`
- **Database & Auth:** `mongoose` `9.13.5` (MongoDB Atlas) + `jose` `6.3.1` (HTTP-only JWT cookie) + `bcryptjs` `3.0.3`
- **Forms:** `react-hook-form` `7.93.0`
- **Theme Tokens (`src/app/globals.css`):** Warm Luxury Architectural Palette (`--bg-default: #F0EBE5`, `--bg-light: #f7f5f3`, `--bg-dark-1: #34241C`, `--primary-color: #805231`, `--heading-font-color: #341F16`, sharp `0px` architectural corners).
- **Important Next.js 16 Patterns Used:**
  1. Server repositories `'use cache'` + `cacheTag(...)` use karte hain (`projectsRepo.ts`, `blogsRepo.ts`, `servicesRepo.ts`, `settingsRepo.ts`, `testimonialsRepo.ts`).
  2. Mutation APIs Next.js 16 ke `revalidateTag("<tag>", { expire: 0 })` aur `revalidatePath(...)` signature use karti hain.
  3. Dynamic params pages (`src/app/projects/[slug]/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/locations/[city]/page.tsx`) `<Suspense>` boundaries ke andar cached async content load karti hain taaki `cacheComponents: true` build pass ho.
  4. React 19 ESLint rule `react-hooks/set-state-in-effect` strict hai — client effects mein synchronous `setState` avoid kiya gaya hai (`useSyncExternalStore` ya async effect functions use karein).
  5. Middleware file `src/proxy.ts` hai (Next.js 16 convention).

---

## 3. Abhi Tak Kya-Kya Complete Aur Verify Ho Chuka Hai

### A. 6 Dedicated Service Pages (`src/data/services.ts` + `src/app/services/[slug]/page.tsx`)
Saare dummy demo services delete karke 6 real SEO service pages banaye gaye hain (MongoDB `ServiceModel` mein auto-seeded):
1. `/services/wooden-spc-flooring` — **Wooden & SPC Flooring**
2. `/services/epoxy-3d-flooring` — **Epoxy 3D & Metallic Flooring**
3. `/services/stretch-ceilings` — **Stretch Ceilings**
4. `/services/3d-custom-wallpapers` — **3D Custom Wallpapers & Murals**
5. `/services/modular-kitchen-wardrobes` — **Modular Kitchens & Wardrobes**
6. `/services/turnkey-home-interiors` — **Turnkey Home & Office Interiors**

### B. Localized Portfolio, Before/After Slider & Filters
- **Projects Showcase (`src/data/projects.ts`):** 6 Thane West / Bhiwandi / Kalyan case studies (`hiranandani-thane-wooden-flooring-living`, `narpoli-bhiwandi-stretch-ceiling-master-suite`, `ghodbunder-road-modular-kitchen-dining`, `bhiwandi-corporate-showroom-epoxy-3d`, `majiwada-thane-3d-wallpaper-dining-suite`, `kolshet-thane-turnkey-spa-bath-3d-epoxy`).
- **Interactive Before/After Slider (`src/components/ui/BeforeAfterSlider.tsx` & `src/components/home/BeforeAfterSection.tsx`):** Pointer/touch-draggable + keyboard-accessible transformation slider Homepage aur Project Detail (`ProjectDetailsView.tsx`, optional `beforeImage` field) par laga hai.
- **Projects Search & Filter (`src/components/projects/ProjectsGrid.tsx`):** Live keyword search, service category dropdown, aur style tag pills.

### C. Humanized SEO Blog + Comments + Auto-Internal Linking
- **SEO Blog Articles (`src/data/blog.ts`):** 6 Thane & Bhiwandi intent guides (*2 BHK/3 BHK Interior Cost*, *Wooden vs SPC Flooring*, *Stretch Ceiling vs POP*, *Epoxy 3D Flooring Guide*, *3D Wallpaper vs Texture Paint*, *Modular Kitchen & Wardrobe Mistakes*).
- **Blog Comments (`src/components/blog/BlogComments.tsx` & `src/app/api/comments/route.ts`):** MongoDB `BlogCommentModel` backed visitor comments.
- **Smart Contextual Internal Linking (`src/lib/internalLinks.ts` & `src/components/seo/ContextualLinksBox.tsx`):** Har Blog post (`src/app/blog/[slug]/page.tsx`) aur Project page (`src/components/projects/ProjectDetailsView.tsx`) ke neeche tags/location ke hisab se top 3 relevant Services + Local City pages + Cost Calculator + Lookbook links automatically inject hote hain.

### D. Lead Generation Funnel & Conversion Tools
- **Interactive Interior Cost Calculator (`/cost-calculator` — `src/data/calculator.ts` + `src/components/calculator/CostCalculator.tsx`):**
  - `₹ INR` (Lakhs/Crores) aur `$ USD` toggle, Quick Property Presets (`1 BHK` se `Office`/`Cafe`), Carpet Area Slider (`200–6,000+ sq.ft`), Finish Tiers (`Essential Warmth`, `Signature Luxury`, `Bespoke Atelier`), 6 Scope Add-ons, Standard vs Express (`+10%`) pace, proportional cost breakdown bars, **Send on WhatsApp**, **Print/Save PDF**, aur inline Lead Capture form (`source: "calculator"`).
- **2026 Studio Lookbook & Brochure (`/brochure` — `src/components/brochure/LookbookViewer.tsx`):**
  - Lead-gated interactive architectural brochure (Name/Email/Phone submit karne par `source: "brochure"` lead save hota hai aur print-ready Lookbook PDF unlock hota hai).
- **Floating Bottom-Right Contact Toolbar (`src/components/layout/FloatingContactBar.tsx`):** Direct WhatsApp, Call (`+91 81800 11030`), aur Email/Consultation access har public page par.
- **Resend Lead Email Alerts (`src/lib/mailer.ts` & `src/app/api/contact/route.ts`):** Contact, Cost Calculator, aur Lookbook form submits par Admin ko formatted HTML alert (Visitor Journey + WhatsApp/Call quick links ke saath) aur Client ko confirmation email bhejta hai (jab `RESEND_API_KEY` set ho).
- **Lead Reply Workflow (`src/components/admin/LeadQuickActions.tsx` & `src/app/api/leads/[id]/route.ts`):** Admin se 1-click WhatsApp, Call, Email reply + custom India (`+91`) formatting + logged reply history.

### E. Admin Studio CMS (`/login` & `/admin`)
Auth-protected (`intrio_session` HTTP-only JWT cookie) complete dashboard (`src/components/admin/AdminDashboard.tsx`):
1. **Analytics & Visitor Intelligence (`AnalyticsDashboard.tsx` + `VisitTracker.tsx`):** Daily traffic graphs, IP/City/Country/Browser/OS logs, har visitor ka A–Z timeline (visit count, time spent, scroll depth `25/50/75/100%`, clicked buttons, form start/submit), aur Leads management (`Quote Calculator` / `Studio Lookbook` badges + `Resend Alert`).
2. **Projects CMS (`ProjectEditor.tsx`):** Full CRUD, multi-image gallery, Before/After photo upload, SEO score preview.
3. **SEO Blogs CMS (`BlogEditor.tsx`):** Live SEO readability & keyword score grader, Google SERP preview, FAQs, `canonicalUrl`, `noIndex`.
4. **Services CMS (`ServicesManager.tsx`):** Full CRUD for all 6 service pages (`/services/[slug]`).
5. **Testimonials & Google Reviews CMS (`TestimonialsManager.tsx` & `/api/testimonials/google-sync`):** Manual Google reviews (`source`, `city`, `googleReviewUrl`) + 1-click Google Places API sync.
6. **No-Code Studio Settings (`StudioSettingsEditor.tsx`):** Live update for Brand Name, Phone, WhatsApp, Email, Address, Hours, Social links, Homepage YouTube banner URL.
7. **IndexNow Control (`IndexNowPanel.tsx`) & Account Security (`AdminSecurityPanel.tsx`):** Bulk IndexNow ping button + Change Admin Password form + Login Brute-Force Rate Limiting (`src/lib/rateLimit.ts`: 5 failed attempts / 15 mins -> `429`).

### F. Technical & Local SEO Automations
- **Hyper-Local City Pages (`src/data/locations.ts` & `src/app/locations/[city]/page.tsx`):** `/locations/thane`, `/locations/bhiwandi`, `/locations/kalyan-dombivli`, `/locations/mumbai`, `/locations/navi-mumbai` with `InteriorDesigner`, `BreadcrumbList`, & `FAQPage` JSON-LD.
- **Rich Schema (`src/app/layout.tsx`):** Global `InteriorDesigner` JSON-LD featuring `alternateName: "Eagle 3D Flooring"`, `aggregateRating` (`4.9` / `129`), `review` items, `areaServed` (Thane West, Ghodbunder Road, Bhiwandi, Kalyan, Mumbai), `sameAs` (social + Google Maps URL), `PostalAddress` (`421305, IN`), plus `WebSite` schema, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, and RSS discovery link.
- **IndexNow Auto-Ping (`src/lib/indexNow.ts`, `public/intrio-indexnow-2026.txt`, `src/app/indexnow-key.txt/route.ts`, `src/app/api/seo/indexnow/route.ts`):** Har Blog/Project/Service publish/update/delete par instant search engine notification (live HTTPS domain par auto-active; localhost par safely standby).
- **RSS 2.0 Feed & Sitemap & Robots:** `/feed.xml` (`src/app/feed.xml/route.ts`), `/sitemap.xml` (`src/app/sitemap.ts`), `/robots.txt` (`src/app/robots.ts`).
- **GDPR Cookie Consent + Analytics Scripts:** `CookieConsent.tsx`, `ClarityScript.tsx`, `GoogleAnalyticsScript.tsx` (Consent-aware GA4 + Microsoft Clarity).

---

## 4. Database Models (`src/models/`) & API Endpoints (`src/app/api/`)

- **11 Mongoose Models (`src/models/`):**
  `AdminUser.ts`, `BlogComment.ts`, `BlogPost.ts`, `Lead.ts`, `PageVisit.ts`, `Project.ts`, `Service.ts`, `StudioSettings.ts`, `Testimonial.ts`, `VisitorEvent.ts`, `VisitorProfile.ts`
- **Auto-Seeding & Legacy Upgrade (`src/lib/seed.ts` & `src/lib/settingsRepo.ts`):**
  Purane demo slugs/settings detect karke database ko automatically **Eagle Interior Wala** real content par migrate karta hai.
- **API Routes (`src/app/api/`):**
  - Auth: `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`, `/api/auth/change-password`
  - Content CMS: `/api/projects`, `/api/projects/[id]`, `/api/projects/reset`, `/api/blogs`, `/api/blogs/[id]`, `/api/blogs/reset`, `/api/services`, `/api/services/[id]`, `/api/testimonials`, `/api/testimonials/[id]`, `/api/testimonials/google-sync`, `/api/comments`, `/api/settings`
  - Leads & Upload: `/api/contact`, `/api/leads`, `/api/leads/[id]`, `/api/upload`
  - Analytics & SEO: `/api/analytics`, `/api/analytics/track`, `/api/analytics/events`, `/api/analytics/journeys`, `/api/seo/indexnow`

---

## 5. Latest Verification Status

Last verified command (`npx tsc --noEmit`, `npm run lint`, `npm run build`) passed with **zero errors**:
- `TSC_EXIT:0`
- `LINT_EXIT:0` (0 errors, 0 warnings)
- `BUILD_EXIT:0` (`69/69` static/PPR routes compiled cleanly)

---

## 6. Future Roadmap (Live Launch & #1 Thane Ranking ke Liye Next Steps)

Agle agent ya live deployment ke time yeh tasks sequence mein karne hain:

### Step 1: Production Environment Variables Set Karna (`.env.local` / Cloudflare Env)
Koi bhi secret values repo mein commit mat karna. Live server / `.env.local` mein yeh variables configure karne honge:
- `MONGODB_URI` — MongoDB Atlas production cluster connection string
- `AUTH_SECRET` — Naya strong random 32+ char JWT secret (default value replace karna)
- `NEXT_PUBLIC_SITE_URL` — `https://eagleinteriorwala.com` set karna (isse `sitemap.xml`, canonical URLs, JSON-LD, aur IndexNow auto-ping live ho jayenge)
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ADMIN_ALERT_EMAIL` — Instant lead emails chalu karne ke liye
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console HTML tag verification code
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — GA4 tracking (`G-XXXXXXXXXX`)
- `NEXT_PUBLIC_CLARITY_ID` — Microsoft Clarity heatmaps & session replay ID
- `GOOGLE_PLACES_API_KEY` & `GOOGLE_PLACE_ID` — `/admin` se 1-click live Google Reviews sync karne ke liye
- *(Security)* Login karne ke baad `/admin` → **Studio Settings → Update Admin Password** se default seeded admin password turant change karein.

### Step 2: Cloudflare R2 Image Upload Integration (`HIGH PRIORITY before Cloudflare Deploy`)
- Abhi [src/app/api/upload/route.ts](file:///d:/Users/Blue%20Diamond_3/abu%20Salim/intrio-nextjs/src/app/api/upload/route.ts) uploaded photos ko local disk `public/uploads/projects` mein save karta hai.
- Serverless / Cloudflare Workers par local disk ephemeral hota hai — isliye `upload/route.ts` ko **Cloudflare R2** (S3-compatible API or R2 Worker binding) par switch karke public R2 CDN URL return karwana hoga (plus `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL` env vars add karna).

### Step 3: Cloudflare Deployment (`@opennextjs/cloudflare`) & Old Domain 301 Redirect
1. Project ko `@opennextjs/cloudflare` + `wrangler.jsonc` ke saath Cloudflare Workers par deploy karna.
2. Primary domain **`eagleinteriorwala.com`** connect karna.
3. Purane domain **`https://eagle3d.in/`** (aur `www.eagle3d.in`) par **HTTP `301 Permanent Redirect` → `https://eagleinteriorwala.com/`** lagana taaki galat phone number hamesha ke liye hate aur old SEO backlinks nayi site par transfer hon.

### Step 4: Brand Assets & Real Site Photos Replace Karna
- `public/images/logo.webp`, `public/images/logo-white.webp`, `public/images/icon.webp` ko **Eagle Interior Wala** ke asli logo & favicon se replace karna.
- `/admin` ke through har project, service, Before/After comparison, aur hero slider par Chamunda Complex / Thane / Bhiwandi ke executed sites ki asli high-res photos upload karna.

### Step 5: Launch Day Off-Site SEO Checklist (Thane #1 Ranking Booster)
1. **Google Business Profile Update:**
   - Secondary categories mein **`Interior designer`**, **`Wallpaper store`**, aur **`Wood floor installation service`** add karna (abhi sirf `Flooring store` dikh raha hai).
   - GMB website link `https://eagleinteriorwala.com` karna aur showroom timing realistic set karna (instead of `Closes 12 AM`).
   - Thane site installations ki geo-tagged photos daalna aur Thane clients ke Google reviews mein `"Thane"` + `"wooden flooring / stretch ceiling / interior design"` keywords encourage karna.
2. **Directories Citation Sync:** Justdial, IndiaMART, Magicpin, Sulekha, Houzz par phone number (`+91 81800 11030`) aur website URL (`https://eagleinteriorwala.com`) consistent karna.
3. **Search Engines Submit:** Google Search Console mein `/sitemap.xml` aur `/feed.xml` submit karna, aur `/admin` → Studio Settings mein **`Ping All URLs Now`** dabakar IndexNow trigger karna.
