import { getPublishedBlogsCached } from "@/lib/blogsRepo";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const [blogs, projects] = await Promise.all([
    getPublishedBlogsCached(),
    getPublishedProjectsCached(),
  ]);

  const blogItems = blogs
    .filter((b) => !b.noIndex)
    .map((b) => ({
      title: b.metaTitle || b.title,
      link: `${siteUrl}/blog/${b.slug}`,
      description: b.metaDescription || b.excerpt || b.intro,
      pubDate: new Date(b.isoDate || b.updatedAt || Date.now()).toUTCString(),
      category: b.tags[0] || "Interior Design Journal",
      ts: new Date(b.isoDate || b.updatedAt || Date.now()).getTime(),
    }));

  const projectItems = projects.map((p) => ({
    title: `${p.title} — ${p.location}`,
    link: `${siteUrl}/projects/${p.slug}`,
    description: p.metaDescription || p.introText || p.headline,
    pubDate: new Date(p.updatedAt || Date.now()).toUTCString(),
    category: p.serviceType || "Interior Portfolio",
    ts: new Date(p.updatedAt || Date.now()).getTime(),
  }));

  const feedItems = [...blogItems, ...projectItems]
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 40);

  const itemsXml = feedItems
    .map(
      (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Intrio Interior Design — Journal &amp; Portfolio</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Latest luxury interior design articles, turnkey project case studies, cost guides, and spatial architecture updates from Intrio Studio.</description>
    <language>en</language>
    <atom:link href="${escapeXml(siteUrl)}/feed.xml" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
