import React from 'react';
import SectionHeader from './SectionHeader';
import profileImg from '../assets/profile-cutout.jpg';
import { usePortfolioData } from '../data/usePortfolioData';

const About = () => {
  const { data } = usePortfolioData();
  const { profile, stats } = data;

  return (
    <section id="about" className="bg-[#f7f7f2] text-[#0a0a0a]">
      <SectionHeader index="01" title="ABOUT ME" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-center">
          {/* Column 1: Handwritten Quote + Stats */}
          <div className="flex flex-col justify-between h-full reveal">
            <blockquote className="font-sketch text-[clamp(28px,3.2vw,42px)] leading-[1.32] text-[#0a0a0a]">
              {profile.aboutQuoteStart}{' '}
              <span className="text-[#ff9100]">{profile.aboutQuoteHighlight1}</span>{' '}
              {profile.aboutQuoteMiddle}{' '}
              <span className="text-[#ff9100]">{profile.aboutQuoteHighlight2}</span>{' '}
              {profile.aboutQuoteEnd}
            </blockquote>

            <div className="mt-10 pt-8 border-t border-black/30 grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`reveal-scale ${
                    idx === 1
                      ? 'reveal-delay-1'
                      : idx === 2
                      ? 'reveal-delay-2'
                      : ''
                  }`}
                >
                  <div className="font-sketch text-[clamp(36px,4vw,52px)] text-[#0a0a0a] leading-none">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mt-2.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Portrait */}
          <div className="relative flex items-center justify-center reveal reveal-delay-1">
            <span
              aria-hidden="true"
              className="absolute font-display text-[140px] md:text-[180px] text-black/[0.04] select-none pointer-events-none leading-none"
            >
              YB
            </span>
            <div className="relative w-64 h-80 md:w-72 md:h-96 overflow-hidden border border-black/20 bg-[#f5f5f0]">
              <img
                src={profileImg}
                alt="Yuvraj Bhatkar"
                onError={(e) => {
                  e.currentTarget.src = '/profile.jpg';
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Column 3: Bio Paragraphs + Stack Line */}
          <div className="flex flex-col justify-center space-y-5 reveal reveal-delay-2">
            <p className="font-mono text-[12.5px] leading-[1.85] text-[#4a4a45]">
              {profile.aboutPara1}
            </p>
            <p className="font-mono text-[12.5px] leading-[1.85] text-[#4a4a45]">
              {profile.aboutPara2}
            </p>
            <div className="pt-3 border-t border-black/20 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#0a0a0a] leading-relaxed">
              {profile.stackLine}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
