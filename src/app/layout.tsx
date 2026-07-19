import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CursorSpotlight } from '@/components/cursor-spotlight';
import { ScrollProgress } from '@/components/scroll-progress';
import { Navbar } from '@/components/navbar';
import { AnimatedGrid } from '@/components/animated-grid';

const inter = Inter({ subsets: ['latin'] });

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
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-black text-white relative min-h-screen overflow-x-hidden`}>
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
