import { GraduationCap, Award } from 'lucide-react';
import { education } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function Education() {
  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Education"
          title="Academic background"
          description="The studies and training that shaped how I think about software."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-2">
          {education.map((item, idx) => (
            <Reveal key={item.degree} delay={idx * 100} className={education.length === 1 ? 'lg:col-span-2' : ''}>
              <div className="card h-full p-6 hover:-translate-y-1 hover:border-primary-300 hover:shadow-md sm:p-8 dark:hover:border-primary-700">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span className="icon-tile">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="chip">{item.period}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-primary-700 dark:text-primary-300">{item.school}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.details}</p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
                    >
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-300" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
