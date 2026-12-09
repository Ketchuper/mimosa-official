import Link from 'next/link'
import type { Locale } from '@/lib/stores'

export function LanguageSwitch({ locale, jaHref, enHref }: { locale: Locale; jaHref: string; enHref: string }) {
  return (
    <nav aria-label={locale === 'en' ? 'Language' : '言語'} className="flex items-center gap-3 text-sm">
      <Link className={locale === 'ja' ? 'text-primary' : 'text-white/60 hover:text-white'} href={jaHref} hrefLang="ja">JP</Link>
      <Link className={locale === 'en' ? 'text-primary' : 'text-white/60 hover:text-white'} href={enHref} hrefLang="en">EN</Link>
    </nav>
  )
}
