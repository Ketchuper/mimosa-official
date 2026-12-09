import type { Metadata } from "next"
import { SiteHome } from "@/components/site-home"
import { homeMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata: Metadata = sitePageMetadata({
  title: homeMeta.ja.title,
  description: homeMeta.ja.description,
  path: "/",
  locale: "ja_JP",
  languages: { ja: "/", en: "/en" },
})

export default function Home() {
  return <SiteHome locale="ja" />
}
