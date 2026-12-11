import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const NAV_ITEMS = [
  { label: 'About', target: 'about' },
  { label: 'Arsenal', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'GitHub', target: 'github' },
  { label: 'Experience', target: 'experience' },
  { label: 'Contact', target: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionClick = (targetId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/80 bg-void/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Syed Abdullah Hussaini — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface font-mono text-xs font-semibold tracking-wider text-ink transition-colors group-hover:border-violet group-hover:text-violet">
            <Terminal className="h-4 w-4 text-cyan" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-ink">
              Syed Abdullah
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Observatory · v2026
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleSectionClick(item.target)}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-all hover:border-violet/70 hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            <Download className="h-3.5 w-3.5 text-cyan" />
            <span>Resume</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-line bg-void/95 px-4 pb-5 pt-2 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleSectionClick(item.target)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-violet/50 bg-violet/15 px-4 py-2.5 text-sm font-medium text-ink"
            >
              <Download className="h-4 w-4 text-cyan" />
              <span>Download Resume (PDF)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
