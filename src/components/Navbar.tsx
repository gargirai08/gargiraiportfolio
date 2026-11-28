import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Interests', href: '#interests' },
  { name: 'Journey', href: '#journey' },
  { name: 'Skills', href: '#skills' },
  { name: 'S&AI PRs', href: '#open-source' },
  { name: 'Projects', href: '#projects' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [heartCount, setHeartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const scrollPos = window.scrollY + 120;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.querySelector(navItems[i].href);
        if (section) {
          const top = (section as HTMLElement).offsetTop;
          if (scrollPos >= top) {
            setActiveSection(navItems[i].href.substring(1));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerHeartConfetti = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    setHeartCount((c) => c + 1);

    confetti({
      particleCount: 15,
      spread: 60,
      origin: { x, y },
      colors: ['#E8A5A5', '#CF7B83', '#9AA887', '#C3B6DB', '#F8F4EC'],
      shapes: ['circle'],
      scalar: 0.8,
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#EFE8DC]/80 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2 text-espresso transition-opacity hover:opacity-90"
          aria-label="Gargi Rai Portfolio Home"
        >
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-espresso group-hover:text-blush-dark transition-colors">
            Gargi Rai
          </span>
          <span className="text-blush font-handwritten text-lg ml-0.5 transform -rotate-6 inline-block group-hover:scale-125 transition-transform">
            ✦
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium tracking-wide rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-blush-deep bg-blush-light/60 font-semibold shadow-xs'
                    : 'text-espresso/70 hover:text-espresso hover:bg-ivory-200/60'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-blush-dark rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action icons / Little Heart interaction */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={triggerHeartConfetti}
            className="flex items-center gap-1.5 text-xs text-espresso-muted hover:text-blush-dark bg-ivory-100 hover:bg-blush-light/60 border border-ivory-300 px-3 py-1.5 rounded-full transition-all duration-200 active:scale-95"
            title="Leave a little love!"
            aria-label="Send a little sparkle"
          >
            <Heart className="w-3.5 h-3.5 text-blush-dark fill-blush-light" />
            <span className="font-handwritten text-base leading-none pt-0.5">
              {heartCount > 0 ? `${heartCount} love` : 'love ♡'}
            </span>
          </button>

          <a
            href="#contact"
            className="text-xs font-medium tracking-wider uppercase bg-espresso text-ivory-100 px-4 py-2 rounded-full hover:bg-blush-deep transition-colors shadow-sm"
          >
            Say Hello
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={triggerHeartConfetti}
            className="p-2 text-blush-dark bg-blush-light/60 rounded-full"
            aria-label="Send love"
          >
            <Heart className="w-4 h-4 fill-blush-dark" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-espresso hover:bg-ivory-200 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5]/98 border-b border-[#EFE8DC] px-6 py-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-base transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-blush-light text-blush-deep font-semibold'
                      : 'text-espresso/80 hover:bg-ivory-200'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && <Sparkles className="w-4 h-4 text-blush-dark" />}
                </a>
              );
            })}
            <div className="pt-3 border-t border-ivory-300 mt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-2.5 bg-espresso text-ivory-100 rounded-xl font-medium tracking-wide uppercase text-xs hover:bg-blush-deep transition-colors"
              >
                Say Hello ♡
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

