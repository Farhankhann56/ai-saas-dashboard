import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../../../components/common/Card/Card';

// Distinct colors per slice — mirrors the Tailwind palette (primary shades +
// accent + status colors) so the chart reads as part of the same product.
const SLICE_COLORS = ['#5B4FE9', '#14C9B7', '#F2A93B', '#1AAE6F', '#A199F6'];

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { label, count } = payload[0].payload;
  return (
    <div className="rounded-lg border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3 py-2 shadow-raised text-sm">
      <p className="font-medium">{label}</p>
      <p className="text-ink-light-muted dark:text-ink-dark-muted">{count} requests</p>
    </div>
  );
}

/**
 * @param {{ tool: string, label: string, count: number }[]} data
 */
export default function ToolBreakdownChart({ data }) {
  const hasData = data && data.length > 0;

  return (
    <Card padding="md" className="min-w-0">
      <h3 className="text-sm font-semibold mb-4">Usage by tool</h3>

      {!hasData ? (
        <div className="h-56 flex items-center justify-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
          No requests yet.
        </div>
      ) : (
        // Stacks vertically until there's room for the pie + legend side by
        // side — a fixed-width flex row here is exactly what was causing
        // the chart card to force horizontal scroll on narrow phones.
        <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0">
          <div className="h-40 w-40 sm:h-44 sm:w-44 shrink-0 mx-auto sm:mx-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="count" nameKey="label" innerRadius={42} outerRadius={65} paddingAngle={2}>
                  {data.map((entry, index) => (
                    <Cell key={entry.tool} fill={SLICE_COLORS[index % SLICE_COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="flex-1 min-w-0 w-full space-y-2">
            {data.map((entry, index) => (
              <li key={entry.tool} className="flex items-center gap-2 text-sm min-w-0">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: SLICE_COLORS[index % SLICE_COLORS.length] }}
                />
                <span className="flex-1 min-w-0 truncate">{entry.label}</span>
                <span className="text-ink-light-muted dark:text-ink-dark-muted shrink-0">{entry.count}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
