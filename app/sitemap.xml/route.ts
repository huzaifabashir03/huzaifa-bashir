const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://huzaifa-bashir.vercel.app";

export const revalidate = 86400;

export function GET() {
  const rootUrl = new URL("/", siteUrl).toString();
  const profileImages = [
    new URL("/huzaifa-bashir-full-stack-engineer.png", siteUrl).toString(),
    new URL("/huzaifa-bashir-portfolio.png", siteUrl).toString(),
  ];
  const imageEntries = profileImages
    .map((imageUrl) => `      <image:image>
        <image:loc>${imageUrl}</image:loc>
      </image:image>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${rootUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1</priority>
${imageEntries}
  </url>
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
