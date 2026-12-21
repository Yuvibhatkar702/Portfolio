import React, { useState } from 'react';
import axios from 'axios';
import { addContactMessage } from '../data/portfolioStore';
import { usePortfolioData } from '../data/usePortfolioData';

const Contact = () => {
  const { data } = usePortfolioData();
  const { profile } = data;
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    // Always record in local Dashboard inbox immediately
    addContactMessage(formData);

    try {
      await axios.post('https://yuvistack.onrender.com/api/contact', formData);
      setStatus({ type: 'success', text: 'Message sent successfully.' });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'success',
        text: 'Message saved to your Dashboard inbox. (Live email server unreachable.)',
      });
      setFormData({ name: '', email: '', message: '' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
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

        {/* Optional Inline Quick Message Drawer */}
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
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mb-1.5">
                YOUR EMAIL
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#4a4a45] mb-1.5">
                MESSAGE
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Tell me about your project or role..."
                className="w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a]"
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
  );
};

export default Contact;
