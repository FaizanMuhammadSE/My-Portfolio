'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { blogs } from '@/lib/data';
import { ArrowUpRight, Calendar, Clock, BookOpen } from 'lucide-react';

export default function Blogs() {
  return (
    <section id='blogs' className='py-24 relative overflow-hidden'>
      {/* Background radial gradient */}
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_40%,rgba(124,58,237,0.06),transparent)]' />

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
            My Writing
          </p>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Latest{' '}
            <span className='bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent'>
              Articles & Blogs
            </span>
          </h2>
        </motion.div>

        {/* Blogs Container */}
        <div className='max-w-4xl mx-auto'>
          {blogs.length === 1 ? (
            // Centered layout for a single blog to look highly premium and intentional
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className='group relative rounded-xl border border-violet-500/20 bg-card p-6 md:p-8 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300'
            >
              <a
                href={blogs[0].url}
                target='_blank'
                rel='noopener noreferrer'
                className='block focus:outline-none'
              >
                {/* Meta details */}
                <div className='flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-4'>
                  <div className='flex items-center gap-1.5'>
                    <Calendar className='h-3.5 w-3.5 text-violet-400' />
                    <span>{blogs[0].date}</span>
                  </div>
                  <span className='h-1 w-1 rounded-full bg-violet-500/40' />
                  <div className='flex items-center gap-1.5'>
                    <Clock className='h-3.5 w-3.5 text-violet-400' />
                    <span>{blogs[0].readTime}</span>
                  </div>
                  <span className='h-1 w-1 rounded-full bg-violet-500/40' />
                  <div className='flex items-center gap-1.5'>
                    <BookOpen className='h-3.5 w-3.5 text-violet-400' />
                    <span>Medium Publication</span>
                  </div>
                </div>

                {/* Title & Link icon */}
                <div className='flex items-start justify-between gap-4 mb-3'>
                  <h3 className='text-xl md:text-2xl font-bold text-foreground group-hover:text-violet-300 transition-colors duration-200 leading-snug'>
                    {blogs[0].title}
                  </h3>
                  <div className='rounded-lg bg-violet-500/10 p-2 text-violet-400 group-hover:bg-violet-500/20 group-hover:text-violet-300 transition-colors duration-250 shrink-0 mt-1'>
                    <ArrowUpRight className='h-5 w-5' />
                  </div>
                </div>

                {/* Description */}
                <p className='text-muted-foreground text-sm md:text-base mb-6 leading-relaxed'>
                  {blogs[0].description}
                </p>

                {/* Tags */}
                <div className='flex flex-wrap gap-2'>
                  {blogs[0].tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant='secondary'
                      className='bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/25 transition-colors text-xs py-1 px-2.5'
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </a>
            </motion.div>
          ) : (
            // Grid layout if there are multiple blogs
            <div className='grid md:grid-cols-2 gap-6'>
              {blogs.map((blog, idx) => (
                <motion.div
                  key={blog.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className='group relative rounded-xl border border-violet-500/20 bg-card p-6 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 transition-all duration-300'
                >
                  <a
                    href={blog.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='block h-full focus:outline-none'
                  >
                    {/* Meta details */}
                    <div className='flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-3'>
                      <div className='flex items-center gap-1.5'>
                        <Calendar className='h-3.5 w-3.5 text-violet-400' />
                        {blog.date}
                      </div>
                      <span className='h-1 w-1 rounded-full bg-violet-500/40' />
                      <div className='flex items-center gap-1.5'>
                        <Clock className='h-3.5 w-3.5 text-violet-400' />
                        {blog.readTime}
                      </div>
                    </div>

                    {/* Title & Link icon */}
                    <div className='flex items-start justify-between gap-4 mb-3'>
                      <h3 className='text-lg font-bold text-foreground group-hover:text-violet-300 transition-colors duration-200 leading-snug'>
                        {blog.title}
                      </h3>
                      <div className='rounded-lg bg-violet-500/10 p-1.5 text-violet-400 group-hover:bg-violet-500/20 group-hover:text-violet-300 transition-colors duration-250 shrink-0 mt-0.5'>
                        <ArrowUpRight className='h-4 w-4' />
                      </div>
                    </div>

                    {/* Description */}
                    <p className='text-muted-foreground text-sm mb-5 leading-relaxed line-clamp-3'>
                      {blog.description}
                    </p>

                    {/* Tags */}
                    <div className='flex flex-wrap gap-1.5 mt-auto'>
                      {blog.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant='secondary'
                          className='bg-violet-500/10 text-violet-300 border border-violet-500/20 text-xs py-0.5 px-2'
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
