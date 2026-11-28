import React from 'react';
import { ArrowUp, Heart, Coffee, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { footer, personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#F5EFE6]/60 border-t border-[#EBE2D3] pt-16 pb-12 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        
        {/* Brand signature */}
        <div className="mb-4">
          <span className="font-serif text-2xl sm:text-3xl font-normal text-espresso">
            {personal.name}
          </span>
          <span className="text-blush font-handwritten text-xl ml-1">
            ✦
          </span>
        </div>

        {/* Central theme tagline */}
        <p className="font-serif italic text-base sm:text-lg text-espresso-light mb-6">
          “{footer.tagline}”
        </p>

        {/* Small scrapbook sticker badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E0D4C3] shadow-2xs mb-8 text-xs text-espresso-soft font-handwritten text-base">
          <Coffee className="w-4 h-4 text-amber-800" />
          <span>{footer.quote}</span>
        </div>

        {/* Quick navigational links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-wider text-espresso-soft mb-8">
          <a href="#home" className="hover:text-blush-dark transition-colors">Home</a>
          <a href="#about" className="hover:text-blush-dark transition-colors">About</a>
          <a href="#interests" className="hover:text-blush-dark transition-colors">Interests</a>
          <a href="#journey" className="hover:text-blush-dark transition-colors">Journey</a>
          <a href="#skills" className="hover:text-blush-dark transition-colors">Skills</a>
          <a href="#projects" className="hover:text-blush-dark transition-colors">Projects</a>
          <a href="#gallery" className="hover:text-blush-dark transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-blush-dark transition-colors">Contact</a>
        </div>

        {/* Back to top button */}
        <div className="mb-8">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9] border border-champagne-dark text-espresso-soft hover:text-espresso hover:border-blush shadow-xs hover:-translate-y-0.5 transition-all text-xs uppercase tracking-wider font-medium"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blush-dark" />
          </button>
        </div>

        {/* Copyright notice */}
        <div className="text-xs text-espresso-soft/80 border-t border-[#E8DDCC] pt-6 w-full max-w-sm flex items-center justify-between">
          <span>{footer.copyright}</span>
          <span className="font-mono text-[10px]">Newton School of Tech</span>
        </div>
      </div>
    </footer>
  );
};

