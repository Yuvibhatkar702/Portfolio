import {work,archive,notes,path,profile,resume,form,base,education,certifications,achievement,experiences,capabilities} from '@/data/site';

export function meta(title,description,route='',picture='hero-sketch.jpg'){
 const url=base+route;
 return {title,description,alternates:{canonical:url},openGraph:{url,title:title+' | Yuvraj Bhatkar',description,images:[base+picture]},twitter:{card:'summary_large_image',title,description,images:[base+picture]}};
}
export function Intro({tag,title,children}){
 return <div className="intro"><p className="kicker">{tag}</p><h1>{title}<span>.</span></h1>{children}</div>
}
export function Actions({p}){return <div className="buttons">
 {p.live&&<a className="button" href={p.live}>Visit website ↗</a>}
 {p.github&&<a className="button outline" href={p.github}>View code ↗</a>}
 </div>}
export function Cards(){return <div className="cards">{work.map(p=><article key={p.id}>
 <a className="card" href={path+'projects/'+p.slug+'/'}>
 <div className={'screen '+p.slug}><img src={path+'work/'+p.slug+'.jpg'} alt={p.name+' homepage'} width="1280" height="820" loading="lazy"/></div>
 <div className="caption"><span className="kicker">{p.type}</span><h3>{p.name}</h3><p>{p.short}</p></div></a>
 <div className="links"><a href={path+'projects/'+p.slug+'/'}>Case study →</a><a href={p.live}>Live site ↗</a>{p.github&&<a href={p.github}>Code ↗</a>}</div>
 </article>)}</div>}
export function Archive(){return <section><h2>More projects</h2>{archive.map(p=><details key={p.id}><summary>{p.title}</summary><p>{p.summary}</p><p className="sub">{p.stack}</p><Actions p={p}/></details>)}</section>}
export function Experience(){return <section id="experience"><div className="split"><h2>Experience</h2><div>{experiences.filter(e=>['exp-1','exp-3'].includes(e.id)).map(e=><article key={e.id} className="entry">
 <span className="kicker">{e.period}</span>
 <h3>{e.company}</h3><strong>{e.id==='exp-1'?'Software Engineer':'Full Stack Web Development Intern'}</strong>
 <p>{e.summary}</p></article>)}</div></div></section>}
export function Skills(){return <section id="capabilities"><h2>Technical skills</h2><div className="skills">{capabilities.map(c=><article key={c.id}><h3>{c.title}</h3><p>{c.pills.join(' · ')}</p></article>)}</div></section>}
export function Education(){return <section className="split"><h2>Education & awards</h2><div>
 {education.map(e=><article className="entry" key={e.id}><span className="kicker">{e.period}</span><h3>{e.id==='edu-1'?'B.Tech in Information Technology':'Diploma in Information Technology'}</h3><p>{e.institution}</p><strong>{e.score}</strong></article>)}
 <article className="entry"><span className="kicker">{achievement.badge}</span><h3>Enigma Hackathon</h3><p>{achievement.description}</p></article>
 <h3>Certifications</h3>
 {certifications.map((c,i)=><a key={c.name} className="row" href={'https://github.com/Yuvibhatkar702/Portfolio/blob/main/nextjs/public/'+['Android-Developer_EduSkill.pdf','AI-ML_EduSkill.pdf','DSA_using_Java.pdf'][i]}><span>{c.name}<small>{c.issuer} {c.date}</small></span>↗</a>)}
 </div></section>}
export function Writing(){return <div>{notes.map(n=><a key={n.slug} href={path+'blog/'+n.slug+'/'} className="row note"><span><small className="kicker">{n.tag}</small>{n.title}</span>→</a>)}</div>}
export function Contact(){return <section id="contact" className="contact">
 <p className="kicker">Contact</p><h2>Let’s work together<span>.</span></h2><p>{profile.availabilityLine}</p>
 <div className="buttons"><a href={'mailto:'+profile.email} className="button">{profile.email}</a><a className="button outline" href={resume} download>Download résumé ↓</a></div>
 <details className="message"><summary>Send a message</summary>
 <p>Messages go to my private Google Forms inbox. <a className="under" href={form} target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a></p>
 <iframe loading="lazy" title="Contact Yuvraj Bhatkar" src={form+'?embedded=true'} width="100%" height="940"></iframe></details>
 </section>}
