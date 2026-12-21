import React, { useState } from 'react';

const inputCls =
  'w-full border border-black/30 bg-[#f7f7f2] px-3.5 py-2.5 font-mono text-[12px] text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors';
const labelCls =
  'block font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45] mb-1.5';
const primaryBtnCls =
  'border border-[#1e1e1a] bg-[#0a0a0a] text-[#f7f7f2] hover:bg-[#ff9100] hover:border-[#ff9100] hover:text-[#0a0a0a] font-mono text-[10.5px] tracking-[0.22em] uppercase px-5 py-2.5 transition-all duration-200 cursor-pointer';
const outlineBtnCls =
  'border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] text-[#0a0a0a] font-mono text-[10.5px] tracking-[0.22em] uppercase px-4 py-2.5 transition-all duration-200 cursor-pointer';
const dangerBtnCls =
  'border border-red-800/40 bg-[#f7f7f2] hover:bg-red-800 hover:text-[#f7f7f2] text-red-800 font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 transition-all duration-200 cursor-pointer';

/* ---------------- 01 / OVERVIEW ---------------- */
export const OverviewPanel = ({ data, onNavigate, onReset }) => {
  const unreadCount = (data.messages || []).filter((m) => !m.read).length;

  const metrics = [
    { value: String(data.projects.length).padStart(2, '0'), label: 'PROJECTS', tab: 'projects' },
    { value: String(data.capabilities.length).padStart(2, '0'), label: 'CAPABILITIES', tab: 'capabilities' },
    { value: String(data.experiences.length).padStart(2, '0'), label: 'EXPERIENCE', tab: 'experience' },
    { value: String(unreadCount).padStart(2, '0'), label: 'UNREAD MSGS', tab: 'messages', accent: unreadCount > 0 },
  ];

  return (
    <div className="space-y-12">
      {/* Stat Strip matching About section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/25 border border-black/25">
        {metrics.map((m) => (
          <button
            key={m.label}
            type="button"
            onClick={() => onNavigate(m.tab)}
            className="text-left bg-[#f7f7f2] hover:bg-[#f5f5f0] p-6 md:p-8 transition-colors cursor-pointer group"
          >
            <div
              className={`font-sketch text-[clamp(40px,4.5vw,58px)] leading-none ${
                m.accent ? 'text-[#ff9100]' : 'text-[#0a0a0a]'
              }`}
            >
              {m.value}
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-[#4a4a45]">
                {m.label}
              </span>
              <span className="font-mono text-xs text-[#4a4a45] group-hover:text-[#ff9100] transition-colors">
                →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Two-column editorial breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Messages */}
        <div className="lg:col-span-2 border border-black/25 bg-[#f7f7f2] p-6 md:p-8">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/20">
            <h3 className="font-display text-3xl tracking-wide leading-none">
              RECENT INQUIRIES
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('messages')}
              className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45] hover:text-[#ff9100] cursor-pointer"
            >
              VIEW ALL →
            </button>
          </div>

          {data.messages.length === 0 ? (
            <p className="font-mono text-[12px] text-[#4a4a45] py-6">
              No messages yet. Inquiries submitted via the Contact form will appear here.
            </p>
          ) : (
            <div className="divide-y divide-black/15">
              {data.messages.slice(0, 4).map((msg) => (
                <div key={msg.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          msg.read ? 'bg-black/25' : 'bg-[#ff9100]'
                        }`}
                      />
                      <span className="font-mono text-[12px] font-medium text-[#0a0a0a]">
                        {msg.name}
                      </span>
                      <span className="hidden sm:inline font-mono text-[10.5px] text-[#4a4a45]">
                        {msg.email}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#4a4a45]">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="font-mono text-[11.5px] text-[#4a4a45] mt-1.5 pl-4 line-clamp-1">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="border border-black/25 bg-[#f5f5f0] p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#4a4a45] mb-2">
              QUICK ACTIONS
            </p>
            <h3 className="font-display text-3xl tracking-wide leading-none mb-6">
              MANAGE CONTENT
            </h3>
            <div className="flex flex-col gap-3">
              <button type="button" onClick={() => onNavigate('projects')} className={primaryBtnCls}>
                + ADD / EDIT PROJECTS
              </button>
              <button type="button" onClick={() => onNavigate('experience')} className={outlineBtnCls}>
                UPDATE EXPERIENCE
              </button>
              <button type="button" onClick={() => onNavigate('profile')} className={outlineBtnCls}>
                EDIT PROFILE &amp; BIO
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-black/20">
            <p className="font-mono text-[10.5px] leading-relaxed text-[#4a4a45] mb-3">
              Changes save automatically in your browser and reflect live on the portfolio site.
            </p>
            <button type="button" onClick={onReset} className={dangerBtnCls}>
              RESET TO DEFAULTS
            </button>
          </div>
        </div>
      </div>

      {/* Live Project Snapshot */}
      <div className="border border-black/25 p-6 md:p-8">
        <div className="flex items-center justify-between pb-4 mb-2 border-b border-black/20">
          <h3 className="font-display text-3xl tracking-wide leading-none">
            PUBLISHED WORK
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#4a4a45] hover:text-[#ff9100] cursor-pointer"
          >
            MANAGE →
          </button>
        </div>
        <div className="divide-y divide-black/15">
          {data.projects.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3.5"
            >
              <span className="font-mono text-[11px] text-[#4a4a45]">{p.index}</span>
              <span className="font-display text-2xl tracking-wide leading-none text-[#0a0a0a]">
                {p.title}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase border border-black/25 px-2.5 py-1 text-[#4a4a45]">
                {p.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 02 / PROJECTS ---------------- */
export const ProjectsPanel = ({ data, updateData, notify }) => {
  const emptyForm = {
    title: '',
    category: 'FULL-STACK',
    stack: '',
    summary: '',
    highlightsText: '',
    github: '',
    live: '',
  };

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState('');

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (proj) => {
    setEditingId(proj.id);
    setForm({
      title: proj.title || '',
      category: proj.category || 'FULL-STACK',
      stack: proj.stack || '',
      summary: proj.summary || '',
      highlightsText: (proj.highlights || []).join('\n'),
      github: proj.github || '',
      live: proj.live || '',
    });
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const highlights = form.highlightsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const payload = {
      id: editingId || `proj-${Date.now()}`,
      title: form.title.trim().toUpperCase(),
      category: form.category.trim().toUpperCase() || 'FULL-STACK',
      stack: form.stack.trim(),
      summary: form.summary.trim(),
      highlights,
      github: form.github.trim(),
      live: form.live.trim(),
    };

    updateData((prev) => ({
      ...prev,
      projects: editingId
        ? prev.projects.map((p) => (p.id === editingId ? { ...p, ...payload } : p))
        : [...prev.projects, payload],
    }));

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    notify(editingId ? 'Project updated.' : 'Project added.');
  };

  const handleDelete = (id) => {
    updateData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    notify('Project deleted.');
  };

  const filtered = data.projects.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.stack.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="FILTER BY TITLE, STACK, OR CATEGORY..."
          className="border border-black/30 bg-[#f7f7f2] px-4 py-2.5 font-mono text-[11.5px] w-full sm:w-80 focus:outline-none focus:border-[#0a0a0a]"
        />
        <button type="button" onClick={openNew} className={primaryBtnCls}>
          + NEW PROJECT
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="border border-[#1e1e1a] bg-[#f5f5f0] p-6 md:p-8 space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-black/20">
            <h3 className="font-display text-3xl tracking-wide leading-none">
              {editingId ? 'EDIT PROJECT' : 'ADD PROJECT'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="font-mono text-lg leading-none hover:text-[#ff9100] cursor-pointer"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>PROJECT TITLE</label>
              <input
                required
                className={inputCls}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="DEVBRAIN — PRODUCTIVITY PLATFORM"
              />
            </div>
            <div>
              <label className={labelCls}>CATEGORY BADGE</label>
              <input
                className={inputCls}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="FULL-STACK / LIVE CLIENT / AI + RBAC"
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>TECH STACK</label>
            <input
              required
              className={inputCls}
              value={form.stack}
              onChange={(e) => setForm({ ...form, stack: e.target.value })}
              placeholder="React.js · Node.js · Express.js · MongoDB"
            />
          </div>

          <div>
            <label className={labelCls}>SUMMARY</label>
            <textarea
              required
              rows="2"
              className={inputCls}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Short description of the project..."
            />
          </div>

          <div>
            <label className={labelCls}>HIGHLIGHTS (ONE PER LINE)</label>
            <textarea
              rows="3"
              className={inputCls}
              value={form.highlightsText}
              onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
              placeholder="Built REST API with JWT authentication..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>GITHUB URL</label>
              <input
                className={inputCls}
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className={labelCls}>LIVE DEMO URL</label>
              <input
                className={inputCls}
                value={form.live}
                onChange={(e) => setForm({ ...form, live: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className={primaryBtnCls}>
              {editingId ? 'SAVE CHANGES' : 'CREATE PROJECT'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={outlineBtnCls}
            >
              CANCEL
            </button>
          </div>
        </form>
      )}

      <div className="border-t border-black/30">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="border-b border-black/30 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#f5f5f0]/70 px-2 transition-colors"
          >
            <div className="flex items-start gap-5">
              <span className="font-mono text-[11px] text-[#4a4a45] pt-1">
                {proj.index}
              </span>
              <div>
                <h4 className="font-display text-3xl tracking-wide leading-none text-[#0a0a0a]">
                  {proj.title}
                </h4>
                <p className="font-mono text-[11.5px] text-[#4a4a45] mt-1.5">
                  {proj.stack}
                </p>
                <span className="inline-block mt-2 font-mono text-[9.5px] tracking-[0.2em] uppercase border border-black/30 px-2 py-0.5 text-[#0a0a0a]">
                  {proj.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pl-9 md:pl-0 shrink-0">
              <button
                type="button"
                onClick={() => openEdit(proj)}
                className={outlineBtnCls}
              >
                EDIT
              </button>
              <button
                type="button"
                onClick={() => handleDelete(proj.id)}
                className={dangerBtnCls}
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="font-mono text-[12px] text-[#4a4a45] py-10 text-center">
            No matching projects found.
          </p>
        )}
      </div>
    </div>
  );
};

/* ---------------- 03 / EXPERIENCE & EDUCATION ---------------- */
export const ExperiencePanel = ({ data, updateData, notify }) => {
  const [expForm, setExpForm] = useState({
    id: null,
    period: '',
    role: '',
    company: '',
    summary: '',
  });
  const [showExpForm, setShowExpForm] = useState(false);

  const [eduForm, setEduForm] = useState({
    id: null,
    period: '',
    degree: '',
    institution: '',
    score: '',
  });
  const [showEduForm, setShowEduForm] = useState(false);

  const saveExp = (e) => {
    e.preventDefault();
    const payload = {
      id: expForm.id || `exp-${Date.now()}`,
      period: expForm.period.trim().toUpperCase(),
      role: expForm.role.trim().toUpperCase(),
      company: expForm.company.trim(),
      summary: expForm.summary.trim(),
    };
    updateData((prev) => ({
      ...prev,
      experiences: expForm.id
        ? prev.experiences.map((item) => (item.id === expForm.id ? payload : item))
        : [payload, ...prev.experiences],
    }));
    setShowExpForm(false);
    setExpForm({ id: null, period: '', role: '', company: '', summary: '' });
    notify(expForm.id ? 'Experience updated.' : 'Experience added.');
  };

  const saveEdu = (e) => {
    e.preventDefault();
    const payload = {
      id: eduForm.id || `edu-${Date.now()}`,
      period: eduForm.period.trim().toUpperCase(),
      degree: eduForm.degree.trim().toUpperCase(),
      institution: eduForm.institution.trim(),
      score: eduForm.score.trim(),
    };
    updateData((prev) => ({
      ...prev,
      education: eduForm.id
        ? prev.education.map((item) => (item.id === eduForm.id ? payload : item))
        : [payload, ...prev.education],
    }));
    setShowEduForm(false);
    setEduForm({ id: null, period: '', degree: '', institution: '', score: '' });
    notify(eduForm.id ? 'Education updated.' : 'Education added.');
  };

  return (
    <div className="space-y-12">
      {/* Work Experience */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-black/30 pb-3">
          <h3 className="font-display text-3xl tracking-wide leading-none">
            WORK EXPERIENCE
          </h3>
          <button
            type="button"
            onClick={() => {
              setExpForm({ id: null, period: '', role: '', company: '', summary: '' });
              setShowExpForm(true);
            }}
            className={primaryBtnCls}
          >
            + ADD ROLE
          </button>
        </div>

        {showExpForm && (
          <form onSubmit={saveExp} className="border border-[#1e1e1a] bg-[#f5f5f0] p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>PERIOD</label>
                <input
                  required
                  className={inputCls}
                  value={expForm.period}
                  onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                  placeholder="JUL 2026 — PRESENT"
                />
              </div>
              <div>
                <label className={labelCls}>ROLE</label>
                <input
                  required
                  className={inputCls}
                  value={expForm.role}
                  onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                  placeholder="SOFTWARE ENGINEER"
                />
              </div>
              <div>
                <label className={labelCls}>COMPANY</label>
                <input
                  required
                  className={inputCls}
                  value={expForm.company}
                  onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                  placeholder="Company Name"
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>SUMMARY</label>
              <textarea
                required
                rows="3"
                className={inputCls}
                value={expForm.summary}
                onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })}
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className={primaryBtnCls}>
                SAVE ROLE
              </button>
              <button type="button" onClick={() => setShowExpForm(false)} className={outlineBtnCls}>
                CANCEL
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-black/25">
          {data.experiences.map((exp) => (
            <div key={exp.id} className="py-6 flex flex-col md:flex-row justify-between gap-4">
              <div>
                <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#4a4a45]">
                  ● {exp.period}
                </span>
                <h4 className="font-display text-3xl tracking-wide leading-none mt-1">
                  {exp.role}
                </h4>
                <p className="font-mono text-[12px] text-[#ff9100] mt-1">{exp.company}</p>
                <p className="font-mono text-[12px] text-[#4a4a45] mt-2 max-w-3xl leading-relaxed">
                  {exp.summary}
                </p>
              </div>
              <div className="flex items-start gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setExpForm(exp);
                    setShowExpForm(true);
                  }}
                  className={outlineBtnCls}
                >
                  EDIT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateData((prev) => ({
                      ...prev,
                      experiences: prev.experiences.filter((i) => i.id !== exp.id),
                    }));
                    notify('Role deleted.');
                  }}
                  className={dangerBtnCls}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-black/30 pb-3">
          <h3 className="font-display text-3xl tracking-wide leading-none">
            EDUCATION
          </h3>
          <button
            type="button"
            onClick={() => {
              setEduForm({ id: null, period: '', degree: '', institution: '', score: '' });
              setShowEduForm(true);
            }}
            className={primaryBtnCls}
          >
            + ADD EDUCATION
          </button>
        </div>

        {showEduForm && (
          <form onSubmit={saveEdu} className="border border-[#1e1e1a] bg-[#f5f5f0] p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>DEGREE</label>
                <input
                  required
                  className={inputCls}
                  value={eduForm.degree}
                  onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>PERIOD</label>
                <input
                  required
                  className={inputCls}
                  value={eduForm.period}
                  onChange={(e) => setEduForm({ ...eduForm, period: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>INSTITUTION</label>
                <input
                  required
                  className={inputCls}
                  value={eduForm.institution}
                  onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>SCORE / CGPA</label>
                <input
                  required
                  className={inputCls}
                  value={eduForm.score}
                  onChange={(e) => setEduForm({ ...eduForm, score: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" className={primaryBtnCls}>
                SAVE EDUCATION
              </button>
              <button type="button" onClick={() => setShowEduForm(false)} className={outlineBtnCls}>
                CANCEL
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.education.map((edu) => (
            <div key={edu.id} className="border border-black/25 p-5 bg-[#f7f7f2] space-y-2">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#4a4a45]">
                {edu.period}
              </span>
              <h4 className="font-display text-2xl tracking-wide leading-none">
                {edu.degree}
              </h4>
              <p className="font-mono text-[11.5px] text-[#4a4a45]">
                {edu.institution} · <span className="text-[#0a0a0a]">{edu.score}</span>
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEduForm(edu);
                    setShowEduForm(true);
                  }}
                  className={outlineBtnCls}
                >
                  EDIT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateData((prev) => ({
                      ...prev,
                      education: prev.education.filter((i) => i.id !== edu.id),
                    }));
                    notify('Education removed.');
                  }}
                  className={dangerBtnCls}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 04 / CAPABILITIES ---------------- */
export const CapabilitiesPanel = ({ data, updateData, notify }) => {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', pillsText: '' });

  const openEdit = (cap) => {
    setEditingId(cap.id);
    setForm({
      title: cap.title,
      description: cap.description,
      pillsText: cap.pills.join(', '),
    });
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const pills = form.pillsText
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const payload = {
      id: editingId || `cap-${Date.now()}`,
      title: form.title.trim().toUpperCase(),
      description: form.description.trim(),
      pills,
    };
    updateData((prev) => ({
      ...prev,
      capabilities: editingId
        ? prev.capabilities.map((c) => (c.id === editingId ? { ...c, ...payload } : c))
        : [...prev.capabilities, payload],
    }));
    setShowForm(false);
    setEditingId(null);
    setForm({ title: '', description: '', pillsText: '' });
    notify(editingId ? 'Capability updated.' : 'Capability added.');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm({ title: '', description: '', pillsText: '' });
            setShowForm(true);
          }}
          className={primaryBtnCls}
        >
          + NEW CAPABILITY
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="border border-[#1e1e1a] bg-[#f5f5f0] p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>TITLE</label>
              <input
                required
                className={inputCls}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="FRONTEND"
              />
            </div>
            <div>
              <label className={labelCls}>SKILL PILLS (COMMA-SEPARATED)</label>
              <input
                required
                className={inputCls}
                value={form.pillsText}
                onChange={(e) => setForm({ ...form, pillsText: e.target.value })}
                placeholder="REACT.JS, NEXT.JS, TAILWIND CSS"
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>DESCRIPTION</label>
            <textarea
              required
              rows="2"
              className={inputCls}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className={primaryBtnCls}>
              SAVE CAPABILITY
            </button>
            <button type="button" onClick={() => setShowForm(false)} className={outlineBtnCls}>
              CANCEL
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.capabilities.map((cap) => (
          <div
            key={cap.id}
            className="relative border border-black/25 bg-[#f7f7f2] p-6 flex flex-col justify-between gap-4"
          >
            <span
              aria-hidden="true"
              className="absolute top-3 right-4 font-display text-6xl leading-none text-black/[0.06] select-none pointer-events-none"
            >
              {cap.index}
            </span>
            <div>
              <h4 className="font-display text-3xl tracking-wide leading-none mb-2 relative z-10">
                {cap.title}
              </h4>
              <p className="font-mono text-[11.5px] leading-relaxed text-[#4a4a45] mb-4">
                {cap.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cap.pills.map((pill) => (
                  <span
                    key={pill}
                    className="font-mono text-[9.5px] tracking-[0.16em] uppercase border border-black/30 px-2 py-0.5"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-3 border-t border-black/15">
              <button type="button" onClick={() => openEdit(cap)} className={outlineBtnCls}>
                EDIT
              </button>
              <button
                type="button"
                onClick={() => {
                  updateData((prev) => ({
                    ...prev,
                    capabilities: prev.capabilities.filter((c) => c.id !== cap.id),
                  }));
                  notify('Capability removed.');
                }}
                className={dangerBtnCls}
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 05 / MESSAGES ---------------- */
export const MessagesPanel = ({ data, updateData, notify }) => {
  const toggleRead = (id) => {
    updateData((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, read: !m.read } : m)),
    }));
  };

  const removeMessage = (id) => {
    updateData((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }));
    notify('Message deleted.');
  };

  const markAllRead = () => {
    updateData((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => ({ ...m, read: true })),
    }));
    notify('All messages marked read.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/30 pb-4">
        <p className="font-mono text-[11.5px] text-[#4a4a45]">
          {data.messages.length} total · {data.messages.filter((m) => !m.read).length} unread
        </p>
        {data.messages.length > 0 && (
          <button type="button" onClick={markAllRead} className={outlineBtnCls}>
            MARK ALL READ
          </button>
        )}
      </div>

      {data.messages.length === 0 ? (
        <div className="border border-black/20 p-12 text-center font-mono text-[12px] text-[#4a4a45]">
          Inbox is empty. Messages submitted via your portfolio Contact form will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {data.messages.map((msg) => (
            <div
              key={msg.id}
              className={`border p-6 transition-colors ${
                msg.read
                  ? 'border-black/20 bg-[#f7f7f2]'
                  : 'border-[#1e1e1a] bg-[#f5f5f0]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      msg.read ? 'bg-black/25' : 'bg-[#ff9100]'
                    }`}
                  />
                  <h4 className="font-display text-2xl tracking-wide leading-none">
                    {msg.name}
                  </h4>
                  <a
                    href={`mailto:${msg.email}`}
                    className="font-mono text-[11px] text-[#ff9100] hover:underline"
                  >
                    {msg.email}
                  </a>
                </div>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#4a4a45]">
                  {new Date(msg.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="font-mono text-[12.5px] leading-relaxed text-[#0a0a0a] pl-5 mb-4">
                {msg.message}
              </p>

              <div className="flex flex-wrap gap-2 pl-5">
                <button
                  type="button"
                  onClick={() => toggleRead(msg.id)}
                  className={outlineBtnCls}
                >
                  {msg.read ? 'MARK UNREAD' : 'MARK READ'}
                </button>
                <a href={`mailto:${msg.email}`} className={primaryBtnCls}>
                  REPLY ↗
                </a>
                <button
                  type="button"
                  onClick={() => removeMessage(msg.id)}
                  className={dangerBtnCls}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------- 06 / PROFILE ---------------- */
export const ProfilePanel = ({ data, updateData, notify }) => {
  const [profile, setProfile] = useState(data.profile);
  const [stats, setStats] = useState(data.stats);

  const handleSave = (e) => {
    e.preventDefault();
    updateData((prev) => ({
      ...prev,
      profile,
      stats,
    }));
    notify('Profile & stats saved.');
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="border border-black/25 bg-[#f7f7f2] p-6 md:p-8 space-y-5">
        <h3 className="font-display text-3xl tracking-wide leading-none border-b border-black/20 pb-3">
          HERO &amp; IDENTITY
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>FULL NAME</label>
            <input
              className={inputCls}
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>LOCATION</label>
            <input
              className={inputCls}
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>MONOGRAM</label>
            <input
              maxLength={3}
              className={inputCls}
              value={profile.monogram}
              onChange={(e) => setProfile({ ...profile, monogram: e.target.value.toUpperCase() })}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>HERO EYEBROW</label>
          <input
            className={inputCls}
            value={profile.eyebrow}
            onChange={(e) => setProfile({ ...profile, eyebrow: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>HERO BIO</label>
          <textarea
            rows="2"
            className={inputCls}
            value={profile.heroBio}
            onChange={(e) => setProfile({ ...profile, heroBio: e.target.value })}
          />
        </div>
      </div>

      <div className="border border-black/25 bg-[#f7f7f2] p-6 md:p-8 space-y-5">
        <h3 className="font-display text-3xl tracking-wide leading-none border-b border-black/20 pb-3">
          STATS (01 / ABOUT ME)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((st, idx) => (
            <div key={st.id} className="space-y-2 border border-black/15 p-3 bg-[#f5f5f0]">
              <label className={labelCls}>VALUE #{idx + 1}</label>
              <input
                className={inputCls}
                value={st.value}
                onChange={(e) =>
                  setStats(stats.map((s, i) => (i === idx ? { ...s, value: e.target.value } : s)))
                }
              />
              <label className={labelCls}>LABEL #{idx + 1}</label>
              <input
                className={inputCls}
                value={st.label}
                onChange={(e) =>
                  setStats(
                    stats.map((s, i) =>
                      i === idx ? { ...s, label: e.target.value.toUpperCase() } : s
                    )
                  )
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border border-black/25 bg-[#f7f7f2] p-6 md:p-8 space-y-5">
        <h3 className="font-display text-3xl tracking-wide leading-none border-b border-black/20 pb-3">
          CONTACT &amp; LINKS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>EMAIL</label>
            <input
              type="email"
              className={inputCls}
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>RESUME PATH</label>
            <input
              className={inputCls}
              value={profile.resumeUrl}
              onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>GITHUB URL</label>
            <input
              className={inputCls}
              value={profile.github}
              onChange={(e) => setProfile({ ...profile, github: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>LINKEDIN URL</label>
            <input
              className={inputCls}
              value={profile.linkedin}
              onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>AVAILABILITY LINE</label>
          <input
            className={inputCls}
            value={profile.availabilityLine}
            onChange={(e) => setProfile({ ...profile, availabilityLine: e.target.value })}
          />
        </div>
      </div>

      <button type="submit" className={primaryBtnCls}>
        SAVE PROFILE CHANGES
      </button>
    </form>
  );
};
