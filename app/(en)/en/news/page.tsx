import { NewsArchive } from "@/components/news-archive"
import { newsMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata = sitePageMetadata({
  title: newsMeta.en.title,
  description: newsMeta.en.description,
  path: "/en/news",
  locale: "en_US",
  languages: { ja: "/news", en: "/en/news" },
})

export default function EnglishNewsPage() {
  return <NewsArchive locale="en" />
}
