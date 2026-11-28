import React from 'react';
import { Sparkles, Heart, Compass, BookOpen, Coffee, Lightbulb } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/60 border-t border-b border-[#EFE8DC]">
      
      {/* Decorative background watermark / elements */}
      <div className="absolute top-10 right-10 text-blush/20 pointer-events-none hidden md:block">
        <Heart className="w-24 h-24 stroke-[1]" />
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 01 · A Glimpse Inside</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {about.heading}
          </h2>
          <div className="w-16 h-0.5 bg-blush-dark/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: Journal Entry Card */}
          <div className="lg:col-span-7 relative">
            
            {/* Washi tape on journal top */}
            <WashiTape color="lavender" angle={-2} className="-top-3 left-12" width="w-32" />
            
            <div className="bg-[#FFFDF9] p-6 sm:p-10 rounded-2xl shadow-scrapbook border border-[#EBE3D5] relative paper-texture">
              
              {/* Journal Header Bar */}
              <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-4 mb-6 text-xs text-espresso-soft font-mono">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sage-dark inline-block" />
                  Entry: NST Campus / Personal Reflection
                </span>
                <span className="font-handwritten text-base text-blush-deep">
                  written with heart ♡
                </span>
              </div>

              {/* Journal Paragraphs */}
              <div className="space-y-4 text-espresso-light leading-relaxed text-sm sm:text-base font-light">
                {about.journalEntry.map((paragraph, index) => (
                  <p key={index} className="first-letter:text-xl first-letter:font-serif">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Journal signature stamp */}
              <div className="mt-8 pt-4 border-t border-dashed border-[#EFE8DC] flex items-center justify-between">
                <div>
                  <span className="font-handwritten text-2xl text-espresso-light block">
                    — Gargi Rai
                  </span>
                  <span className="text-[11px] text-espresso-soft uppercase tracking-wider">
                    First-Year CS (AI & ML)
                  </span>
                </div>

                <div className="postal-stamp rotate-2">
                  NST · 2026
                </div>
              </div>
            </div>

            {/* Sticky Note: Currently Exploring */}
            <div className="mt-6 bg-paper-sticky p-5 rounded-xl border border-amber-200/90 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
              <WashiTape color="sage" angle={2} className="-top-2.5 right-8" width="w-20" />
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-amber-700" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-900 font-sans">
                  {about.currentlyExploringCard.title}
                </h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-espresso-light font-sans pt-1">
                {about.currentlyExploringCard.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-amber-600 font-handwritten text-base">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Scrapbook Photo Collage & Personality Keywords */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Scrapbook Photo Frame */}
            <div className="relative mx-auto max-w-sm w-full">
              
              <WashiTape color="pink" angle={-3} className="-top-3 left-8" width="w-24" />
              <WashiTape color="kraft" angle={4} className="-bottom-3 right-8" width="w-24" />

              <div className="polaroid-frame rounded-sm bg-white transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[4/3] bg-ivory-200 rounded-xs overflow-hidden border border-[#EAE2D5]">
                  <img
                    src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80"
                    alt="Study desk with notebook, coffee and code notes"
                    className="w-full h-full object-cover grayscale-[15%] hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-espresso/70 text-ivory-100 text-[10px] px-2 py-0.5 rounded-full tracking-wider uppercase font-mono">
                    Study Hours
                  </div>
                </div>
                <div className="pt-3 text-center">
                  <p className="font-handwritten text-lg text-espresso-light">
                    “finding creativity in unexpected places”
                  </p>
                </div>
              </div>
            </div>

            {/* Personality Keywords Collage */}
            <div className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#EBE3D5] shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-espresso-muted block mb-4 text-center font-sans">
                Core Personality Facets
              </span>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {about.personalityTraits.map((trait) => (
                  <span
                    key={trait.word}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border shadow-2xs hover:scale-105 transition-transform cursor-default ${trait.color}`}
                  >
                    {trait.word}
                  </span>
                ))}
              </div>

              <p className="text-xs text-center text-espresso-soft mt-4 font-handwritten text-base">
                a blend of analytical curiosity & artistic intuition
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

