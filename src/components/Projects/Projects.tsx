import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import {
  FEATURED_PROJECT_SLUGS,
  PROJECTS,
  type ProjectFilterCategory,
} from '../../data/projects';
import { SectionHeader } from '../common/SectionHeader';
import { ProjectVisual } from './ProjectVisual';

const FILTERS: ProjectFilterCategory[] = [
  'All',
  'Full Stack',
  'AI/ML',
  'Backend',
  'IoT',
  'Data Science',
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = useMemo(() => {
    const base =
      activeFilter === 'All'
        ? showAllProjects
          ? PROJECTS
          : PROJECTS.filter((p) => FEATURED_PROJECT_SLUGS.includes(p.slug))
        : PROJECTS.filter((p) => p.filterCategories.includes(activeFilter));

    return [...base].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [activeFilter, showAllProjects]);

  return (
    <section id="projects" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="Engineering Case Studies"
          description="Production-grade builds and architecture deep dives. Open any card for full system diagrams and metrics."
          action={
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-cyan/60"
            >
              <Layers className="h-3.5 w-3.5 text-cyan" />
              <span>
                {showAllProjects
                  ? 'Core 6 Featured'
                  : `View All ${PROJECTS.length} Case Studies`}
              </span>
            </button>
          }
        />

        {/* Category Filters */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by engineering discipline"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-violet bg-violet/15 text-ink shadow-sm shadow-violet/15'
                    : 'border-line bg-surface text-muted hover:border-cyan/50 hover:text-ink'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Symmetric 2-column orderly card grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/60 sm:p-6"
            >
              <div>
                <ProjectVisual project={project} compact />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan">
                    {project.categoryLabel}
                  </span>
                  <span className="rounded-full border border-line bg-void px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    {project.provenance}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-muted">{project.subtitle}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>

                {/* Uniform 3-metric row */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {project.metrics.slice(0, 3).map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-line bg-void/80 px-3 py-2"
                    >
                      <div className="truncate font-display text-sm font-bold text-ink">
                        {m.value}
                      </div>
                      <div className="truncate font-mono text-[10px] text-muted">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stack pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-void px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 6 && (
                    <span className="rounded-md border border-line bg-void px-2 py-0.5 font-mono text-[11px] text-cyan">
                      +{project.stack.length - 6}
                    </span>
                  )}
                </div>
              </div>

              {/* Pinned bottom action row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet px-4 py-2 text-xs font-semibold text-void transition-all hover:bg-violet/90"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-void px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-cyan/60"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-cyan" />
                      <span>Repo</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-void px-3 py-2 text-xs font-medium text-muted transition-colors hover:text-ink"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-violet" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
