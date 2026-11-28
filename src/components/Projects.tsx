import React from 'react';
import { ExternalLink, FolderGit2, Layers, Sparkles, Cpu, UserCheck, Wrench } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { portfolioData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const { featuredProjects } = portfolioData;

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 relative overflow-hidden bg-[#FAF6F0]/60 border-t border-b border-[#EFE8DC]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-blush-deep mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-bold mb-4">
            Projects
          </h2>
          <p className="text-espresso-light text-base leading-relaxed">
            Individual web and AI/ML applications built from scratch, deployed live, and documented end-to-end.
          </p>
        </div>

        {/* Project Cards */}
        <div className="space-y-12">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="relative bg-[#FFFDF9] border border-champagne-dark rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-md transition-shadow"
            >
              <WashiTape
                color={project.tapeColor}
                className={idx % 2 === 0 ? '-top-3 left-8 -rotate-3' : '-top-3 right-8 rotate-3'}
              />

              {/* Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 border-b border-[#EFE8DC]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-champagne-light text-espresso-soft border border-champagne-dark">
                      {project.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blush-light/70 text-blush-deep border border-blush/30">
                      {project.projectType}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso">
                    {project.title}
                  </h3>
                  <p className="text-espresso-light text-sm sm:text-base mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Live Demo & GitHub Links */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blush-deep text-white text-sm font-semibold hover:bg-blush-dark transition-colors shadow-xs"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-champagne-light text-espresso text-sm font-semibold border border-champagne-dark hover:bg-champagne transition-colors"
                  >
                    <FolderGit2 className="w-4 h-4 text-espresso-soft" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>

              {/* Body Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                {/* Left Column: Problem Statement + Solution & Architecture */}
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 font-serif text-lg font-bold text-espresso mb-2">
                      <Layers className="w-4 h-4 text-blush-deep" />
                      <span>Problem Statement</span>
                    </h4>
                    <p className="text-sm sm:text-[15px] text-espresso-light leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-serif text-lg font-bold text-espresso mb-2">
                      <Cpu className="w-4 h-4 text-sage-dark" />
                      <span>Solution &amp; Architecture</span>
                    </h4>
                    <p className="text-sm sm:text-[15px] text-espresso-light leading-relaxed mb-3">
                      {project.solutionOverview}
                    </p>
                    <ul className="space-y-2.5">
                      {project.architectureModules.map((mod) => (
                        <li
                          key={mod.name}
                          className="text-sm text-espresso-light bg-[#FAF7F2] border border-[#EFE8DC] rounded-xl px-3.5 py-2.5 leading-relaxed"
                        >
                          <span className="font-semibold text-espresso">{mod.name}:</span>{' '}
                          {mod.description}
                        </li>
                      ))}
                    </ul>
                    {project.architectureNote && (
                      <p className="text-sm text-espresso-light leading-relaxed mt-3">
                        {project.architectureNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Column: Tech Stack + Individual Contribution */}
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 font-serif text-lg font-bold text-espresso mb-3">
                      <Wrench className="w-4 h-4 text-lavender-dark" />
                      <span>Tech Stack</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.techStack.map((tech) => (
                        <div
                          key={tech.name}
                          className="bg-[#FAF7F2] border border-[#EFE8DC] rounded-xl p-3"
                        >
                          <div className="font-semibold text-xs sm:text-sm text-espresso mb-0.5">
                            {tech.name}
                          </div>
                          <div className="text-xs text-espresso-light leading-relaxed">
                            {tech.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-sage-light/30 border border-sage/30 rounded-2xl p-4 sm:p-5">
                    <h4 className="flex items-center gap-2 font-serif text-base font-bold text-espresso mb-1.5">
                      <UserCheck className="w-4 h-4 text-sage-dark" />
                      <span>Individual Contribution</span>
                    </h4>
                    <p className="text-sm text-espresso-light leading-relaxed">
                      {project.individualContribution}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
