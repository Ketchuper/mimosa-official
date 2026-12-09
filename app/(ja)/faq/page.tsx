import { FaqPage } from "@/components/faq-page"
import { faqMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata = sitePageMetadata({
  title: faqMeta.ja.title,
  description: faqMeta.ja.description,
  path: "/faq",
  locale: "ja_JP",
  languages: { ja: "/faq", en: "/en/faq" },
})

export default function JapaneseFaqPage() {
  return <FaqPage locale="ja" />
}
