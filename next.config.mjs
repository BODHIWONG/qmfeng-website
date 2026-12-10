/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    formats: ["image/webp"],
  },
  async headers() {
    return [{ source: '/study-auto.html', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }, { source: '/study-auto.js', headers: [{ key: 'Cache-Control', value: 'no-cache, must-revalidate' }] }, { source: '/study.html', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Referrer-Policy', value: 'no-referrer' }] }];
  },
  async redirects() {
    // Unprefixed pages historically render Chinese on first load.
    const localized = ["", "/enterprise-strategic-advisory", "/chairman-founder-advisory",
      "/family-business-succession", "/personal-advisory", "/feng-shui-planning",
      "/case-studies", "/insights", "/founder", "/courses"];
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
      ["/appointment", "/contact"],
      ["/appointment/thank-you", "/contact-success"],
    ];

    const insightRedirects = [
      ["qi-men-dun-jia-relationship-reading-singapore-clarity-in-love", "/personal-advisory"],
      ["relationship-clarity-consultation-singapore-continue-wait-repair-let-go", "/personal-advisory"],
      ["qi-men-dun-jia-love-relationship-decisions-singapore", "/personal-advisory"],
      ["why-did-the-relationship-change-qi-men-reading-singapore", "/personal-advisory"],
      ["is-this-relationship-worth-continuing-qi-men-perspective-singapore", "/personal-advisory"],
      ["first-time-relationship-clarity-reading-singapore-what-to-expect", "/personal-advisory"],
      ["qi-men-dun-jia-consultation-singapore-decision-making", "/personal-advisory"],
      ["strategic-decision-consulting-qi-men-dun-jia-singapore", "/personal-advisory"],
      ["first-time-qi-men-consultation-singapore-what-to-expect", "/personal-advisory"],
      ["qi-men-dun-jia-career-wealth-business-singapore", "/personal-advisory"],
      ["business-stuck-qimen-strategy-singapore", "/enterprise-strategic-advisory"],
      ["qi-men-dun-jia-singapore-what-can-it-help-with", "/insights/what-is-qi-men-dun-jia-singapore"],
      ["qi-men-dun-jia-ancient-strategic-wisdom-qiming-feng-shui", "/insights/what-is-qi-men-dun-jia-singapore"],
    ];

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
