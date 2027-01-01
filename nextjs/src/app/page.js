import {profile,base,path,resume} from '@/data/site';
import {Cards,Experience,Skills,Writing,Contact,meta} from '@/components/Sections';
import Activity from '@/components/Activity';

export const metadata={...meta('Full Stack Software Engineer in Pune',profile.heroBio),title:{absolute:'Yuvraj Bhatkar | Full Stack Software Engineer in Pune'}};
export default function Home(){
 const person={'@context':'https://schema.org','@type':'Person',name:'Yuvraj Bhatkar',jobTitle:'Software Engineer',worksFor:{'@type':'Organization',name:'BiZONANCE India Pvt. Ltd.'},url:base,image:base+'profile.jpg',sameAs:[profile.github,profile.linkedin],knowsAbout:['React','Next.js','Node.js','MongoDB']};
 return <div className="wrap">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,'\\u003c')}}/>
  <div className="hero">
    <div className="lead">
      <div className="status"><i/> Open to work <b>/</b> Pune, India</div>
      <h1>Yuvraj<br/>Bhatkar<span>.</span></h1>
      <h2>Full Stack Software Engineer</h2>
      <p>I build hiring tools and education websites at <strong>BiZONANCE</strong>. I also created <a className="under" href={path+'projects/yuvistack/'}>YuviStack</a> to help students study and practice coding in one place.</p>
      <div className="buttons"><a className="button primary" href="#work">View work ↓</a><a className="button outline" href={resume} download>Download résumé ↓</a></div>
    </div>
    <div className="portrait" aria-hidden="true"><div className="disc"/><img src={path+'hero-sketch.jpg'} alt="" width="1024" height="1536" fetchPriority="high"/>
      <svg className="star" viewBox="0 0 90 90" stroke="currentColor" strokeWidth="8"><path d="M45 0v90M0 45h90M13 13l64 64M13 77l64-64"/></svg>
      <div className="signature">Yuvraj Bhatkar</div>
    </div>
  </div>
  <dl className="stats">{[['1+','Years of experience'],['2','Client websites'],['500+','DSA problems solved'],['1st','Enigma Hackathon']].map(([n,t])=><div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
  <section id="work"><div className="sectionHead"><h2>Selected work<span>.</span></h2><a href={path+'projects/'}>All projects →</a></div><Cards/></section>
  <Experience/>
  <section id="about" className="bio"><img src={path+'profile.jpg'} loading="lazy" alt="Yuvraj Bhatkar" width="360" height="390"/><div><h2>About me</h2><p>{profile.aboutPara1}</p><p>{profile.aboutPara2}</p><a className="under" href={path+'about/'}>Education, awards and certificates →</a></div></section>
  <Skills/>
  <Activity/>
  <section className="split"><h2><a href={path+'blog/'}>Field notes</a></h2><Writing/></section>
  <Contact/>
 </div>
}
