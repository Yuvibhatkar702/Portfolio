import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import { usePortfolioData } from '../data/usePortfolioData';

const Projects = () => {
  const { data } = usePortfolioData();
  const projects = data.projects || [];
  const [expandedIndex, setExpandedIndex] = useState('01');

  const toggleProject = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="work" className="bg-[#f7f7f2] text-[#0a0a0a]">
      <SectionHeader index="03" title="WORK" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="border-t border-black/30">
          {projects.map((project) => {
            const isOpen = expandedIndex === project.index;

            return (
              <div
                key={project.index}
                className="border-b border-black/30 transition-colors reveal"
              >
                <button
                  type="button"
                  onClick={() => toggleProject(project.index)}
                  aria-expanded={isOpen}
                  className="w-full text-left grid grid-cols-[auto_1fr_auto] items-center gap-5 md:gap-10 py-7 md:py-9 px-1 md:px-4 cursor-pointer group hover:pl-4 md:hover:pl-8 transition-all duration-200 focus:outline-none"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#4a4a45]">
                    {project.index}
                  </span>

                  <div>
                    <h3 className="font-display text-3xl md:text-5xl tracking-wide text-[#0a0a0a] group-hover:text-[#ff9100] transition-colors leading-none">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11.5px] text-[#4a4a45] mt-2">
                      {project.stack}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 md:gap-5">
                    <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45]">
                      {project.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-lg text-[#0a0a0a] group-hover:text-[#ff9100] transition-transform duration-200 ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                    >
                      ↗
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-8 pt-1 pl-9 md:pl-16 pr-4 max-w-3xl animate-fade-up">
                    <p className="font-mono text-[12.5px] leading-[1.8] text-[#0a0a0a] mb-3">
                      {project.summary}
                    </p>
                    <ul className="space-y-1.5 mb-5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="font-mono text-[11.5px] leading-[1.7] text-[#4a4a45] flex items-start gap-2.5"
                        >
                          <span className="text-[#ff9100] mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10.5px] tracking-[0.2em] uppercase border border-[#1e1e1a] bg-[#0a0a0a] text-[#f7f7f2] hover:bg-[#ff9100] hover:border-[#ff9100] hover:text-[#0a0a0a] px-4 py-2 transition-colors"
                        >
                          LIVE SITE ↗
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10.5px] tracking-[0.2em] uppercase border border-[#1e1e1a] bg-[#f7f7f2] text-[#0a0a0a] hover:bg-[#1e1e1a] hover:text-[#f7f7f2] px-4 py-2 transition-colors"
                        >
                          GITHUB ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <a
            href="https://github.com/Yuvibhatkar702"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.22em] uppercase border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] px-7 py-3.5 transition-all duration-200"
          >
            MORE ON GITHUB →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
