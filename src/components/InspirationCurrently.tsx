import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Music,
  Compass,
  Heart,
  Code,
  Edit3,
  Check,
  X
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

interface InspirationItem {
  label: string;
  value: string;
  subtext: string;
  icon: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
  badge: string;
}

export const InspirationCurrently: React.FC = () => {
  const { inspiration } = portfolioData;
  const [items, setItems] = useState<InspirationItem[]>(inspiration.items as InspirationItem[]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [tempValue, setTempValue] = useState('');
  const [tempSubtext, setTempSubtext] = useState('');

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setTempValue(items[index].value);
    setTempSubtext(items[index].subtext);
  };

  const handleSaveEdit = (index: number) => {
    const updated = [...items];
    updated[index] = {
      ...updated[index],
      value: tempValue || updated[index].value,
      subtext: tempSubtext || updated[index].subtext,
    };
    setItems(updated);
    setEditingIndex(null);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-amber-700" />;
      case 'Music':
        return <Music className="w-5 h-5 text-lavender-dark" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-sage-dark" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-blush-dark" />;
      case 'Code':
        return <Code className="w-5 h-5 text-espresso" />;
      default:
        return <Heart className="w-5 h-5 text-blush-deep" />;
    }
  };

  return (
    <section className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-lavender-dark mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 06 · Real-Time Snapshot</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {inspiration.heading}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3">
            “{inspiration.subheading}”
          </p>
          <div className="w-16 h-0.5 bg-lavender/60 mx-auto mt-4 rounded-full" />
        </div>

        {/* Scrapbook Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-5xl mx-auto">
          {items.map((item, index) => {
            const isEditing = editingIndex === index;

            return (
              <div
                key={item.label}
                className={`relative bg-[#FFFDF9] rounded-2xl p-6 border border-[#EBE2D3] shadow-scrapbook hover:shadow-xl transition-all duration-300 hover:-translate-y-1 paper-texture flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Washi Tape */}
                <WashiTape
                  color={item.tapeColor}
                  angle={index % 2 === 0 ? -3 : 2}
                  className="-top-3 left-8"
                  width="w-24"
                />

                <div>
                  {/* Top Bar with Icon and Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-xl bg-ivory-100 border border-ivory-300">
                      {renderIcon(item.icon)}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-ivory-100 border border-ivory-300 text-espresso-soft font-semibold">
                        {item.badge}
                      </span>
                      <button
                        onClick={() => handleStartEdit(index)}
                        className="p-1 rounded-md text-espresso-soft/60 hover:text-blush-dark transition-colors"
                        title="Edit this card"
                        aria-label={`Edit ${item.label}`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Label */}
                  <span className="text-[11px] font-mono uppercase tracking-widest text-espresso-soft font-bold block mb-1">
                    {item.label}
                  </span>

                  {/* Content (or Edit Form) */}
                  {isEditing ? (
                    <div className="space-y-2 my-2 animate-in fade-in">
                      <input
                        type="text"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        className="w-full text-sm font-serif p-2 rounded-lg border border-blush-dark bg-ivory-100 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={tempSubtext}
                        onChange={(e) => setTempSubtext(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg border border-champagne-dark bg-ivory-100 focus:outline-none"
                      />
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          onClick={() => setEditingIndex(null)}
                          className="p-1 text-espresso-soft hover:text-espresso"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleSaveEdit(index)}
                          className="px-2.5 py-1 bg-espresso text-ivory-100 rounded text-xs flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="font-serif text-xl sm:text-2xl font-medium text-espresso mb-2">
                        {item.value}
                      </h4>
                      <p className="text-xs text-espresso-muted leading-relaxed font-light mb-4">
                        {item.subtext}
                      </p>
                    </>
                  )}
                </div>

                {/* Bottom handwritten detail */}
                <div className="pt-3 border-t border-dashed border-[#EFE8DC] flex items-center justify-between">
                  <span className="font-handwritten text-lg text-blush-deep">
                    snapshot in time ♡
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-espresso-soft">
                    2026
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small editorial tip */}
        <p className="text-center font-handwritten text-lg text-espresso-soft mt-10">
          ✦ click the little pencil on any card to update what you're currently into!
        </p>

      </div>
    </section>
  );
};

