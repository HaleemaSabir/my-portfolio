import { GraduationCap, BadgeCheck, Award } from 'lucide-react';
import { education, certifications } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="container-section">
        <SectionHeading
          number="05"
          label="Education & Certifications"
          title="Academic background"
          description="The studies and training that shaped how I think about software."
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-2">
          {education.map((item, idx) => (
            <Reveal key={item.degree} delay={idx * 100}>
              <div className="card h-full p-6 hover:-translate-y-1 hover:border-marigold-400/60 hover:shadow-md sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span className="icon-tile">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="chip">{item.period}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-aubergine-700 dark:text-ice-100">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-marigold-600 dark:text-marigold-300">{item.school}</p>
                <p className="mt-1 text-sm font-semibold text-aubergine-700 dark:text-ice-100">{item.detail}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted dark:text-ice-200/75">{item.details}</p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-muted dark:text-ice-200/75">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-marigold-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={120}>
            <div className="card h-full p-6 sm:p-8">
              <div className="icon-tile">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-aubergine-700 dark:text-ice-100">
                Certifications
              </h3>
              {certifications.length === 0 ? (
                <p className="mt-3 text-sm leading-relaxed text-muted dark:text-ice-200/70">
                  No certifications listed yet. This section will be updated as they are earned.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-marigold-100 text-marigold-600 dark:bg-marigold-400/10 dark:text-marigold-300">
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-aubergine-700 dark:text-ice-100">{cert.name}</p>
                        <p className="mt-0.5 text-sm text-muted dark:text-ice-200/70">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
