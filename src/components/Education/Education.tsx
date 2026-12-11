import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, GraduationCap, Rocket } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SectionHeader } from '../common/SectionHeader';

export function Education() {
  const nasaAward = PROFILE.achievements.find((a) => a.id === 'nasa-space-apps-2024');
  const certifications = PROFILE.achievements.filter((a) => a.id !== 'nasa-space-apps-2024');

  return (
    <section id="education" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Credentials"
          title="Education &amp; Achievements"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education column */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <GraduationCap className="h-4 w-4 text-violet" />
              <span>Education</span>
            </h3>

            {PROFILE.education.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-1 flex-col justify-between rounded-2xl border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {edu.institution}
                    </h4>
                    <span className="rounded-md border border-line bg-void px-2.5 py-1 font-mono text-[11px] text-muted">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-cyan">{edu.degree}</p>
                </div>
                <p className="mt-3 font-mono text-xs text-muted">{edu.location}</p>
              </div>
            ))}
          </div>

          {/* Achievements column */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <Award className="h-4 w-4 text-cyan" />
              <span>Certifications &amp; Recognition</span>
            </h3>

            {nasaAward && (
              <div className="rounded-2xl border border-violet/60 bg-gradient-to-br from-surface to-violet/10 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/50 bg-violet/15 px-3 py-1 font-mono text-[11px] font-semibold text-violet">
                    <Rocket className="h-3.5 w-3.5" />
                    {nasaAward.highlight} · {nasaAward.year}
                  </span>
                  {nasaAward.relatedProjectSlug && (
                    <Link
                      to={`/projects/${nasaAward.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-cyan hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
                <h4 className="mt-3 font-display text-lg font-bold text-ink">
                  {nasaAward.title} — {nasaAward.issuer}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {nasaAward.description}
                </p>
              </div>
            )}

            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                      {cert.issuer}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-semibold text-ink">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
