import { ArrowRight, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="container-section relative flex min-h-screen flex-col justify-center pb-16 pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-24 hidden h-72 w-72 rounded-full border border-marigold-400/30 sm:block dark:border-marigold-400/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 top-32 hidden h-40 w-40 rounded-full bg-marigold-400/10 sm:block"
      />

      <div className="mx-auto w-full max-w-3xl text-center">
        <span className="chip-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-marigold-500" />
          </span>
          Open to junior developer roles
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-aubergine-700 sm:text-5xl lg:text-6xl dark:text-ice-100">
          {profile.name}
          <span className="mt-3 block font-display text-xl font-semibold text-aubergine-500 sm:text-2xl lg:text-3xl dark:text-marigold-300">
            {profile.headline}
            <span className="animate-blink text-marigold-500 dark:text-marigold-300">_</span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted dark:text-ice-200/75 sm:text-lg">
          {profile.introduction}
        </p>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted dark:text-ice-200/60">
          <MapPin className="h-4 w-4" /> {profile.location}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => go('projects')} className="btn-primary w-full sm:w-auto">
            Explore My Projects <ArrowRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => go('contact')} className="btn-secondary w-full sm:w-auto">
            <Mail className="h-4 w-4" /> Contact Me
          </button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          {[
            { href: `https://github.com/${profile.githubUsername}`, label: 'GitHub', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-aubergine-700/15 bg-white/70 text-aubergine-700 transition-all hover:-translate-y-1 hover:border-marigold-500 hover:text-marigold-600 hover:shadow-sm dark:border-ice-200/15 dark:bg-aubergine-600 dark:text-ice-200 dark:hover:border-marigold-400 dark:hover:text-marigold-300"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
