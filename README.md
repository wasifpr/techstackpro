# TechStackPro — techstackpro.in

Enterprise IT fixes & AI automation guides by **Mohammed Wasif Farooqui** (Dubai).
A fast static website: no WordPress, no database, no heavy theme.

## The stack, and why (all basic, all learnable)

| Piece | What it is | Why |
|---|---|---|
| **Eleventy (11ty)** | Static site generator (Node.js) | Turns Markdown posts into plain HTML. One small config file, nothing else to learn. |
| **Markdown** | Plain-text writing format | Writing a post = writing a text file. No editor lock-in. |
| **Plain CSS** | One file, `src/css/style.css`, using CSS variables | Change a colour variable → whole site updates. No Tailwind build step. |
| **Vanilla JavaScript** | One tiny file, `src/js/main.js` | Theme toggle, mobile menu, blog search, reading progress, table of contents, copy buttons. |
| **GitHub** | Stores the code/posts | Version history + triggers publishing. |
| **Cloudflare Pages** | Free hosting | Serves the built site worldwide, HTTPS included. Domain stays at wbeen.com. |

This site was developed with AI assistance and is fully maintained and editable by Mohammed. Every part is intentionally basic so it can be understood, modified and explained in an interview. See `LEARNING-ROADMAP.md`.

## Run it on your computer

