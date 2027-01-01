import {Intro,Writing,meta} from '@/components/Sections';
export const metadata=meta('Engineering notes','Notes on React, Node.js and building products for students.','blog/');
export default function Blog(){return <div className="wrap"><Intro tag="Writing" title="Field notes"/><Writing/></div>}