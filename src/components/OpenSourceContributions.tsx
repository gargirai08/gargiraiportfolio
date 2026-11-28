import React, { useState } from 'react';
import {
  Sparkles,
  GitPullRequest,
  GitFork,
  ExternalLink,
  CheckCircle2,
  FileCode2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Wrench,
  BookOpen,
  FolderGit2
} from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const OpenSourceContributions: React.FC = () => {
  const { openSource } = portfolioData;
  const { repository, contributions, technologiesApplied } = openSource;

  // Default all cards to expanded so every technical detail is immediately visible for review,
  // while still letting visitors collapse individual cards or toggle all.
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(contributions.map((item) => [item.id, true]))
  );

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = contributions.every((item) => expandedIds[item.id]);

  const toggleAll = () => {
    const nextState = !allExpanded;
    setExpandedIds(Object.fromEntries(contributions.map((item) => [item.id, nextState])));
  };

  return (
    <section
      id="open-source"
      className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/70 border-t border-b border-[#EFE8DC]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-sage-dark mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open-Source Contributions · S&AI Track</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-espresso tracking-tight">
            {openSource.heading}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-espresso-light mt-3">
            “{openSource.subheading}”
          </p>
          <div className="w-16 h-0.5 bg-sage/50 mx-auto mt-4 rounded-full" />
        </div>

        {/* Prominent Repository Overview Card */}
        <div className="max-w-5xl mx-auto mb-14 relative">
          <WashiTape color="sage" angle={-1.5} className="-top-3 left-12" width="w-32" />
          <WashiTape color="pink" angle={2} className="-bottom-3 right-12" width="w-28" />

          <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 shadow-scrapbook border border-[#EBE2D3] paper-texture">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#EFE8DC]">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-sage-light text-sage-dark flex items-center justify-center border border-sage/30 shrink-0 shadow-2xs">
                  <FolderGit2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-espresso-soft block">
                    {repository.organisation} · {repository.track}
                  </span>
                  <a
                    href={repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-serif text-2xl sm:text-3xl font-medium text-espresso hover:text-blush-deep transition-colors group"
                  >
                    <span>{repository.name}</span>
                    <ExternalLink className="w-5 h-5 text-espresso-soft group-hover:text-blush-deep transition-colors" />
                  </a>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-espresso-muted">
                    <a
                      href={repository.forkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-blush-deep transition-colors underline decoration-champagne-dark underline-offset-4"
                    >
                      <GitFork className="w-3.5 h-3.5 text-sage-dark" />
                      <span>Personal Fork: {repository.forkName}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Highlighted Stats */}
              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
                <div className="px-4 py-2.5 rounded-2xl bg-sage-light/70 border border-sage/30 text-center">
                  <span className="block font-serif text-2xl font-semibold text-sage-dark leading-none">
                    {repository.totalTasksCompleted}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-muted">
                    Tasks Completed
                  </span>
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-blush-light/80 border border-blush/30 text-center">
                  <span className="block font-serif text-2xl font-semibold text-blush-deep leading-none">
                    {repository.pullRequestsSubmitted}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-espresso-muted">
                    Pull Requests Submitted
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-espresso-light leading-relaxed font-light pt-6">
              {repository.summary}
            </p>
          </div>
        </div>

        {/* Pull Request Contributions Header + Expand/Collapse Control */}
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 mb-8 pb-3 border-b border-[#EFE8DC]">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-espresso">
              Pull Request Contributions ({contributions.length})
            </h3>
            <p className="font-handwritten text-lg text-blush-deep mt-0.5">
              tasks R08-T031 to R08-T040 · verified on GitHub ✦
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF9] hover:bg-blush-light/60 text-espresso-muted hover:text-blush-deep border border-[#EBE2D3] text-xs font-mono transition-colors shadow-2xs"
          >
            {allExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Collapse All Details</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Expand All Details</span>
              </>
            )}
          </button>
        </div>

        {/* 10 Individual Contribution Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-7 mb-16">
          {contributions.map((item) => {
            const isExpanded = !!expandedIds[item.id];

            return (
              <article
                key={item.id}
                className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#EBE2D3] shadow-scrapbook hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between paper-texture"
              >
                <WashiTape
                  color={item.tapeColor}
                  angle={item.tapeColor === 'pink' || item.tapeColor === 'lavender' ? -2 : 2}
                  className="-top-3 left-8"
                  width="w-24"
                />

                <div>
                  {/* Card Top Meta: Task ID + PR & Issue Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-ivory-100 text-espresso border border-champagne-dark font-semibold">
                      {item.taskId}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={item.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-sage-light text-sage-dark border border-sage/30 hover:bg-sage/20 transition-colors"
                      >
                        <GitPullRequest className="w-3 h-3" />
                        <span>PR {item.prNumber}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>

                      <a
                        href={item.issueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-blush-light/70 text-blush-deep border border-blush/30 hover:bg-blush-light transition-colors"
                      >
                        <CircleDot className="w-3 h-3" />
                        <span>Issue {item.issueNumber}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>

                  {/* Exercise Name & Direct PR Link */}
                  <h4 className="font-serif text-xl sm:text-2xl font-medium text-espresso mb-1">
                    {item.exerciseName}
                  </h4>

                  <div className="mb-4">
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-blush-deep hover:text-espresso transition-colors underline decoration-blush-dark/40 underline-offset-4"
                    >
                      <span>Pull Request: {item.prTitle}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Expandable Technical Details */}
                  {isExpanded && (
                    <div className="space-y-4 pt-3 border-t border-dashed border-[#EFE8DC]">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-sage-dark font-bold mb-2">
                          <FileCode2 className="w-3.5 h-3.5" />
                          <span>Code Modifications</span>
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-espresso-light leading-relaxed font-light">
                          {item.codeModifications.map((mod, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark shrink-0 mt-1" />
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 rounded-xl bg-ivory-100/80 border border-ivory-300">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-blush-deep font-bold mb-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Technical Rationale</span>
                        </div>
                        <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed font-light">
                          {item.technicalRationale}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Toggle Button */}
                <div className="pt-4 mt-4 border-t border-[#F5EFE6] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-espresso-soft hover:text-blush-deep transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>Hide technical details</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>View code modifications & rationale</span>
                      </>
                    )}
                  </button>

                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-medium text-espresso hover:text-blush-deep transition-colors"
                  >
                    <span>Open PR</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Technologies & Concepts Applied */}
        <div className="max-w-5xl mx-auto relative">
          <WashiTape color="lavender" angle={-1} className="-top-3 right-12" width="w-28" />

          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#EBE2D3] shadow-scrapbook paper-texture">
            <div className="flex items-center gap-2 mb-5">
              <Wrench className="w-4 h-4 text-blush-deep" />
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-espresso">
                Technologies & Concepts Applied
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologiesApplied.map((tech) => (
                <div
                  key={tech.category}
                  className="p-4 rounded-xl bg-ivory-100/80 border border-ivory-300"
                >
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-sage-dark mb-1.5">
                    {tech.category}
                  </h4>
                  <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed font-light">
                    {tech.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
