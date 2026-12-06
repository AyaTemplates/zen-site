import type { NextConfig } from "next";

// Old WordPress/WooCommerce documentation pages lived at the site root (e.g. /theme-installation/)
const docSlugs = [
  "theme-installation",
  "one-click-demo-import",
  "clients-testimonials-projects",
  "header-logo",
  "homepage",
  "contact-form-template",
  "customize-theme-colors",
  "animation-effect-customization",
  "menus",
  "theme-options-overview",
  "translate-a-theme",
  "update-to-latest-theme-version",
];

// Free theme versions that existed on the WooCommerce site -> their premium version
const freeToPro: Record<string, string> = {
  zenearth: "zenearthpro",
  zenwater: "zenwaterpro",
  zenfire: "zenfirepro",
  zensky: "zenskypro",
  zenwind: "zenwindpro",
  zenlife: "zenlifepro",
  zenether: "zenetherpro",
  zengardenwedding: "zengardenweddingpro",
  zenoffice: "zenofficepro",
  zenmacrame: "zenmacramepro",
  zencoffee: "zencoffeepro",
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep the exact WordPress URL format (/product/zenearthpro/) for SEO
  trailingSlash: true,
  async redirects() {
    return [
      ...Object.entries(freeToPro).map(([from, to]) => ({
        source: `/product/${from}`,
        destination: `/product/${to}/`,
        permanent: true,
      })),
      // Products that were not migrated
      { source: "/product/zeninteriorpro", destination: "/products/", permanent: true },
      { source: "/product/all-premium-wordpress-theme", destination: "/products/", permanent: true },
      { source: "/all-premium-wordpress-themes-bundle", destination: "/products/", permanent: true },
      { source: "/pricing", destination: "/products/", permanent: true },
      // WooCommerce archive pages
      { source: "/shop", destination: "/products/", permanent: true },
      { source: "/shop/:path*", destination: "/products/", permanent: true },
      { source: "/product-category/:path*", destination: "/products/", permanent: true },
      { source: "/product-tag/:path*", destination: "/products/", permanent: true },
      { source: "/my-account", destination: "/", permanent: true },
      { source: "/my-account/:path*", destination: "/", permanent: true },
      // Pages that moved
      { source: "/contacts", destination: "/contact/", permanent: true },
      // WordPress blog archives
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/blog/page/:n", destination: "/blog/", permanent: true },
      { source: "/page/:n", destination: "/", permanent: true },
      { source: "/feed", destination: "/blog/", permanent: true },
      { source: "/newsletter", destination: "/", permanent: true },
      { source: "/newsletter-subscription", destination: "/", permanent: true },
      ...docSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `/documentation/${slug}/`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