You need [Node.js](https://nodejs.org) installed once. Then, in this folder:

```bash
npm install     # first time only: downloads Eleventy
npm start       # preview at http://localhost:8080 (auto-reloads as you edit)
npm run build   # build the final site into _site/
```

## Write a new post manually (5 steps)

1. Copy `src/posts/_template-copy-me.md` and rename the copy using lowercase words with hyphens, e.g. `src/posts/fix-outlook-search-greyed-out.md`. **The file name becomes the URL**: `techstackpro.in/posts/fix-outlook-search-greyed-out/`
2. Edit the **front matter** (the block between the `---` lines at the top):
   - `title` — post title; put the main keyword/error message first
   - `description` — 1–2 sentences Google shows under the title
   - `category` — exactly one of the broad topics: `AI & Automation`, `AI 101`, `Enterprise CRM & Business Applications`, `Data & Analytics`, `IT Support & Infrastructure`, `Workplace Technology`, `Cybersecurity`
   - `date` — `YYYY-MM-DD`
   - `readingTime` — e.g. `5 min read`
   - `faq` — 2–3 real questions + short answers (becomes FAQ schema for Google; also repeat them at the end of the post)
   - `answer` — the "Answer first" box: 2–3 sentences directly answering the search query. This is the part Google AI Overviews / ChatGPT / Perplexity are most likely to quote, so write it as a standalone answer
   - `howto` — optional step list (name + text per step); becomes HowTo schema. Delete if not a step-by-step fix
   - `updated` — date you last revised the post (shows "Updated …" and feeds dateModified schema)
   - **Delete** the `permalink: false` and `eleventyExcludeFromCollections: true` lines (those keep the template unpublished)
3. Write the post in Markdown below the front matter: `##` for headings, `1.` for steps, `**bold**` for buttons/menus, `` `code` `` for commands. Link to 1–2 related posts, e.g. `[Power BI refresh fix](/posts/power-bi-scheduled-refresh-fails-fix/)`.
4. Preview with `npm start` and open your post in the browser.
5. Publish: commit and push to GitHub (see below). Cloudflare rebuilds and publishes automatically in about a minute.


## Affiliate boxes & callouts (reusable shortcodes)

Never hand-write affiliate HTML. Use the shortcode — disclosure text and
`rel="sponsored nofollow noopener"` are added automatically (Google and AI
search engines expect both):

```
{% affiliateBox "Make.com", "https://www.make.com/en/register?pc=atechstackpro", "One honest sentence on why you use it here." %}
```

Callout boxes work the same way (`tip` = green, `warning` = amber, `note` = blue):

```
{% callout "warning", "Common trap", "The mistake that wastes an hour..." %}
```

The **Tools I use** page (`src/tools.njk`, live at `/tools/`) lists your stack.
Links marked `TODO` there are placeholders — replace each with your real
affiliate link when a programme approves you, keeping
`rel="sponsored nofollow noopener"`. Never invent an affiliate link.

Honest expectation on AI search + affiliate income: ChatGPT/Perplexity/Google
AI Overviews may **cite** your guide, but they usually link to your page, not
through your affiliate link — and some strip affiliate parameters. The money
path is: AI citation → reader visits TechStackPro → clicks the affiliate box
on your page. That is why every post has an "Answer first" box, FAQ/HowTo
schema and a visible affiliate box near the top.

## Portfolio & homepage "Selected work"

Both are rendered from one file: `src/_includes/work-cards.njk`. Edit a
project card there once and the homepage **and** `/portfolio/` update together.
Keep claims honest (no invented metrics). The "Hire / consult" sections live in
`src/index.njk`, `src/portfolio.njk` and `src/contact.md` — update services in
all three if they change.

## Images

- Always add `loading="lazy"` to images in posts so they don't slow the page:
  `<img src="/images/my-screenshot.png" alt="Describe the screenshot" loading="lazy">`
- Compress screenshots first (aim under ~150 KB), prefer WebP/PNG, always write
  real `alt` text (accessibility + image search).
- Put image files in `src/images/` and add a passthrough copy line in
  `eleventy.config.js` when you add the first one.

## How publishing works

```
You edit a Markdown file
        ↓  git add . && git commit -m "New post: ..." && git push
GitHub stores it
        ↓  Cloudflare Pages notices the push
Cloudflare runs "npm run build" and serves _site/ on techstackpro.in
```

No FTP, no hosting panel, no updates to install. If a post has a mistake, fix the file and push again — or revert the commit.

## Folder map

```
techstackpro/
├── eleventy.config.js      ← the only config file (input/output, collections)
├── package.json            ← npm start / npm run build commands
├── README.md               ← this file
├── LEARNING-ROADMAP.md     ← what to learn, in order + interview script
└── src/                    ← everything you edit lives here
    ├── _data/site.json     ← site name, email, phone, categories (edit once)
    ├── _includes/
    │   ├── base.njk        ← page shell: header, footer, SEO meta tags
    │   └── post.njk        ← blog post layout + article/FAQ schema
    ├── css/style.css       ← ALL styling; colours are variables at the top
    ├── js/main.js          ← theme toggle, mobile menu, search filter
    ├── posts/              ← one Markdown file per post (+ template)
    ├── index.njk           ← homepage (hero, selected work, hire CTA)
    ├── portfolio.njk       ← /portfolio/ selected work + hire/consult
    ├── tools.njk           ← /tools/ "Tools I use" (affiliate page)
    ├── _includes/work-cards.njk ← project cards shared by home + portfolio
    ├── favicon.svg / og-image.svg ← Stacked Spark browser icon + social share image
    ├── images/logo.svg / logo-mark.svg ← logo lockup + mark only
    ├── fonts/                  ← self-hosted Inter woff2 + licence
    ├── blog.njk            ← all-posts page with search
    ├── categories.njk      ← category index
    ├── category.njk        ← one page per category (auto-generated)
    ├── about.md / contact.md / privacy.md / affiliate-disclosure.md
    ├── sitemap.njk / feed.njk   ← auto-generated sitemap.xml and RSS
    ├── robots.txt          ← tells search engines where the sitemap is
    └── llms.txt            ← summary for AI search engines
```

`_site/` is the built output — never edit it by hand; it is regenerated on every build.
`node_modules/` is downloaded tooling — never edit; `npm install` recreates it.

## SEO / AI-search built in

- Unique title + meta description per page, canonical URLs on `https://techstackpro.in`
- Open Graph tags for LinkedIn/social sharing
- JSON-LD schema: WebSite + Person (home/about/portfolio), BlogPosting +
  BreadcrumbList + FAQPage + HowTo (posts), author sameAs (LinkedIn, GitHub,
  old site, newsletter), datePublished + dateModified
- "Answer first" summary box on every post (the part AI search quotes)
- `sitemap.xml`, `robots.txt`, RSS feed (`/feed.xml`), expanded `llms.txt`
  (site summary, author bio, guide list, affiliate disclosure note)
- Affiliate links always `rel="sponsored nofollow noopener"` + visible disclosure
- Semantic HTML, clean URLs, self-hosted Inter font (no Google Fonts call), no heavy JavaScript → fast Core Web Vitals

## Before launch checklist

- [ ] Create GitHub repo and push this folder
- [ ] Create free Cloudflare account → Pages → connect the GitHub repo (build command `npm run build`, output folder `_site`)
- [ ] At wbeen.com, change nameservers to the two Cloudflare gives you (domain stays registered at wbeen)
- [ ] Add custom domain `techstackpro.in` in Cloudflare Pages
- [ ] Replace the newsletter form placeholder (`action="#"` in `src/index.njk`) with a real provider (e.g. Buttondown/Mailchimp)
- [ ] Submit `https://techstackpro.in/sitemap.xml` in Google Search Console
- [ ] Replace TODO affiliate placeholders on `/tools/` as programmes approve you
- [ ] Redirect old techstackpro.in.net posts to the new URLs so ranking carries over

## Google AdSense slots (homepage, ready to paste)

The homepage (`src/index.njk`) already contains empty, collapsed ad
containers with class `ad-slot`. They take up **zero height** and show
nothing until real AdSense code is pasted inside them, so the site
looks clean before approval and needs no redesign afterwards.

Slots prepared (search `src/index.njk` for `AdSense slot`):

| `data-ad-slot` | Where it sits |
|---|---|
| `home-leaderboard` | Below the lead story / "Things you should know" |
| `home-infeed` | Below "Latest articles" in the main column |
| `home-sidebar` | Sidebar, under "Most read" |
| `home-midpage` | Between the AI 101 strip and "Browse by topic" |

To go live once AdSense approves the site:

1. In AdSense, create a responsive display ad unit per slot (or enable
   Auto Ads and skip manual units).
2. Paste each unit's `<ins class="adsbygoogle">…</ins>` code **inside**
   the matching `<div class="ad-slot" …></div>` in `src/index.njk`,
   replacing nothing else. The slot grows to the ad height automatically
   (`.ad-slot:not(:empty)` in `src/css/style.css`, section 16).
3. Add the AdSense loader script once in `src/_includes/base.njk`
   `<head>` (the `adsbygoogle.js` script AdSense gives you), plus an
   `ads.txt` file at the site root with your publisher ID if AdSense
   asks for one.
4. Rebuild (`npm run build`), check the homepage, redeploy.

Notes: keep the affiliate disclosure as-is (ads and affiliate links are
separate); never click your own ads; label/placement must follow
AdSense policy (no ads disguised as navigation or article links).

## Memes & Spot the Phish game

- **Memes** (`/memes/`): add a meme by adding one object to
  `src/_data/memes.json` (`id`, `tag`, `setup`, `punch`). Original text
  only — no copyrighted images, no real people, clean office humour.
  New memes weekly; share buttons/anchors are automatic.
- **Game** (`/game/`): questions live at the top of `src/js/game.js`
  (`QUESTIONS` array). Copy an object, set `phish: true/false`, and write
  `why` explaining the red flags. Keep a mix of phishing and legit.

## Images: SVG icons & diagrams (added 2026-12-27)

All imagery is hand-coded SVG in `src/images/` (no stock/AI raster images):
`icon-*.svg` are the 8 category icons (64x64, green/yellow), `diagram-*.svg`
are 880x250 flow diagrams embedded in key posts with `<figure class="diagram">`,
alt text and a caption. To edit one, open the SVG in any text editor and change
the text labels or colours (#14532d green, #f5c518 yellow). To add a diagram to
a post, copy a `<figure class="diagram">...</figure>` block from an existing
post and change the file name, alt text and caption. Category thumbnails on the
homepage/cards come from the `categoryIcon` filter in `eleventy.config.js`.

## Logo: "Stacked Spark" + Inter font (added 2026-12-27)

The logo mark is three stacked isometric layers (enterprise apps, data,
workflows) in a dark-green tile; the top yellow layer shifts right and breaks
upward into a 4-point AI spark. It is hand-coded SVG, so it stays sharp at
every size and reads at 16x16 as a favicon and inside a circle crop
(YouTube/social profile) because the mark is centred in its tile.

| File | Use |
|---|---|
| `src/images/logo.svg` | Full lockup (mark + TechStack wordmark + yellow Pro badge) — social profiles, documents, exports |
| `src/images/logo-mark.svg` | Mark only — used in the site header/footer next to HTML wordmark text |
| `src/favicon.svg` | Mark only — browser tab icon (linked in `src/_includes/base.njk`) |
| `src/og-image.svg` | 1200x630 social share image with mark + wordmark |

Brand colours: paper `#f4f4f1`, green `#14532d`, mid green `#69a97c`,
pale green `#d8e6cf`, yellow `#f5c518`, ink `#1c1e1a`. Wordmark rule:
"TechStack" in bold green, "Pro" in dark ink inside a tight yellow badge.

Exporting PNGs (YouTube, LinkedIn, X): open the SVG in a browser or
Inkscape/Figma and export, or use a converter such as
`rsvg-convert -w 800 -h 800 src/images/logo-mark.svg -o logo-800.png`.
Recommended sizes: YouTube profile 800x800 (mark only, keep the tile inside
the circle safe area), LinkedIn/X profile 400x400 (mark only), banner/lockup
`logo.svg` at 1320x256 or larger, favicon PNG fallback 32x32/180x180 if a
platform refuses SVG.

Font: the site self-hosts **Inter** (variable weight, Latin subset,
`src/fonts/InterVariable-latin.woff2`, about 60 KB, `font-display: swap`,
preloaded in `base.njk`) — no Google Fonts request, so no external call and
consistent rendering on Mac/Windows/Linux/mobile. Fallback stack is
Calibri, "Segoe UI", Arial. Licence: `src/fonts/LICENSE-Inter.txt`
(SIL Open Font License 1.1). To update, download InterVariable.woff2 from
rsms.me/inter, subset to Latin, and replace the file keeping the same name.
