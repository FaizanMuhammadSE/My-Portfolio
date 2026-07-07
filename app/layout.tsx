import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Faizan Muhammad | Frontend Developer',
  description:
    'Portfolio of Faizan Muhammad — Software Engineer specializing in React, Next.js, and TypeScript. Based in Lahore, Pakistan.',
  keywords: [
    'Frontend Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Portfolio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${inter.variable} dark`}>
      <body className='min-h-screen antialiased'>{children}</body>
    </html>
  );
}
