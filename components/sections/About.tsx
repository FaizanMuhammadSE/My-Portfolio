'use client';

import { motion } from 'framer-motion';
import { personalInfo, stats } from '@/lib/data';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

export default function About() {
  return (
    <section id='about' className='py-24 relative'>
      <div className='container mx-auto px-6 max-w-5xl'>
        {/* Section heading */}
        <motion.div {...fadeInUp} className='text-center mb-16'>
          <p className='text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2'>
            About Me
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Turning ideas into{' '}
            <span className='bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              real products
            </span>
          </h2>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-12 items-center'>
          {/* Left: Text */}
          <motion.div {...fadeInUp} transition={{ duration: 0.55, delay: 0.1 }}>
            <p className='text-muted-foreground leading-relaxed text-lg mb-6'>
              {personalInfo.objective}
            </p>
            <p className='text-muted-foreground leading-relaxed'>
              Currently working at{' '}
              <span className='text-violet-400 font-medium'>
                Confiz Limited
              </span>
              , I specialize in building scalable frontend systems for
              enterprise clients using modern React ecosystem tools. I care
              deeply about code quality, performance, and test coverage.
            </p>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className='grid grid-cols-2 gap-4'
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className='rounded-xl border border-violet-500/20 bg-violet-500/5 p-6 text-center hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-300'
              >
                <div className='text-3xl font-bold text-violet-400 mb-1'>
                  {stat.value}
                </div>
                <div className='text-sm text-muted-foreground'>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
