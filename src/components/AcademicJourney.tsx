import React, { useState } from 'react';
import {
  Sparkles,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Clock,
  PlusCircle,
  X,
  BookOpen,
  Award,
  Terminal,
  Code,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData, TimelineMilestone } from '../data/portfolioData';

export const AcademicJourney: React.FC = () => {
  const { academic } = portfolioData;
  const [milestones, setMilestones] = useState<TimelineMilestone[]>(academic.timeline);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Upcoming Milestone');

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newMilestone: TimelineMilestone = {
      id: `custom-${Date.now()}`,
      period: `Milestone 0${milestones.length + 1}`,
      title: newTitle,
      description: newDesc || 'Continuing to push boundaries, learn deeply, and grow as a computer science engineer.',
      status: 'upcoming',
      category: newCategory,
      tags: ['Future Goal', 'Continuous Learning']
    };

    setMilestones([...milestones, newMilestone]);
    setNewTitle('');
    setNewDesc('');
    setIsAddModalOpen(false);
  };

  return (
    <section id="journey" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/70 border-t border-b border-[#EFE8DC]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter 03 · Education & Achievements</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {academic.heading}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3 max-w-xl mx-auto">
            “{academic.introduction}”
          </p>
          <div className="w-16 h-0.5 bg-blush-dark/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Academic Profile Card */}
        <div className="max-w-4xl mx-auto mb-16 relative">
          <WashiTape color="kraft" angle={-1} className="-top-3 left-1/2 -translate-x-1/2" width="w-36" />
          
          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-10 shadow-scrapbook border border-[#EBE2D3] paper-texture">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#EFE8DC]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blush-light flex items-center justify-center text-blush-deep shadow-2xs border border-blush/30">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-espresso-soft block">
                    {academic.profile.degree}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-espresso">
                    {academic.profile.institution}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs text-espresso-muted mt-1">
                    <MapPin className="w-3.5 h-3.5 text-blush-deep" />
                    {academic.profile.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage-light text-sage-dark border border-sage/30 text-xs font-semibold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-sage-dark animate-pulse" />
                  {academic.profile.status}
                </span>
              </div>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
              <div className="p-4 rounded-xl bg-ivory-100/80 border border-ivory-300">
                <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-soft block mb-1">
                  Course
                </span>
                <p className="font-serif text-lg font-medium text-espresso">
                  {academic.profile.course}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ivory-100/80 border border-ivory-300">
                <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-soft block mb-1">
                  Specialisation
                </span>
                <p className="font-serif text-lg font-medium text-espresso">
                  {academic.profile.specialisation}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ivory-100/80 border border-ivory-300">
                <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-soft block mb-1">
                  Current Stage
                </span>
                <p className="font-serif text-lg font-medium text-espresso">
                  {academic.profile.stage}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ivory-100/80 border border-ivory-300">
                <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-soft block mb-1">
                  Expected Graduation
                </span>
                <p className="font-serif text-lg font-medium text-espresso">
                  {academic.profile.expectedGraduation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Extracurricular Activities */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#EFE8DC]">
            <div>
              <h3 className="font-serif text-2xl font-normal text-espresso">
                Achievements & Extracurricular Activities
              </h3>
              <p className="font-handwritten text-lg text-blush-deep mt-0.5">
                hackathons, teamwork & campus initiatives ✦
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-espresso-soft">
              <Award className="w-4 h-4 text-blush-deep" />
              <span>Verified Highlights</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {academic.achievements.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#EBE2D3] shadow-scrapbook hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative flex flex-col justify-between paper-texture"
              >
                <WashiTape
                  color={item.tapeColor}
                  angle={item.tapeColor === 'pink' ? -2 : 2}
                  className="-top-3 left-8"
                  width="w-24"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blush-light/80 text-blush-deep font-semibold border border-blush/30">
                      {item.badge}
                    </span>
                    {item.date && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-espresso-soft">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif text-xl font-medium text-espresso mb-1.5">
                    {item.title}
                  </h4>

                  <p className="text-xs font-mono text-sage-dark font-semibold mb-3">
                    Role: {item.role}
                  </p>

                  <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed font-light mb-4">
                    {item.description}
                  </p>
                </div>

                {item.linkUrl && item.linkLabel && (
                  <div className="pt-3 border-t border-dashed border-[#EFE8DC]">
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-blush-deep hover:text-espresso transition-colors group"
                    >
                      <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      <span className="underline decoration-blush-dark/50 underline-offset-4">
                        {item.linkLabel}
                      </span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Subsection: My Learning Journey */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-10 pb-3 border-b border-[#EFE8DC]">
            <div>
              <h3 className="font-serif text-2xl font-normal text-espresso">
                My Learning Journey
              </h3>
              <p className="font-handwritten text-lg text-blush-deep mt-0.5">
                step by step, concept by concept ♡
              </p>
            </div>

            {/* Action button to add a new milestone */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ivory-100 hover:bg-blush-light text-espresso-muted hover:text-blush-deep border border-ivory-300 text-xs font-medium transition-all shadow-2xs hover:scale-105 active:scale-95"
              title="Add a new milestone"
            >
              <PlusCircle className="w-3.5 h-3.5 text-blush-dark" />
              <span>Add Milestone</span>
            </button>
          </div>

          {/* Timeline Vertical Track */}
          <div className="relative pl-6 sm:pl-8 border-l-2 border-dashed border-[#DFD5C6] space-y-10">
            {milestones.map((item, index) => {
              const isCompleted = item.status === 'completed';
              const isInProgress = item.status === 'in-progress';

              return (
                <div key={item.id} className="relative group">
                  {/* Timeline Node Icon */}
                  <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex items-center justify-center">
                    {isCompleted ? (
                      <div className="w-8 h-8 rounded-full bg-sage-light text-sage-dark border-2 border-sage flex items-center justify-center shadow-xs">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    ) : isInProgress ? (
                      <div className="w-8 h-8 rounded-full bg-blush-light text-blush-deep border-2 border-blush flex items-center justify-center shadow-xs animate-pulse">
                        <Clock className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-ivory-200 text-espresso-soft border-2 border-champagne flex items-center justify-center shadow-xs">
                        <Sparkles className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  {/* Timeline Card */}
                  <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#EBE2D3] shadow-xs group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono tracking-wider text-espresso-soft uppercase">
                        {item.period} · {item.category}
                      </span>
                      <span
                        className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${
                          isCompleted
                            ? 'bg-sage-light text-sage-dark'
                            : isInProgress
                            ? 'bg-blush-light text-blush-deep'
                            : 'bg-ivory-200 text-espresso-muted'
                        }`}
                      >
                        {item.status === 'completed'
                          ? 'Accomplished'
                          : item.status === 'in-progress'
                          ? 'In Focus Now'
                          : 'Future Goal'}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl sm:text-2xl font-normal text-espresso mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed font-light">
                      {item.description}
                    </p>

                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#F5EFE6]">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-ivory-100 text-espresso-soft border border-ivory-300"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal: Add Future Milestone */}
        {isAddModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/50 backdrop-blur-xs animate-in fade-in"
            onClick={() => setIsAddModalOpen(false)}
          >
            <div
              className="bg-[#FFFDF9] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-champagne-dark relative paper-texture"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-ivory-200 text-espresso-soft transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <WashiTape color="sage" angle={-2} className="-top-3 left-10" width="w-24" />

              <h3 className="font-serif text-2xl text-espresso mb-1 mt-2">
                Add Future Milestone
              </h3>
              <p className="text-xs text-espresso-soft mb-5 font-handwritten text-base">
                record your upcoming academic or coding achievements ♡
              </p>

              <form onSubmit={handleAddMilestone} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-muted mb-1 font-mono">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Built my first machine learning classifier"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-champagne-dark bg-ivory-100 text-sm focus:outline-none focus:border-blush-dark transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-muted mb-1 font-mono">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Machine Learning, Web Dev, Internship"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-champagne-dark bg-ivory-100 text-sm focus:outline-none focus:border-blush-dark transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-muted mb-1 font-mono">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe what you learned, created, or achieved..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-champagne-dark bg-ivory-100 text-sm focus:outline-none focus:border-blush-dark transition-colors"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-full text-xs uppercase tracking-wider text-espresso-soft hover:bg-ivory-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-espresso text-ivory-100 text-xs uppercase tracking-wider font-medium hover:bg-blush-deep transition-colors"
                  >
                    Save Milestone
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

