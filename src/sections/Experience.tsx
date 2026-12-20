import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Experience"
          title="Where I've built and learned"
          description="Practical work completed during my degree and personal projects."
        />

        <div className="mx-auto mt-12 max-w-3xl sm:mt-14">
          {experience.roles.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 100}>
              <div className="relative border-l border-aubergine-700/20 pb-10 pl-8 last:pb-0 dark:border-ice-200/20">
                <span className="absolute -left-[21px] top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-aubergine-700/15 bg-white text-aubergine-700 dark:border-ice-200/15 dark:bg-aubergine-600 dark:text-marigold-300">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-base font-semibold text-aubergine-700 dark:text-ice-100">{item.role}</h3>
                  <span className="chip">{item.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-marigold-600 dark:text-marigold-300">{item.org}</p>
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted dark:text-ice-200/75"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-500" />
                      {point}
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
