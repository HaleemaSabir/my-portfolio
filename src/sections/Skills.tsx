import { Code2, Layout, Server, Database, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

const icons = [Code2, Layout, Server, Database, Wrench];

export default function Skills() {
  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Skills"
          title="Technologies I work with"
          description="A toolkit I've built through coursework, projects, and hands-on practice."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal key={group.label} delay={idx * 80}>
                <div className="card group h-full p-6 hover:-translate-y-1 hover:border-primary-300 hover:shadow-md dark:hover:border-primary-700">
                  <div className="icon-tile transition-colors group-hover:bg-primary-600 group-hover:text-white dark:group-hover:bg-primary-500 dark:group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">{group.label}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
