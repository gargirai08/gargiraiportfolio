import React from 'react';
import { ArrowDown, Sparkles, Compass, Heart, BookOpen, Code2 } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle floating scrapbook doodles & background accents */}
      <div className="absolute top-28 left-8 sm:left-20 text-blush/30 pointer-events-none animate-float-slow">
        <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 transform -rotate-12" />
      </div>
      <div className="absolute bottom-28 right-8 sm:right-24 text-sage/35 pointer-events-none animate-float-medium">
        <Compass className="w-8 h-8 sm:w-12 sm:h-12 transform rotate-12" />
      </div>
      <div className="absolute top-44 right-10 sm:right-32 text-lavender/40 pointer-events-none hidden sm:block">
        <span className="font-handwritten text-2xl text-lavender-dark/60 transform rotate-6 inline-block">
          ✦ curiosity & coffee
        </span>
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Editorial Typography & Introductions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Introductory Pill Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory-200/90 border border-ivory-300 shadow-xs mb-6 text-espresso-muted">
            <span className="w-2 h-2 rounded-full bg-blush-dark animate-ping" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase">
              {personal.tagline}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-espresso leading-[1.08] mb-6">
            Hi, I’m <br className="hidden sm:inline" />
            <span className="italic font-normal bg-gradient-to-r from-espresso via-blush-deep to-espresso bg-clip-text">
              Gargi Rai.
            </span>
          </h1>

          {/* Supporting Intro */}
          <p className="font-serif italic text-xl sm:text-2xl text-espresso-light mb-4 leading-relaxed font-normal">
            “{personal.subheading}”
          </p>

          {/* Additional Intro */}
          <p className="text-sm sm:text-base text-espresso-muted max-w-xl leading-relaxed mb-8 font-light">
            {personal.bioSnippet}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a
              href="#about"
              className="px-6 py-3.5 rounded-full bg-espresso text-ivory-50 text-sm font-medium tracking-wide shadow-md hover:bg-blush-deep transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 group"
            >
              <span>Get to know me</span>
              <Heart className="w-4 h-4 text-blush group-hover:fill-blush transition-colors" />
            </a>

            <a
              href="#projects"
              className="px-6 py-3.5 rounded-full bg-paper border border-champagne-dark text-espresso text-sm font-medium tracking-wide shadow-xs hover:bg-ivory-200 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 group"
            >
              <span>Explore my work</span>
              <Code2 className="w-4 h-4 text-sage-dark group-hover:scale-110 transition-transform" />
            </a>
          </div>

          {/* Micro badges / quick interest chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-espresso-soft">
            <span className="font-handwritten text-base text-blush-deep pr-1">Passions:</span>
            <span className="px-2.5 py-1 rounded-md bg-ivory-200/70 border border-ivory-300">Python & AI</span>
            <span className="px-2.5 py-1 rounded-md bg-ivory-200/70 border border-ivory-300">Dance</span>
            <span className="px-2.5 py-1 rounded-md bg-ivory-200/70 border border-ivory-300">Books & Writing</span>
            <span className="px-2.5 py-1 rounded-md bg-ivory-200/70 border border-ivory-300">Minimal Design</span>
          </div>
        </div>

        {/* Right Column: Pinterest Polaroid & Scrapbook Collage */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          
          {/* Main Polaroid Frame */}
          <div className="relative group max-w-xs sm:max-w-sm w-full">
            
            {/* Washi tape over polaroid */}
            <WashiTape color="pink" angle={-4} className="top-[-10px] left-10" width="w-28" />
            <WashiTape color="sage" angle={3} className="bottom-[-10px] right-6" width="w-24" />

            {/* Polaroid Container */}
            <div className="polaroid-frame rounded-sm bg-[#FFFDF9] transform rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
              
              {/* Photo Area / Editorial Portrait Placeholder */}
              <div className="relative w-full aspect-[4/5] bg-ivory-200 rounded-xs overflow-hidden border border-[#EBE4D8] flex items-center justify-center group-hover:shadow-inner transition-shadow">
                
                {/* Tasteful editorial portrait placeholder image */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
                  alt="Editorial portrait placeholder for Gargi Rai"
                  className="w-full h-full object-cover grayscale-[20%] contrast-[105%] group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle overlay badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-espresso/60 backdrop-blur-xs text-[10px] text-ivory-100 uppercase tracking-widest font-medium">
                  Newton School of Tech
                </div>
              </div>

              {/* Polaroid Bottom Caption Area */}
              <div className="pt-4 text-center">
                <p className="font-handwritten text-xl text-espresso-light leading-none">
                  {personal.annotation}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-espresso-soft mt-1.5 font-sans">
                  Gargi Rai · 2026
                </p>
              </div>
            </div>

            {/* Scrapbook Sticky Note attached to the side */}
            <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-paper-sticky p-3.5 rounded-sm shadow-md border border-amber-200/80 max-w-[170px] transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <span className="text-[10px] uppercase tracking-wider font-bold text-amber-900/70 block mb-1">
                Mindset ✦
              </span>
              <p className="font-handwritten text-base leading-tight text-espresso-light">
                “Still becoming, always creating.”
              </p>
            </div>

            {/* Tiny Postal Stamp Graphic */}
            <div className="absolute -top-6 -right-4 sm:-right-6 bg-paper px-2.5 py-1.5 border-2 border-dashed border-blush rounded text-center transform rotate-12 shadow-sm pointer-events-none">
              <span className="text-[9px] font-mono tracking-widest text-blush-deep uppercase font-bold block">
                NST · AI/ML
              </span>
              <span className="text-[8px] text-espresso-soft">YR 01</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">
        <a
          href="#about"
          className="text-espresso-muted hover:text-blush-dark transition-colors flex flex-col items-center group"
          aria-label="Scroll down to About section"
        >
          <span className="font-handwritten text-sm text-espresso-muted group-hover:text-blush-dark">
            scroll to explore
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce text-espresso-soft group-hover:text-blush-dark" />
        </a>
      </div>
    </section>
  );
};

