import { Bebas_Neue, DM_Mono, Shadows_Into_Light } from 'next/font/google';
import CursorDot from '@/components/CursorDot';
import './globals.css';

const shadows = Shadows_Into_Light({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-shadows',
});

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
});

export const metadata = {
  title: 'Yuvraj Bhatkar | Full Stack Developer in Pune | React & Node.js',
  verification: { google: 'uuw_dO1chxRUcdP6p3XNJ31CGw8bLByZS8URlJASDj0' },
  alternates: { canonical: 'https://yuvibhatkar702.github.io/Portfolio/' },
  openGraph: {
    title: 'Yuvraj Bhatkar | Software Engineer',
    description: 'Explore my MERN projects, client websites and engineering experience in Pune.',
    url: 'https://yuvibhatkar702.github.io/Portfolio/',
    images: ['https://yuvibhatkar702.github.io/Portfolio/hero-sketch.jpg'],
  },
  description:
    'Portfolio of Yuvraj Bhatkar — Software Engineer specializing in MERN Stack, React.js, Next.js, Node.js, and MongoDB.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${shadows.variable} ${bebas.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen bg-[#f7f7f2] text-[#0a0a0a]">
        <CursorDot />
        {children}
      </body>
    </html>
  );
}
