'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/lib/data';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section id='projects' className='py-24 relative'>
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(124,58,237,0.07),transparent)]' />

      <div className='relative container mx-auto px-6 max-w-5xl'>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className='text-center mb-16'
        >
          <p className='text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2'>
            Projects
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Work I&apos;m{' '}
            <span className='bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              Proud Of
            </span>
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className='grid md:grid-cols-2 gap-6'>
          {projects.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className='group rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 transition-all duration-300'
            >
              {/* Project header */}
              <div className='flex items-start justify-between mb-3'>
                <div>
                  <h3 className='text-xl font-bold group-hover:text-violet-300 transition-colors'>
                    {project.name}
                  </h3>
                  <p className='text-violet-400 text-sm font-medium'>
                    {project.client}
                  </p>
                </div>
                <ExternalLink className='h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity' />
              </div>

              {/* Description */}
              <p className='text-muted-foreground text-sm mb-4 leading-relaxed'>
                {project.description}
              </p>

              {/* Bullets */}
              <ul className='space-y-1.5 mb-5'>
                {project.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className='flex gap-2.5 text-sm text-muted-foreground'
                  >
                    <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400' />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className='flex flex-wrap gap-1.5'>
                {project.tech.map((t) => (
                  <Badge
                    key={t}
                    variant='secondary'
                    className='bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 transition-colors text-xs'
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
