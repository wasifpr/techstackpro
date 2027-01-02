// Eleventy configuration - this is the ONLY config file for the whole site.
// Eleventy reads Markdown + templates from src/ and builds plain HTML into _site/.
export default function (eleventyConfig) {
  // Copy static files to the output exactly as they are
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/admin"); // Sveltia CMS -> /admin/
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images"); // SVG icons/diagrams -> /images/
  eleventyConfig.addPassthroughCopy("src/fonts"); // self-hosted Inter -> /fonts/
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });
  eleventyConfig.addPassthroughCopy({ "src/llms.txt": "llms.txt" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/og-image.svg": "og-image.svg" });
  eleventyConfig.addPassthroughCopy({ "src/og-image.png": "og-image.png" });

  // posts = every Markdown file in src/posts/, newest first.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date)
  );

  // Helper filters used inside templates, e.g. {{ post.date | readableDate }}
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("slugify", (s) =>
    String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  );
  eleventyConfig.addFilter("urlEncode", (s) => encodeURIComponent(String(s)));
  // Short ticker title: cut at a word boundary (never mid-word), add ellipsis.
  eleventyConfig.addFilter("shortTitle", (s, max = 54) => {
    const t = String(s);
    const colon = t.indexOf(":");
    if (colon >= 20 && colon <= max) return t.slice(0, colon);
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—-]+$/, "") + "…";
  });
  // Category -> SVG icon file in src/images/ (used for cards/thumbnails).
  eleventyConfig.addFilter("categoryIcon", (cat) => ({
    "AI & Automation": "icon-ai-automation.svg",
    "AI 101": "icon-ai-101.svg",
    "Enterprise CRM & Business Applications": "icon-enterprise-crm.svg",
    "Data & Analytics": "icon-data-analytics.svg",
    "IT Support & Infrastructure": "icon-it-support.svg",
    "Workplace Technology": "icon-workplace-technology.svg",
    "Cybersecurity": "icon-cybersecurity.svg",
  }[cat] || "icon-tools-fun.svg"));

  // Related posts: same category first, then newest others. Used in post.njk.
  eleventyConfig.addFilter("relatedPosts", (posts, currentUrl, category) => {
    const others = posts.filter((p) => p.url !== currentUrl);
    const same = others.filter((p) => p.data.category === category);
    const rest = others.filter((p) => p.data.category !== category);
    return [...same, ...rest].slice(0, 3);
  });

  // ---------------------------------------------------------------
  // Shortcodes: reusable HTML blocks you can drop into any post.
  // In Markdown write:
  //   {% affiliateBox "Make.com", "https://example.com/?ref=you", "Why I use it..." %}
  // Disclosure + rel="sponsored nofollow noopener" are added for you,
  // which Google and AI search engines expect on affiliate links.
  // ---------------------------------------------------------------
  eleventyConfig.addShortcode("affiliateBox", (name, url, blurb) => `
<div class="affiliate-box">
  <span class="affiliate-label">Tool used in this guide</span>
  <p><strong><a href="${url}" rel="sponsored nofollow noopener" target="_blank">${name}</a></strong> — ${blurb}</p>
  <p class="affiliate-disclosure-note">Affiliate link: TechStackPro may earn a commission if you sign up, at no extra cost to you. See the <a href="/affiliate-disclosure/">affiliate disclosure</a>.</p>
</div>`);

  // Callout boxes: {% callout "tip", "Admin tip", "Your text..." %}
  // Types: tip (green), warning (amber), note (blue)
  eleventyConfig.addShortcode("callout", (type, title, text) => `
<div class="callout callout-${type}"><strong>${title}:</strong> ${text}</div>`);

  return {
    dir: { input: "src", output: "_site", includes: "_includes" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
