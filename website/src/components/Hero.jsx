import React from 'react';
import { usePortfolioData } from '../data/usePortfolioData';

const Hero = () => {
  const { data } = usePortfolioData();
  const { profile } = data;

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 md:pb-14 bg-[#f7f7f2] overflow-hidden"
    >
      {/* Top spacer for balanced vertical centering */}
      <div className="h-6" />

      {/* Center Editorial Block */}
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center md:items-start md:text-left">
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#4a4a45] mb-4 animate-fade-up delay-300">
          {profile.eyebrow}
        </p>

        <h1 className="leading-[0.88] tracking-tight select-none animate-fade-up delay-300">
          <span className="block font-sketch text-[clamp(58px,10.5vw,122px)] text-[#0a0a0a]">
            CRAFTING
          </span>
          <span className="block font-display text-[clamp(66px,12vw,144px)] text-[#ff9100] tracking-[0.02em]">
            DIGITAL
          </span>
          <span className="block font-sketch text-[clamp(58px,10.5vw,122px)] text-[#0a0a0a]">
            REALITY
          </span>
        </h1>

        {/* Sub-row: Bio + CTA */}
        <div className="w-full flex flex-col md:flex-row items-center md:items-end justify-between mt-8 gap-8 animate-fade-up delay-800">
          <p className="font-mono text-[12px] md:text-[13px] leading-relaxed text-[#4a4a45] max-w-md">
            {profile.heroBio}
          </p>

          <a
            href="#work"
            className="inline-flex items-center gap-3 border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase px-8 py-4 transition-all duration-200 shrink-0"
          >
            VIEW MY WORK <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-8 animate-fade-up delay-1200">
        <a
          href="#about"
          className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#4a4a45] hover:text-[#0a0a0a] transition-colors"
        >
          SCROLL TO EXPLORE ↓
        </a>
        <span className="hidden md:inline-block w-2.5 h-2.5 rounded-full bg-[#0a0a0a]" />
      </div>
    </section>
  );
};

export default Hero;
