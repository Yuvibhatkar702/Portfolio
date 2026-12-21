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
  title: 'Yuvraj Bhatkar — Software Engineer',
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
