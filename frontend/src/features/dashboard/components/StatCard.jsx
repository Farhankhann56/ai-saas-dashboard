import { FiArrowDown, FiArrowUp } from 'react-icons/fi';
import Card from '../../../components/common/Card/Card';

/**
 * @param {string} label
 * @param {string|number} value
 * @param {React.ComponentType} icon
 * @param {{ value: string, direction: 'up'|'down' }} [trend]
 */
export default function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <Card hoverable padding="md" className="group">
      <div className="flex items-start justify-between mb-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 transition-transform duration-200 group-hover:scale-110">
          <Icon size={18} />
        </span>
        {trend && (
          <span className={`flex items-center gap-0.5 text-xs font-medium ${trend.direction === 'up' ? 'text-success' : 'text-danger'}`}>
            {trend.direction === 'up' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />}
            {trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-display font-semibold">{value}</p>
      <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mt-0.5">{label}</p>
    </Card>
  );
}
