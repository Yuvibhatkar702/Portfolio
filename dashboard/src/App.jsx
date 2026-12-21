import React, {useEffect, useState} from 'react';
import CursorDot from './components/CursorDot';
import Dashboard from './components/Dashboard';
import { api } from './api';

export default function App() {
  const [authenticated,setAuthenticated] = useState(false);
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(true);
  useEffect(() => {
    let active = true;
    const end = () => setAuthenticated(false);
    window.addEventListener('session-ended',end);
    api('/api/session').then(()=>{ if(active) setAuthenticated(true) })
      .catch(end).finally(()=>{ if(active) setBusy(false) });
    return () => { active=false; window.removeEventListener('session-ended',end) };
  },[]);
  async function login(e) {
    e.preventDefault();
    const form=e.currentTarget;
    const key=form.elements.adminKey.value.trim();
    form.reset();
    setBusy(true); setError('');
    try {
      await api('/api/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})});
      await api('/api/session');
      setAuthenticated(true);
    } catch(err) { setError(err.message); }
    finally { setBusy(false); }
  }
  async function logout() {
    try { await api('/api/session',{method:'DELETE'}); setAuthenticated(false); setError(''); }
    catch { window.alert('Sign-out failed. Retry before leaving this device.'); }
  }
  if (authenticated) return <><CursorDot/><Dashboard onLogout={logout}/></>;
  return <main className="min-h-screen grid place-items-center bg-[#f7f7f2] text-black px-6">
    <form onSubmit={login} className="w-full max-w-md space-y-5">
      <p className="font-mono text-sm">YUVRAJ BHATKAR / PORTFOLIO</p>
      <h1 className="font-display text-6xl">Owner sign-in</h1>
      <label className="block">Admin key
        <input className="mt-2 w-full border p-3 bg-white" type="password" name="adminKey" required autoComplete="current-password"/>
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="bg-[#ff980e] px-6 py-3 border" disabled={busy}>{busy?'Checking…':'Sign in'}</button>
    </form>
  </main>;
}
