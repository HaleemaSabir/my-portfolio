import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { profile, NAV_SECTIONS } from '../data/portfolio';

export default function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-aubergine-900/10 bg-ice-100 py-10 dark:border-ice-200/10 dark:bg-aubergine-800">
      <div className="container-section flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2.5 text-aubergine-700 dark:text-ice-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-aubergine-700 text-ice-50 dark:bg-marigold-400 dark:text-aubergine-900">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight">Haleema Sabir</span>
        </button>

        <div className="flex items-center gap-2">
          {[
            { href: `https://github.com/${profile.githubUsername}`, label: 'GitHub', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-aubergine-700/15 text-aubergine-700 transition-all hover:-translate-y-0.5 hover:border-marigold-500 hover:text-marigold-600 dark:border-ice-200/15 dark:text-ice-200 dark:hover:border-marigold-400 dark:hover:text-marigold-300"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-sm text-muted dark:text-ice-200/60">
          © {new Date().getFullYear()} Haleema Sabir. All rights reserved.
        </p>
      </div>
      <p className="container-section mt-6 text-center text-xs text-muted-light dark:text-ice-200/40 sm:text-left">
        Sections: {NAV_SECTIONS.map((s) => s.label).join(' · ')}
      </p>
    </footer>
  );
}
