import { Target, Sparkles, GraduationCap } from 'lucide-react';
import { about } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function About() {
  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="About Me"
          title="A quick introduction"
          description="Who I am, what drives me, and where I'm headed."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6 sm:p-8">
              <div className="icon-tile">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">Background</h3>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{about.background}</p>
              <ul className="mt-5 space-y-2">
                {about.educationHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500 dark:bg-primary-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card h-full p-6 sm:p-8">
              <div className="icon-tile">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">Career Goals</h3>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{about.goals}</p>
              <h3 className="mt-6 text-lg font-semibold text-slate-900 dark:text-white">Interests</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span key={interest} className="chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-primary-200 bg-primary-50 p-5 sm:p-6 dark:border-primary-900/50 dark:bg-primary-950/30">
            <GraduationCap className="h-6 w-6 shrink-0 text-primary-700 dark:text-primary-300" />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">Currently: </span>
              a recent Software Engineering graduate building personal projects and looking for a junior
              developer role where I can grow.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
