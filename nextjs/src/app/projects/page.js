import {Intro,Cards,Archive,meta} from '@/components/Sections';
export const metadata=meta('Projects','Hiring, education and personal software projects by Yuvraj Bhatkar.','projects/');
export default function Projects(){return <div className="wrap"><Intro tag="Portfolio" title="Projects"/><Cards/><Archive/></div>}