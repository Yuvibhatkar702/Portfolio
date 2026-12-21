import React from 'react';

const DASHBOARD_URL = import.meta.env.VITE_DASHBOARD_URL || 'http://localhost:5174';

const Footer = () => {
  return (
    <footer className="border-t border-[#959593] bg-[#f7f7f2] px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45]">
          © {new Date().getFullYear()} YUVRAJ BHATKAR — ALL RIGHTS RESERVED
        </p>

        <a
          href={DASHBOARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Portfolio Dashboard"
          className="font-display text-lg tracking-wider text-[#0a0a0a] border border-black/30 px-2 py-0.5 leading-none hover:bg-[#0a0a0a] hover:text-[#f7f7f2] transition-colors"
        >
          YB
        </a>

        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45]">
          DESIGNED &amp; BUILT WITH INTENTION
        </p>
      </div>
    </footer>
  );
};

export default Footer;
