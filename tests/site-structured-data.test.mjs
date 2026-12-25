import test from 'node:test'
import assert from 'node:assert/strict'
import { homepageJsonLd, newsPageJsonLd } from '../lib/site-structured-data.ts'
import { publicStores, storePath } from '../lib/stores.ts'

const siteUrl = 'https://www.m-i-m-o-s-a.com'

test('homepage schema describes the visible organization and site', () => {
  const data = homepageJsonLd(siteUrl)
  const entities = data['@graph']

  assert.deepEqual(entities.map(({ '@type': type }) => type), ['Organization', 'WebSite'])
  assert.equal(entities[0].name, 'MIMO$A')
  assert.equal(entities[0].address.postalCode, '904-0032')
  assert.equal(entities[1].publisher['@id'], entities[0]['@id'])
  assert.deepEqual(entities[1].inLanguage, ['ja', 'en'])
  assert.equal(entities[0].offers, undefined)
})

test('homepage schema lists the same public shops as Our shop', () => {
  const shops = publicStores.map((store) => ({
    name: store.name,
    path: storePath(store.slug, 'ja'),
    description: store.copy.ja.description,
    businessId: store.status === 'open' ? `${siteUrl}${storePath(store.slug, 'ja')}#business` : undefined,
  }))
  const data = homepageJsonLd(siteUrl, shops)
  const list = data['@graph'].find((entity) => entity['@type'] === 'ItemList')
  const items = list.itemListElement.map((entry) => entry.item)

  assert.equal(list.numberOfItems, 4)
  assert.deepEqual(items.map((item) => item.name), ['Bar REPLICA', 'MIMO$A KOZA', 'MIMO$A GATE2', 'El, france'])
  assert.equal(items[1].url, 'https://www.m-i-m-o-s-a.com/shops/mimosa-koza')
  assert.equal(items[1]['@id'], 'https://www.m-i-m-o-s-a.com/shops/mimosa-koza#business')
  assert.equal(items[2].url, 'https://www.m-i-m-o-s-a.com/shops/mimosa-gate2')
  assert.equal(items[2]['@id'], 'https://www.m-i-m-o-s-a.com/shops/mimosa-gate2#business')
  assert.match(items[2].description, /カラオケバー.*金・土 19:00〜翌5:00/)
  assert.doesNotMatch(items[2].description, /プレオープン|開業準備中/)
  assert.equal(JSON.stringify(data).includes('heavens-wagyu'), false)
  assert.equal(JSON.stringify(data).includes('openingHours'), false)
})

test('news archive is identified as a Japanese collection page', () => {
  const data = newsPageJsonLd(siteUrl)

  assert.equal(data['@type'], 'CollectionPage')
  assert.equal(data.url, 'https://www.m-i-m-o-s-a.com/news')
  assert.equal(data.inLanguage, 'ja')
  assert.equal(data.isPartOf['@id'], 'https://www.m-i-m-o-s-a.com/#website')
})
