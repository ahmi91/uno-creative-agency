# Uno Creative Agency — Portfolio Site

A Next.js + Tailwind portfolio site for a social media marketing agency, featuring:
- A metallic "reverse card" brand mark (`src/components/Logo.tsx`)
- A swipeable, category-organized TikTok/Instagram video gallery (`/our-work`)
- A tabbed strategy page — approach, process, services, languages, posting strategy (`/how-we-work`)
- One editable content file for all text and videos (`src/content/site.ts`)

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 2. Editing the site (no code changes needed for content)

Everything you'll want to change day-to-day lives in **`src/content/site.ts`**:

- `brand` — name, tagline, description
- `home` — hero headline, stats, "why us" cards, closing CTA
- `categories` — the columns shown on the Our Work page
- `languages` — the 8 languages and their target markets
- `howWeWork` — process steps, services, posting strategy, audience
- `videos` — every video card. **To add a new video:**
  1. Copy one of the objects inside the `videos` array
  2. Paste it below the last one
  3. Give it a unique `id`
  4. Set `category` to match one of the `key` values in `categories`
  5. Paste the real TikTok or Instagram post URL into `url`
  6. Save, commit, push — Vercel redeploys automatically

No database is required for this — it's a static, version-controlled content
file, which means every change is tracked in Git history. When you're ready
for a real-time admin panel (edit videos from a web form instead of this
file), see "Next steps" below.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial Uno Creative Agency portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/uno-creative-agency.git
git push -u origin main
```

## 4. Deploy on Vercel

1. Go to vercel.com → sign in with GitHub
2. "Add New Project" → import `uno-creative-agency`
3. Framework preset: Next.js (auto-detected) — no environment variables needed
4. Deploy

Every future `git push` to `main` redeploys automatically.

## 5. Video embeds

Video cards open a modal with the **real, playable** TikTok or Instagram
embed (via each platform's official `embed.js`), not a placeholder. Just
paste a normal post URL:
- TikTok: `https://www.tiktok.com/@username/video/1234567890123456789`
- Instagram: `https://www.instagram.com/reel/AbCdEfGhIjK/`

## 6. Suggested next steps

- **Admin panel**: swap `videos` from a static file to a Supabase table (free
  tier) and build a password-protected `/admin` page so videos can be added
  from a form instead of editing code.
- **Contact form**: wire the footer email link to a real form (e.g. Formspree,
  free tier) so submissions land in your inbox.
- **Analytics**: add Google Analytics 4 or Vercel Analytics to track visitor
  behavior on the portfolio itself.
- **Live metrics**: replace the manually-entered `views`/`likes` numbers with
  a scheduled job that pulls current stats from TikTok/Instagram.

## Project structure

```
src/
├── app/
│   ├── layout.tsx            global shell (Navbar + Footer)
│   ├── page.tsx               home page
│   ├── our-work/page.tsx      portfolio gallery
│   └── how-we-work/page.tsx   strategy page
├── components/
│   ├── Logo.tsx                metallic reverse-card mark
│   ├── Navbar.tsx / Footer.tsx
│   ├── VideoCard.tsx            thumbnail + modal trigger
│   └── VideoEmbed.tsx           real TikTok/Instagram embed
└── content/
    └── site.ts                  ← edit this file for all content
```
