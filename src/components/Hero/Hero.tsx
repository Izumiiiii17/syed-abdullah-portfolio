import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { QuantumSphereCanvas } from './QuantumSphereCanvas';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-observatory pt-20 pb-14"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-void to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Focused Identity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              {PROFILE.availability}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3 w-3 text-violet" />
              {PROFILE.location}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet">
            {PROFILE.name}
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Software Engineer
            <span className="mt-1.5 block text-2xl font-medium text-cyan sm:text-3xl lg:text-4xl">
              Full Stack · Microservices · Applied AI/ML
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-violet px-5 py-3 text-sm font-semibold text-void shadow-lg shadow-violet/20 transition-all hover:bg-violet/90"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-all hover:border-cyan/60 hover:bg-elevated"
            >
              <Download className="h-4 w-4 text-cyan" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-transparent px-5 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </button>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Backend
              </div>
              <div className="mt-1 text-sm font-medium text-ink">Java · Spring Boot</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Frontend
              </div>
              <div className="mt-1 text-sm font-medium text-ink">Angular · React · TS</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Intelligence
              </div>
              <div className="mt-1 text-sm font-medium text-ink">PyTorch · Qiskit · AI</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Data &amp; Cloud
              </div>
              <div className="mt-1 text-sm font-medium text-ink">MySQL · AWS</div>
            </div>
          </div>
        </motion.div>

        {/* Right: 3D Observatory Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto aspect-square w-full max-w-[430px] rounded-3xl border border-line bg-surface/55 p-3 backdrop-blur-sm">
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <Sparkles className="h-3 w-3 text-violet" />
              <span>SYSTEMS TOPOLOGY</span>
            </div>
            <div className="pointer-events-none absolute right-4 top-4 font-mono text-[10px] text-cyan">
              3D MESH
            </div>

            <div className="h-full w-full">
              <QuantumSphereCanvas />
            </div>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-1.5">
              {PROFILE.heroFloatingLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-md border border-line/90 bg-void/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink backdrop-blur"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
