import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pageCopy, homeMeta, faqMeta } from '../lib/site-copy.ts'
import { faqItems, faqJsonLd } from '../lib/faq.ts'
import { getStore } from '../lib/stores.ts'
import { getSectionTitles } from '../lib/i18n.ts'
import { localBusinessJsonLd, storeMetadata } from '../lib/store-seo.ts'

const source = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('shop section uses one plural heading, with no publishing-status lead in either language', () => {
  for (const lang of ['ja', 'en']) {
    assert.equal(getSectionTitles(lang).spots.highlight, 'SHOPS')
    assert.equal('shopsLead' in pageCopy[lang], false)
  }
  assert.doesNotMatch(source('components/spots-section.tsx'), /Physical Shop|shopsLead/)
})

test('brand copy avoids redundant generic slogans while preserving concrete business facts', () => {
  assert.doesNotMatch(JSON.stringify(pageCopy), /クリエイティブ・コア|creative core|美学そのもの|This is the aesthetic|枠に囚われない|boxed into/i)
  assert.doesNotMatch(source('components/crew-section.tsx'), /クリエイティブ・コア|creative core/i)
  assert.doesNotMatch(source('components/business-section.tsx'), /APPAREL & CULTURE/)
  assert.doesNotMatch(source('components/book-us-cta.tsx'), /枠に囚われない|boxed into/i)
  assert.match(homeMeta.ja.description, /沖縄.*飲食.*アパレル.*音楽/)
  assert.match(homeMeta.en.description, /Okinawa.*food.*apparel.*music/i)
  assert.doesNotMatch(faqMeta.ja.description + faqMeta.en.description, /掲載|published/)
})

test('FAQs use visitor questions and English addresses align with English store pages', () => {
  assert.equal(faqItems.ja[0].question, '店舗はどこにありますか？')
  assert.equal(faqItems.en[0].question, 'Where are your shops?')
  assert.doesNotMatch(JSON.stringify(faqItems.en), /what hours are published|〒|沖縄県/)
  for (const [index, slug] of [[2, 'mimosa-koza'], [4, 'bar-replica'], [5, 'el-france']]) {
    assert.ok(faqItems.en[index].answer.includes(getStore(slug).address.en))
  }
  assert.match(getStore('mimosa-koza').address.en, /Moromizato, Okinawa City, Okinawa/)
  assert.match(getStore('el-france').address.en, /Ohigashi/)
  assert.deepEqual(faqJsonLd('https://www.m-i-m-o-s-a.com', 'en').mainEntity.map(x => x.name), faqItems.en.map(x => x.question))
})

test('GATE2 has concise presentation of prices and entry while retaining full SEO facts', () => {
  const gate = getStore('mimosa-gate2')
  for (const lang of ['ja', 'en']) {
    const copy = gate.copy[lang]
    assert.ok(copy.detail)
    for (const price of lang === 'ja' ? ['女性千円','男性三千円','男性五千円'] : ['$10', '$30', '$50']) assert.ok(copy.detail.pricing.includes(price))
    for (const phrase of [copy.detail.summary, copy.detail.pricing, gate.address[lang]]) {
      assert.ok(copy.description.includes(phrase))
      assert.ok(localBusinessJsonLd(gate, lang).description.includes(phrase))
      assert.ok(storeMetadata(gate, lang).description.includes(phrase))
    }
    assert.doesNotMatch(copy.description, /階段|stairs/i)
    assert.match(copy.detail.entrance, /階段|stairs/i)
  }
  assert.match(source('components/store-detail.tsx'), /copy\.detail\.pricing/)
  assert.match(source('components/store-detail.tsx'), /copy\.detail\.entrance/)
})

test('store feature tags avoid duplicate category or location terms while GATE2 tags stay intact', () => {
  assert.deepEqual(getStore('mimosa-koza').copy.ja.highlights, ['ヴィンテージ', '音楽イベント'])
  assert.deepEqual(getStore('mimosa-koza').copy.en.highlights, ['Vintage clothing', 'Music events'])
  assert.deepEqual(getStore('bar-replica').copy.ja.highlights, ['ダーツ', 'カラオケ'])
  assert.deepEqual(getStore('bar-replica').copy.en.highlights, ['Darts', 'Karaoke'])
  assert.match(source('components/store-detail.tsx'), /sr-only.*Highlights|sr-only.*この店について/)
})
