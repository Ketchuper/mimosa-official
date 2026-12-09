export type PublicShopListing = {
  name: string
  path: string
  description: string
  businessId?: string
}

export function homepageJsonLd(siteUrl: string, shops: PublicShopListing[] = [], options?: { description?: string; listId?: string }) {
  const organizationId = `${siteUrl}/#organization`
  const websiteId = `${siteUrl}/#website`
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'MIMO$A',
      description: options?.description ?? '沖縄を拠点に、飲食・アパレル・エンターテインメントの店舗を運営しています。古着と音楽、食と夜の場づくりを通じて、街に残る場所をつくり続けています。',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/mimosa-logo.png`,
      email: 'contact@m-i-m-o-s-a.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '諸見里1丁目25-8 ハピネスプラザビル702',
        addressLocality: '沖縄市',
        addressRegion: '沖縄県',
        postalCode: '904-0032',
        addressCountry: 'JP',
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'MIMO$A',
      url: `${siteUrl}/`,
      inLanguage: ['ja', 'en'],
      publisher: { '@id': organizationId },
    },
  ]

  if (shops.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': options?.listId ?? `${siteUrl}/#shops`,
      name: 'Our shop',
      numberOfItems: shops.length,
      itemListElement: shops.map((shop, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: shop.businessId
          ? {
              '@id': shop.businessId,
              name: shop.name,
              url: `${siteUrl}${shop.path}`,
              description: shop.description,
            }
          : {
              '@type': 'WebPage',
              name: shop.name,
              url: `${siteUrl}${shop.path}`,
              description: shop.description,
            },
      })),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function newsPageJsonLd(siteUrl: string, locale: 'ja' | 'en' = 'ja') {
  const websiteId = `${siteUrl}/#website`
  const path = locale === 'en' ? '/en/news' : '/news'
  const english = locale === 'en'
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}${path}#webpage`,
    name: english ? 'News | MIMO$A' : 'ニュース | MIMO$A',
    description: english ? 'Latest MIMO$A news, releases, and events.' : 'MIMO$Aの最新ニュース、リリース、イベント情報。',
    url: `${siteUrl}${path}`,
    inLanguage: locale,
    isPartOf: { '@id': websiteId },
  }
}
