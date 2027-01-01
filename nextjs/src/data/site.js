import { DEFAULT_PORTFOLIO as content } from '@/data/defaultPortfolio';

export const base = 'https://yuvibhatkar702.github.io/Portfolio/';
export const path = '/Portfolio/';
export const form = 'https://docs.google.com/forms/d/e/1FAIpQLScsLGLp4AO07r4ODcWlFhq97EcbyDN7UK369iz-tgmweKn1eA/viewform';
export const {profile, experiences, education, certifications, achievement, capabilities} = content;
export const resume = path + profile.resumeUrl.slice(1);
export const work = [
  {id:'proj-5', slug:'careers', name:'BiZONANCE Careers', type:'Hiring platform',
    short:'From a candidate’s first application to the hiring team’s final decision.',
    problem:'Applications, online tests and selection decisions need to stay connected. A recruiter reviewing a candidate should be able to find their test result without matching separate lists by hand.',
    decision:'I used the application as the starting point for the review. Candidates sign in with an email code and see their own dashboard. The hiring team can follow the application through assessment and selection.',
    outcome:'I used the same workflow to manage recruitment at BiZONANCE. That gave me a view of both sides of the product, from candidate sign-in to the final review.',
    focus:'Candidate sign-in · Online tests · Hiring dashboard'},
  {id:'proj-1',slug:'yuvistack',name:'YuviStack',type:'Personal product',
    short:'A study workspace that keeps notes, runnable code and practice progress together.',
    problem:'When I switched between a notes app, an editor and a problem list, I often lost my place. I wanted students to be able to open a topic and pick up where they left off.',
    decision:'I organized the workspace around topics. A student can read notes, try an HTML, CSS or JavaScript example in the code lab and track practice alongside the study plan.',
    outcome:'The topic gives students a place to return to during revision. The notes, examples and practice history stay connected to what they were learning.',
    focus:'React · Express · MongoDB'},
  {id:'proj-3',slug:'bitc',name:'BiZONANCE Industrial Training Centre',type:'Client website',
    short:'Online certificate checks for visitors and a publishing dashboard for training staff.',
    problem:'A visitor needs to check a certificate without asking staff to look up a record. Staff need to keep course information current without requesting a code change.',
    decision:'I separated public verification from staff publishing. The lookup form queries a Node.js API, while the admin panel handles authenticated updates.',
    outcome:'Visitors can check credentials online. The training team can publish changes directly while I maintain the deployment.',
    focus:'Next.js · Express · MongoDB · AWS'},
  {id:'proj-4',slug:'harne',name:'B. R. Harne Ayurvedic Medical College',type:'Client website',
    short:'A mobile admissions experience connecting course discovery with enquiries.',
    problem:'A prospective student on a phone needs to compare courses, find the right department and ask an admissions question in the same visit.',
    decision:'I built responsive course and department pages, then connected the enquiry form to an Express API. I added validation before the notification step so incomplete submissions can be corrected.',
    outcome:'Students can explore the college and send an enquiry from their phone. The admissions team receives a notification when a new request arrives.',
    focus:'Next.js · Node.js · MongoDB · Vercel'}
].map(item=>({...content.projects.find(p=>p.id===item.id), ...item}));
export const archive = content.projects.filter(p=>!work.some(w=>w.id===p.id));
export const notes = [
  {slug:'certificate-lookup', title:'Separating certificate lookup from staff publishing',tag:'Node.js',intro:'The BITC website has two audiences. Visitors want to verify a record. Staff need to change what appears on the website.',
   paragraphs:[['Start with the public question','A certificate check should answer a narrow question. Does this certificate match a record? The form sends the identifier to a Node.js API, and the API queries MongoDB. The browser never needs database credentials.'],['Give editing its own boundary','Staff publishing belongs behind an authenticated route. The interface can hide editing controls, but the API must also check permission before it changes anything. At BITC I used a JWT-protected admin panel for this workflow.'],['Handle uncertainty honestly','A missing record and a database timeout are different outcomes. I recommend a separate retry message when the service is unavailable. Otherwise a network failure can look like a negative verification result.']], project:'bitc'},
  {slug:'study-workspace',title:'Why I organized YuviStack around topics',tag:'Product design',intro:'A student revising React hooks should be able to find the example they tried alongside the explanation they wrote.',
   paragraphs:[['Start with the return visit','The useful question for a study tool is what happens when someone comes back tomorrow. A chronological list tells you when you wrote a note. A topic tells you what the note was for.'],['Keep examples close','I put a browser code lab alongside notes and practice tracking. A student can change a snippet, run it and record what happened while the explanation is still in view.'],['Test the switch between topics','One test I would run on every autosave change is to type in one topic, switch immediately to another and reload both. The pending save should keep the original topic ID even if the visible selection changes.']],project:'yuvistack'}
];
