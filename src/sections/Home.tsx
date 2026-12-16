import { ArrowRight, Download, Github, Linkedin, Twitter, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/portfolio';
import { Reveal } from '../components/Section';

export default function Home() {
  return (
    <section className="container-section flex min-h-screen flex-col justify-center pb-16 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-3xl text-center">
        <Reveal>
          <span className="chip">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            Available for opportunities
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m <span className="text-primary-600 dark:text-primary-300">{profile.name}</span>
            <span className="mt-3 block text-xl font-semibold text-slate-600 sm:text-2xl lg:text-3xl dark:text-slate-300">
              {profile.title}
              <span className="animate-blink text-primary-500 dark:text-primary-300">_</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4" /> {profile.location}
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/projects" className="btn-primary w-full sm:w-auto">
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={profile.cvUrl} download className="btn-secondary w-full sm:w-auto">
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-10 flex items-center justify-center gap-3">
            {[
              { href: profile.socials.github, label: 'GitHub', Icon: Github },
              { href: profile.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: profile.socials.twitter, label: 'Twitter', Icon: Twitter },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:-translate-y-1 hover:border-primary-300 hover:text-primary-700 hover:shadow-sm dark:border-charcoal-900 dark:bg-charcoal-600 dark:text-slate-400 dark:hover:border-primary-500 dark:hover:text-primary-300"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
