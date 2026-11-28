import React from 'react';
import { Sparkles, ExternalLink, Code2 } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const SkillsTech: React.FC = () => {
  const { technicalSkills } = portfolioData;

  return (
    <section id="skills" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-sage-dark mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Skills</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-bold mb-4">
            Skills &amp; Evidence
          </h2>
          <p className="text-espresso-light text-base leading-relaxed">
            Core technical competencies backed by direct pull requests and live project implementations.
          </p>
        </div>

        {/* 6 Technical Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {technicalSkills.map((category, idx) => (
            <div
              key={category.id}
              className="relative bg-[#FFFDF9] border border-champagne-dark rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <WashiTape
                color={category.tapeColor}
                className={idx % 2 === 0 ? '-top-3 left-8 -rotate-2' : '-top-3 right-8 rotate-2'}
              />

              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#EFE8DC]">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-champagne-light text-espresso-soft border border-champagne-dark">
                  {category.number}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-espresso">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="bg-[#FAF7F2] border border-[#EFE8DC] rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Code2 className="w-4 h-4 text-blush-deep shrink-0" />
                      <h4 className="font-serif text-base font-bold text-espresso">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-sm text-espresso-light leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-espresso-soft">
                        Evidence:
                      </span>
                      {item.evidence.map((ev) => (
                        <a
                          key={ev.label}
                          href={ev.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-champagne-dark text-blush-deep hover:bg-blush-light/60 hover:border-blush/50 transition-colors"
                        >
                          <span>{ev.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
