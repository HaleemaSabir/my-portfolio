import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, Code2 } from 'lucide-react';
import { profile } from '../data/portfolio';

const socialLinks = [
  { href: profile.socials.github, label: 'GitHub', Icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: profile.socials.twitter, label: 'Twitter', Icon: Twitter },
  { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
];

const linkStyles =
  'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700 dark:border-charcoal-900 dark:text-slate-400 dark:hover:border-primary-500 dark:hover:text-primary-300';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-charcoal-800">
      <div className="container-section flex flex-col items-center justify-between gap-6 text-center sm:text-left sm:flex-row">
        <Link to="/" className="flex items-center gap-2.5 text-slate-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight">Haleema Sabir</span>
        </Link>

        <div className="flex items-center gap-2">
          {socialLinks.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={linkStyles}>
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Haleema Sabir. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
