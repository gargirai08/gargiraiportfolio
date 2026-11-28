import React, { useState } from 'react';
import {
  Sparkles,
  Compass,
  Lightbulb,
  PlusCircle,
  FolderGit2,
  Send,
  Heart,
  Code2,
  Layers,
  Check
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const ProjectsPlaceholder: React.FC = () => {
  const { projects } = portfolioData;

  // Interactive visitor sticky note idea board
  const [visitorNotes, setVisitorNotes] = useState<string[]>([
    "Build a cute terminal book-tracker in Python!",
    "An AI poetry generator matched with pastel aesthetics 🌸",
    "A playlist moodboard generator for study sessions 🎧"
  ]);
  const [newNoteInput, setNewNoteInput] = useState('');
  const [hasSubmittedNote, setHasSubmittedNote] = useState(false);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteInput.trim()) return;

    setVisitorNotes([newNoteInput.trim(), ...visitorNotes]);
    setNewNoteInput('');
    setHasSubmittedNote(true);
    setTimeout(() => setHasSubmittedNote(false), 2500);
  };

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/60 border-t border-b border-[#EFE8DC]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 05 · The Workbench</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {projects.heading}
          </h2>
          <div className="w-16 h-0.5 bg-blush-dark/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Main Creative Placeholder Card */}
        <div className="max-w-4xl mx-auto mb-16 relative">
          <WashiTape color="pink" angle={-3} className="-top-3 left-14" width="w-32" />
          <WashiTape color="sage" angle={2} className="-bottom-3 right-14" width="w-28" />

          <div className="bg-[#FFFDF9] rounded-3xl p-8 sm:p-14 shadow-scrapbook border border-[#EBE2D3] relative paper-texture text-center">
            
            {/* Center Decorative Illustration/Doodle */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 rounded-full bg-blush-light/60 border-2 border-dashed border-blush flex items-center justify-center text-blush-deep shadow-inner animate-pulse-subtle">
              <Code2 className="w-10 h-10 stroke-[1.5]" />
            </div>

            {/* Essential Headline & Supporting text as requested */}
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-espresso mb-4">
              “{projects.quote}”
            </h3>

            <p className="text-base sm:text-lg text-espresso-light max-w-xl mx-auto leading-relaxed font-serif italic mb-6">
              {projects.supportingText}
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ivory-100 border border-ivory-300 text-xs text-espresso-soft font-mono">
              <FolderGit2 className="w-3.5 h-3.5 text-sage-dark" />
              <span>Status: Laying foundations · First experiments in progress</span>
            </div>

            {/* Drafting Board: Future Project Concepts in Ideation */}
            <div className="mt-12 pt-8 border-t border-dashed border-[#EFE8DC] text-left">
              <span className="text-[11px] font-mono uppercase tracking-widest text-espresso-soft block mb-4 text-center font-bold">
                Blueprint & Ideation Desk ✦
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects.upcomingIdeas.map((idea, index) => (
                  <div
                    key={idea.id}
                    className="p-4 rounded-xl bg-ivory-100/70 border border-ivory-300 relative group hover:border-blush-dark/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-blush-deep">
                        {idea.category}
                      </span>
                      <span className="text-[9px] uppercase px-2 py-0.5 rounded-full bg-white text-espresso-soft border border-ivory-300">
                        {idea.status}
                      </span>
                    </div>

                    <h4 className="font-serif text-base font-medium text-espresso mb-1">
                      {idea.title}
                    </h4>

                    <p className="text-xs text-espresso-muted font-light leading-relaxed">
                      {idea.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Idea Board: Leave an inspiring thought */}
        <div className="max-w-2xl mx-auto bg-paper-sticky p-6 sm:p-8 rounded-2xl border border-amber-200/90 shadow-sm relative">
          <WashiTape color="kraft" angle={1} className="-top-3 left-1/2 -translate-x-1/2" width="w-24" />

          <div className="text-center mb-5">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-900/80 font-semibold block">
              Interactive Idea Wall
            </span>
            <h4 className="font-serif text-xl font-normal text-espresso mt-1">
              Have an exciting project idea for Gargi to explore?
            </h4>
            <p className="font-handwritten text-base text-blush-deep">
              drop a prompt, book idea, or creative thought ♡
            </p>
          </div>

          <form onSubmit={handleAddNote} className="flex gap-2 mb-5">
            <input
              type="text"
              value={newNoteInput}
              onChange={(e) => setNewNoteInput(e.target.value)}
              placeholder="e.g. Build an AI-curated literary playlist tool..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-amber-200 bg-white/90 text-sm focus:outline-none focus:border-blush-dark shadow-2xs"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-espresso text-ivory-100 text-xs uppercase tracking-wider font-medium hover:bg-blush-deep transition-colors flex items-center gap-1.5 shadow-xs"
            >
              {hasSubmittedNote ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Pinned!</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Pin</span>
                </>
              )}
            </button>
          </form>

          {/* Sticky Notes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {visitorNotes.slice(0, 3).map((note, index) => (
              <div
                key={index}
                className="p-3 bg-white/90 rounded-lg border border-amber-200/80 text-xs font-handwritten text-base text-espresso leading-snug shadow-2xs transform rotate-[-1deg] sm:first:rotate-[-2deg] sm:last:rotate-[2deg]"
              >
                “{note}”
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

