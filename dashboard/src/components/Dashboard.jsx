import { api } from '../api';
import React, { useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/portfolioStore';
import {
  OverviewPanel,
  ProjectsPanel,
  ExperiencePanel,
  CapabilitiesPanel,
  MessagesPanel,
  ProfilePanel,
} from './DashboardPanels';

const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL || 'http://localhost:3000';

const TABS = [
  { id: 'overview', index: '01', label: 'OVERVIEW' },
  { id: 'projects', index: '02', label: 'PROJECTS' },
  { id: 'experience', index: '03', label: 'EXPERIENCE' },
  { id: 'capabilities', index: '04', label: 'CAPABILITIES' },
  { id: 'messages', index: '05', label: 'MESSAGES' },
  { id: 'profile', index: '06', label: 'PROFILE' },
];

const Dashboard = ({ onLogout }) => {
  const [data, setData] = useState(DEFAULT_PORTFOLIO_DATA);
  const [dbStatus, setDbStatus] = useState('connecting');
  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    Promise.all([
      api(`/api/portfolio`).then((r) => r.json()),
      api(`/api/contact`).then((r) => r.json()),
    ])
      .then(([portfolio, msgs]) => {
        if (portfolio.source !== 'mongodb' || !Array.isArray(msgs)) throw new Error('Unavailable');
        const normalizedMsgs = (Array.isArray(msgs) ? msgs : []).map((m) => ({
          ...m,
          id: m._id || m.id,
        }));
        setData({
          ...DEFAULT_PORTFOLIO_DATA,
          ...portfolio,
          messages: normalizedMsgs,
        });
        setDbStatus(portfolio.source === 'mongodb' ? 'mongodb' : 'fallback');
      })
      .catch(() => setDbStatus('fallback'));
  }, []);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;

      // Sync portfolio content changes to MongoDB API
      if (
        next.projects !== prev.projects ||
        next.experiences !== prev.experiences ||
        next.education !== prev.education ||
        next.capabilities !== prev.capabilities ||
        next.profile !== prev.profile ||
        next.stats !== prev.stats ||
        next.achievement !== prev.achievement
      ) {
        api(`/api/portfolio`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            profile: next.profile,
            stats: next.stats,
            capabilities: next.capabilities,
            projects: next.projects,
            experiences: next.experiences,
            education: next.education,
            achievement: next.achievement,
          }),
        })
          .then((res) => {
            if (res.ok) setDbStatus('mongodb');
          })
          .catch(() => setDbStatus('fallback'));
      }

      // Sync message read/delete changes to MongoDB API
      if (next.messages !== prev.messages) {
        const prevMap = new Map((prev.messages || []).map((m) => [m.id, m]));
        const nextMap = new Map((next.messages || []).map((m) => [m.id, m]));

        // Deleted messages
        prevMap.forEach((_, id) => {
          if (!nextMap.has(id)) {
            api(`/api/contact/${id}`, { method: 'DELETE' }).catch(() => notify('Message update failed. Reload to retry.'));
          }
        });

        // Read state toggled
        nextMap.forEach((msg, id) => {
          const old = prevMap.get(id);
          if (old && old.read !== msg.read) {
            api(`/api/contact/${id}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ read: msg.read }),
            }).catch(() => notify('Message update failed. Reload to retry.'));
          }
        });
      }

      return next;
    });
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all portfolio content in MongoDB back to defaults?')) return;
    try {
      await api(`/api/portfolio`, { method: 'POST' });
    } catch {
      notify('Reset failed.'); return;
    }
    setData((prev) => ({
      ...DEFAULT_PORTFOLIO_DATA,
      messages: prev.messages,
    }));
    notify('Portfolio reset to defaults.');
  };

  if (dbStatus !== 'mongodb') return <main className="p-10">
    <p>{dbStatus === 'connecting' ? 'Loading dashboard…' : 'Unable to sync. Reload to retry.'}</p>
    <button className="underline" onClick={onLogout}>Sign out</button>
  </main>;

  const unreadCount = (data.messages || []).filter((m) => !m.read).length;
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div className="min-h-screen bg-[#f7f7f2] text-[#0a0a0a] flex flex-col">
      {/* Top Bar matching main site Navbar */}
      <header className="sticky top-0 z-50 bg-[#f7f7f2]/95 backdrop-blur-sm border-b border-black/20 px-6 md:px-10 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-2xl tracking-wider text-[#0a0a0a] border border-[#1e1e1a] px-2 py-0.5 leading-none bg-[#f7f7f2] hover:bg-[#0a0a0a] hover:text-[#f7f7f2] transition-colors"
          >
            {data.profile?.monogram || 'YB'}
          </a>
          <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#4a4a45] hidden sm:inline">
            PORTFOLIO <span className="text-[#ff9100]">/</span> DASHBOARD
          </span>
          <span
            className={`hidden md:inline-block font-mono text-[9.5px] tracking-[0.2em] uppercase border px-2 py-0.5 ${
              dbStatus === 'mongodb'
                ? 'border-green-700/40 text-green-800'
                : 'border-black/25 text-[#4a4a45]'
            }`}
          >
            {dbStatus === 'mongodb' ? '● MONGODB CONNECTED' : '○ CONNECTING / LOCAL'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onLogout} className="underline text-sm">Sign out</button>
          {toast && (
            <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase bg-[#0a0a0a] text-[#f7f7f2] px-3 py-1.5 animate-fade-up">
              {toast}
            </span>
          )}
          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#1e1e1a] bg-[#f7f7f2] hover:bg-[#b0b0a8] font-mono text-[10.5px] tracking-[0.22em] uppercase px-4 py-2 transition-colors"
          >
            VIEW SITE ↗
          </a>
        </div>
      </header>

      {/* Body Layout: Sidebar + Main Canvas */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-black/20 bg-[#f5f5f0]/60 p-4 lg:p-6">
          <p className="hidden lg:block font-mono text-[10px] tracking-[0.26em] uppercase text-[#4a4a45] mb-4 px-2">
            SECTIONS
          </p>
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 text-left font-mono text-[11px] tracking-[0.2em] uppercase transition-all shrink-0 cursor-pointer border ${
                    active
                      ? 'border-[#1e1e1a] bg-[#0a0a0a] text-[#f7f7f2]'
                      : 'border-transparent hover:border-black/25 hover:bg-[#f7f7f2] text-[#0a0a0a]'
                  }`}
                >
                  <span>
                    <span className={active ? 'text-[#ff9100]' : 'text-[#4a4a45]'}>
                      {tab.index}
                    </span>{' '}
                    / {tab.label}
                  </span>
                  {tab.id === 'messages' && unreadCount > 0 && (
                    <span className="bg-[#ff9100] text-[#0a0a0a] px-1.5 py-0.5 text-[9px] leading-none font-medium">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block mt-10 pt-6 border-t border-black/15 px-2">
            <p className="font-sketch text-2xl leading-snug text-[#0a0a0a]">
              Build, <span className="text-[#ff9100]">edit,</span> ship.
            </p>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#4a4a45] mt-2">
              PORT 3001 → API 3000
            </p>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="w-full border-b border-black/20 hatch-bar">
            <div className="px-6 md:px-10 py-3 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#4a4a45] bg-[#f7f7f2] pr-4 py-0.5">
                {currentTab.index} / {currentTab.label}
              </span>
            </div>
          </div>

          <div className="p-6 md:p-10 max-w-6xl">
            <div className="mb-8">
              <h1 className="leading-[0.9]">
                <span className="font-sketch text-[clamp(34px,4vw,52px)] text-[#0a0a0a] mr-3">
                  MANAGE
                </span>
                <span className="font-display text-[clamp(38px,4.8vw,60px)] text-[#ff9100] tracking-[0.02em]">
                  {currentTab.label}
                </span>
              </h1>
            </div>

            {activeTab === 'overview' && (
              <OverviewPanel
                data={data}
                onNavigate={setActiveTab}
                onReset={handleReset}
              />
            )}
            {activeTab === 'projects' && (
              <ProjectsPanel data={data} updateData={updateData} notify={notify} />
            )}
            {activeTab === 'experience' && (
              <ExperiencePanel data={data} updateData={updateData} notify={notify} />
            )}
            {activeTab === 'capabilities' && (
              <CapabilitiesPanel data={data} updateData={updateData} notify={notify} />
            )}
            {activeTab === 'messages' && (
              <MessagesPanel data={data} updateData={updateData} notify={notify} />
            )}
            {activeTab === 'profile' && (
              <ProfilePanel data={data} updateData={updateData} notify={notify} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
