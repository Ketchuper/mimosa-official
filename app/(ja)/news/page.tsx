import { NewsArchive } from "@/components/news-archive"
import { newsMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata = sitePageMetadata({
  title: newsMeta.ja.title,
  description: newsMeta.ja.description,
  path: "/news",
  locale: "ja_JP",
  languages: { ja: "/news", en: "/en/news" },
})

export default function NewsPage() {
  return <NewsArchive locale="ja" />
}
