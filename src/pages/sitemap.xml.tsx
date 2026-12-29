import type { GetServerSideProps } from "next";

// Sitemap built on request, so every published blog post is listed with its
// last-changed date. All addresses use www.sabidub.com, the site's real home
// (sabidub.com and sabidubweb.vercel.app both redirect there).
const SITE_URL = "https://www.sabidub.com";

const PAGES: { path: string; changefreq: string; priority: string }[] = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/admission-checker", changefreq: "weekly", priority: "0.9" },
  { path: "/blog", changefreq: "daily", priority: "0.8" },
  { path: "/leaderboard", changefreq: "daily", priority: "0.8" },
  { path: "/schools", changefreq: "weekly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/pricing", changefreq: "monthly", priority: "0.7" },
  { path: "/services", changefreq: "monthly", priority: "0.7" },
  { path: "/nysc", changefreq: "weekly", priority: "0.7" },
  { path: "/ambassador", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.5" },
  { path: "/help", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

async function blogPosts(): Promise<{ slug: string; lastmod?: string }[]> {
  const base = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  const out: { slug: string; lastmod?: string }[] = [];
  try {
    for (let page = 1; page <= 20; page++) {
      const r = await fetch(`${base}/blog/posts?page=${page}&limit=100`, { signal: AbortSignal.timeout(4000) });
      if (!r.ok) break;
      const d = await r.json();
      for (const p of d.posts || []) {
        if (p?.slug) out.push({ slug: p.slug, lastmod: p.updatedAt || p.publishedAt || p.createdAt });
      }
      if (page >= (d.totalPages || 1)) break;
    }
  } catch {
    /* API down: still serve the static pages */
  }
  return out;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const posts = await blogPosts();
  const urls = [
    ...PAGES.map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    ),
    ...posts.map((p) => {
      const d = p.lastmod ? new Date(p.lastmod) : null;
      const lastmod = d && !isNaN(d.getTime()) ? `\n    <lastmod>${d.toISOString()}</lastmod>` : "";
      return `  <url>\n    <loc>${SITE_URL}/blog/${esc(encodeURIComponent(p.slug))}</loc>${lastmod}\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`;
    }),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(xml);
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
