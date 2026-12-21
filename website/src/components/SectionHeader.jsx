import React from 'react';

const SectionHeader = ({ index, title }) => {
  return (
    <div className="w-full border-y border-black/20 hatch-bar reveal-bar">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#4a4a45] bg-[#f7f7f2] pr-4 py-0.5">
          {index} / {title}
        </span>
      </div>
    </div>
  );
};

export default SectionHeader;
