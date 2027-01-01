import {Intro,meta} from '@/components/Sections';
import {path,notes,work} from '@/data/site';
export function generateStaticParams(){return notes.map(({slug})=>({slug}))}
export async function generateMetadata({params}){const {slug}=await params;const n=notes.find(w=>w.slug===slug);return meta(n.title,n.intro,'blog/'+slug+'/','work/'+n.project+'.jpg')}
export default async function Post({params}){const {slug}=await params,n=notes.find(w=>w.slug===slug),p=work.find(w=>w.slug===n.project);
return <div className="wrap"><Intro tag={n.tag+' / Yuvraj Bhatkar'} title={n.title}><p>{n.intro}</p></Intro><article className="prose">{n.paragraphs.map(([title,body])=><div key={title}><h2>{title}</h2><p>{body}</p></div>)}<a className="row" href={path+'projects/'+p.slug+'/'}>Read the {p.name} case study →</a><a className="row" href={path+'blog/'}>All notes →</a></article></div>}