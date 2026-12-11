import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { SectionHeader } from '../common/SectionHeader';

export function About() {
  return (
    <section id="about" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering Summary"
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Concise summary */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-violet">
                  Degree
                </div>
                <div className="mt-1 text-sm font-medium text-ink">
                  B.Tech CSE (IoT Specialization)
                </div>
                <div className="text-xs text-muted">Presidency University · 2022–2026</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                  Target Roles
                </div>
                <div className="mt-1 text-sm font-medium text-ink">
                  Software Engineer · Full Stack Developer
                </div>
                <div className="text-xs text-muted">Java, Spring Boot, Angular, React, Cloud</div>
              </div>
            </div>
          </motion.div>

          {/* Uniform 2x2 KPI grid */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="grid grid-cols-2 gap-4 lg:col-span-5"
          >
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/50"
              >
                <div>
                  <div className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-cyan">{stat.label}</div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">{stat.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
