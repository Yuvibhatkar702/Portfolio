import {Intro,Actions,meta} from '@/components/Sections';
import {work,path} from '@/data/site';
export function generateStaticParams(){return work.map(({slug})=>({slug}))}
export async function generateMetadata({params}){const {slug}=await params;const p=work.find(w=>w.slug===slug);return meta(p.name,p.short,'projects/'+slug+'/','work/'+slug+'.jpg')}
export default async function Project({params}){
 const {slug}=await params,p=work.find(w=>w.slug===slug),next=work[(work.indexOf(p)+1)%work.length];
 return <div className="wrap"><Intro tag={p.type} title={p.name}><p>{p.short}</p><Actions p={p}/></Intro>
 <div className={'screen wide '+slug}><img src={path+'work/'+slug+'.jpg'} width="1280" height="820" alt={p.name+' public page'}/></div>
 <article className="prose"><p className="kicker">{p.stack}</p><h2>The problem</h2><p>{p.problem}</p><h2>What I built</h2><p>{p.decision}</p><ul>{p.highlights.map(t=><li key={t}>{t}</li>)}</ul>
 <h2>What changed</h2><p>{p.outcome}</p><a className="row" href={path+'projects/'+next.slug+'/'}>Next project · {next.name} →</a><a className="row" href={path+'projects/'}>All projects →</a></article></div>
}