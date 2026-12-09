const pageLastModified = {
  // Our shop lists MIMO$A KOZA and MIMO$A GATE2 again, alongside Bar REPLICA and El, france.
  home: '2026-12-09',
  // Japanese and English news archives.
  news: '2026-12-09',
  faq: '2026-12-09',
}

function localizedPages(siteUrl, jaPath, enPath, lastModified) {
  const jaUrl = jaPath === '/' ? siteUrl : `${siteUrl}${jaPath}`
  const enUrl = `${siteUrl}${enPath}`
  const languages = { ja: jaUrl, en: enUrl }
  return [
    { url: jaUrl, lastModified, alternates: { languages } },
    { url: enUrl, lastModified, alternates: { languages } },
  ]
}

export function buildSitemapEntries({ siteUrl, stores, pathForStore }) {
  return [
    ...localizedPages(siteUrl, '/', '/en', pageLastModified.home),
    ...localizedPages(siteUrl, '/news', '/en/news', pageLastModified.news),
    ...localizedPages(siteUrl, '/faq', '/en/faq', pageLastModified.faq),
    ...stores.flatMap((store) => (['ja', 'en']).map((locale) => ({
      url: `${siteUrl}${pathForStore(store.slug, locale)}`,
      lastModified: store.sitemapLastModified,
      alternates: {
        languages: {
          ja: `${siteUrl}${pathForStore(store.slug, 'ja')}`,
          en: `${siteUrl}${pathForStore(store.slug, 'en')}`,
        },
      },
    }))),
  ]
}
