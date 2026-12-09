import Link from "next/link"
import { LanguageSwitch } from "@/components/language-switch"
import { faqItems, faqJsonLd } from "@/lib/faq"
import { copyFor } from "@/lib/site-copy"
import { SITE_URL } from "@/lib/store-seo"
import type { Locale } from "@/lib/stores"

export function FaqPage({ locale }: { locale: Locale }) {
  const copy = copyFor(locale)
  const items = faqItems[locale]
  const jsonLd = faqJsonLd(SITE_URL, locale)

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
            <LanguageSwitch locale={locale} jaHref="/faq" enHref="/en/faq" />
            <Link className="text-sm text-primary hover:underline" href={copy.homeHref}>{copy.backHome}</Link>
          </div>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-10 md:py-24">
        <h1 className="font-[var(--font-display)] text-5xl md:text-7xl">{locale === "en" ? "FAQ" : "よくある質問"}</h1>
        <div className="mt-12 flex flex-col gap-10">
          {items.map((item) => (
            <section key={item.question}>
              <h2 className="text-xl text-foreground">{item.question}</h2>
              <p className="mt-3 leading-8 text-white/80">{item.answer}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
