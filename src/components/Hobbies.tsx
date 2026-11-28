import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Headphones,
  Compass,
  PenTool,
  Palette,
  Code2,
  Heart,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ExternalLink,
  ChevronRight,
  X
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData, HobbyItem } from '../data/portfolioData';

export const Hobbies: React.FC = () => {
  const { hobbies } = portfolioData;
  const [selectedHobby, setSelectedHobby] = useState<HobbyItem | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [activeMusicTrack, setActiveMusicTrack] = useState(0);

  const musicTracks = [
    { title: "cardigan", artist: "Taylor Swift", duration: "3:59", vibe: "cozy acoustic" },
    { title: "Where do we go now?", artist: "Gracie Abrams", duration: "4:04", vibe: "melodic introspection" },
    { title: "Midnight Coding Beats", artist: "Lo-Fi Study Girl", duration: "2:45", vibe: "gentle rhythm" },
  ];

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-blush-dark" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-amber-700" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-lavender-dark" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-sage-dark" />;
      case 'PenTool':
        return <PenTool className="w-5 h-5 text-blush-deep" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-champagne-dark" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-sage-dark" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="interests" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF8F5]">
      
      {/* Background Scrapbook Doodles */}
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-sage-dark mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 02 · My Little World</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            A little bit of everything.
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3">
            “The creative threads that weave my world together.”
          </p>
          <div className="w-16 h-0.5 bg-sage/50 mx-auto mt-4 rounded-full" />
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          
          {hobbies.map((hobby, index) => {
            const isSpecialCard = hobby.id === 'music' || hobby.id === 'reading';

            return (
              <div
                key={hobby.id}
                onClick={() => setSelectedHobby(hobby)}
                className={`group relative rounded-2xl p-6 transition-all duration-300 cursor-pointer border hover:-translate-y-1.5 hover:shadow-xl ${
                  hobby.bgColor
                } ${hobby.accentColor} shadow-scrapbook flex flex-col justify-between`}
              >
                {/* Washi tape accents on alternating cards */}
                {index % 2 === 0 ? (
                  <WashiTape
                    color={index % 4 === 0 ? 'pink' : 'sage'}
                    angle={index % 4 === 0 ? -3 : 2}
                    className="-top-3 left-8"
                    width="w-20"
                  />
                ) : (
                  <WashiTape
                    color="lavender"
                    angle={3}
                    className="-top-3 right-8"
                    width="w-20"
                  />
                )}

                <div>
                  {/* Card Header with Number and Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-2xl font-light text-espresso-soft/80">
                      {hobby.number}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 border border-ivory-300 text-espresso-muted">
                      {hobby.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 rounded-xl bg-white/90 shadow-2xs">
                      {renderIcon(hobby.iconName)}
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-espresso group-hover:text-blush-dark transition-colors">
                      {hobby.title}
                    </h3>
                  </div>

                  <p className="font-serif italic text-sm text-espresso-light mb-3">
                    “{hobby.tagline}”
                  </p>

                  <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed font-light mb-4">
                    {hobby.description}
                  </p>

                  {/* Special Features for Specific Cards */}
                  
                  {/* Reading: Genre Pills */}
                  {hobby.id === 'reading' && (
                    <div className="mb-4 pt-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-amber-900/60 block mb-2">
                        Favourite Genres:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Romance', 'Fantasy', 'Thriller', 'Horror', 'Fiction'].map((genre) => (
                          <span
                            key={genre}
                            className="text-[11px] px-2.5 py-0.5 rounded-md bg-[#FAF4EB] border border-[#E8DDCC] text-amber-900 font-medium"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Music: Mini Interactive Player */}
                  {hobby.id === 'music' && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mb-4 p-3.5 rounded-xl bg-white/90 border border-lavender/50 shadow-2xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                            className="p-1.5 rounded-full bg-lavender-dark text-white hover:bg-blush-deep transition-colors"
                            aria-label={isPlayingMusic ? 'Pause simulated track' : 'Play simulated track'}
                          >
                            {isPlayingMusic ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 ml-0.5" />
                            )}
                          </button>
                          <div>
                            <p className="text-xs font-semibold text-espresso">
                              {musicTracks[activeMusicTrack].title}
                            </p>
                            <p className="text-[10px] text-espresso-soft">
                              {musicTracks[activeMusicTrack].artist}
                            </p>
                          </div>
                        </div>

                        {isPlayingMusic && (
                          <div className="flex items-end gap-0.5 h-4">
                            <span className="w-1 bg-lavender-dark animate-pulse h-3 rounded-full" />
                            <span className="w-1 bg-blush-dark animate-pulse delay-75 h-4 rounded-full" />
                            <span className="w-1 bg-sage-dark animate-pulse delay-150 h-2 rounded-full" />
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-espresso-soft border-t border-ivory-300 pt-2">
                        <span className="italic">{musicTracks[activeMusicTrack].vibe}</span>
                        <button
                          onClick={() =>
                            setActiveMusicTrack((prev) => (prev + 1) % musicTracks.length)
                          }
                          className="hover:text-lavender-dark underline font-mono"
                        >
                          Next track →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Coding: Terminal Snippet */}
                  {hobby.id === 'coding' && (
                    <div className="mb-4 p-3 rounded-xl bg-[#2A2523] text-[#FAF8F5] font-mono text-[11px] shadow-sm">
                      <div className="flex items-center gap-1.5 mb-1.5 opacity-60">
                        <span className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="w-2 h-2 rounded-full bg-yellow-400" />
                        <span className="w-2 h-2 rounded-full bg-green-400" />
                        <span className="text-[9px] ml-1">gargi.py</span>
                      </div>
                      <p className="text-sage-light">def explore_world():</p>
                      <p className="pl-3 text-blush-light">learn("AI & ML")</p>
                      <p className="pl-3 text-blush-light">return "magic in logic ✨"</p>
                    </div>
                  )}
                </div>

                {/* Card Footer with Expand cue */}
                <div className="pt-4 border-t border-dashed border-espresso/10 flex items-center justify-between text-xs text-espresso-soft">
                  <span className="font-handwritten text-base text-blush-deep">
                    {hobby.quote}
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:text-blush-dark font-medium transition-colors">
                    <span>explore</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal / Expanding View for Selected Hobby */}
        {selectedHobby && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/50 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setSelectedHobby(null)}
          >
            <div
              className="bg-[#FFFDF9] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-champagne-dark relative paper-texture overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedHobby(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-ivory-200 text-espresso-soft hover:text-espresso transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <WashiTape color="pink" angle={-2} className="-top-3 left-10" width="w-28" />

              <div className="flex items-center gap-3 mb-4 mt-2">
                <span className="font-serif text-3xl font-light text-espresso-soft">
                  {selectedHobby.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-normal text-espresso">
                    {selectedHobby.title}
                  </h3>
                  <p className="font-serif italic text-sm text-blush-deep">
                    “{selectedHobby.tagline}”
                  </p>
                </div>
              </div>

              {selectedHobby.image && (
                <div className="w-full h-44 rounded-xl overflow-hidden mb-5 border border-ivory-300">
                  <img
                    src={selectedHobby.image}
                    alt={selectedHobby.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-sm text-espresso-light leading-relaxed mb-5">
                {selectedHobby.description}
              </p>

              {selectedHobby.details && (
                <div className="bg-ivory-100 p-4 rounded-xl border border-ivory-300 mb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-espresso-muted block mb-2 font-mono">
                    Highlights & Elements:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedHobby.details.map((detail, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 rounded-full bg-white border border-ivory-300 text-espresso font-medium"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-right">
                <button
                  onClick={() => setSelectedHobby(null)}
                  className="px-5 py-2 rounded-full bg-espresso text-ivory-100 text-xs uppercase tracking-wider font-medium hover:bg-blush-deep transition-colors"
                >
                  Close & continue browsing ♡
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

