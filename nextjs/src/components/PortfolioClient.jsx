'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import SectionHeader from './SectionHeader';

const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_URL || 'http://localhost:3001';

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'CAPABILITIES', href: '#capabilities' },
  { label: 'WORK', href: '#work' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

export default function PortfolioClient({ initialData }) {
  const [data] = useState(initialData);
  const { profile, stats, capabilities, projects, experiences, education, achievement } = data;

  const [menuOpen, setMenuOpen] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState('01');

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setShowLocation((prev) => !prev), 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: 0 });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const revealEls = document.querySelectorAll('.reveal, .reveal-scale, .reveal-bar');
    revealEls.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus({ type: 'success', text: 'Message sent successfully.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text: json.message || 'Could not send message. Please email directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: `Could not reach server. Please email ${profile.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Fixed Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-4 bg-gradient-to-b from-[#f7f7f2] via-[#f7f7f2]/85 to-transparent">
        <a href="#top" aria-label="Home" className="group flex items-center gap-2">
          <span className="font-display text-2xl tracking-wider text-[#0a0a0a] border border-[#1e1e1a] px-2 py-0.5 leading-none bg-[#f7f7f2] group-hover:bg-[#0a0a0a] group-hover:text-[#f7f7f2] transition-colors duration-200">
            {profile.monogram || 'YB'}
          </span>
        </a>

        <div className="hidden sm:flex items-center justify-center overflow-hidden h-5">
          <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#4a4a45]">
            {showLocation ? profile.location : profile.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          className="w-10 h-10 flex flex-col items-end justify-center gap-1.5 cursor-pointer group"
        >
          <span className="w-6 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-7" />
          <span className="w-4 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-7" />
          <span className="w-6 h-[1.5px] bg-[#0a0a0a] transition-all duration-200 group-hover:w-5" />
        </button>
      </nav>

      {/* Floating White Menu Card */}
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
                className="w-8 h-8 flex items-center justify-center text-[#0a0a0a] hover:text-[#ff9100] text-xl cursor-pointer"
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

      <main>
        {/* HERO */}
        <section
          id="top"
          className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 md:pb-14 bg-[#f7f7f2] overflow-hidden"
        >
          <div className="h-4" />

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-8 relative z-10">
            {/* Left: Editorial Headline + Bio + CTA */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#4a4a45] mb-4 animate-fade-up delay-300">
                {profile.eyebrow}
              </p>

              <h1 className="leading-[0.88] tracking-tight select-none animate-fade-up delay-300">
                <span className="block font-sketch text-[clamp(58px,9.5vw,122px)] text-[#0a0a0a]">
                  CRAFTING
                </span>
                <span className="block font-display text-[clamp(66px,11vw,144px)] text-[#ff9100] tracking-[0.02em]">
                  DIGITAL
                </span>
                <span className="block font-sketch text-[clamp(58px,9.5vw,122px)] text-[#0a0a0a]">
                  REALITY
                </span>
              </h1>

              <div className="w-full flex flex-col sm:flex-row items-center lg:items-end justify-between lg:justify-start mt-8 gap-6 sm:gap-8 animate-fade-up delay-800">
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

            {/* Right: Pencil Sketch Portrait blending into #f7f7f2 */}
            <div className="relative flex items-center justify-center lg:justify-end animate-fade-up delay-800 pointer-events-none select-none">
              <img
                src="/hero-sketch.jpg"
                alt={`${profile.name} sketch illustration`}
                className="w-[300px] sm:w-[360px] lg:w-[440px] h-auto object-contain mix-blend-multiply opacity-95 [mask-image:radial-gradient(ellipse_78%_86%_at_50%_52%,black_58%,transparent_100%)]"
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-6 animate-fade-up delay-1200 relative z-10">
            <a
              href="#about"
              className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#4a4a45] hover:text-[#0a0a0a] transition-colors"
            >
              SCROLL TO EXPLORE ↓
            </a>
            <span className="hidden md:inline-block w-2.5 h-2.5 rounded-full bg-[#0a0a0a]" />
          </div>
        </section>

        {/* 01 / ABOUT ME */}
        <section id="about" className="bg-[#f7f7f2] text-[#0a0a0a]">
          <SectionHeader index="01" title="ABOUT ME" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="flex flex-col justify-between h-full reveal">
                <blockquote className="font-sketch text-[clamp(28px,3.2vw,44px)] leading-[1.32] text-[#0a0a0a]">
                  {profile.aboutQuoteStart}{' '}
                  <span className="text-[#ff9100]">{profile.aboutQuoteHighlight1}</span>{' '}
                  {profile.aboutQuoteMiddle}{' '}
                  <span className="text-[#ff9100]">{profile.aboutQuoteHighlight2}</span>{' '}
                  {profile.aboutQuoteEnd}
                </blockquote>

                <div className="mt-10 pt-8 border-t border-black/30 grid grid-cols-3 gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={stat.id || stat.label}
                      className={`reveal-scale ${
                        idx === 1 ? 'reveal-delay-1' : idx === 2 ? 'reveal-delay-2' : ''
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

              <div className="flex flex-col justify-center space-y-5 reveal reveal-delay-1">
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

        {/* 02 / CAPABILITIES */}
        <section id="capabilities" className="bg-[#f7f7f2] text-[#0a0a0a]">
          <SectionHeader index="02" title="CAPABILITIES" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
              {capabilities.map((cap, idx) => (
                <div
                  key={cap.id || cap.index}
                  className={`relative pt-4 reveal ${
                    idx % 3 === 1 ? 'reveal-delay-1' : idx % 3 === 2 ? 'reveal-delay-2' : ''
                  }`}
                >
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

        {/* 03 / WORK */}
        <section id="work" className="bg-[#f7f7f2] text-[#0a0a0a]">
          <SectionHeader index="03" title="WORK" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
            <div className="border-t border-black/30">
              {projects.map((project) => {
                const isOpen = expandedIndex === project.index;
                return (
                  <div
                    key={project.id || project.index}
                    className="border-b border-black/30 transition-colors reveal"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isOpen ? null : project.index)}
                      aria-expanded={isOpen}
                      aria-controls={project.id}
                      className="w-full text-left grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 md:gap-10 py-7 md:py-9 px-1 md:px-4 cursor-pointer group md:hover:pl-8 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#4a4a45]">
                        {project.index}
                      </span>
                      <div>
                        <h3 className="font-display text-[clamp(1.5rem,6vw,2rem)] md:text-5xl [overflow-wrap:anywhere] tracking-wide text-[#0a0a0a] group-hover:text-[#ff9100] transition-colors leading-none">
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

                    <div id={project.id} hidden={!isOpen} className="pb-8 pt-1 pl-9 md:pl-16 pr-4 max-w-3xl animate-fade-up">
                        <p className="font-mono text-[12.5px] leading-[1.8] text-[#0a0a0a] mb-3">
                          {project.summary}
                        </p>
                        <ul className="space-y-1.5 mb-5">
                          {(project.highlights || []).map((item) => (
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
                              {project.live === 'https://career.bizonance.com/' ? 'OPEN SIGN-IN' : 'LIVE SITE'} ↗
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
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex justify-end">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-[0.22em] uppercase border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] px-7 py-3.5 transition-all duration-200"
              >
                MORE ON GITHUB →
              </a>
            </div>
          </div>
        </section>

        {/* 04 / EXPERIENCE */}
        <section id="experience" className="bg-[#f7f7f2] text-[#0a0a0a]">
          <SectionHeader index="04" title="EXPERIENCE" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
            <div className="divide-y divide-black/30">
              {experiences.map((exp) => (
                <div key={exp.id || exp.role} className="py-10 first:pt-2 reveal">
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

            <div className="mt-10 pt-12 border-t border-black/30 grid grid-cols-1 md:grid-cols-2 gap-12 reveal reveal-delay-1">
              <div>
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4a4a45] mb-6">
                  EDUCATION
                </p>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id || edu.degree} className="border-l border-black/30 pl-4">
                      <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[#4a4a45]">
                        {edu.period}
                      </span>
                      <h4 className="font-display text-2xl tracking-wide text-[#0a0a0a] mt-1">
                        {edu.degree}
                      </h4>
                      <p className="font-mono text-[11.5px] text-[#4a4a45]">
                        {edu.institution} ·{' '}
                        <span className="text-[#0a0a0a] font-medium">{edu.score}</span>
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
                {data.certifications?.length > 0 && (
                  <div className="mt-9">
                    <h3 className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4a4a45] mb-3">
                      Certifications
                    </h3>
                    <ul className="divide-y divide-black/20 border-y border-black/20">
                      {data.certifications.map(({ name, issuer, date }) => (
                        <li key={name} className="py-3">
                          <h4 className="font-display text-2xl tracking-wide leading-tight">{name}</h4>
                          <p className="mt-1 font-mono text-xs text-[#4a4a45]">{[issuer, date].filter(Boolean).join(' · ')}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="min-h-[65vh] bg-[#f7f7f2] text-[#0a0a0a] flex flex-col justify-center items-center px-6 md:px-12 py-24 md:py-32"
        >
          <div className="max-w-5xl mx-auto w-full text-center reveal">
            <h2 className="leading-[0.82] select-none">
              <span className="block font-sketch text-[clamp(56px,9.5vw,122px)] text-[#0a0a0a]">
                LET&apos;S
              </span>
              <span className="block font-display text-[clamp(66px,11vw,140px)] text-[#ff9100] tracking-[0.02em]">
                BUILD
              </span>
              <span className="block font-sketch text-[clamp(56px,9.5vw,122px)] text-[#0a0a0a]">
                TOGETHER
              </span>
            </h2>

            <p className="font-mono text-[12px] text-[#4a4a45] mt-8 mb-10">
              {profile.availabilityLine}
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <a
                href={`mailto:${profile.email}`}
                className="border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase px-7 md:px-9 py-4 transition-all duration-200"
              >
                {profile.email.toUpperCase()}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase px-7 md:px-9 py-4 transition-all duration-200"
              >
                GITHUB
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase px-7 md:px-9 py-4 transition-all duration-200"
              >
                LINKEDIN
              </a>
              <a
                href={profile.resumeUrl}
                download="Yuvraj_Bhatkar_Resume.pdf"
                className="border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase px-7 md:px-9 py-4 transition-all duration-200"
              >
                RESUME ↓
              </a>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-[#4a4a45] hover:text-[#0a0a0a] underline underline-offset-4 cursor-pointer"
              >
                {showForm ? 'HIDE MESSAGE FORM ×' : 'OR SEND A DIRECT MESSAGE →'}
              </button>
            </div>

            {showForm && (
              <form
                onSubmit={handleSubmit}
                className="max-w-lg mx-auto mt-8 text-left border border-[#1e1e1a] bg-[#f5f5f0] p-6 md:p-8 space-y-4 animate-fade-up"
              >
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] focus:outline-none focus:border-[#0a0a0a]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mb-1.5">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] focus:outline-none focus:border-[#0a0a0a]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project or role..."
                    className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] focus:outline-none focus:border-[#0a0a0a]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full border border-[#1e1e1a] bg-[#0a0a0a] text-[#f7f7f2] hover:bg-[#ff9100] hover:border-[#ff9100] hover:text-[#0a0a0a] font-mono text-[11px] tracking-[0.22em] uppercase py-3.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'SENDING...' : 'SEND MESSAGE →'}
                </button>
                {status.text && (
                  <p
                    className={`font-mono text-[11.5px] pt-1 ${
                      status.type === 'success' ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </form>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#959593] bg-[#f7f7f2] px-6 md:px-12 py-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45]">
              © {new Date().getFullYear()} {profile.name} — ALL RIGHTS RESERVED
            </p>
            <a
              href={DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Portfolio Dashboard"
              className="font-display text-lg tracking-wider text-[#0a0a0a] border border-black/30 px-2 py-0.5 leading-none hover:bg-[#0a0a0a] hover:text-[#f7f7f2] transition-colors"
            >
              {profile.monogram || 'YB'}
            </a>
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45]">
              DESIGNED &amp; BUILT WITH INTENTION
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
