'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { skills } from '@/lib/data';
import { Code2, Layers, TestTube2, Wrench, Box } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  Frontend: <Code2 className='h-4 w-4' />,
  'State & Data': <Layers className='h-4 w-4' />,
  Testing: <TestTube2 className='h-4 w-4' />,
  Tools: <Wrench className='h-4 w-4' />,
  Other: <Box className='h-4 w-4' />,
};

export default function Skills() {
  return (
    <section id='skills' className='py-24 relative'>
      {/* Subtle background glow */}
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(124,58,237,0.08),transparent)]' />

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
            Skills
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            My{' '}
            <span className='bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              Tech Stack
            </span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {Object.entries(skills).map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className='rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300'
            >
              {/* Category header */}
              <div className='flex items-center gap-2 mb-4'>
                <span className='text-violet-400'>
                  {categoryIcons[category]}
                </span>
                <h3 className='font-semibold text-sm tracking-wide'>
                  {category}
                </h3>
              </div>

              {/* Skill badges */}
              <div className='flex flex-wrap gap-2'>
                {items.map((skill, skillIdx) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: catIdx * 0.06 + skillIdx * 0.04,
                    }}
                  >
                    <Badge
                      variant='secondary'
                      className='bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 hover:text-violet-200 transition-all duration-200 cursor-default text-xs'
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
