import React, { useState } from 'react';
import {
  Sparkles,
  Camera,
  Maximize2,
  X,
  Upload,
  Heart,
  Calendar,
  Tag
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData, GalleryPhoto } from '../data/portfolioData';

export const PhotoGallery: React.FC = () => {
  const { gallery } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const categories = [
    { id: 'all', label: 'All Moods' },
    { id: 'books', label: 'Books & Quiet' },
    { id: 'dance', label: 'Dance & Flow' },
    { id: 'travel', label: 'Travel Memories' },
    { id: 'creative', label: 'Creative Life' },
    { id: 'everyday', label: 'Everyday Little Things' },
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? gallery
    : gallery.filter((p) => p.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/70 border-t border-b border-[#EFE8DC]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 07 · Pinterest Moodboard</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            Little moments, big memories.
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3">
            “A visual diary of aesthetics, thoughts, and quiet joys.”
          </p>
          <div className="w-16 h-0.5 bg-blush-dark/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-espresso text-ivory-100 shadow-xs'
                  : 'bg-[#FFFDF9] text-espresso-soft border border-[#E8DDCC] hover:bg-ivory-200 hover:text-espresso'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Scrapboard Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-start">
          {filteredPhotos.map((photo, index) => {
            return (
              <div
                key={photo.id}
                onClick={() => setActivePhoto(photo)}
                className={`relative group cursor-pointer transition-all duration-300 ${photo.rotation} hover:rotate-0 hover:z-20`}
              >
                {/* Washi Tape on Polaroid */}
                <WashiTape
                  color={photo.tapeColor}
                  angle={index % 2 === 0 ? -4 : 3}
                  className={`-top-3 ${
                    photo.tapePosition === 'left'
                      ? 'left-6'
                      : photo.tapePosition === 'right'
                      ? 'right-6'
                      : 'left-1/2 -translate-x-1/2'
                  }`}
                  width="w-24"
                />

                {/* Polaroid Frame */}
                <div className="polaroid-frame rounded-sm bg-white">
                  
                  {/* Photo Container */}
                  <div
                    className={`relative w-full overflow-hidden bg-ivory-200 rounded-xs border border-[#EFE8DC] ${
                      photo.aspect === 'tall'
                        ? 'aspect-[3/4]'
                        : photo.aspect === 'wide'
                        ? 'aspect-[4/3]'
                        : 'aspect-square'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="p-2.5 rounded-full bg-white/90 text-espresso shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-espresso/60 text-ivory-100 text-[9px] font-mono tracking-wider uppercase">
                      {photo.date}
                    </div>
                  </div>

                  {/* Handwritten Polaroid Caption */}
                  <div className="pt-4 text-center">
                    <p className="font-handwritten text-xl text-espresso leading-snug">
                      {photo.caption}
                    </p>
                    <p className="text-[10px] font-mono tracking-widest uppercase text-espresso-soft mt-1">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Helper Notice */}
        <div className="mt-16 text-center max-w-lg mx-auto bg-ivory-100/80 border border-dashed border-[#DFD5C6] p-4 rounded-2xl">
          <p className="font-handwritten text-lg text-espresso-light">
            ✦ curated moodboard placeholders · easily update with your personal memories in <code className="font-mono text-xs text-blush-deep bg-white px-1.5 py-0.5 rounded">portfolioData.ts</code>
          </p>
        </div>

        {/* Lightbox Modal */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-champagne-dark"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-ivory-200 text-espresso-soft hover:text-espresso transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <WashiTape color={activePhoto.tapeColor} angle={-2} className="-top-3 left-10" width="w-28" />

              <div className="w-full max-h-[60vh] rounded-xl overflow-hidden mb-4 border border-ivory-300">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain bg-ivory-100"
                />
              </div>

              <div className="text-center pt-2">
                <p className="font-handwritten text-2xl text-espresso mb-1">
                  “{activePhoto.caption}”
                </p>
                <p className="text-xs font-mono uppercase tracking-widest text-espresso-soft">
                  {activePhoto.title} · {activePhoto.date}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE8DC] flex items-center justify-between text-xs text-espresso-soft">
                <span className="flex items-center gap-1.5 font-mono">
                  <Tag className="w-3.5 h-3.5 text-blush-dark" />
                  Category: {activePhoto.category}
                </span>
                <span className="font-handwritten text-base text-blush-deep">
                  Gargi’s digital scrapbook ♡
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

