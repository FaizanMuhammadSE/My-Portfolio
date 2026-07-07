'use client';

import { motion } from 'framer-motion';
import { education, certifications, awards } from '@/lib/data';
import { GraduationCap, Award, BadgeCheck } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

export default function Education() {
  return (
    <section id='education' className='py-24'>
      <div className='container mx-auto px-6 max-w-5xl'>
        {/* Heading */}
        <motion.div {...fadeInUp} className='text-center mb-16'>
          <p className='text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2'>
            Background
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Education &{' '}
            <span className='bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              Certifications
            </span>
          </h2>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-8'>
          {/* Left column: Education + Awards */}
          <div className='space-y-6'>
            {/* Education card */}
            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.55, delay: 0.1 }}
              className='rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300'
            >
              <div className='flex items-center gap-2 text-violet-400 mb-4'>
                <GraduationCap className='h-5 w-5' />
                <h3 className='font-semibold'>Education</h3>
              </div>
              <p className='font-bold text-base mb-1'>{education.degree}</p>
              <p className='text-violet-300 font-medium text-sm mb-1'>
                {education.institution}
              </p>
              <p className='text-muted-foreground text-sm mb-3'>
                {education.period}
              </p>
              <div className='inline-flex items-center gap-2 rounded-lg bg-violet-500/10 border border-violet-500/20 px-3 py-1.5'>
                <span className='text-xs text-muted-foreground'>GPA</span>
                <span className='text-violet-300 font-bold text-sm'>
                  {education.gpa}
                </span>
              </div>
            </motion.div>

            {/* Awards card */}
            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.55, delay: 0.2 }}
              className='rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300'
            >
              <div className='flex items-center gap-2 text-violet-400 mb-4'>
                <Award className='h-5 w-5' />
                <h3 className='font-semibold'>Awards</h3>
              </div>
              <div className='space-y-4'>
                {awards.map((award, idx) => (
                  <div
                    key={idx}
                    className={
                      idx > 0 ? 'pt-4 border-t border-violet-500/10' : ''
                    }
                  >
                    <p className='font-bold text-sm'>{award.title}</p>
                    <p className='text-violet-300 text-xs font-medium mt-0.5'>
                      {award.org}
                    </p>
                    <p className='text-muted-foreground text-sm mt-1'>
                      {award.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column: Certifications */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.55, delay: 0.15 }}
            className='rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300'
          >
            <div className='flex items-center gap-2 text-violet-400 mb-6'>
              <BadgeCheck className='h-5 w-5' />
              <h3 className='font-semibold'>Certifications</h3>
            </div>
            <div className='space-y-4'>
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  className='flex gap-3 p-3 rounded-lg bg-violet-500/5 border border-violet-500/10 hover:border-violet-500/30 hover:bg-violet-500/10 transition-all duration-200'
                >
                  <BadgeCheck className='h-4 w-4 text-violet-400 mt-0.5 shrink-0' />
                  <div>
                    <p className='text-sm font-medium leading-snug'>
                      {cert.name}
                    </p>
                    <p className='text-xs text-muted-foreground mt-0.5'>
                      {cert.issuer}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
