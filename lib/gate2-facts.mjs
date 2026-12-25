// GATE2's verified business facts are shared by the shop page, FAQ and metadata.
export const gate2MapUrl = 'https://www.google.com/maps/place/MIMO$A+GATE2/@26.3368893,127.7977675,17z/data=!3m1!4b1!4m6!3m5!1s0x34e51362b6929dc7:0xaa87f729d43ac639!8m2!3d26.3368893!4d127.7977675!16s%2Fg%2F11p7pz99m2?hl=ja&entry=ttu'

export const gate2Facts = {
  address: {
    ja: '〒904-0004 沖縄県沖縄市中央１丁目２７−１１ 知念アパート 301',
    en: 'Room 301, Chinen Apartment, 1-27-11 Chuo, Okinawa City, Okinawa 904-0004, Japan',
    streetAddress: 'Room 301, Chinen Apartment, 1-27-11 Chuo',
    locality: 'Okinawa City',
    postalCode: '904-0004',
    localizedPostal: { ja: { streetAddress: '中央１丁目２７−１１ 知念アパート 301', locality: '沖縄市', region: '沖縄県' } },
  },
  summary: {
    ja: '沖縄市中央・コザのゲート通りにあるカラオケバー。カラオケは無料で歌い放題。',
    en: 'A karaoke bar on Gate 2 Street in Koza, Okinawa City.',
  },
  pricing: {
    ja: '時間無制限の飲み放題：女性千円、男性三千円。男性五千円プランは出入り自由。',
    en: 'Free karaoke and all-you-can-drink with no time limit: women $10, men $30, or men $50 with re-entry (USD).',
  },
  hours: {
    ja: '通常営業 金・土 19:00〜翌5:00（日〜木定休）',
    en: 'Regular hours: Friday & Saturday 19:00–05:00 the next morning. Closed Sunday–Thursday.',
  },
  openingHoursSpecification: [{ dayOfWeek: ['Friday', 'Saturday'], opens: '19:00', closes: '05:00' }],
  entrance: {
    ja: '建物横の階段から3階へお上がりください。',
    en: 'Take the stairs at the side of the building to the third floor.',
  },
  latestInfo: {
    ja: '臨時営業など最新の営業情報は公式Instagramをご確認ください。',
    en: 'Check Instagram for temporary changes to opening hours.',
  },
  contactUrl: 'https://www.instagram.com/mimosa.gate2/',
}

/** @param {'ja' | 'en'} locale */
export function gate2Description(locale) {
  const punctuation = locale === 'en' ? '.' : '。'
  const parts = [gate2Facts.summary[locale], gate2Facts.pricing[locale], gate2Facts.hours[locale], gate2Facts.address[locale], gate2Facts.latestInfo[locale]]
  return parts.map(part => part.endsWith(punctuation) ? part : `${part}${punctuation}`).join(locale === 'en' ? ' ' : '')
}
