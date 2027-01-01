import {Intro,Education,Experience,meta} from '@/components/Sections';
import {profile,path} from '@/data/site';
export const metadata=meta('About Yuvraj Bhatkar','Software engineering experience, IT education, hackathon and certifications.','about/');
export default function About(){return <div className="wrap"><Intro tag="About me" title="Yuvraj Bhatkar"><p>{profile.heroBio}</p><a className="under" href={path+'resume/'}>View résumé →</a></Intro><Experience/><Education/></div>}