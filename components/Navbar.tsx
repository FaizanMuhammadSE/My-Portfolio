'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-violet-500/20 bg-background/80 backdrop-blur-xl shadow-lg shadow-violet-500/5'
          : 'bg-transparent',
      )}
    >
      <nav className='container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl'>
        {/* Logo */}
        <Link
          href='#home'
          className='text-xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity'
        >
          FM
        </Link>

        {/* Desktop nav */}
        <ul className='hidden md:flex items-center gap-1'>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className='px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-violet-300 hover:bg-violet-500/10 transition-all duration-200'
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className='md:hidden text-muted-foreground hover:text-violet-400 transition-colors'
          aria-label='Toggle menu'
        >
          {mobileOpen ? (
            <X className='h-5 w-5' />
          ) : (
            <Menu className='h-5 w-5' />
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className='md:hidden border-t border-violet-500/20 bg-background/95 backdrop-blur-xl'>
          <ul className='container mx-auto px-6 py-4 space-y-1'>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className='block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-violet-300 hover:bg-violet-500/10 transition-all duration-200'
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
