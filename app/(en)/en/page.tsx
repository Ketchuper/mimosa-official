import type { Metadata } from "next"
import { SiteHome } from "@/components/site-home"
import { homeMeta } from "@/lib/site-copy"
import { sitePageMetadata } from "@/lib/store-seo"

export const metadata: Metadata = sitePageMetadata({
  title: homeMeta.en.title,
  description: homeMeta.en.description,
  path: "/en",
  locale: "en_US",
  languages: { ja: "/", en: "/en" },
})

export default function EnglishHome() {
  return <SiteHome locale="en" />
}
