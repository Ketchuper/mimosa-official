import test from 'node:test'
import assert from 'node:assert/strict'
import { getStore, stores } from '../lib/stores.ts'
import { storeMetadata, localBusinessJsonLd } from '../lib/store-seo.ts'
import { readFileSync } from 'node:fs'
test('GATE2 reflects its karaoke bar opening hours and verified access in both languages', () => {
 const gate = getStore('mimosa-gate2')
 assert.equal(gate.status, 'open')
 assert.match(gate.copy.ja.description, /カラオケバー/)
 assert.match(gate.copy.en.description, /karaoke bar/i)
 assert.match(gate.hours.ja, /金・土.*19:00/)
 assert.match(gate.hours.en, /Friday.*Saturday.*19:00/)
 assert.match(gate.address.ja, /知念アパート.*301/)
 assert.match(gate.address.en, /Chinen Apartment.*Room 301/)
 assert.match(gate.mapUrl, /www.google.com\/maps\/place\/MIMO/)
 assert.equal(gate.contactUrl, 'https://www.instagram.com/mimosa.gate2/')
 assert.doesNotMatch(storeMetadata(gate,'ja').title, /開業準備中/)
 assert.equal(localBusinessJsonLd(gate,'en').hasMap,gate.mapUrl)
 assert.equal(localBusinessJsonLd(gate,'en').openingHoursSpecification,undefined)
 assert.equal(stores.find(s => s.slug === 'heavens-wagyu-sandwich-gate2').status,'preopening')
})
test('FAQ and AI guide do not assert that GATE2 is unopened', () => {
 const faq=readFileSync(new URL('../lib/faq.ts',import.meta.url),'utf8')
 const guide=readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8')
 assert.match(faq, /金・土.*19:00/)
 assert.match(faq, /Chinen Apartment.*Room 301/)
 assert.match(guide,/karaoke bar.*19:00/i)
 assert.doesNotMatch(guide,/Bar preparing to open in Chuo/)
})
test('GATE2 highlights match the owner-approved JP and EN tags', () => {
 const gate=getStore('mimosa-gate2')
 assert.deepEqual(gate.copy.ja.highlights,['カラオケ無料','ダーツ無料','飲み放題無制限'])
 assert.deepEqual(gate.copy.en.highlights,['Free karaoke','Free darts','All-you-can-drink · No time limit'])
})
test('proposed Gate2 copy gives consistent visit hours, pricing, entrance and avoids soft-opening wording', () => {
 const gate=getStore('mimosa-gate2')
 const faq=readFileSync(new URL('../lib/faq.ts',import.meta.url),'utf8')
 const guide=readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8')
 for (const v of [gate.copy.ja.description,gate.copy.en.description,faq,guide]) {
   assert.match(v,/\$10/)
   assert.match(v,/\$30/)
   assert.match(v,/\$50/)
   assert.doesNotMatch(v,/プレオープン|soft.opening/i)
 }
 assert.doesNotMatch(gate.hours.ja+gate.hours.en,/プレオープン|soft.opening/i)
 assert.match(gate.copy.ja.description,/階段/)
 assert.match(gate.copy.en.description,/stairs/i)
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
