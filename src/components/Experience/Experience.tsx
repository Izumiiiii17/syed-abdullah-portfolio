import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import { SectionHeader } from '../common/SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Experience"
          title="Work Experience &amp; Leadership"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-violet/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      exp.type === 'Work Experience'
                        ? 'border-violet/40 bg-violet/10 text-violet'
                        : 'border-cyan/40 bg-cyan/10 text-cyan'
                    }`}
                  >
                    <Briefcase className="h-3 w-3" />
                    {exp.type}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-cyan">{exp.company}</p>

                <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-violet" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-cyan" />
                    {exp.location}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-void px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
