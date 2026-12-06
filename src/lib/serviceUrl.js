// The generic /services/<slug> pages were removed (6 Dec 2026): they weren't
// tied to a location and competed with the city pages. Site-wide service links
// go to the Toronto version instead (the homepage and main backlinks target
// Toronto). Old /services/* URLs 301 to the same targets (public/_redirects).
const PEST_SLUGS = ['mouse-control', 'rat-control', 'wasp-removal'];

export function serviceUrl(slug, prov = 'on', city = 'toronto') {
  if (slug === 'wildlife-control') return `/${prov}/${city}-wildlife-removal`;
  if (PEST_SLUGS.includes(slug)) return `/${prov}/${city}/pest-control`;
  return `/${prov}/${city}/${slug}`;
}
