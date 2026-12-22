import type { NextConfig } from "next";

// WordPress theme build (npm run build:wp): a static export whose scripts, styles and fonts load
// from the theme folder. The theme sends its headers itself (wordpress/theme/functions.php).
const WP = process.env.NYMO_WP === "1";

const nextConfig: NextConfig = {
  // Keep the URLs the brief and sitemap use: /pricing/, /book-a-demo/ ...
  trailingSlash: true,
  poweredByHeader: false,
  // The form's API routes are named route.api.ts: a static export cannot have them, so the
  // WordPress build does not see them (the theme answers the same requests in PHP).
  pageExtensions: WP ? ["tsx", "ts"] : ["api.ts", "tsx", "ts"],
  ...(WP ? { output: "export" as const, assetPrefix: "/wp-content/themes/nymo-medical-cannabis", distDir: ".next-wp" } : {}),
  async headers() {
    if (WP) return [];
    return [
      {
        // Staging copies on *.vercel.app must not compete with the real domain in search
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
