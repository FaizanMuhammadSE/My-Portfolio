'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { experience } from '@/lib/data';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <section id='experience' className='py-24'>
      <div className='container mx-auto px-6 max-w-4xl'>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className='text-center mb-16'
        >
          <p className='text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2'>
            Experience
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Where I&apos;ve{' '}
            <span className='bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              Worked
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className='relative'>
          {/* Vertical line */}
          <div className='absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-violet-500/30 to-transparent md:left-8' />

          <div className='space-y-8'>
            {experience.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className='relative pl-16 md:pl-20'
              >
                {/* Timeline dot */}
                <div className='absolute left-4 top-5 h-4 w-4 rounded-full border-2 border-violet-500 bg-background shadow-lg shadow-violet-500/30 md:left-6' />

                {/* Card */}
                <div className='rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300'>
                  {/* Header */}
                  <div className='flex flex-wrap items-start justify-between gap-3 mb-4'>
                    <div>
                      <h3 className='text-lg font-bold text-foreground'>
                        {job.role}
                      </h3>
                      <div className='flex items-center gap-1.5 text-violet-400 font-medium mt-0.5'>
                        <Briefcase className='h-3.5 w-3.5' />
                        {job.company}
                      </div>
                    </div>
                    <div className='flex flex-col items-end gap-1 text-sm text-muted-foreground shrink-0'>
                      <div className='flex items-center gap-1'>
                        <Calendar className='h-3.5 w-3.5' />
                        {job.period}
                      </div>
                      <div className='flex items-center gap-1'>
                        <MapPin className='h-3.5 w-3.5' />
                        {job.location}
                      </div>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className='space-y-2'>
                    {job.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className='flex gap-3 text-sm text-muted-foreground'
                      >
                        <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400' />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Type badge */}
                  <div className='mt-4 flex gap-2'>
                    <Badge
                      variant='secondary'
                      className='bg-violet-500/10 text-violet-300 border border-violet-500/20 text-xs'
                    >
                      {job.type}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
