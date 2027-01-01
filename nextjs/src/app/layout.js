import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import Header from '@/components/Header';
import {base,profile,path} from '@/data/site';
import './globals.css';

const sans=Manrope({subsets:['latin'],variable:'--sans'});
const mono=IBM_Plex_Mono({subsets:['latin'],weight:['400','500'],variable:'--mono'});
export const metadata={
 metadataBase:new URL(base),
 title:{default:'Yuvraj Bhatkar | Full Stack Software Engineer in Pune', template:'%s | Yuvraj Bhatkar'},
 description:'Explore Yuvraj Bhatkar’s React and Node.js work at BiZONANCE, YuviStack, and two live education websites.',
 verification:{google:'uuw_dO1chxRUcdP6p3XNJ31CGw8bLByZS8URlJASDj0'},
 icons:{icon:path+'yb.svg'},
 authors:[{name:'Yuvraj Bhatkar'}]
};
export default function Layout({children}){
 return <html lang="en" className={sans.variable+' '+mono.variable} suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('yb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}"}}/></head>
  <body><a className="skip" href="#main">Skip to content</a><Header/>
    <main id="main">{children}</main>
    <footer className="wrap"><span>© {new Date().getFullYear()} Yuvraj Bhatkar</span><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href="#main">Back to top ↑</a></footer>
  </body>
 </html>
}