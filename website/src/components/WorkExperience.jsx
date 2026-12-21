import React from 'react';
import SectionHeader from './SectionHeader';
import { usePortfolioData } from '../data/usePortfolioData';

const WorkExperience = () => {
  const { data } = usePortfolioData();
  const experiences = data.experiences || [];
  const education = data.education || [];
  const achievement = data.achievement || {};

  return (
    <section id="experience" className="bg-[#f7f7f2] text-[#0a0a0a]">
      <SectionHeader index="04" title="EXPERIENCE" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Experience Timeline */}
        <div className="divide-y divide-black/30">
          {experiences.map((exp) => (
            <div key={exp.role} className="py-10 first:pt-2 reveal">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0a0a0a]" />
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#4a4a45]">
                  {exp.period}
                </span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl tracking-wide text-[#0a0a0a] leading-none">
                {exp.role}
              </h3>

              <p className="font-mono text-[12px] text-[#ff9100] mt-1.5 mb-4">
                {exp.company}
              </p>

              <p className="font-mono text-[12.5px] leading-[1.85] text-[#4a4a45] max-w-4xl">
                {exp.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Education & Achievement Sub-grid */}
        <div className="mt-10 pt-12 border-t border-black/30 grid grid-cols-1 md:grid-cols-2 gap-12 reveal reveal-delay-1">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4a4a45] mb-6">
              EDUCATION
            </p>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.degree} className="border-l border-black/30 pl-4">
                  <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[#4a4a45]">
                    {edu.period}
                  </span>
                  <h4 className="font-display text-2xl tracking-wide text-[#0a0a0a] mt-1">
                    {edu.degree}
                  </h4>
                  <p className="font-mono text-[11.5px] text-[#4a4a45]">
                    {edu.institution} ·{' '}
                    <span className="text-[#0a0a0a] font-medium">
                      {edu.score}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4a4a45] mb-6">
              ACHIEVEMENTS
            </p>
            <div className="border border-black/25 bg-[#f5f5f0] p-6">
              <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[#ff9100]">
                {achievement.badge}
              </span>
              <h4 className="font-display text-3xl tracking-wide text-[#0a0a0a] mt-2">
                {achievement.title}
              </h4>
              <p className="font-mono text-[12px] leading-[1.75] text-[#4a4a45] mt-2">
                {achievement.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
