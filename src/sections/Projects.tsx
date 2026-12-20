import { Github, ExternalLink, Loader2, AlertTriangle, FolderSearch, Sparkles } from 'lucide-react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { featuredProjects, profile, type FeaturedProject, type Repo } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

function AbstractCover({ seedName }: { seedName: string }) {
  // Deterministic pseudo-random layout so each repo gets a stable, unique cover.
  const seed = Array.from(seedName).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const shapes = [
    { left: `${8 + (seed % 20)}%`, top: `${15 + (seed % 25)}%`, size: 40 + (seed % 40), rotate: seed % 60 },
    { left: `${45 + (seed % 15)}%`, top: `${10 + (seed % 30)}%`, size: 26 + (seed % 30), rotate: (seed * 2) % 90 },
    { left: `${25 + (seed % 30)}%`, top: `${55 + (seed % 20)}%`, size: 30 + (seed % 36), rotate: (seed * 3) % 45 },
  ];
  return (
    <div className="relative h-40 overflow-hidden bg-aubergine-700 sm:h-44">
      <div className="absolute inset-0 opacity-60">
        {shapes.map((s, i) => (
          <div
            key={i}
            aria-hidden="true"
            className={i === 1 ? 'absolute rounded-full bg-marigold-400/40' : 'absolute rounded-xl bg-ice-200/15'}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              transform: `rotate(${s.rotate}deg)`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-sm font-medium tracking-widest text-marigold-300">
          {'</>'}
        </span>
      </div>
    </div>
  );
}

function FeaturedCard({ project, repo }: { project: FeaturedProject; repo?: Repo }) {
  const githubUrl = repo ? repo.html_url : `https://github.com/${profile.githubUsername}/${project.repoName}`;
  return (
    <div className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-marigold-500/60 hover:shadow-lg">
      <AbstractCover seedName={project.repoName} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-marigold-500" />
          <span className="font-mono text-xs uppercase tracking-widest text-marigold-600 dark:text-marigold-300">
            Featured
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-aubergine-700 dark:text-ice-100">
          {project.displayName ?? project.repoName}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted dark:text-ice-200/75">{project.overview}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted dark:text-ice-200/75">
          <span className="font-semibold text-aubergine-700 dark:text-ice-100">Problem it addresses: </span>
          {project.problem}
        </p>
        <ul className="mt-3 space-y-1.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-muted dark:text-ice-200/75">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-500" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4 pt-2 mt-auto">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="link-accent">
            <Github className="h-4 w-4" /> GitHub Repository
          </a>
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="link-accent">
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function OtherRepoCard({ repo }: { repo: Repo }) {
  const tags = repo.topics.slice(0, 4);
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="card group flex h-full flex-col p-5 hover:-translate-y-1 hover:border-marigold-500/60 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 truncate text-sm font-semibold text-aubergine-700 group-hover:text-marigold-600 dark:text-ice-100 dark:group-hover:text-marigold-300">
          {repo.name}
        </h3>
        <Github className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-marigold-600 dark:text-ice-200/60 dark:group-hover:text-marigold-300" />
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted dark:text-ice-200/75">
        {repo.description || 'No description provided in the repository yet.'}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5 pt-2 mt-auto">
        {repo.language ? (
          <span className="chip">{repo.language}</span>
        ) : null}
        {tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}

export default function Projects() {
  const { status, repos, error, retry } = useGitHubRepos(profile.githubUsername);

  const matchedFeatured = featuredProjects
    .map((fp) => ({ fp, repo: repos.find((r) => r.name.toLowerCase() === fp.repoName.toLowerCase()) }))
    .filter(({ fp, repo }) => repo || fp.repoName);

  const featuredNames = new Set(featuredProjects.map((f) => f.repoName.toLowerCase()));
  const otherRepos = repos.filter((r) => !featuredNames.has(r.name.toLowerCase()));

  return (
    <section id="projects" className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Projects"
          title="Featured work"
          description="Highlighted repositories from my GitHub, with context on what each project does and why it exists."
        />

        {featuredProjects.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2">
            {matchedFeatured.map(({ fp, repo }, idx) => (
              <Reveal key={fp.repoName} delay={(idx % 2) * 100}>
                <FeaturedCard project={fp} repo={repo} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-dashed border-aubergine-700/25 p-6 text-center sm:mt-14 dark:border-ice-200/25">
            <Sparkles className="mx-auto h-6 w-6 text-marigold-500" />
            <p className="mt-3 text-sm leading-relaxed text-muted dark:text-ice-200/75">
              Featured projects will appear here once the most important repositories are selected. Your public
              GitHub repositories are shown below in the meantime.
            </p>
          </div>
        )}

        <div className="mt-16 sm:mt-20">
          <h3 className="text-center font-display text-2xl font-semibold text-aubergine-700 dark:text-ice-100">
            Other GitHub Projects
          </h3>
          <p className="section-lede mt-2">
            Pulled live from my public GitHub repositories — names and descriptions come directly from GitHub.
          </p>

          <div className="mt-10">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <Loader2 className="h-7 w-7 animate-spin text-marigold-500" />
                <p className="text-sm text-muted dark:text-ice-200/70">Loading repositories from GitHub…</p>
              </div>
            )}

            {status === 'error' && (
              <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-aubergine-700/15 bg-white p-8 text-center dark:border-ice-200/15 dark:bg-aubergine-600">
                <AlertTriangle className="h-7 w-7 text-marigold-600 dark:text-marigold-300" />
                <p className="text-sm text-muted dark:text-ice-200/75">{error}</p>
                <button type="button" onClick={retry} className="btn-secondary mt-1">
                  Try Again
                </button>
              </div>
            )}

            {status === 'empty' && (
              <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-dashed border-aubergine-700/25 p-8 text-center dark:border-ice-200/25">
                <FolderSearch className="h-7 w-7 text-marigold-500" />
                <p className="text-sm leading-relaxed text-muted dark:text-ice-200/75">
                  No public repositories to show yet. Once public repos exist on the linked GitHub account, they
                  will appear here automatically.
                </p>
              </div>
            )}

            {status === 'success' && otherRepos.length === 0 && (
              <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-dashed border-aubergine-700/25 p-8 text-center dark:border-ice-200/25">
                <FolderSearch className="h-7 w-7 text-marigold-500" />
                <p className="text-sm leading-relaxed text-muted dark:text-ice-200/75">
                  All public repositories are currently featured above.
                </p>
              </div>
            )}

            {status === 'success' && otherRepos.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {otherRepos.map((repo, idx) => (
                  <Reveal key={repo.id} delay={(idx % 3) * 60}>
                    <OtherRepoCard repo={repo} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
