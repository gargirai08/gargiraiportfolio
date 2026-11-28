import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Hobbies } from './components/Hobbies';
import { AcademicJourney } from './components/AcademicJourney';
import { SkillsTech } from './components/SkillsTech';
import { OpenSourceContributions } from './components/OpenSourceContributions';
import { Projects } from './components/Projects';
import { InspirationCurrently } from './components/InspirationCurrently';
import { PhotoGallery } from './components/PhotoGallery';
import { Connect } from './components/Connect';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';

export const App: React.FC = () => {
  const [ambientActive, setAmbientActive] = useState(false);

  // Gentle ambient chime toggle using Web Audio API (zero external asset dependency)
  const toggleAmbient = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      if (!ambientActive) {
        // Play soft celestial chords
        const notes = [261.63, 329.63, 392.00, 523.25]; // C major gentle chord
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.15);
          gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.15 + 2.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.15);
          osc.stop(ctx.currentTime + idx * 0.15 + 2.6);
        });
        setAmbientActive(true);
      } else {
        setAmbientActive(false);
      }
    } catch {
      // Audio fallback gracefully handled
      setAmbientActive(!ambientActive);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col font-sans selection:bg-[#FAE6E7] selection:text-[#B25D66]">
      {/* Desktop subtle custom cursor */}
      <CustomCursor />

      {/* Main sticky navigation */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Hobbies />
        <AcademicJourney />
        <SkillsTech />
        <OpenSourceContributions />
        <Projects />
        <InspirationCurrently />
        <PhotoGallery />
        <Connect />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Floating Gentle Chime Widget */}
      <button
        onClick={toggleAmbient}
        className="fixed bottom-6 left-6 z-30 flex items-center gap-2 px-3 py-2 rounded-full bg-[#FFFDF9]/90 backdrop-blur-xs border border-champagne-dark shadow-md text-espresso-soft hover:text-blush-dark transition-all duration-300 hover:scale-105 active:scale-95 text-xs font-mono"
        title="Play gentle chord chime"
        aria-label="Toggle ambient chime"
      >
        {ambientActive ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-blush-dark" />
            <span className="hidden sm:inline font-handwritten text-base text-blush-deep">chime playing ✦</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-handwritten text-base">chime ♡</span>
          </>
        )}
      </button>
    </div>
  );
};

export default App;

