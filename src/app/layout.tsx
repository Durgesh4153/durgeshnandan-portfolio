import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import { CursorSpotlight } from '@/components/cursor-spotlight';
import { ScrollProgress } from '@/components/scroll-progress';
import { Navbar } from '@/components/navbar';
import { AnimatedGrid } from '@/components/animated-grid';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Durgesh Nandan | Portfolio',
  description: 'Computer Engineering student passionate about software development, data analytics, and AI-assisted development. Currently a Data Analytics Intern at Utkarsh Small Finance Bank.',
  keywords: ['Durgesh Nandan', 'Portfolio', 'Computer Engineering', 'Data Analytics', 'Python', 'Developer'],
  authors: [{ name: 'Durgesh Nandan' }],
  openGraph: {
    title: 'Durgesh Nandan | Portfolio',
    description: 'Computer Engineering student passionate about software development, data analytics, and AI-assisted development.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Durgesh Nandan | Portfolio',
    description: 'Computer Engineering student passionate about software development, data analytics, and AI-assisted development.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable} ${ibmPlexSans.variable}`}>
      <body className="antialiased bg-[#0F1115] text-zinc-300 relative min-h-screen overflow-x-hidden font-sans">
        <ScrollProgress />
        <CursorSpotlight />
        <AnimatedGrid />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
