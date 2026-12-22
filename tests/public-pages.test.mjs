import test from 'node:test'
import assert from 'node:assert/strict'
import { faqItems } from '../lib/faq.ts'
import { faqMeta, homeMeta, newsMeta } from '../lib/site-copy.ts'
import { publicStores, storePath } from '../lib/stores.ts'
import { storeMetadata } from '../lib/store-seo.ts'
import { buildSitemapEntries } from '../lib/sitemap-data.mjs'

const siteUrl = 'https://www.m-i-m-o-s-a.com'

function catalog() {
  const pages = [
    { path: '/', ...homeMeta.ja },
    { path: '/en', ...homeMeta.en },
    { path: '/news', ...newsMeta.ja },
    { path: '/en/news', ...newsMeta.en },
    { path: '/faq', ...faqMeta.ja },
    { path: '/en/faq', ...faqMeta.en },
    ...publicStores.flatMap((store) => (['ja', 'en']).map((locale) => {
      const metadata = storeMetadata(store, locale)
      return { path: storePath(store.slug, locale), title: metadata.title, description: metadata.description }
    })),
  ]
  return pages
}

test('every sitemap URL has a unique title and description', () => {
  const pages = catalog()
  const entries = buildSitemapEntries({ siteUrl, stores: publicStores, pathForStore: storePath })
  const paths = new Set(pages.map((page) => page.path))

  assert.deepEqual(
    entries.map((entry) => entry.url.replace(siteUrl, '') || '/').sort(),
    [...paths].sort(),
  )
  assert.equal(new Set(pages.map((page) => page.title)).size, pages.length)
  assert.equal(new Set(pages.map((page) => page.description)).size, pages.length)
  for (const page of pages) {
    assert.ok(page.title.length > 0)
    assert.ok(page.description.length > 0)
  }
})

test('FAQ answers use only published shop facts', () => {
  const text = JSON.stringify(faqItems)
  assert.match(faqItems.ja[0].answer, /Bar REPLICA/)
  assert.match(faqItems.ja[0].answer, /MIMO\$A KOZA/)
  assert.match(faqItems.ja[0].answer, /MIMO\$A GATE2/)
  assert.match(faqItems.ja[0].answer, /El, france/)
  assert.match(faqItems.ja[1].answer, /金土日 13:00–24:00/)
  assert.match(faqItems.en[1].answer, /Friday, Saturday, Sunday 13:00–24:00/)
  assert.match(faqItems.ja[3].answer, /プレオープン中.*金・土 19:00/)
  assert.match(faqItems.en[3].answer, /soft-opening period.*Fridays and Saturdays from 19:00/i)
  assert.doesNotMatch(text, /定休|closed Monday|0980|080-|3,500|メニュー|phone/i)
  assert.doesNotMatch(text, /heavens-wagyu|Bar CHURA|豚豚豚/)
})
