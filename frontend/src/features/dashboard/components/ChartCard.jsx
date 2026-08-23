import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../../components/common/Card/Card';

// Mirrors tailwind.config.js's primary-500 / accent-500 — recharts renders
// plain SVG, so these are plain hex values rather than Tailwind classes.
const PRIMARY = '#5B4FE9';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3 py-2 shadow-raised text-sm">
      <p className="font-medium">{label}</p>
      <p className="text-ink-light-muted dark:text-ink-dark-muted">{payload[0].value} requests</p>
    </div>
  );
}

/**
 * @param {string} title
 * @param {{ label: string, value: number }[]} data
 */
export default function ChartCard({ title, data }) {
  return (
    <Card padding="md" className="min-w-0">
      <h3 className="text-sm font-semibold mb-4">{title}</h3>
      <div className="h-64 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.35} />
                <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: 'currentColor' }}
              className="text-ink-light-muted dark:text-ink-dark-muted"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'currentColor' }}
              className="text-ink-light-muted dark:text-ink-dark-muted"
              axisLine={false}
              tickLine={false}
              width={28}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={PRIMARY}
              strokeWidth={2}
              fill="url(#chartFill)"
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
