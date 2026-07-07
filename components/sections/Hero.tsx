'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowDown } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import { personalInfo } from '@/lib/data';

export default function Hero() {
  return (
    <section
      id='home'
      className='relative min-h-screen flex flex-col items-center justify-center overflow-hidden'
    >
      {/* Background grid */}
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(124,58,237,0.3),rgba(255,255,255,0))]' />
      <div
        className='absolute inset-0 opacity-[0.03]'
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className='relative z-10 container mx-auto px-6 text-center'>
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 mb-8'
        >
          <span className='relative flex h-2 w-2'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75' />
            <span className='relative inline-flex rounded-full h-2 w-2 bg-violet-500' />
          </span>
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className='text-5xl md:text-7xl font-bold tracking-tight mb-4'
        >
          Hi, I&apos;m{' '}
          <span className='bg-gradient-to-r from-violet-400 via-purple-400 to-violet-600 bg-clip-text text-transparent'>
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='text-xl md:text-2xl text-violet-300 font-medium mb-4'
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className='text-muted-foreground text-lg max-w-2xl mx-auto mb-3'
        >
          {personalInfo.tagline}
        </motion.p>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className='flex items-center justify-center gap-1.5 text-muted-foreground text-sm mb-10'
        >
          <MapPin className='h-4 w-4 text-violet-400' />
          {personalInfo.location}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className='flex flex-wrap items-center justify-center gap-4 mb-12'
        >
          <a
            href='#contact'
            className={cn(
              buttonVariants({ size: 'lg' }),
              'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-all duration-300',
            )}
          >
            <Mail className='mr-2 h-4 w-4' />
            Get In Touch
          </a>
          <a
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            className={cn(
              buttonVariants({ size: 'lg', variant: 'outline' }),
              'border-violet-500/50 hover:border-violet-400 hover:bg-violet-500/10 transition-all duration-300',
            )}
          >
            <GitHubIcon className='mr-2 h-4 w-4' />
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className={cn(
              buttonVariants({ size: 'lg', variant: 'outline' }),
              'border-violet-500/50 hover:border-violet-400 hover:bg-violet-500/10 transition-all duration-300',
            )}
          >
            <LinkedInIcon className='mr-2 h-4 w-4' />
            LinkedIn
          </a>
        </motion.div>

        {/* Contact quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className='flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground'
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className='flex items-center gap-1.5 hover:text-violet-400 transition-colors'
          >
            <Mail className='h-3.5 w-3.5' />
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className='flex items-center gap-1.5 hover:text-violet-400 transition-colors'
          >
            <Phone className='h-3.5 w-3.5' />
            {personalInfo.phone}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className='absolute bottom-8 left-1/2 -translate-x-1/2'
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <a
            href='#about'
            className='text-muted-foreground hover:text-violet-400 transition-colors'
          >
            <ArrowDown className='h-5 w-5' />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
