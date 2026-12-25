import test from 'node:test'
import assert from 'node:assert/strict'
import { getStore, stores } from '../lib/stores.ts'
import { storeMetadata, localBusinessJsonLd } from '../lib/store-seo.ts'
import { readFileSync } from 'node:fs'
import { faqItems, faqJsonLd } from '../lib/faq.ts'
test('GATE2 reflects its karaoke bar opening hours and verified access in both languages', () => {
 const gate = getStore('mimosa-gate2')
 assert.equal(gate.status, 'open')
 assert.match(gate.copy.ja.description, /カラオケバー/)
 assert.match(gate.copy.en.description, /karaoke bar/i)
 assert.match(gate.hours.ja, /金・土.*19:00/)
 assert.match(gate.hours.en, /Friday.*Saturday.*19:00/)
 assert.match(gate.address.ja, /知念アパート.*301/)
 assert.equal(gate.address.en, 'Room 301, Chinen Apartment, 1-27-11 Chuo, Okinawa City, Okinawa 904-0004, Japan')
 assert.equal(gate.address.ja, '〒904-0004 沖縄県沖縄市中央１丁目２７−１１ 知念アパート 301')
 assert.match(gate.mapUrl, /www.google.com\/maps\/place\/MIMO/)
 assert.equal(gate.contactUrl, 'https://www.instagram.com/mimosa.gate2/')
 assert.doesNotMatch(storeMetadata(gate,'ja').title, /開業準備中/)
 assert.equal(localBusinessJsonLd(gate,'ja').hasMap,gate.mapUrl)
 assert.equal(localBusinessJsonLd(gate,'en').hasMap,gate.mapUrlEn)
 assert.equal(new URL(gate.mapUrlEn).searchParams.get('hl'),'en')
 for (const lang of ['ja','en']) assert.deepEqual(localBusinessJsonLd(gate,lang).openingHoursSpecification,[{'@type':'OpeningHoursSpecification',dayOfWeek:['Friday','Saturday'],opens:'19:00',closes:'05:00'}])
 assert.equal(stores.find(s => s.slug === 'heavens-wagyu-sandwich-gate2').status,'preopening')
})
test('FAQ and AI guide do not assert that GATE2 is unopened', () => {
 const guide=readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8')
 assert.match(faqItems.ja[3].answer, /金・土.*19:00〜翌5:00/)
 assert.match(faqItems.en[3].answer, /Room 301, Chinen Apartment/)
 assert.match(guide,/karaoke bar.*19:00/i)
 assert.doesNotMatch(guide,/Bar preparing to open in Chuo/)
})
test('GATE2 highlights match the owner-approved JP and EN tags', () => {
 const gate=getStore('mimosa-gate2')
 assert.deepEqual(gate.copy.ja.highlights,['カラオケ無料','ダーツ無料','飲み放題無制限'])
 assert.deepEqual(gate.copy.en.highlights,['Free karaoke','Free darts','All-you-can-drink · No time limit'])
})
test('GATE2 official address, locale pricing and across-midnight hours match all published consumer and machine surfaces', () => {
 const gate=getStore('mimosa-gate2')
 const guide=readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8')
 for (const lang of ['ja','en']) {
  const copy=gate.copy[lang]
  const faq=faqItems[lang][3].answer
  const guideLine=guide.split('\n').find(line=>line.startsWith(lang==='ja' ? '- [MIMO$A GATE2](' : '- [MIMO$A GATE2 (English)]('))
  const schema=localBusinessJsonLd(gate,lang)
  const meta=storeMetadata(gate,lang)
  const prices=lang==='ja' ? ['女性千円','男性三千円','男性五千円','出入り自由'] : ['women $10','men $30','men $50','re-entry']
  for (const value of [copy.description, faq, guideLine, schema.description, meta.description, meta.openGraph.description]) {
   assert.ok(value.includes(gate.address[lang]))
   prices.forEach(price=>assert.ok(value.includes(price)))
   assert.match(value,lang==='ja' ? /19:00〜翌5:00/ : /19:00–05:00/)
   assert.doesNotMatch(value,/プレオープン|soft.opening|301号室|Room 301 \(3F\)/i)
   if (lang==='ja') assert.doesNotMatch(value,/\$10|\$30|\$50/)
  }
  assert.deepEqual(faqJsonLd('https://www.m-i-m-o-s-a.com',lang).mainEntity[3].acceptedAnswer.text,faq)
  assert.doesNotMatch(schema.address.streetAddress,/3F|3階/)
  assert.doesNotMatch(copy.description,/階段|stairs/i)
  assert.match(copy.detail.entrance,/階段|stairs/i)
 }
 assert.equal(gate.address.locality,'Okinawa City')
 assert.match(gate.mapUrl,/0xaa87f729d43ac639/)
})

test('GATE2 uses its authorized karaoke image and exact Google pin for both languages', () => {
 const gate = getStore('mimosa-gate2')
 for(const lang of ['ja','en']) {
   const ld = localBusinessJsonLd(gate, lang)
   assert.deepEqual(ld.geo, {'@type':'GeoCoordinates',latitude:26.3368893,longitude:127.7977675})
   assert.equal(ld.image,'https://www.m-i-m-o-s-a.com/images/spots/gate2-karaoke.png')
   assert.equal(storeMetadata(gate,lang).openGraph.images[0],gate.image)
   assert.ok(storeMetadata(gate,lang).title.includes(gate.copy[lang].category))
 }
 assert.equal(readFileSync(new URL('../public/images/spots/gate2-karaoke.png',import.meta.url)).subarray(0,8).toString('hex'),'89504e470d0a1a0a')
})
