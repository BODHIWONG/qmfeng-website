export const redirectedInsightSlugs = new Set<string>();

export function isRedirectedInsightSlug(slug: string) {
  return redirectedInsightSlugs.has(slug);
}
