import React, { useState } from 'react';
import {
  Sparkles,
  Mail,
  Linkedin,
  Github,
  Instagram,
  Copy,
  Check,
  ExternalLink,
  Heart,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const Connect: React.FC = () => {
  const { connect, personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [greetingSent, setGreetingSent] = useState(false);
  const [quickMessage, setQuickMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSayHello = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 40,
      spread: 70,
      origin: { x, y },
      colors: ['#E8A5A5', '#CF7B83', '#9AA887', '#C3B6DB', '#FAF8F5'],
    });

    // Opens mail client with prefilled greeting
    window.location.href = `mailto:${personal.email}?subject=Hello%20Gargi!&body=Hi%20Gargi,%0A%0AI%20came%20across%20your%20portfolio%20and%20wanted%20to%20say%20hello!`;
  };

  const renderSocialIcon = (name: string) => {
    switch (name) {
      case 'LinkedIn':
        return <Linkedin className="w-5 h-5" />;
      case 'GitHub':
        return <Github className="w-5 h-5" />;
      case 'Instagram':
        return <Instagram className="w-5 h-5" />;
      case 'Email':
        return <Mail className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="contact" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF8F5]">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 08 · Open Door</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {connect.heading}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3 max-w-xl mx-auto">
            “{connect.supportingText}”
          </p>
          <div className="w-16 h-0.5 bg-blush-dark/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Central Contact Card */}
        <div className="relative max-w-3xl mx-auto mb-14">
          <WashiTape color="pink" angle={-2} className="-top-3 left-16" width="w-32" />
          <WashiTape color="sage" angle={3} className="-bottom-3 right-16" width="w-28" />

          <div className="bg-[#FFFDF9] rounded-3xl p-8 sm:p-12 shadow-scrapbook border border-[#EBE2D3] paper-texture text-center">
            
            <span className="font-handwritten text-3xl text-blush-deep block mb-3">
              say hello or share a good book recommendation ♡
            </span>

            <p className="text-sm text-espresso-muted max-w-md mx-auto mb-8 font-light">
              Whether you want to discuss AI, collaborate on creative ideas, or simply share a thought, my inbox is always open.
            </p>

            {/* Direct Email Display and Copy Button */}
            <div className="inline-flex items-center gap-2 p-2 pl-4 rounded-full bg-ivory-100 border border-champagne-dark mb-8 max-w-full">
              <Mail className="w-4 h-4 text-espresso-soft shrink-0" />
              <span className="text-xs sm:text-sm font-mono text-espresso truncate">
                {personal.email}
              </span>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-full bg-white text-espresso-soft hover:text-blush-dark shadow-2xs hover:scale-105 active:scale-95 transition-all"
                title="Copy email address"
                aria-label="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-sage-dark" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Main "Say hello!" Action Button */}
            <div>
              <button
                onClick={handleSayHello}
                className="px-8 py-4 rounded-full bg-espresso text-ivory-100 text-sm font-medium tracking-wider uppercase hover:bg-blush-deep transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 inline-flex items-center gap-2.5 active:scale-95"
              >
                <span>Say hello!</span>
                <Heart className="w-4 h-4 text-blush fill-blush" />
              </button>
            </div>
          </div>
        </div>

        {/* Social Media Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {connect.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-5 rounded-2xl bg-[#FFFDF9] border border-[#EBE2D3] shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group ${social.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-xl bg-ivory-100 border border-ivory-300 group-hover:scale-110 transition-transform">
                    {renderSocialIcon(social.name)}
                  </div>
                  <ExternalLink className="w-4 h-4 text-espresso-soft/40 group-hover:text-espresso transition-colors" />
                </div>

                <h4 className="font-serif text-lg font-medium text-espresso mb-1">
                  {social.name}
                </h4>

                <p className="text-xs font-mono text-espresso-muted truncate mb-2">
                  {social.username}
                </p>
              </div>

              {social.isPlaceholder && (
                <span className="text-[9px] font-mono uppercase tracking-wider text-espresso-soft/70 block pt-2 border-t border-[#F5EFE6]">
                  {social.note}
                </span>
              )}
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

