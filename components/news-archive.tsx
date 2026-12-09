import Link from "next/link"
import { LanguageSwitch } from "@/components/language-switch"
import { LatestNews } from "@/components/latest-news"
import { newsData } from "@/lib/news"
import { newsPageJsonLd } from "@/lib/site-structured-data"
import { copyFor } from "@/lib/site-copy"
import { SITE_URL } from "@/lib/store-seo"
import type { Locale } from "@/lib/stores"

export function NewsArchive({ locale }: { locale: Locale }) {
  const copy = copyFor(locale)
  const jsonLd = newsPageJsonLd(SITE_URL, locale)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="border-b border-white/10 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link className="font-[var(--font-display)] text-2xl tracking-wider" href={copy.homeHref}>MIMO$A</Link>
          <div className="flex items-center gap-6">
            <LanguageSwitch locale={locale} jaHref="/news" enHref="/en/news" />
            <Link className="text-sm text-primary hover:underline" href={locale === "en" ? "/en#news" : "/#news"}>{copy.backHome}</Link>
          </div>
        </div>
      </header>
      <LatestNews items={newsData} showArchiveLink={false} locale={locale} />
    </main>
  )
}
