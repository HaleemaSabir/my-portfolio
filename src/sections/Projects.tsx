import { Github, ExternalLink } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card group h-full overflow-hidden hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg dark:hover:border-primary-700">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-300"
          >
            <Github className="h-4 w-4" /> Code
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-300"
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Projects"
          title="Things I've built"
          description="A selection of personal and academic projects that show how I approach building software."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.title} delay={(idx % 2) * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
