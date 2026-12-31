// Which blog articles belong to which package page, used from both ends: the
// article links to the page, and the page lists the articles.

// Offer pages for Instagram campaigns. They take no traffic from the blog and
// send none to it.
const OFFER_PATHS = new Set(['/instagram/bali', '/instagram/vietnam']);

// Places an article title may name instead of the country.
const ALSO_CALLED = {
  indonesia: ['Bali'],
  thailand: ['Phuket', 'Krabi'],
  turkey: ['Istanbul', 'Cappadocia'],
  cambodia: ['Angkor'],
  dubai: ['UAE'],
};

export function packagePages({ DESTINATIONS = [], packageLandingPages = [] }) {
  return [
    ...packageLandingPages
      .filter((p) => !OFFER_PATHS.has(p.path))
      .map((p) => ({ path: p.path, label: `${p.name} package`, names: p.route.map((stop) => stop.city) })),
    ...DESTINATIONS.map((d) => ({
      path: `/destinations/${d.slug}`,
      label: `${d.name} holidays`,
      names: [d.name, ...(ALSO_CALLED[d.slug] || [])],
    })),
  ];
}

const isAbout = (post, page) =>
  post.cta?.path === page.path || page.names.some((name) => new RegExp(`\\b${name}\\b`, 'i').test(post.title));

export const pagesForPost = (post, siteData) => packagePages(siteData).filter((page) => isAbout(post, page)).slice(0, 3);

/** { '/destinations/nepal': [{ slug, title }] }, newest first; `posts` must be newest first. */
export function guidesByPage(posts, siteData, limit = 4) {
  const out = {};
  for (const page of packagePages(siteData)) {
    const about = posts.filter((post) => isAbout(post, page)).slice(0, limit);
    if (about.length) out[page.path] = about.map(({ slug, title }) => ({ slug, title }));
  }
  return out;
}
