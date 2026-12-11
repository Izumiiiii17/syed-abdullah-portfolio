import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, Layers } from 'lucide-react';
import { CORE_CONCEPTS, SKILL_CATEGORIES, type SkillItem } from '../../data/skills';
import { getProjectsByTech } from '../../data/projects';
import { SectionHeader } from '../common/SectionHeader';

export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryTitle: string;
    skill: SkillItem;
  }>({
    categoryTitle: SKILL_CATEGORIES[1].title,
    skill: SKILL_CATEGORIES[1].items[0],
  });

  const linkedProjects = getProjectsByTech(selectedSkill.skill.projectSlugs);

  return (
    <section id="skills" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Technology Ecosystem"
          description="Select any skill chip to inspect verified project usage."
        />

        {/* Orderly 3-column aligned skill grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        category.accent === 'violet' ? 'bg-violet' : 'bg-cyan'
                      }`}
                    />
                    <h3 className="font-display text-base font-semibold text-ink">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    {category.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const isSelected = selectedSkill.skill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setSelectedSkill({
                            categoryTitle: category.title,
                            skill: item,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-violet bg-violet/15 text-ink shadow-sm shadow-violet/15'
                            : 'border-line bg-void/75 text-muted hover:border-cyan/60 hover:text-ink'
                        }`}
                      >
                        <Code2
                          className={`h-3 w-3 ${
                            isSelected ? 'text-violet' : 'text-cyan/80'
                          }`}
                        />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Concepts Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/70 px-5 py-3.5">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
            Core Concepts:
          </span>
          {CORE_CONCEPTS.map((concept) => (
            <span
              key={concept}
              className="rounded-md border border-line bg-void px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {concept}
            </span>
          ))}
        </div>

        {/* Aligned Verified Usage Bar */}
        <div className="mt-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-violet">
                {selectedSkill.categoryTitle} · Selected Skill
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {selectedSkill.skill.name}
                </h3>
                <span className="text-xs text-muted">{selectedSkill.skill.note}</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan">
              <Layers className="h-3.5 w-3.5" />
              <span>{linkedProjects.length} Linked Case Studies</span>
            </div>
          </div>

          {linkedProjects.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {linkedProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-line bg-void/80 px-4 py-3 transition-colors hover:border-violet/70"
                >
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold text-ink group-hover:text-violet">
                      {project.title}
                    </div>
                    <div className="truncate text-xs text-muted">{project.categoryLabel}</div>
                  </div>
                  <ArrowUpRight className="ml-2 h-4 w-4 shrink-0 text-muted group-hover:text-cyan" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-xs text-muted">
              Applied in coursework and full-stack schema modeling; no standalone public repository specifically spotlights this store.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
