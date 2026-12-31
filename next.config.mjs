/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    formats: ["image/webp"],
    // Only the approved testimonial cover; the browser loads it through Next.js image optimisation.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/yYqZ3CXVTI4/hqdefault.jpg", search: "" }],
  },
  async headers() {
    return [{ source: '/study-auto.html', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }, { source: '/study-auto.js', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }] }, { source: '/study.html', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Referrer-Policy', value: 'no-referrer' }] }];
  },
  async redirects() {
    // Unprefixed pages historically render Chinese on first load.
    const localized = ["", "/enterprise-strategic-advisory", "/chairman-founder-advisory",
      "/family-business-succession", "/personal-advisory", "/feng-shui-planning",
      "/case-studies", "/insights", "/founder", "/courses", "/academy", "/feng-shui-lab"];
    const canonical = path => localized.includes(path) ? "/zh" + path : path;
    const legacyRouteRedirects = [
      ["/decision", "/personal-advisory"],
      ["/relationship-clarity-reading-singapore", "/zh/relationship-clarity-reading-singapore"],
      ["/commercial-feng-shui", "/zh/commercial-feng-shui"],
      ["/corporate-consulting", "/enterprise-strategic-advisory"],
      ["/enterprise-strategic-health-diagnostic", "/enterprise-strategic-advisory"],
      ["/qimen-strategy-business", "/enterprise-strategic-advisory"],
      ["/business-decision-consultant-singapore", "/enterprise-strategic-advisory"],
      ["/founder-wealth-investment-advisory", "/chairman-founder-advisory"],
      ["/executive-career-transition-advisory", "/personal-advisory"],
      ["/personal-life-state-diagnostic", "/personal-advisory"],
      ["/singapore-qi-men-dun-jia-consultant", "/personal-advisory"],
      ["/qi-men-dun-jia-singapore", "/personal-advisory"],
      ["/healing", "/personal-advisory"],
      ["/space-clearing", "/personal-advisory"],
      ["/wealth", "/personal-advisory"],
      ["/products", "/"],
      ["/zh/about-master-qiming", "/zh/founder"],
      ["/zh/residential-feng-shui", "/zh/feng-shui-planning"],
      ["/en/residential-feng-shui", "/en/feng-shui-planning"],
      ["/residential-feng-shui", "/zh/feng-shui-planning"],
      ["/about-master-qiming", "/zh/founder"],
    ];

    // Restore original editorial URLs; keep legacy service redirects.
    const insightRedirects = [];

    return [
      { source: '/study', destination: '/study.html', permanent: false },
      ...localized.map(path => ({ source: path || "/", destination: canonical(path), permanent: true })),
      ...legacyRouteRedirects.map(([source, destination]) => ({ source, destination: canonical(destination), permanent: true })),
      ...insightRedirects.map(([slug, destination]) => ({
        source: `/insights/${slug}`,
        destination: canonical(destination),
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
