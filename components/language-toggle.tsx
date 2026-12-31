'use client'

import { Languages } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

export function LanguageToggle() {
  const { lang, toggleLang, content } = useLanguage()

  return (
    <button
      onClick={toggleLang}
      className="w-12 h-12 rounded-xl bg-card border border-border flex flex-col items-center justify-center gap-0.5 hover:bg-accent hover:text-accent-foreground transition-colors shadow-lg group"
      aria-label={content.ui.switchLanguage}
      title={content.ui.switchLanguage}
    >
      <Languages className="w-4 h-4 text-accent group-hover:text-accent-foreground" />
      <span className="text-[11px] leading-none font-semibold uppercase">{lang === 'vi' ? 'VI' : 'EN'}</span>
    </button>
  )
}
