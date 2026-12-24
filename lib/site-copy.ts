import type { Locale } from './stores'

export const homeMeta = {
  ja: {
    title: 'MIMO$A | Creative crew BASED IN OKINAWA',
    description: '沖縄を拠点に、飲食・アパレルの店舗運営や音楽イベントを展開しています。',
  },
  en: {
    title: 'MIMO$A | Okinawa shops, news, and company',
    description: 'Based in Okinawa, MIMO$A runs food and apparel businesses and organizes music events.',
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
    description: '店舗の所在地、営業時間、料金、会社の連絡先。',
  },
  en: {
    title: 'FAQ | MIMO$A',
    description: 'Shop locations, opening hours, prices, and company contacts.',
  },
} as const

export const pageCopy = {
  ja: {
    viewShop: '店舗情報を見る →',
    viewPreopening: '開業準備中の情報を見る →',
    allNews: 'ニュースをすべて見る',
    newsHref: '/news',
    apparelBody: 'コザ発のヴィンテージ古着とMIMO$Aオリジナルアイテム。',
    stockist: '取扱店 @mimosa.koza',
    companyBody: homeMeta.ja.description,
    companyFacts: [
      { label: '代表取締役社長', value: '中原 大輔（Daisuke Nakahara）' },
      { label: '資本金', value: '1,000,000円' },
      { label: '所在地', value: '〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702' },
      { label: 'メール', value: 'contact@m-i-m-o-s-a.com', href: 'mailto:contact@m-i-m-o-s-a.com' },
    ],
    bookBody: '出演・協賛・コラボレーションのご相談はこちら。',
    contactLead: '出演・協賛・取材・店舗については、メールまたはInstagramのDMへ。',
    officialEmail: '公式メール',
    officialInstagram: '公式Instagram',
    dmHere: 'DMを送る',
    inquiryType: 'お問い合わせ種別',
    nameLabel: 'お名前',
    namePlaceholder: 'お名前を入力',
    messageLabel: 'メッセージ',
    messagePlaceholder: 'お問い合わせ内容をご記入ください',
    sendEmail: 'メールを作成',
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
    viewShop: 'View shop details →',
    viewPreopening: 'View preopening details →',
    allNews: 'See all news',
    newsHref: '/en/news',
    apparelBody: 'Vintage clothing and original MIMO$A pieces from Koza, Okinawa.',
    stockist: 'Stockist @mimosa.koza',
    companyBody: homeMeta.en.description,
    companyFacts: [
      { label: 'Representative Director', value: '中原 大輔（Daisuke Nakahara）' },
      { label: 'Capital', value: '1,000,000 yen' },
      { label: 'Address', value: 'Happiness Plaza Building 702, 1-25-8 Moromizato, Okinawa City, Okinawa 904-0032, Japan' },
      { label: 'Email', value: 'contact@m-i-m-o-s-a.com', href: 'mailto:contact@m-i-m-o-s-a.com' },
    ],
    bookBody: 'For bookings, sponsorships and collaborations.',
    contactLead: 'For bookings, sponsorships, press or shop inquiries, email us or DM us on Instagram.',
    officialEmail: 'Official email',
    officialInstagram: 'Official Instagram',
    dmHere: 'Send a DM',
    inquiryType: 'Inquiry type',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message',
    sendEmail: 'Compose email',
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
