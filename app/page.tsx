'use client'

import { useState } from 'react'
import { ProfileSidebar } from '@/components/profile-sidebar'
import { AboutSection } from '@/components/about-section'
import { ResumeSection } from '@/components/resume-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { ContactSection } from '@/components/contact-section-new'
import { ThemeToggle } from '@/components/theme-toggle'
import { LanguageToggle } from '@/components/language-toggle'
import { useLanguage } from '@/lib/i18n'

const SECTIONS = ['about', 'resume', 'portfolio', 'contact'] as const
type Section = (typeof SECTIONS)[number]

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('about')
  const { content } = useLanguage()

  return (
    <div className="min-h-screen bg-background p-3 sm:p-4 md:p-6 lg:p-12">
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex flex-col items-center gap-2">
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6">
          <ProfileSidebar data={content.profile} labels={content.ui.profile} />

          {/* Main Content */}
          <main className="flex-1 bg-card rounded-xl md:rounded-2xl border border-border overflow-hidden">
            {/* Navigation */}
            <nav className="flex gap-1 sm:gap-2 md:gap-4 p-3 sm:p-4 md:p-6 border-b border-border overflow-x-auto scrollbar-hide">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${activeSection === section
                    ? 'text-foreground bg-accent/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    }`}
                >
                  {content.ui.nav[section]}
                </button>
              ))}
            </nav>

            <div className="p-4 sm:p-5 md:p-6 lg:p-8">
              {activeSection === 'about' && <AboutSection data={content.about} labels={content.ui.about} />}
              {activeSection === 'resume' && <ResumeSection data={content.resume} labels={content.ui.resume} />}
              {activeSection === 'portfolio' && (
                <PortfolioSection data={content.portfolio} labels={content.ui.portfolio} />
              )}
              {activeSection === 'contact' && <ContactSection data={content.contact} labels={content.ui.contact} />}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
