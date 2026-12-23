# Morrow — Reusable Editorial Blog Template

A production-quality, reusable blog and online magazine template built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui-style primitives**.

Created as a customizable template offering for **Abeeta Creative**. The sample publication (**Morrow**) is fictional so customers can immediately install, preview, and rebrand it for their own blog, studio journal, or digital magazine.

---

## Key Features

- **Zero backend required** — Works immediately after installation with local structured TypeScript data (`data/`).
- **Centralized rebranding** — Change publication name, logo, tagline, navigation, contact details, social links, newsletter copy, and SEO defaults in a single file: `config/site.ts`.
- **Premium editorial design** — Warm ivory background (`#F7F4EE`), deep charcoal ink (`#1E1C1A`), muted terracotta accent (`#A65239`), expressive serif headlines (`Newsreader`), and clean sans-serif body text (`Inter`).
- **Complete page set**:
  - `/` — Featured hero, latest essays, most-read column, category collections, author spotlight, newsletter signup, and about preview.
  - `/blog` — Full archive with live search, category filter tabs, featured essay banner, and Load More pagination.
  - `/blog/[slug]` — Long-form reading view with reading progress bar, drop cap, quotes, lists, callouts, social share buttons, author bio card, previous/next navigation, related essays, and Article JSON-LD.
  - `/category/[slug]` — Dedicated desk pages with category description, featured essay, and article grid.
  - `/about` — Publication story, editorial philosophy, and masthead/team profiles.
  - `/contact` — Validated contact form, direct desk contact details, and social profiles.
- **Built-in SEO** — Unique page metadata, dynamic article metadata, canonical URLs, Open Graph, Twitter cards, Article JSON-LD structured data, dynamic `sitemap.xml`, and `robots.txt`.

---

## Project Structure

```text
app/                  # Next.js App Router pages, layout, sitemap, robots
components/
  blog/               # ArticleCard, ArticleBody, BlogBrowser, ReadingProgress, ShareButtons
  layout/             # SiteHeader, HeaderNav (desktop + mobile), SiteFooter
  sections/           # HeroSection, AuthorSpotlight, NewsletterSection, ContactForm, AboutPreview
  ui/                 # Reusable Button, Input, Textarea, Badge, Separator primitives
config/
  site.ts             # Single source of truth for publication branding & settings
data/
  types.ts            # Shared TypeScript interfaces for Article, Author, Category
  articles.ts         # 12 complete sample editorial essays
  authors.ts          # 4 fictional author profiles
  categories.ts       # 5 editorial categories / desks
lib/
  articles.ts         # Query, filtering, related articles, and pagination helpers
  utils.ts            # Class merging, date formatting, and URL utilities
public/images/        # Local high-resolution editorial photography (17 unique assets)
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

To build for production:

```bash
npm run build
npm run start
```

---

## Customizing Your Publication

1. **Rebrand**: Edit `config/site.ts` to update your publication name, wordmark, tagline, navigation links, contact details, social links, canonical URL, and newsletter copy.
2. **Colors & Typography**: Update CSS custom properties in `app/globals.css` (mirrored in `siteConfig.theme`) and swap fonts in `app/layout.tsx` if desired.
3. **Content**:
   - Edit or add categories in `data/categories.ts`.
   - Edit or add authors in `data/authors.ts`.
   - Edit or add articles in `data/articles.ts`.
4. **Images**: Replace files in `public/images/` or use remote HTTPS URLs from Unsplash/Pexels (`next.config.ts` already configures `images.remotePatterns`).

---

## Demo Forms Notice

> **Important:** Both the **Newsletter subscription form** and the **Contact form** currently run in frontend **demonstration mode** with full validation and mock success responses. Before launching a live publication, connect them to your preferred backend or provider (such as Resend, Mailchimp, ConvertKit, Formspree, or a Next.js Server Action).

---

## License & Template Use

Designed for straightforward commercial customization and deployment on Vercel, Netlify, or any Node.js host supporting Next.js.
