import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ProjectCaseStudy } from '../../data/projects';

interface ProjectChartsProps {
  project: ProjectCaseStudy;
}

const QUANTA_COMPARISON_DATA = [
  { metric: 'Temp RMSE', Classical: 2.8, QuantumHybrid: 2.28 },
  { metric: 'Humidity Err', Classical: 6.4, QuantumHybrid: 5.25 },
  { metric: 'Storm Recall %', Classical: 74, QuantumHybrid: 87.3 },
];

const GREENHOUSE_OPT_DATA = [
  { stage: 'Initial Load', Seconds: 3.0 },
  { stage: 'Batched NASA API', Seconds: 2.1 },
  { stage: 'Optimized Cache', Seconds: 1.5 },
];

const NUTRIGUIDE_MACRO_DATA = [
  { category: 'Knowledge Gain', Uplift: 41 },
  { category: 'Perf. Metric', Uplift: 19.4 },
  { category: 'Plan Accuracy', Uplift: 92.3 },
];

export function ProjectCharts({ project }: ProjectChartsProps) {
  if (project.slug === 'quantaweather') {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-violet">
              Benchmark Visualization
            </span>
            <h3 className="font-display text-lg font-semibold text-ink">
              Quantum-Enhanced vs. Classical Baseline (Reported +18% Uplift)
            </h3>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={QUANTA_COMPARISON_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252936" />
              <XAxis dataKey="metric" stroke="#9299A6" fontSize={12} />
              <YAxis stroke="#9299A6" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#10131A',
                  borderColor: '#252936',
                  color: '#F5F5F5',
                }}
              />
              <Bar dataKey="Classical" fill="#9299A6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="QuantumHybrid" fill="#8B7CFF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (project.slug === 'greenhouse-gas') {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <div className="mb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
            Performance Telemetry
          </span>
          <h3 className="font-display text-lg font-semibold text-ink">
            NASA API Pipeline Load Optimization (3.0s → 1.5s)
          </h3>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={GREENHOUSE_OPT_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252936" />
              <XAxis dataKey="stage" stroke="#9299A6" fontSize={12} />
              <YAxis stroke="#9299A6" fontSize={12} unit="s" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#10131A',
                  borderColor: '#252936',
                  color: '#F5F5F5',
                }}
              />
              <Line
                type="monotone"
                dataKey="Seconds"
                stroke="#36D6C5"
                strokeWidth={2.5}
                dot={{ r: 5, fill: '#36D6C5' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (project.slug === 'nutriguide') {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <div className="mb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
            Capstone Evaluation Summary
          </span>
          <h3 className="font-display text-lg font-semibold text-ink">
            CIT-28 Research Evaluation Metrics (n = 1,250 Athletes · 12 Countries)
          </h3>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={NUTRIGUIDE_MACRO_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252936" />
              <XAxis dataKey="category" stroke="#9299A6" fontSize={12} />
              <YAxis stroke="#9299A6" fontSize={12} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#10131A',
                  borderColor: '#252936',
                  color: '#F5F5F5',
                }}
              />
              <Bar dataKey="Uplift" fill="#36D6C5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return null;
}
