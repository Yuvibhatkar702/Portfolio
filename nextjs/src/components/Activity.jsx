import {profile} from '@/data/site';

async function getActivity(){
 try{
  const res=await fetch('https://api.github.com/users/Yuvibhatkar702/events/public?per_page=100',{cache:'force-cache',headers:{'User-Agent':'Yuvraj-Portfolio'},signal:AbortSignal.timeout(6000)});
  if(!res.ok)return [];
  const events=await res.json();
  const start=Date.now()-28*86400000;
  const pushes=events.filter(e=>e.type==='PushEvent'&&Date.parse(e.created_at)>=start);
  if(!pushes.length)return [];
  return Array.from({length:28},(_,i)=>pushes.filter(e=>Math.floor((Date.parse(e.created_at)-start)/86400000)===i).length);
 }catch{return []}
}
export default async function Activity(){
 const days=await getActivity();
 return <section className="split"><h2>Code & practice</h2><div>
 <h3>500+ problems solved</h3><p>My practice covers arrays, recursion, graphs and dynamic programming. I built a visualizer to show how an algorithm’s state changes at each step.</p>
 {days.length>0&&<figure><div className="activity">{days.map((n,i)=><i key={i} title={n+' public pushes'} style={{height:n?Math.max(12,n/Math.max(...days)*100)+'%':'4px',background:n?'var(--orange)':'var(--line)'}}/>)}</div>
 <figcaption>{days.reduce((a,b)=>a+b,0)} public GitHub pushes over 28 days ending {new Date().toISOString().slice(0,10)} UTC</figcaption></figure>}
 <a className="row" href={profile.github}>GitHub profile and contributions ↗</a>
 <a className="row" href={profile.github+'/DSA-Visualizer'}>DSA Visualizer source ↗</a></div></section>
}