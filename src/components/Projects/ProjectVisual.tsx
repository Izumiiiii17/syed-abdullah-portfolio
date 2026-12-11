import type { ProjectCaseStudy } from '../../data/projects';

interface ProjectVisualProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? 'h-56' : 'h-72 sm:h-80';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-line bg-void ${heightClass}`}
      aria-label={`${project.title} conceptual visualization`}
    >
      {/* Subtle engineering grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37,41,54,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,41,54,0.6) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top badge */}
      <div className="relative z-10 flex items-center justify-between border-b border-line/70 bg-surface/80 px-4 py-2 backdrop-blur-sm">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Conceptual Visualization · {project.repoName ?? 'Embedded'}
        </span>
        <span
          className={`h-2 w-2 rounded-full ${
            project.accent === 'violet' ? 'bg-violet' : 'bg-cyan'
          }`}
        />
      </div>

      {/* Specialized visual per project */}
      <div className="relative z-10 flex h-[calc(100%-34px)] items-center justify-center p-4">
        {project.visualType === 'quantum-climate' && (
          <svg viewBox="0 0 420 190" className="h-full w-full" role="img" aria-label="4-qubit quantum circuit diagram">
            {[0, 1, 2, 3].map((q) => {
              const y = 32 + q * 38;
              return (
                <g key={q}>
                  <text x="14" y={y + 4} fill="#9299A6" fontSize="11" fontFamily="monospace">
                    q[{q}]
                  </text>
                  <line x1="48" y1={y} x2="392" y2={y} stroke="#252936" strokeWidth="1.5" />
                  <rect x="78" y={y - 13} width="26" height="26" rx="5" fill="#10131A" stroke="#8B7CFF" strokeWidth="1.4" />
                  <text x="91" y={y + 4} textAnchor="middle" fill="#F5F5F5" fontSize="11" fontFamily="monospace">
                    H
                  </text>
                  <rect x="142" y={y - 13} width="46" height="26" rx="5" fill="#10131A" stroke="#36D6C5" strokeWidth="1.4" />
                  <text x="165" y={y + 4} textAnchor="middle" fill="#36D6C5" fontSize="10" fontFamily="monospace">
                    Ry(θ{q})
                  </text>
                </g>
              );
            })}
            {/* CNOT entangling links */}
            <line x1="232" y1="32" x2="232" y2="70" stroke="#8B7CFF" strokeWidth="1.6" />
            <circle cx="232" cy="32" r="4.5" fill="#8B7CFF" />
            <circle cx="232" cy="70" r="8" fill="#10131A" stroke="#8B7CFF" strokeWidth="1.6" />
            <line x1="264" y1="70" x2="264" y2="108" stroke="#36D6C5" strokeWidth="1.6" />
            <circle cx="264" cy="70" r="4.5" fill="#36D6C5" />
            <circle cx="264" cy="108" r="8" fill="#10131A" stroke="#36D6C5" strokeWidth="1.6" />
            <line x1="296" y1="108" x2="296" y2="146" stroke="#8B7CFF" strokeWidth="1.6" />
            <circle cx="296" cy="108" r="4.5" fill="#8B7CFF" />
            <circle cx="296" cy="146" r="8" fill="#10131A" stroke="#8B7CFF" strokeWidth="1.6" />
            {/* Measurement box */}
            <rect x="334" y="20" width="44" height="138" rx="8" fill="#10131A" stroke="#252936" strokeWidth="1.4" />
            <text x="356" y="84" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="monospace">
              ⟨Z⟩
            </text>
            <text x="356" y="102" textAnchor="middle" fill="#36D6C5" fontSize="9" fontFamily="monospace">
              +18%
            </text>
          </svg>
        )}

        {project.visualType === 'nutrition-dashboard' && (
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            <div className="col-span-2 rounded-xl border border-line bg-surface/90 p-3">
              <div className="font-mono text-[10px] uppercase text-muted">Mifflin-St Jeor TDEE</div>
              <div className="mt-1 font-display text-2xl font-bold text-ink">2,840 kcal</div>
              <div className="mt-3 space-y-2">
                {[
                  { label: 'Protein 30%', w: '72%', c: 'bg-cyan' },
                  { label: 'Carbs 48%', w: '86%', c: 'bg-violet' },
                  { label: 'Fats 22%', w: '54%', c: 'bg-ink/70' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between font-mono text-[10px] text-muted">
                      <span>{m.label}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-void">
                      <div className={`h-1.5 rounded-full ${m.c}`} style={{ width: m.w }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface/90 p-3">
              <div className="font-mono text-[10px] text-cyan">GEMINI AI</div>
              <div>
                <div className="text-xs font-semibold text-ink">SDG 2 &amp; 3</div>
                <div className="mt-1 font-mono text-[10px] text-muted">PWA Offline Ready</div>
              </div>
              <div className="rounded bg-violet/15 px-2 py-1 text-center font-mono text-[10px] text-violet">
                1,250 Study
              </div>
            </div>
          </div>
        )}

        {project.visualType === 'greenhouse-earth' && (
          <svg viewBox="0 0 420 190" className="h-full w-full" role="img" aria-label="Atmospheric observation grid">
            <circle cx="145" cy="95" r="68" fill="#10131A" stroke="#36D6C5" strokeOpacity="0.45" strokeWidth="1.5" />
            <ellipse cx="145" cy="95" rx="68" ry="26" fill="none" stroke="#252936" strokeWidth="1" />
            <ellipse cx="145" cy="95" rx="28" ry="68" fill="none" stroke="#252936" strokeWidth="1" />
            <circle cx="122" cy="76" r="5" fill="#FF6B6B" />
            <circle cx="122" cy="76" r="12" fill="#FF6B6B" fillOpacity="0.2" />
            <circle cx="172" cy="108" r="4.5" fill="#36D6C5" />
            <circle cx="172" cy="108" r="11" fill="#36D6C5" fillOpacity="0.2" />
            <circle cx="152" cy="62" r="4" fill="#8B7CFF" />
            <rect x="242" y="28" width="154" height="134" rx="10" fill="#10131A" stroke="#252936" />
            <text x="256" y="52" fill="#36D6C5" fontSize="10" fontFamily="monospace">
              NASA FIRMS STREAM
            </text>
            <text x="256" y="76" fill="#F5F5F5" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
              500+ pts / day
            </text>
            <text x="256" y="100" fill="#9299A6" fontSize="10" fontFamily="monospace">
              Load: 3.0s → 1.5s
            </text>
            <text x="256" y="120" fill="#9299A6" fontSize="10" fontFamily="monospace">
              Search: -30% latency
            </text>
            <rect x="256" y="134" width="122" height="16" rx="4" fill="#161A24" />
            <rect x="256" y="134" width="94" height="16" rx="4" fill="#36D6C5" fillOpacity="0.35" />
          </svg>
        )}

        {project.visualType === 'microservices-mesh' && (
          <svg viewBox="0 0 420 190" className="h-full w-full" role="img" aria-label="StayFinder microservices mesh">
            {/* Gateway */}
            <rect x="18" y="68" width="84" height="54" rx="8" fill="#10131A" stroke="#8B7CFF" strokeWidth="1.5" />
            <text x="60" y="92" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontWeight="bold">
              API Gateway
            </text>
            <text x="60" y="108" textAnchor="middle" fill="#8B7CFF" fontSize="9" fontFamily="monospace">
              :8087
            </text>
            {/* Connectors */}
            <path d="M102 95 L146 42 M102 95 L146 95 M102 95 L146 148" stroke="#36D6C5" strokeOpacity="0.6" strokeWidth="1.4" />
            {/* Services */}
            {[
              { y: 22, label: 'Auth / JWT' },
              { y: 75, label: 'Hotel & Room' },
              { y: 128, label: 'Booking & Pay' },
            ].map((s) => (
              <g key={s.label}>
                <rect x="146" y={s.y} width="106" height="40" rx="7" fill="#10131A" stroke="#252936" strokeWidth="1.3" />
                <text x="199" y={s.y + 24} textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="monospace">
                  {s.label}
                </text>
              </g>
            ))}
            <path d="M252 148 L296 112" stroke="#8B7CFF" strokeDasharray="4 3" strokeWidth="1.5" />
            <rect x="296" y="78" width="106" height="62" rx="8" fill="#10131A" stroke="#36D6C5" strokeWidth="1.4" />
            <text x="349" y="104" textAnchor="middle" fill="#36D6C5" fontSize="10" fontFamily="monospace">
              RabbitMQ
            </text>
            <text x="349" y="122" textAnchor="middle" fill="#9299A6" fontSize="9" fontFamily="monospace">
              Notify Async
            </text>
          </svg>
        )}

        {project.visualType === 'iot-safety' && (
          <div className="flex w-full max-w-md items-center justify-between gap-2">
            {[
              { title: 'MQ Sensor', sub: 'Cabin Alcohol', border: 'border-cyan/60' },
              { title: 'RPi Zero', sub: 'Python Edge AI', border: 'border-violet/70' },
              { title: 'Relay Lock', sub: '< 1s Cutoff', border: 'border-cyan/60' },
            ].map((block, i) => (
              <div key={block.title} className="flex flex-1 items-center gap-2">
                <div className={`w-full rounded-xl border ${block.border} bg-surface p-3 text-center`}>
                  <div className="font-mono text-xs font-semibold text-ink">{block.title}</div>
                  <div className="mt-1 font-mono text-[10px] text-muted">{block.sub}</div>
                </div>
                {i < 2 && <span className="font-mono text-xs text-cyan">→</span>}
              </div>
            ))}
          </div>
        )}

        {project.visualType === 'web3-rl' && (
          <div className="grid w-full max-w-md grid-cols-2 gap-3">
            <div className="rounded-xl border border-violet/60 bg-surface p-3">
              <div className="font-mono text-[10px] text-violet">OPENENV RL LOOP</div>
              <div className="mt-2 font-mono text-xs text-ink">/reset → /step → /state</div>
              <div className="mt-2 text-[11px] text-muted">
                Verify · Price · Multi-round Bargaining
              </div>
            </div>
            <div className="rounded-xl border border-cyan/50 bg-surface p-3">
              <div className="font-mono text-[10px] text-cyan">SOLIDITY ESCROW</div>
              <div className="mt-2 font-mono text-xs text-ink">ArtifactProvenance</div>
              <div className="mt-2 text-[11px] text-muted">
                Next.js 14 + Prisma + Socket.io
              </div>
            </div>
          </div>
        )}

        {project.visualType === 'food-ordering' && (
          <div className="w-full max-w-md rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="font-display text-sm font-semibold text-ink">Borgir Discovery UI</span>
              <span className="rounded bg-cyan/15 px-2 py-0.5 font-mono text-[10px] text-cyan">
                Vercel Live
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Burgers', 'Combos', 'Cart Context'].map((item) => (
                <div key={item} className="rounded-lg border border-line bg-void p-2.5 text-center font-mono text-[10px] text-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualType === 'neuro-fuzzy' && (
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4">
            <div>
              <div className="font-mono text-[10px] text-violet">20 MAMDANI RULES</div>
              <div className="mt-1 text-sm font-semibold text-ink">5 Clinical Vitals</div>
              <div className="mt-1 font-mono text-[11px] text-muted">scikit-fuzzy + MLP ANN</div>
            </div>
            <div className="rounded-xl border border-cyan/50 bg-cyan/10 px-3 py-2 text-center font-mono text-xs text-cyan">
              4 Risk Tiers
            </div>
          </div>
        )}

        {project.visualType === 'editorial-blog' && (
          <div className="grid w-full max-w-md grid-cols-2 gap-2.5">
            {['Tech Hub', 'Fitness & Health Hub', 'Food Hub', 'Money Hub'].map((hub) => (
              <div key={hub} className="rounded-lg border border-line bg-surface px-3 py-2.5 font-mono text-xs text-ink">
                {hub}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
