import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../../data/projects';
import { ProjectVisual } from '../../components/Projects/ProjectVisual';
import { ArchitectureExplorer } from '../../components/Projects/ArchitectureExplorer';
import { ProjectCharts } from '../../components/Projects/ProjectCharts';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-4 pt-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Case Study Not Found</h1>
        <p className="mt-3 text-sm text-muted">
          The requested project identifier does not match a verified case study.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-sm font-semibold text-void"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Link>
      </main>
    );
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <main className="bg-observatory pb-24 pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>

        {/* Case Study Header */}
        <div className="mt-6 rounded-3xl border border-line bg-surface/90 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-violet/40 bg-violet/15 px-3 py-1 font-mono text-xs text-violet">
              {project.categoryLabel}
            </span>
            <span className="rounded-full border border-line bg-void px-3 py-1 font-mono text-xs text-cyan">
              {project.provenance}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-cyan">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-violet px-4 py-2.5 text-xs font-semibold text-void hover:bg-violet/90"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>View GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan/60 bg-cyan/10 px-4 py-2.5 text-xs font-semibold text-cyan hover:bg-cyan/20"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Deployment</span>
              </a>
            )}
          </div>
        </div>

        {/* Visual Showcase + Metrics */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProjectVisual project={project} />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-violet">
                Performance &amp; Scope Metrics
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line bg-void p-3.5">
                    <div className="font-display text-xl font-bold text-ink">{m.value}</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase text-cyan">
                      {m.label}
                    </div>
                    {m.note && <div className="mt-1 text-[11px] text-muted">{m.note}</div>}
                  </div>
                ))}
              </div>
            </div>

            {project.metricsDisclaimer && (
              <p className="mt-4 rounded-xl border border-line/80 bg-void/70 p-3 text-[11px] leading-relaxed text-muted">
                {project.metricsDisclaimer}
              </p>
            )}
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet">
              <Lightbulb className="h-4 w-4" />
              <span>Problem Statement</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.problemStatement}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan">
              <Wrench className="h-4 w-4" />
              <span>Engineering Solution</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.solutionSummary}</p>
          </div>
        </div>

        {/* Interactive Architecture Explorer */}
        <div className="mt-8">
          <ArchitectureExplorer nodes={project.architectureNodes} projectTitle={project.title} />
        </div>

        {/* Optional Benchmark Chart */}
        <div className="mt-8">
          <ProjectCharts project={project} />
        </div>

        {/* Key Features & Technical Implementation */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-6">
            <h2 className="font-display text-xl font-semibold text-ink">Key Capabilities</h2>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-xl font-semibold text-ink">
                Implementation Deep Dive
              </h2>
              <div className="mt-4 space-y-4">
                {project.implementationHighlights.map((block) => (
                  <div key={block.title}>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-violet">
                      {block.title}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                      {block.points.map((pt) => (
                        <li key={pt}>• {pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-xl font-semibold text-ink">
                Challenges &amp; Learnings
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {project.challengesAndLearnings.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full Technology Stack */}
        <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
          <div className="font-mono text-xs uppercase tracking-wider text-muted">
            Verified Technology Stack
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-line bg-void px-3 py-1.5 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Explore Next Case Studies */}
        <div className="mt-12">
          <h2 className="font-display text-lg font-semibold text-ink">
            More Engineering Case Studies
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                to={`/projects/${other.slug}`}
                className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/60"
              >
                <div className="font-mono text-[10px] uppercase text-cyan">
                  {other.categoryLabel}
                </div>
                <div className="mt-2 font-display text-base font-semibold text-ink">
                  {other.title}
                </div>
                <div className="mt-1 text-xs text-muted">{other.subtitle}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
