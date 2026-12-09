import type { Locale } from './stores'

export const homeMeta = {
  ja: {
    title: 'MIMO$A | Creative crew BASED IN OKINAWA',
    description: '沖縄を拠点に、飲食・アパレル・エンターテインメントの店舗を運営しています。古着と音楽、食と夜の場づくりを通じて、街に残る場所をつくり続けています。',
  },
  en: {
    title: 'MIMO$A | Okinawa shops, news, and company',
    description: 'Based in Okinawa, MIMO$A operates shops in food, apparel, and entertainment, and keeps making places through vintage clothing, music, food, and nightlife.',
  },
} as const

export const newsMeta = {
  ja: {
    title: 'ニュース | MIMO$A',
    description: 'MIMO$Aの最新ニュース、リリース、イベント情報。',
  },
  en: {
    title: 'News | MIMO$A',
    description: 'Latest MIMO$A news, releases, and events.',
  },
} as const

export const faqMeta = {
  ja: {
    title: 'よくある質問 | MIMO$A',
    description: '公式サイトに掲載している店舗、営業時間、所在地、連絡先についての質問です。',
  },
  en: {
    title: 'FAQ | MIMO$A',
    description: 'Questions answered from the shops, hours, addresses, and contact details published on this site.',
  },
} as const

export const pageCopy = {
  ja: {
    shopsLead: '掲載中の店舗',
    viewShop: '店舗情報を見る →',
    viewPreopening: '開業準備中の情報を見る →',
    allNews: 'ニュースをすべて見る',
    newsHref: '/news',
    apparelBody: '古着 × 音楽を軸に、コザの路地から発信するストリートカルチャー。厳選されたヴィンテージと独自のオリジナルピースが混在する、MIMO$Aクルーの美学そのもの。',
    stockist: '取扱店 @mimosa.koza',
    companyBody: homeMeta.ja.description,
    companyFacts: [
      { label: '代表取締役社長', value: '中原 大輔（Daisuke Nakahara）' },
      { label: '資本金', value: '1,000,000円' },
      { label: '所在地', value: '〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702' },
      { label: 'メール', value: 'contact@m-i-m-o-s-a.com', href: 'mailto:contact@m-i-m-o-s-a.com' },
    ],
    crewLead: '個性が交差する、MIMO$Aのクリエイティブ・コア。',
    bookBody: '枠に囚われないエンターテインメントを共に創り上げる、パートナー・協賛企業を募集しています。',
    contactLead: '出演・協賛・取材・店舗など、各種お問い合わせはメールまたは公式Instagram（DM）まで。',
    officialEmail: '公式メール',
    officialInstagram: '公式Instagram（DMでご連絡）',
    dmHere: 'DMはこちらから',
    inquiryType: 'お問い合わせ種別',
    nameLabel: 'お名前',
    namePlaceholder: 'お名前を入力',
    messageLabel: 'メッセージ',
    messagePlaceholder: 'お問い合わせ内容をご記入ください',
    sendEmail: 'メールで送信',
    namePrefix: 'お名前',
    inquiryFallback: 'お問い合わせ',
    inquiryOptions: [
      { value: '', label: 'お問い合わせ種別を選択' },
      { value: 'performance', label: '出演・パフォーマンス依頼' },
      { value: 'sponsor', label: 'スポンサー・協賛について' },
      { value: 'media', label: '取材・メディア掲載' },
      { value: 'apparel', label: '店舗・アパレルについて' },
      { value: 'other', label: 'その他' },
    ],
    faqLink: 'よくある質問',
    backHome: '← トップへ戻る',
    homeHref: '/',
  },
  en: {
    shopsLead: 'Shops currently listed',
    viewShop: 'View shop details →',
    viewPreopening: 'View preopening details →',
    allNews: 'See all news',
    newsHref: '/en/news',
    apparelBody: 'Street culture from the alleys of Koza, centered on vintage clothing and music. Selected vintage pieces and original pieces sit together. This is the aesthetic of the MIMO$A crew.',
    stockist: 'Stockist @mimosa.koza',
    companyBody: homeMeta.en.description,
    companyFacts: [
      { label: 'Representative Director', value: '中原 大輔（Daisuke Nakahara）' },
      { label: 'Capital', value: '1,000,000 yen' },
      { label: 'Address', value: '〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702' },
      { label: 'Email', value: 'contact@m-i-m-o-s-a.com', href: 'mailto:contact@m-i-m-o-s-a.com' },
    ],
    crewLead: 'The creative core of MIMO$A, where personalities meet.',
    bookBody: 'We are looking for partners and sponsors to create entertainment together, without being boxed into one format.',
    contactLead: 'For bookings, sponsorship, press, and shops, email us or send a DM on the official Instagram.',
    officialEmail: 'Official email',
    officialInstagram: 'Official Instagram (send a DM)',
    dmHere: 'Send a DM',
    inquiryType: 'Inquiry type',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message',
    sendEmail: 'Send email',
    namePrefix: 'Name',
    inquiryFallback: 'Inquiry',
    inquiryOptions: [
      { value: '', label: 'Select an inquiry type' },
      { value: 'performance', label: 'Performance booking' },
      { value: 'sponsor', label: 'Sponsorship' },
      { value: 'media', label: 'Press and media' },
      { value: 'apparel', label: 'Shops and apparel' },
      { value: 'other', label: 'Other' },
    ],
    faqLink: 'FAQ',
    backHome: '← Back to top',
    homeHref: '/en',
  },
} as const

export function copyFor(locale: Locale) {
  return pageCopy[locale]
}
