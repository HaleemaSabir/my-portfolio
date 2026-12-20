import { GraduationCap, Target } from 'lucide-react';
import { about, education } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function About() {
  const degree = education[0];

  return (
    <section id="about" className="section-pad relative">
      <div className="container-section">
        <SectionHeading number="01" label="About" title="A quick introduction" />

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-xl text-lg leading-relaxed text-muted dark:text-ice-200/80">
                  {p}
                </p>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {about.interests.map((interest) => (
                  <span key={interest} className="chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="card p-6 sm:p-8">
              <div className="icon-tile">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-aubergine-700 dark:text-ice-100">
                {degree.degree}
              </h3>
              <p className="mt-2 text-sm text-muted dark:text-ice-200/75">{degree.school}</p>
              <p className="mt-1 text-sm font-semibold text-marigold-600 dark:text-marigold-300">{degree.detail}</p>
              <div className="mt-6 border-t border-ice-300 pt-5 dark:border-ice-200/10">
                <div className="flex items-center gap-2 text-sm font-medium text-aubergine-700 dark:text-ice-100">
                  <Target className="h-4 w-4 text-marigold-500" />
                  Interests
                </div>
                <ul className="mt-3 space-y-2">
                  {about.interests.map((interest) => (
                    <li key={interest} className="flex items-start gap-2 text-sm text-muted dark:text-ice-200/75">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-500" />
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
