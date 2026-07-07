import { personalInfo } from '@/lib/data';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';

export default function Footer() {
  return (
    <footer className='border-t border-violet-500/20 py-8'>
      <div className='container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4'>
        <p className='text-sm text-muted-foreground'>
          © {new Date().getFullYear()}{' '}
          <span className='text-violet-400 font-medium'>
            {personalInfo.name}
          </span>
          . Built with Next.js & Tailwind CSS.
        </p>

        <div className='flex items-center gap-4'>
          <a
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            className='text-muted-foreground hover:text-violet-400 transition-colors'
            aria-label='GitHub'
          >
            <GitHubIcon className='h-4 w-4' />
          </a>
          <a
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='text-muted-foreground hover:text-violet-400 transition-colors'
            aria-label='LinkedIn'
          >
            <LinkedInIcon className='h-4 w-4' />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className='text-muted-foreground hover:text-violet-400 transition-colors'
            aria-label='Email'
          >
            <Mail className='h-4 w-4' />
          </a>
        </div>
      </div>
    </footer>
  );
}
