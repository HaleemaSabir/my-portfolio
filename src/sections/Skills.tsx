import { Code2, Layout, Server, Database, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

const icons = [Code2, Layout, Server, Database, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-section">
        <SectionHeading
          number="02"
          label="Technical Skills"
          title="Technologies I work with"
          description="A toolkit built through coursework, projects, and hands-on practice."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ice-300 bg-ice-300 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5 dark:border-ice-200/10 dark:bg-ice-200/10">
          {skillGroups.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={group.label} delay={idx * 60} className="h-full">
                <div className="group flex h-full flex-col bg-ice-100 p-6 transition-colors duration-300 hover:bg-white dark:bg-aubergine-600 dark:hover:bg-aubergine-500">
                  <span className="kicker-number">0{idx + 1}</span>
                  <div className="mt-4 icon-tile transition-colors group-hover:bg-marigold-400 group-hover:text-aubergine-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-aubergine-700 dark:text-ice-100">
                    {group.label}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted dark:text-ice-200/75">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-marigold-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
