import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-void py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-sm font-semibold text-ink">
            {PROFILE.name}
          </div>
          <p className="mt-1 font-mono text-xs text-muted">
            Midnight Engineering · Digital Observatory · Bangalore, India
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-lg border border-line bg-surface p-2 text-muted transition-colors hover:border-violet hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-lg border border-line bg-surface p-2 text-muted transition-colors hover:border-cyan hover:text-ink"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="rounded-lg border border-line bg-surface p-2 text-muted transition-colors hover:border-violet hover:text-ink"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-cyan"
          >
            <ArrowUp className="h-3.5 w-3.5 text-cyan" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
