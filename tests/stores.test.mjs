import test from 'node:test'
import assert from 'node:assert/strict'
import { stores, publicStores, getStore, storePath } from '../lib/stores.ts'

test('the public inventory shows Bar REPLICA, MIMO$A KOZA, MIMO$A GATE2, and El, france', () => {
  assert.deepEqual(publicStores.map((store) => store.slug), [
    'bar-replica',
    'mimosa-koza',
    'mimosa-gate2',
    'el-france',
  ])
  for (const slug of ['bar-chura-kin', 'tontonton', 'heavens-wagyu-sandwich-gate2']) {
    assert.equal(stores.find((store) => store.slug === slug)?.isPublic, false)
    assert.equal(getStore(slug), undefined)
  }
  assert.equal(getStore('mimosa-koza')?.name, 'MIMO$A KOZA')
  assert.equal(getStore('mimosa-koza')?.status, 'open')
  assert.equal(getStore('mimosa-gate2')?.name, 'MIMO$A GATE2')
  assert.equal(getStore('mimosa-gate2')?.status, 'open')
  assert.equal(stores.find((store) => store.slug === 'tontonton')?.isPublic, false)
  assert.equal(getStore('bar-replica')?.name, 'Bar REPLICA')
  assert.equal(getStore('el-france')?.status, 'open')
  assert.equal(stores.find((store) => store.slug === 'bar-chura-kin')?.name, 'Bar CHURA Kin')
  assert.equal(stores.find((store) => store.slug === 'bar-replica')?.name, 'Bar REPLICA')
  const elFrance = stores.find((store) => store.slug === 'el-france')
  assert.equal(elFrance?.name, 'El, france')
  assert.equal(elFrance?.status, 'open')
  assert.doesNotMatch(`${elFrance?.copy.ja.category} ${elFrance?.copy.ja.description} ${elFrance?.copy.en.category} ${elFrance?.copy.en.description}`, /閉店|閉業|Closed|formerly|no longer open/i)
  assert.ok(elFrance?.address)
  assert.deepEqual(elFrance?.hours, {
    ja: '営業時間 11:30–22:00（ラストオーダー 21:30）',
    en: 'Hours 11:30–22:00 (last order 21:30)',
  })
  assert.deepEqual(stores.find((store) => store.slug === 'bar-replica')?.hours, {
    ja: '営業時間 19:00–0:00',
    en: 'Hours 19:00–0:00',
  })
  assert.ok(elFrance?.mapUrl)
})

test('MIMO$A KOZA shows the stated open days and hours, without a phone or a closed-day line', () => {
  const koza = stores.find((store) => store.slug === 'mimosa-koza')
  assert.deepEqual(koza?.hours, {
    ja: '営業時間 金土日 13:00–24:00',
    en: 'Hours Friday, Saturday, Sunday 13:00–24:00',
  })
  assert.equal(koza?.phone, undefined)
  assert.doesNotMatch(`${koza?.hours?.ja} ${koza?.hours?.en}`, /定休|closed|Closed/)
  const gate2 = stores.find((store) => store.slug === 'mimosa-gate2')
  assert.equal(gate2?.status, 'open')
  assert.deepEqual(gate2?.hours, { ja: '通常営業 金・土 19:00〜翌5:00（日〜木定休）', en: 'Regular hours: Friday & Saturday 19:00–05:00 the next morning. Closed Sunday–Thursday.' })
  assert.equal(gate2?.phone, undefined)
})

test('public store area labels use only formal prefecture and city names', () => {
  assert.equal(stores.find((store) => store.slug === 'mimosa-koza')?.area.ja, '沖縄県沖縄市')
  assert.equal(stores.find((store) => store.slug === 'mimosa-gate2')?.area.ja, '沖縄県沖縄市')
  assert.equal(stores.find((store) => store.slug === 'heavens-wagyu-sandwich-gate2')?.area.ja, '沖縄県沖縄市')
  assert.equal(stores.find((store) => store.slug === 'bar-replica')?.area.ja, '沖縄県名護市')
})

test('public store pages explain their status without inventing facts', () => {
  for (const store of publicStores) {
    assert.ok(store.copy.ja.description)
    assert.ok(store.copy.en.description)
    if (store.status === 'open') assert.ok(store.mapUrl || store.contactUrl)
    if (store.status === 'preopening') {
      assert.equal(store.hours, undefined)
      assert.equal(store.phone, undefined)
    }
  }
})

test('store paths are stable and locale-specific', () => {
  assert.equal(storePath('bar-replica', 'ja'), '/shops/bar-replica')
  assert.equal(storePath('bar-replica', 'en'), '/en/shops/bar-replica')
  assert.equal(getStore('not-a-store'), undefined)
})

test('store cards use area labels while detail pages retain full addresses', () => {
  for (const store of publicStores) {
    assert.ok(store.address?.ja.includes(store.area.ja))
  }
  assert.equal(stores.find((store) => store.slug === 'bar-replica')?.area.ja, '沖縄県名護市')
  assert.equal(stores.find((store) => store.slug === 'el-france')?.area.ja, '沖縄県名護市')
})

test('El, france has the supplied Nago address and a matching Google Maps search link', () => {
  const elFrance = stores.find((store) => store.slug === 'el-france')
  assert.deepEqual(elFrance?.address, {
    ja: '〒905-0016 沖縄県名護市大東1丁目7-14',
    en: '1-7-14 Ohigashi, Nago, Okinawa 905-0016, Japan',
    streetAddress: '1-7-14 Ohigashi',
    locality: 'Nago',
    postalCode: '905-0016',
  })
  assert.equal(new URL(elFrance?.mapUrl ?? '').searchParams.get('query'), '〒905-0016 沖縄県名護市大東1丁目7-14')
  assert.equal(elFrance?.status, 'open')
})

test('requested CHURA and wagyu sandwich photos are assigned to their shops', () => {
  assert.equal(stores.find((store) => store.slug === 'bar-chura-kin')?.image, '/images/spots/churakin.png')
  assert.equal(stores.find((store) => store.slug === 'mimosa-gate2')?.image, '/images/spots/gate2-karaoke.png')
  assert.equal(stores.find((store) => store.slug === 'heavens-wagyu-sandwich-gate2')?.image, '/images/spots/gate2.jpg')
})
