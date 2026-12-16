import { Briefcase, Presentation, BadgeCheck } from 'lucide-react';
import { experience } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

function TimelineItem({
  role,
  org,
  period,
  points,
  icon: Icon,
}: {
  role: string;
  org: string;
  period: string;
  points: string[];
  icon: typeof Briefcase;
}) {
  return (
    <div className="relative border-l border-slate-200 pb-10 pl-8 last:pb-0 dark:border-charcoal-800">
      <span className="absolute -left-[21px] top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-primary-700 dark:border-charcoal-800 dark:bg-charcoal-600 dark:text-primary-300">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{role}</h3>
        <span className="chip">{period}</span>
      </div>
      <p className="mt-1 text-sm font-medium text-primary-700 dark:text-primary-300">{org}</p>
      <ul className="mt-3 space-y-2">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500 dark:bg-primary-400" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Experience"
          title="Where I've learned and contributed"
          description="Internships, teaching roles, and the certifications I've earned along the way."
        />

        <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-3">
          <Reveal>
            <div>
              <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:text-sm dark:text-slate-400">
                Internships
              </h3>
              <div>
                {experience.internships.map((item) => (
                  <TimelineItem key={item.role} {...item} icon={Briefcase} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:text-sm dark:text-slate-400">
                Teaching
              </h3>
              <div>
                {experience.teaching.map((item) => (
                  <TimelineItem key={item.role} {...item} icon={Presentation} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div>
              <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:text-sm dark:text-slate-400">
                Certifications
              </h3>
              <div className="space-y-4">
                {experience.certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="card flex items-start gap-4 p-5 hover:border-primary-300 dark:hover:border-primary-700"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-950/50 dark:text-accent-300">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{cert.name}</p>
                      <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
