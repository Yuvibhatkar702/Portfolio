import React from 'react';
import SectionHeader from './SectionHeader';
import { usePortfolioData } from '../data/usePortfolioData';

const Capabilities = () => {
  const { data } = usePortfolioData();
  const capabilities = data.capabilities || [];

  return (
    <section id="capabilities" className="bg-[#f7f7f2] text-[#0a0a0a]">
      <SectionHeader index="02" title="CAPABILITIES" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
          {capabilities.map((cap, idx) => (
            <div
              key={cap.index}
              className={`relative pt-4 reveal ${
                idx % 3 === 1
                  ? 'reveal-delay-1'
                  : idx % 3 === 2
                  ? 'reveal-delay-2'
                  : ''
              }`}
            >
              {/* Oversized Faint Watermark Index */}
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 font-display text-7xl md:text-8xl leading-none text-black/[0.06] select-none pointer-events-none"
              >
                {cap.index}
              </span>

              <h3 className="font-display text-3xl md:text-4xl tracking-wide text-[#0a0a0a] mb-3 relative z-10">
                {cap.title}
              </h3>

              <p className="font-mono text-[12px] leading-[1.75] text-[#4a4a45] mb-6 max-w-sm relative z-10">
                {cap.description}
              </p>

              <div className="flex flex-wrap gap-2 relative z-10">
                {cap.pills.map((pill) => (
                  <span
                    key={pill}
                    className="font-mono text-[10px] tracking-[0.16em] uppercase border border-black/30 px-2.5 py-1 text-[#0a0a0a] bg-[#f7f7f2] hover:border-[#0a0a0a] hover:bg-[#f5f5f0] transition-colors"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
