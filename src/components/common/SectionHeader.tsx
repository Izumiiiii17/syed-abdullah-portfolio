import { ReactNode } from 'react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="mb-2 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-violet">{index}</span>
          <span className="h-px w-5 bg-line" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
