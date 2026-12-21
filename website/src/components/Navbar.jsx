import React, { useEffect, useState } from 'react';
import { usePortfolioData } from '../data/usePortfolioData';

const DASHBOARD_URL = import.meta.env.VITE_DASHBOARD_URL || 'http://localhost:5174';

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'CAPABILITIES', href: '#capabilities' },
  { label: 'WORK', href: '#work' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar = () => {
  const { data } = usePortfolioData();
  const { profile } = data;
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLocation, setShowLocation] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLocation((prev) => !prev);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-4 bg-gradient-to-b from-[#f7f7f2] via-[#f7f7f2]/85 to-transparent">
        {/* Left Monogram Logo */}
        <a
          href="#top"
          aria-label="Yuvraj Bhatkar Home"
          className="group flex items-center gap-2 focus:outline-none"
        >
          <span className="font-display text-2xl tracking-wider text-[#0a0a0a] border border-[#1e1e1a] px-2 py-0.5 leading-none bg-[#f7f7f2] group-hover:bg-[#0a0a0a] group-hover:text-[#f7f7f2] transition-colors duration-200">
            {profile.monogram || 'YB'}
          </span>
        </a>

        {/* Center Swapping Monospace Label */}
        <div className="hidden sm:flex items-center justify-center overflow-hidden h-5">
          <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#4a4a45] transition-opacity duration-300">
            {showLocation ? profile.location : profile.name}
          </span>
        </div>

        {/* Right Minimalist Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="w-10 h-10 flex flex-col items-end justify-center gap-1.5 cursor-pointer group focus:outline-none"
        >
          <span className="w-6 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-7" />
          <span className="w-4 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-7" />
          <span className="w-6 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-5" />
        </button>
      </nav>

      {/* Backdrop + Floating White Menu Card */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/20 backdrop-blur-[2px] flex justify-end items-start p-4 md:p-6"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-[280px] bg-white rounded-md shadow-xl border border-black/10 p-6 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-black/10">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#4a4a45]">
                NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-8 h-8 flex items-center justify-center text-[#0a0a0a] hover:text-[#ff9100] text-xl leading-none cursor-pointer transition-colors"
              >
                ×
              </button>
            </div>

            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-mono text-[12px] tracking-[0.25em] uppercase text-[#0a0a0a] hover:text-[#ff9100] hover:pl-2 py-1.5 transition-all duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 mt-2 border-t border-black/10">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="block font-mono text-[11px] tracking-[0.25em] uppercase text-[#ff9100] hover:text-[#0a0a0a] hover:pl-2 py-1.5 transition-all duration-200"
                >
                  DASHBOARD ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
