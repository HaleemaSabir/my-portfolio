import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

function BotanicalArt() {
  return (
    <div aria-hidden="true" className="relative h-[380px] w-full max-w-md sm:h-[460px] lg:h-[540px]">
      <div className="absolute inset-0 rounded-t-full border border-aubergine-700/20 dark:border-ice-200/20" />
      <div className="absolute inset-4 rounded-t-full border border-marigold-400/40" />

      <svg
        viewBox="0 0 300 460"
        className="absolute inset-0 h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMax meet"
      >
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M ${60 + i * 60} 440 C ${40 + i * 60} ${340 - i * 20}, ${100 + i * 45} ${300 - i * 30}, ${
              80 + i * 50
            } ${180 - i * 25}`}
            stroke="#EAAA00"
            strokeWidth="1.2"
            className="opacity-70 dark:opacity-90"
          />
        ))}

        {[
          { x: 80, y: 180, r: 16 },
          { x: 130, y: 145, r: 11 },
          { x: 185, y: 190, r: 14 },
          { x: 235, y: 150, r: 9 },
          { x: 110, y: 260, r: 8 },
          { x: 170, y: 285, r: 12 },
        ].map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r={c.r} stroke="#3A0F34" strokeWidth="1.2" className="opacity-60 dark:opacity-80" />
        ))}

        {[
          { x: 80, y: 180, r: 6 },
          { x: 185, y: 190, r: 5 },
          { x: 170, y: 285, r: 4 },
        ].map((c, i) => (
          <circle key={`f-${i}`} cx={c.x} cy={c.y} r={c.r} fill="#EAAA00" className="opacity-90" />
        ))}

        <path d="M 60 440 L 240 440" stroke="#3A0F34" strokeWidth="1" className="opacity-40 dark:opacity-60" />
        <path d="M 40 400 L 100 400 M 40 400 L 40 440" stroke="#737780" strokeWidth="0.75" className="opacity-50" />
      </svg>

      <span className="absolute -left-2 top-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted dark:text-ice-200/60">
        HS — 01
      </span>
      <span className="absolute bottom-4 right-0 font-mono text-[10px] uppercase tracking-[0.25em] text-muted dark:text-ice-200/60">
        Software / Design
      </span>
    </div>
  );
}

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="container-section flex min-h-screen flex-col justify-center pb-16 pt-28 sm:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="chip-accent">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-marigold-500" />
                </span>
                Open to junior developer roles
              </span>
            </div>

            <p className="mt-8 font-display text-lg italic text-aubergine-600 dark:text-marigold-300">
              Building ideas into <span className="text-marigold-500">meaningful</span> digital experiences.
            </p>

            <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight text-aubergine-700 sm:text-6xl lg:text-7xl dark:text-ice-100">
              Haleema
              <br />
              Sabir
            </h1>

            <div className="mt-6 flex items-center gap-4">
              <span className="h-px w-12 bg-marigold-400" />
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted dark:text-ice-200/70">
                {profile.headline}
              </p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted dark:text-ice-200/75 sm:text-lg">
              {profile.introduction}
            </p>

            <p className="mt-4 flex items-center gap-1.5 text-sm text-muted dark:text-ice-200/60">
              <MapPin className="h-4 w-4" /> {profile.location}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => go('projects')} className="btn-primary w-fit">
                Explore Projects <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => go('contact')} className="btn-secondary w-fit">
                <Mail className="h-4 w-4" /> Contact Me
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <BotanicalArt />
          </div>
        </div>
      </div>
    </section>
  );
}
