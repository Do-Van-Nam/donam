'use client'

import { useState } from 'react'
import { ExternalLink, Eye, Globe, Smartphone } from 'lucide-react'
import { portfolioData, portfolioContent } from '@/lib/portfolio-data'

interface PortfolioSectionProps {
  data?: typeof portfolioData
  labels?: (typeof portfolioContent)['vi']['ui']['portfolio']
}

export function PortfolioSection({ data = portfolioData, labels = portfolioContent.vi.ui.portfolio }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects =
    activeFilter === 'all' ? data.projects : data.projects.filter((p) => p.category === activeFilter)

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{labels.heading}</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 md:gap-3">
        {data.categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all ${activeFilter === category
                ? 'bg-accent text-accent-foreground shadow-lg shadow-accent/20'
                : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'
              }`}
          >
            {labels.categories[category] ?? category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.githubUrl}
            className="group flex flex-col bg-secondary rounded-xl md:rounded-2xl border border-border overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-background">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/25 via-accent/5 to-transparent group-hover:scale-110 transition-transform duration-500">
                  {project.category === 'web' ? (
                    <Globe className="w-14 h-14 md:w-16 md:h-16 text-accent/70" strokeWidth={1.25} />
                  ) : (
                    <Smartphone className="w-14 h-14 md:w-16 md:h-16 text-accent/70" strokeWidth={1.25} />
                  )}
                </div>
              )}
              {/* Category Badge */}
              <div className="absolute top-3 right-3 md:top-4 md:right-4 px-2.5 md:px-3 py-1 md:py-1.5 bg-background/90 backdrop-blur-sm border border-border rounded-lg text-xs font-medium text-accent">
                {labels.categories[project.category] ?? project.category}
              </div>
            </div>

            <div className="flex flex-col flex-1 p-4 md:p-5">
              <h3 className="text-base md:text-lg font-bold text-foreground mb-1">{project.title}</h3>
              {project.period && <p className="text-xs text-accent mb-2">{project.period}</p>}
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-3">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-md text-[11px] md:text-xs font-medium text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 md:gap-3 mt-auto">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-accent text-accent-foreground rounded-lg text-xs md:text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <Eye className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    {labels.preview}
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-background border border-border text-foreground rounded-lg text-xs md:text-sm font-medium hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {labels.source}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
