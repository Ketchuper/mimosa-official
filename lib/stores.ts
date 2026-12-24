export type Locale = 'ja' | 'en'
export type StoreStatus = 'open' | 'preopening'

export type Store = {
  slug: string
  name: string
  status?: StoreStatus
  isPublic?: boolean
  sitemapLastModified?: string
  category: 'BarOrPub' | 'Restaurant' | 'ClothingStore'
  area: { ja: string; en: string }
  copy: Record<Locale, { category: string; description: string; highlights: string[]; detail?: { summary: string; pricing: string; entrance: string; latestInfo: string } }>
  image?: string
  address?: { ja: string; en: string; streetAddress: string; locality: string; postalCode: string }
  hours?: { ja: string; en: string }
  phone?: string
  geo?: { latitude: number; longitude: number }
  mapUrl?: string
  contactUrl?: string
  externalSiteUrl?: string
}

export const stores: Store[] = [
  {
    slug: 'bar-chura-kin',
    name: 'Bar CHURA Kin',
    status: 'open',
    isPublic: false,
    category: 'BarOrPub',
    area: { ja: '沖縄県金武町', en: 'Kin, Okinawa' },
    copy: {
      ja: { category: 'バー', description: '金武町、キャンプ・ハンセン近くのバー。カラオケ、オリジナルカクテル、ボードゲームを楽しめます。', highlights: ['カラオケ', 'オリジナルカクテル', 'ボードゲーム'] },
      en: { category: 'Bar', description: 'A bar near Camp Hansen in Kin, Okinawa, with karaoke, original cocktails and board games.', highlights: ['Karaoke', 'Original cocktails', 'Board games'] },
    },
    image: '/images/spots/churakin.png',
    address: { ja: '〒904-1201 沖縄県国頭郡金武町金武4323-1', en: '4323-1 Kin, Kin Town, Okinawa 904-1201, Japan', streetAddress: '4323-1 Kin', locality: 'Kin Town', postalCode: '904-1201' },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bar%20CHURA%20kin%20Kin%204323-1',
    contactUrl: 'https://www.instagram.com/barchura.kin/',
    externalSiteUrl: 'https://churagroupjapan.com/',
  },
  {
    slug: 'bar-replica',
    name: 'Bar REPLICA',
    status: 'open',
    isPublic: true,
    sitemapLastModified: '2026-10-15',
    category: 'BarOrPub',
    area: { ja: '沖縄県名護市', en: 'Nago, Okinawa' },
    copy: {
      ja: { category: 'ミュージックバー', description: '名護市城のダーツ・カラオケバー。', highlights: ['ダーツ', 'カラオケ'] },
      en: { category: 'Music bar', description: 'A bar in Nago, Okinawa, with darts and karaoke.', highlights: ['Darts', 'Karaoke'] },
    },
    image: '/images/spots/replica.png',
    address: { ja: '〒905-0013 沖縄県名護市城1-1-17', en: '1-1-17 Gusuku, Nago, Okinawa 905-0013, Japan', streetAddress: '1-1-17 Gusuku', locality: 'Nago', postalCode: '905-0013' },
    hours: { ja: '営業時間 19:00–0:00', en: 'Hours 19:00–0:00' },
    mapUrl: 'https://maps.app.goo.gl/AGW5uiUUDS81NQBi9',
    contactUrl: 'https://www.instagram.com/replica.nago/',
  },
  {
    slug: 'tontonton',
    name: '豚豚豚 金武本店',
    status: 'open',
    isPublic: false,
    category: 'Restaurant',
    area: { ja: '沖縄県金武町', en: 'Kin, Okinawa' },
    copy: {
      ja: { category: 'ラーメン', description: '金武町のラーメン店。豚骨チャーシュー麺、豚豚豚麺、冷製麺「ヤー麺」などを提供しています。', highlights: ['豚骨チャーシュー麺', '豚豚豚麺', 'ヤー麺'] },
      en: { category: 'Ramen', description: 'A ramen restaurant in Kin, Okinawa. Its menu includes tonkotsu chashu ramen, Tontonton ramen and the chilled Yaamen.', highlights: ['Tonkotsu chashu ramen', 'Tontonton ramen', 'Yaamen'] },
    },
    image: '/images/spots/tontonton.png',
    address: { ja: '〒904-1201 沖縄県国頭郡金武町金武4248-3', en: '4248-3 Kin, Kin Town, Okinawa 904-1201, Japan', streetAddress: '4248-3 Kin', locality: 'Kin Town', postalCode: '904-1201' },
    mapUrl: 'https://maps.app.goo.gl/Z81XyhimC7eao5wF9',
    contactUrl: 'https://www.instagram.com/tontonton.okinawa/',
    externalSiteUrl: 'https://greenparkjapan.com/',
  },
  {
    slug: 'mimosa-koza',
    name: 'MIMO$A KOZA',
    status: 'open',
    isPublic: true,
    sitemapLastModified: '2026-12-09',
    category: 'ClothingStore',
    area: { ja: '沖縄県沖縄市', en: 'Okinawa City, Okinawa' },
    copy: {
      ja: { category: '古着・カルチャー', description: '沖縄市コザの古着ショップ。ヴィンテージ古着と音楽イベントを楽しめます。', highlights: ['ヴィンテージ', '音楽イベント'] },
      en: { category: 'Vintage clothing and culture', description: 'A vintage clothing shop in Koza, Okinawa City, also hosting music events.', highlights: ['Vintage clothing', 'Music events'] },
    },
    image: '/images/spots/mimosa.png',
    address: { ja: '〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702', en: 'Happiness Plaza Building 702, 1-25-8 Moromizato, Okinawa City, Okinawa 904-0032, Japan', streetAddress: 'Happiness Plaza Building 702, 1-25-8 Moromizato', locality: 'Okinawa City', postalCode: '904-0032' },
    hours: { ja: '営業時間 金土日 13:00–24:00', en: 'Hours Friday, Saturday, Sunday 13:00–24:00' },
    mapUrl: 'https://maps.app.goo.gl/797o4TCYbXZWMYn26',
    contactUrl: 'https://www.instagram.com/mimosa.koza/',
  },
  {
    slug: 'mimosa-gate2',
    name: 'MIMO$A GATE2',
    status: 'open',
    isPublic: true,
    sitemapLastModified: '2026-12-23',
    category: 'BarOrPub',
    area: { ja: '沖縄県沖縄市', en: 'Okinawa City, Okinawa' },
    copy: {
      ja: { category: 'カラオケバー', description: '沖縄市中央・コザのゲート通りにあるカラオケバー。カラオケは無料で歌い放題。時間無制限の飲み放題は女性$10、男性$30、男性の再入店付きプランは$50（米ドル表記）。金・土19:00から営業。建物横の階段から知念アパート3階301号室へ。最新の営業情報は公式Instagramをご確認ください。', highlights: ['カラオケ無料', 'ダーツ無料', '飲み放題無制限'], detail: { summary: '沖縄市中央・コザのゲート通りにあるカラオケバー。カラオケは無料で歌い放題。', pricing: '時間無制限の飲み放題は女性$10、男性$30、男性の再入店付きプランは$50（米ドル表記）。', entrance: '建物横の階段から知念アパート3階301号室へ。', latestInfo: '最新の営業情報は公式Instagramをご確認ください。' } },
      en: { category: 'Karaoke bar', description: 'A karaoke bar on Gate 2 Street in Koza, Okinawa City. Free karaoke and all-you-can-drink with no time limit: women $10, men $30, or men $50 with re-entry (USD). Open Friday and Saturday from 7 PM. Take the stairs at the side of the building to Chinen Apartment, Room 301 (3F). Check Instagram for the latest opening information.', highlights: ['Free karaoke', 'Free darts', 'All-you-can-drink · No time limit'], detail: { summary: 'A karaoke bar on Gate 2 Street in Koza, Okinawa City.', pricing: 'Free karaoke and all-you-can-drink with no time limit: women $10, men $30, or men $50 with re-entry (USD).', entrance: 'Take the stairs at the side of the building to Chinen Apartment, Room 301 (3F).', latestInfo: 'Check Instagram for the latest opening information.' } },
    },
    image: '/images/spots/gate2-karaoke.png',
    address: { ja: '〒904-0004 沖縄県沖縄市中央1丁目27-11 知念アパート3F 301号室', en: 'Chinen Apartment, Room 301 (3F), 1-27-11 Chuo, Okinawa City, Okinawa 904-0004, Japan', streetAddress: 'Chinen Apartment, Room 301 (3F), 1-27-11 Chuo', locality: 'Okinawa City', postalCode: '904-0004' },
    hours: { ja: '営業時間 金・土 19:00〜', en: 'Friday & Saturday from 19:00' },
    geo: { latitude: 26.3368893, longitude: 127.7977675 },
    mapUrl: 'https://www.google.com/maps/place/MIMO$A+GATE2/@26.3368893,127.7977675,17z/data=!3m1!4b1!4m6!3m5!1s0x34e51362b6929dc7:0xaa87f729d43ac639!8m2!3d26.3368893!4d127.7977675!16s%2Fg%2F11p7pz99m2?hl=ja&entry=ttu',
    contactUrl: 'https://www.instagram.com/mimosa.gate2/',
  },
  {
    slug: 'heavens-wagyu-sandwich-gate2',
    name: "Heaven's Wagyu Sandwich GATE2",
    status: 'preopening',
    isPublic: false,
    category: 'Restaurant',
    area: { ja: '沖縄県沖縄市', en: 'Okinawa City, Okinawa' },
    copy: {
      ja: { category: '和牛サンドイッチ・開業準備中', description: '沖縄市中央で和牛サンドイッチ店を準備中です。商品、開業日、営業時間は確定後にお知らせします。', highlights: [] },
      en: { category: 'Wagyu sandwiches · Preparing to open', description: 'A wagyu sandwich shop is preparing to open in Chuo, Okinawa City. Products, opening date and hours will be announced when confirmed.', highlights: [] },
    },
    image: '/images/spots/gate2.jpg',
    address: { ja: '〒904-0004 沖縄県沖縄市中央1丁目27-11-3F', en: '3F, 1-27-11 Chuo, Okinawa, Okinawa 904-0004, Japan', streetAddress: '3F, 1-27-11 Chuo', locality: 'Okinawa', postalCode: '904-0004' },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=%E3%80%92904-0004%20%E6%B2%96%E7%B8%84%E7%9C%8C%E6%B2%96%E7%B8%84%E5%B8%82%E4%B8%AD%E5%A4%AE1%E4%B8%81%E7%9B%AE27-11-3F',
  },
  {
    slug: 'el-france',
    name: 'El, france',
    status: 'open',
    isPublic: true,
    sitemapLastModified: '2026-10-15',
    category: 'Restaurant',
    area: { ja: '沖縄県名護市', en: 'Nago, Okinawa' },
    copy: {
      ja: { category: '鉄板焼きステーキ', description: '名護市の鉄板焼きステーキ店です。', highlights: [] },
      en: { category: 'Teppanyaki steak', description: 'A teppanyaki steak restaurant in Nago, Okinawa.', highlights: [] },
    },
    image: '/images/spots/elfrance.png',
    address: { ja: '〒905-0016 沖縄県名護市大東1丁目7-14', en: '1-7-14 Ohigashi, Nago, Okinawa 905-0016, Japan', streetAddress: '1-7-14 Ohigashi', locality: 'Nago', postalCode: '905-0016' },
    hours: { ja: '営業時間 11:30–22:00（ラストオーダー 21:30）', en: 'Hours 11:30–22:00 (last order 21:30)' },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=%E3%80%92905-0016%20%E6%B2%96%E7%B8%84%E7%9C%8C%E5%90%8D%E8%AD%B7%E5%B8%82%E5%A4%A7%E6%9D%B11%E4%B8%81%E7%9B%AE7-14',
  },
]

export const publicStores = stores.filter((store) => store.isPublic !== false)

export function getStore(slug: string) {
  return publicStores.find((store) => store.slug === slug)
}

export function storePath(slug: string, locale: Locale) {
  return `${locale === 'en' ? '/en' : ''}/shops/${slug}`
}
