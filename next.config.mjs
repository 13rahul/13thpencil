const assetCache = [
  { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
];
const fontCache = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];
const mediaCache = [
  { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/_handoff/index.html" },
        { source: "/principle", destination: "/_handoff/principle.html" },
        { source: "/work", destination: "/_handoff/work.html" },
        { source: "/work/beard-man-company", destination: "/_handoff/work/beard-man-company.html" },
        { source: "/work/dr-manjus", destination: "/_handoff/work/dr-manjus.html" },
        { source: "/work/the-last-standard", destination: "/_handoff/work/the-last-standard.html" },
        { source: "/work/greatness", destination: "/_handoff/work/greatness.html" },
        { source: "/insights", destination: "/_handoff/insights.html" },
        { source: "/contact", destination: "/_handoff/contact.html" },
        { source: "/capabilities/brand-and-strategy", destination: "/_handoff/capabilities/brand-and-strategy.html" },
        { source: "/capabilities/creative-studio", destination: "/_handoff/capabilities/creative-studio.html" },
        { source: "/capabilities/ai-and-innovation", destination: "/_handoff/capabilities/ai-and-innovation.html" },
        { source: "/capabilities/experiences", destination: "/_handoff/capabilities/experiences.html" },
        { source: "/capabilities", destination: "/_handoff/capabilities.html" },
        { source: "/industries/healthcare-clinics", destination: "/_handoff/industries/healthcare-clinics.html" },
        { source: "/industries/d2c-consumer-brands", destination: "/_handoff/industries/d2c-consumer-brands.html" },
        { source: "/india", destination: "/_handoff/india.html" },
        { source: "/usa", destination: "/_handoff/usa.html" },
        { source: "/uae", destination: "/_handoff/uae.html" },
        { source: "/pricing", destination: "/_handoff/pricing.html" },
        { source: "/faq", destination: "/_handoff/faq.html" },
        { source: "/insights/the-first-answer-is-free-now", destination: "/_handoff/insights/the-first-answer-is-free-now.html" },
        { source: "/insights/taste-is-not-a-feeling", destination: "/_handoff/insights/taste-is-not-a-feeling.html" },
        { source: "/insights/why-thirteen", destination: "/_handoff/insights/why-thirteen.html" },
        { source: "/insights/use-the-machines-keep-the-judgement", destination: "/_handoff/insights/use-the-machines-keep-the-judgement.html" },
        { source: "/privacy", destination: "/_handoff/privacy.html" },
        { source: "/terms", destination: "/_handoff/terms.html" },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.13thpencil.com" }],
        destination: "https://13thpencil.com/:path*",
        permanent: true,
      },
      {
        source: "/sitemap",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/admin", headers: noindex },
      { source: "/admin/:path*", headers: noindex },
      { source: "/login", headers: noindex },
      { source: "/api/:path*", headers: noindex },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "text/xml; charset=UTF-8" },
          { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
        ],
      },
      { source: "/assets/fonts/:path*", headers: fontCache },
      { source: "/assets/css/:path*", headers: assetCache },
      { source: "/assets/js/:path*", headers: assetCache },
      { source: "/assets/img/:path*", headers: mediaCache },
      { source: "/assets/video/:path*", headers: mediaCache },
      { source: "/assets/brand/:path*", headers: mediaCache },
      { source: "/assets/media/:path*", headers: mediaCache },
      { source: "/_handoff/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
