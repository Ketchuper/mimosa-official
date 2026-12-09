import { FaqPage } from "@/components/faq-page"
import { faqMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata = sitePageMetadata({
  title: faqMeta.en.title,
  description: faqMeta.en.description,
  path: "/en/faq",
  locale: "en_US",
  languages: { ja: "/faq", en: "/en/faq" },
})

export default function EnglishFaqPage() {
  return <FaqPage locale="en" />
}
