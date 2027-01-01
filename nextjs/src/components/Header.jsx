'use client';
import {useEffect, useState} from 'react';

export default function Header(){
  const [open,setOpen]=useState(false);
  const [dark,setDark]=useState(false);
  useEffect(()=>{
    setDark(document.documentElement.dataset.theme==='dark');
    const close=e=>{if(e.key==='Escape') setOpen(false)};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  function toggle(){
    const theme=dark?'light':'dark';
    document.documentElement.dataset.theme=theme;
    setDark(!dark);
    try{localStorage.setItem('yb-theme',theme)}catch{}
  }
  return <header><div className="wrap bar">
    <a className="logo" href="/Portfolio/" aria-label="Yuvraj Bhatkar home">YB<span>.</span></a>
    <nav id="navigation" className={open?'open':''} onClick={()=>setOpen(false)}>
      <a href="/Portfolio/#work">Work</a><a href="/Portfolio/#experience">Experience</a>
      <a href="/Portfolio/about/">About</a><a href="/Portfolio/blog/">Writing</a>
    </nav>
    <div className="tools">
      <button className="mode" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          {dark?<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>:<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>}
        </svg>
      </button>
      <a href="/Portfolio/#contact" className="button mini">Get in touch</a>
      <button className="menu" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
    </div>
  </div></header>
}
