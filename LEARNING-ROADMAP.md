# Learning Roadmap — TechStackPro

Everything this website uses, in the order to learn it. You do **not** need all of
this to publish posts — Markdown + Git basics (steps 4–5) are enough to write
manually. The rest is for modifying design/features and explaining the site
confidently in interviews.

Total realistic time to be comfortable with all of it: **~25–35 hours**, spread
over a few weeks at 30–45 minutes a day. Free resources: MDN Web Docs
(developer.mozilla.org), web.dev, Eleventy docs (11ty.dev), GitHub Skills.

---

## 1. HTML basics — 3–4 hours
**Used in this site:** every page structure — `src/_includes/base.njk` (header/footer),
headings, links, lists, semantic tags (`header`, `main`, `article`, `footer`).
**Learn:** tags, attributes, headings/links/images/lists, semantic HTML, meta tags.
**Practice:** open `_site/index.html` after a build and match each part to what you see in the browser. Change the footer text in `base.njk`.

## 2. CSS: variables, flexbox, grid, responsive — 6–8 hours
**Used in this site:** all design lives in one file, `src/css/style.css`. Colours are
CSS variables at the top (`--bg`, `--accent`…); layout uses flexbox (header) and
grid (cards); one media query handles mobile; dark/light themes swap variables.
**Learn:** selectors, the box model, variables, flexbox, grid, media queries,
hover/focus states. (Tailwind later is optional — this site deliberately has no
build step, and plain CSS is what Tailwind generates anyway.)
**Practice:** change `--accent` to another colour and watch the whole site change.
Make the hero padding bigger. Break something, then undo with Git.

## 3. A little JavaScript: DOM + events — 4–5 hours
**Used in this site:** `src/js/main.js` — only three features: dark/light toggle
(`localStorage`), mobile menu, blog search filter.
**Learn:** variables, functions, `document.getElementById` / `querySelector`,
`addEventListener("click" / "input")`, toggling CSS classes.
**Practice:** read `main.js` top to bottom (it is short and commented). Change the
theme button emoji. Add a "back to top" button.

## 4. Markdown — 1 hour
**Used in this site:** every post in `src/posts/` and pages like `about.md`.
**Learn:** headings (`##`), bold/italic, links, lists, code blocks, blockquotes.
**Practice:** copy `_template-copy-me.md`, write a real short post, preview it.

## 5. Git & GitHub basics — 3–4 hours
**Used in this site:** publishing. Push to GitHub → Cloudflare rebuilds the site.
**Learn:** `git status`, `git add`, `git commit`, `git push`, `git pull`, viewing
history, reverting a bad change. What a repository/branch is.
**Practice:** publish one post end-to-end. Then deliberately fix a typo in it with a second commit.

## 6. Eleventy basics — 3–4 hours
**Used in this site:** `eleventy.config.js` (input/output folders, the `posts`
collection), front matter (the `---` block in each post), layouts
(`base.njk`, `post.njk`), and loops like `{% for post in collections.posts %}`.
**Learn:** what a static site generator does, front matter fields, layouts,
collections, permalinks. You do not need Eleventy's advanced features.
**Practice:** add a new category in `src/_data/site.json` and see its page appear.
Change how many posts the homepage shows (`slice(0, 6)` in `index.njk`).

## 7. Cloudflare Pages + DNS/nameservers — 2 hours
**Used in this site:** free hosting + HTTPS; your domain stays registered at
wbee.com, only its nameservers point to Cloudflare.
**Learn:** domain vs registrar vs DNS vs hosting (four different things),
nameservers, CNAME/A records, what HTTPS certificates do, build command +
output folder settings in Cloudflare Pages.
**Practice:** connect the repo, add the custom domain, watch a push auto-deploy.

## 8. SEO basics — 4–5 hours, then ongoing
**Used in this site:** title/description per post, clean URLs, internal links
between posts, FAQ sections + FAQ schema, `sitemap.xml`, `robots.txt`,
canonical URLs, `llms.txt` for AI search.
**Learn:** keyword intent (write the error message people Google), title/meta
writing, internal linking, heading structure, schema basics, Google Search
Console (submit sitemap, watch queries/impressions), Core Web Vitals.
**Practice:** after launch, check Search Console weekly; improve titles of posts
that get impressions but few clicks.

## 9. Affiliate marketing + disclosure rules — 2–3 hours
**Used in this site:** Make.com affiliate link in clearly marked boxes,
`/affiliate-disclosure/` page, `rel="sponsored"` on affiliate links.
**Learn:** how affiliate programs pay, disclosure requirements (be clear and
upfront — never hide affiliate links), only recommending tools you have used,
tracking clicks/conversions, AdSense basics for later.
**Practice:** join one more program for a tool you genuinely use (e.g. n8n or a
hosting/tool you recommend) and add it to a relevant post with disclosure.

---

## Interview explanation script (say it in your own words)

> "I run TechStackPro, a technical blog where I publish IT troubleshooting and
> AI automation guides twice a week. The website is a static site built with
> Eleventy, Markdown and plain CSS, hosted free on Cloudflare Pages via GitHub.
> I developed it with AI assistance, but I deliberately chose basic technology
> so I fully understand and can modify every part myself — each post is just a
> Markdown file, the design is one CSS file with variables, and publishing is a
> git push that auto-deploys. I chose static over WordPress because it is
> faster, more secure, free to host, and better for SEO and AI search, with
> schema markup, sitemap and FAQ structure built in. It also keeps my product
> and application-support skills sharp, because I write about the same systems
> I support at work — Microsoft 365, Dynamics 365, Power BI and AI automation."

**If they ask "so AI built it, what did you do?"** — honest answer:
"I defined the requirements, structure, categories and content strategy; AI
generated the initial code; I reviewed it, I maintain it, I write/edit the
content, and I can change the design, add features and fix issues myself
because the stack is intentionally simple."
