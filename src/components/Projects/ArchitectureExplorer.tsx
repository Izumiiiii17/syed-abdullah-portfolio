import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Database, Network, Server } from 'lucide-react';
import type { ArchitectureNode } from '../../data/projects';

interface ArchitectureExplorerProps {
  nodes: ArchitectureNode[];
  projectTitle: string;
}

const LAYER_STYLES: Record<string, string> = {
  Client: 'border-cyan/60 text-cyan bg-cyan/10',
  Gateway: 'border-violet/70 text-violet bg-violet/15',
  Service: 'border-line text-ink bg-elevated',
  Data: 'border-cyan/40 text-cyan bg-surface',
  Async: 'border-violet/50 text-violet bg-surface',
  Hardware: 'border-cyan/60 text-cyan bg-surface',
  AI: 'border-violet/70 text-violet bg-violet/15',
};

export function ArchitectureExplorer({ nodes, projectTitle }: ArchitectureExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  if (!nodes.length || !activeNode) return null;

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            <Network className="h-3.5 w-3.5" />
            <span>Interactive System Architecture Explorer</span>
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink">
            {projectTitle} Service &amp; Data Flow
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-void px-3 py-1 font-mono text-xs text-muted">
          <Activity className="h-3.5 w-3.5 text-violet" />
          Click any node to inspect runtime &amp; contracts
        </span>
      </div>

      {/* Animated Topology Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode.id;
          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              whileHover={{ y: -2 }}
              className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-violet bg-violet/15 shadow-lg shadow-violet/10'
                  : 'border-line bg-void/80 hover:border-cyan/50 hover:bg-elevated'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-muted">
                  NODE {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                    LAYER_STYLES[node.layer] ?? 'border-line text-muted bg-surface'
                  }`}
                >
                  {node.layer}
                </span>
              </div>

              <div className="mt-3">
                <div className="font-display text-sm font-semibold text-ink group-hover:text-violet">
                  {node.name}
                </div>
                <div className="mt-1 font-mono text-[11px] text-cyan">{node.portOrRuntime}</div>
              </div>

              {/* Animated packet flow bar */}
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-surface">
                <motion.div
                  className="h-full w-1/3 rounded-full bg-gradient-to-r from-violet to-cyan"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.25,
                  }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Inspector Panel */}
      <div className="mt-6 rounded-xl border border-line bg-void/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <div className="flex items-center gap-2.5">
            <Server className="h-4 w-4 text-violet" />
            <h4 className="font-display text-base font-semibold text-ink">{activeNode.name}</h4>
          </div>
          <span className="font-mono text-xs text-cyan">{activeNode.portOrRuntime}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">{activeNode.responsibility}</p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-line bg-surface/70 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Cpu className="h-3 w-3 text-violet" />
              <span>Technologies</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeNode.tech.map((t) => (
                <span
                  key={t}
                  className="rounded bg-void px-2 py-0.5 font-mono text-[11px] text-ink"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface/70 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Network className="h-3 w-3 text-cyan" />
              <span>Communication</span>
            </div>
            <p className="mt-2 text-xs text-ink">{activeNode.communication}</p>
          </div>

          <div className="rounded-lg border border-line bg-surface/70 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Database className="h-3 w-3 text-violet" />
              <span>Data / State</span>
            </div>
            <p className="mt-2 text-xs text-ink">{activeNode.databaseOrStore}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
