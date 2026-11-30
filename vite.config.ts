import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const pagePaths = ["/", "/about", "/admissions", "/gallery", "/contact"];

/** Writes robots.txt and sitemap.xml at build time using VITE_SITE_URL. */
function seoFiles(siteUrl: string) {
  return {
    name: "seo-files",
    generateBundle(this: { emitFile: (file: { type: "asset"; fileName: string; source: string }) => void }) {
      const cleanUrl = siteUrl.replace(/\/$/, "");
      const robotsLines = ["User-agent: *", "Allow: /"];
      if (cleanUrl) {
        robotsLines.push(`Sitemap: ${cleanUrl}/sitemap.xml`);
        const urlEntries = pagePaths
          .map((pagePath) => `  <url><loc>${cleanUrl}${pagePath === "/" ? "/" : pagePath}</loc></url>`)
          .join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
        });
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `${robotsLines.join("\n")}\n` });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL ?? "")],
  };
});
