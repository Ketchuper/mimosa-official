import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { HeroSection } from "@/components/hero-section"
import { LatestNews } from "@/components/latest-news"
import { SpotsSection } from "@/components/spots-section"
import { CrewSection } from "@/components/crew-section"
import { PartnersMarquee } from "@/components/partners-marquee"
import { BusinessSection } from "@/components/business-section"
import { CompanySection } from "@/components/company-section"
import { BookUsCta } from "@/components/book-us-cta"
import { ContactSection } from "@/components/contact-section"
import { FloatingPlayer } from "@/components/floating-player"
import { Footer } from "@/components/footer"
import { LanguageSwitch } from "@/components/language-switch"
import { homepageJsonLd } from "@/lib/site-structured-data"
import { SITE_URL } from "@/lib/store-seo"
import { publicStores, storePath, type Locale } from "@/lib/stores"
import { homeMeta } from "@/lib/site-copy"

export function shopListings(locale: Locale) {
  return publicStores.map((store) => ({
    name: store.name,
    path: storePath(store.slug, locale),
    description: store.copy[locale].description,
    businessId: store.status === "open" ? `${SITE_URL}${storePath(store.slug, "ja")}#business` : undefined,
  }))
}

export function SiteHome({ locale }: { locale: Locale }) {
  const jsonLd = homepageJsonLd(SITE_URL, shopListings(locale), {
    description: homeMeta[locale].description,
    listId: locale === "en" ? `${SITE_URL}/en#shops` : `${SITE_URL}/#shops`,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SmoothScroll>
        <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
          <div className="fixed right-4 top-4 z-40 rounded-full border border-white/15 bg-black/70 px-4 py-2 backdrop-blur">
            <LanguageSwitch locale={locale} jaHref="/" enHref="/en" />
          </div>
          <CustomCursor />
          <HeroSection />
          <LatestNews locale={locale} />
          <SpotsSection locale={locale} />
          <BusinessSection locale={locale} />
          <CompanySection locale={locale} />
          <CrewSection locale={locale} />
          <PartnersMarquee />
          <BookUsCta locale={locale} />
          <ContactSection locale={locale} />
          <Footer locale={locale} />
          <FloatingPlayer />
        </main>
      </SmoothScroll>
    </>
  )
}
