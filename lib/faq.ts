import type { Locale } from './stores'
import { gate2Facts } from './gate2-facts.mjs'

export type FaqItem = { question: string; answer: string }

export const faqItems: Record<Locale, FaqItem[]> = {
  ja: [
    {
      question: '店舗はどこにありますか？',
      answer: 'Bar REPLICA（沖縄県名護市、ミュージックバー）、MIMO$A KOZA（沖縄県沖縄市、古着・カルチャー）、MIMO$A GATE2（沖縄県沖縄市、カラオケバー）、El, france（沖縄県名護市、鉄板焼きステーキ）です。',
    },
    {
      question: 'MIMO$A KOZA の営業時間は？',
      answer: '営業時間は金土日 13:00–24:00 です。',
    },
    {
      question: 'MIMO$A KOZA の所在地は？',
      answer: '〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702 です。Instagram は https://www.instagram.com/mimosa.koza/ です。',
    },
    {
      question: 'MIMO$A GATE2 は営業していますか？',
      answer: `${gate2Facts.hours.ja}。${gate2Facts.summary.ja}${gate2Facts.pricing.ja}${gate2Facts.address.ja}。${gate2Facts.entrance.ja}最新の営業情報は ${gate2Facts.contactUrl} をご確認ください。`,
    },
    {
      question: 'Bar REPLICA の所在地と営業時間は？',
      answer: '〒905-0013 沖縄県名護市城1-1-17 です。営業時間は 19:00–0:00 です。Instagram は https://www.instagram.com/replica.nago/ です。',
    },
    {
      question: 'El, france の所在地と営業時間は？',
      answer: '〒905-0016 沖縄県名護市大東1丁目7-14 です。営業時間は 11:30–22:00（ラストオーダー 21:30）です。',
    },
    {
      question: '会社の連絡先は？',
      answer: 'メールは contact@m-i-m-o-s-a.com、公式 Instagram は https://www.instagram.com/mimosa.mybrain/ です。所在地は〒904-0032 沖縄県沖縄市諸見里1丁目25-8 ハピネスプラザビル702、代表取締役社長は中原 大輔（Daisuke Nakahara）、資本金は 1,000,000円 です。',
    },
  ],
  en: [
    {
      question: 'Where are your shops?',
      answer: 'Bar REPLICA (Nago, Okinawa, music bar), MIMO$A KOZA (Okinawa City, vintage clothing and culture), MIMO$A GATE2 (Okinawa City, karaoke bar), and El, france (Nago, Okinawa, teppanyaki steak).',
    },
    {
      question: 'What are MIMO$A KOZA’s hours?',
      answer: 'Hours are Friday, Saturday, Sunday 13:00–24:00.',
    },
    {
      question: 'Where is MIMO$A KOZA?',
      answer: 'Happiness Plaza Building 702, 1-25-8 Moromizato, Okinawa City, Okinawa 904-0032, Japan. Instagram: https://www.instagram.com/mimosa.koza/',
    },
    {
      question: 'Is MIMO$A GATE2 open?',
      answer: `Yes. ${gate2Facts.hours.en} ${gate2Facts.summary.en} ${gate2Facts.pricing.en} ${gate2Facts.address.en}. ${gate2Facts.entrance.en} Check ${gate2Facts.contactUrl} for the latest opening information.`,
    },
    {
      question: 'Where is Bar REPLICA, and when is it open?',
      answer: '1-1-17 Gusuku, Nago, Okinawa 905-0013, Japan. Hours 19:00–0:00. Instagram: https://www.instagram.com/replica.nago/',
    },
    {
      question: 'Where is El, france, and when is it open?',
      answer: '1-7-14 Ohigashi, Nago, Okinawa 905-0016, Japan. Hours 11:30–22:00 (last order 21:30).',
    },
    {
      question: 'How do I contact the company?',
      answer: 'Email contact@m-i-m-o-s-a.com. Official Instagram: https://www.instagram.com/mimosa.mybrain/. Address: Happiness Plaza Building 702, 1-25-8 Moromizato, Okinawa City, Okinawa 904-0032, Japan. Representative Director: 中原 大輔（Daisuke Nakahara）. Capital: 1,000,000 yen.',
    },
  ],
}

export function faqJsonLd(siteUrl: string, locale: Locale) {
  const path = locale === 'en' ? '/en/faq' : '/faq'
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteUrl}${path}#faq`,
    url: `${siteUrl}${path}`,
    inLanguage: locale,
    isPartOf: { '@id': `${siteUrl}/#website` },
    mainEntity: faqItems[locale].map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
