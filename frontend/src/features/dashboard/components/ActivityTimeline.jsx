import Card from '../../../components/common/Card/Card';
import { formatRelativeTime } from '../../../utils/formatDate';

/**
 * @param {{ id: string|number, icon: React.ComponentType, title: string, time: string }[]} items
 */
export default function ActivityTimeline({ items }) {
  return (
    <Card padding="md">
      <h3 className="text-sm font-semibold mb-4">Recent activity</h3>
      <ul>
        {items.map((item, index) => {
          const Icon = item.icon;
          const isLast = index === items.length - 1;
          return (
            <li key={item.id} className="flex gap-3 group">
              <div className="flex flex-col items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 transition-transform duration-150 group-hover:scale-110">
                  <Icon size={14} />
                </span>
                {!isLast && <span className="w-px flex-1 bg-border-light dark:bg-border-dark my-1" />}
              </div>
              <div className={`flex-1 min-w-0 pb-5 ${isLast ? 'pb-0' : ''}`}>
                <p className="text-sm rounded-lg -mt-0.5 px-2 py-1.5 -mx-2 transition-colors group-hover:bg-surface-light dark:group-hover:bg-white/5">
                  {item.title}
                </p>
                <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted px-2">
                  {formatRelativeTime(item.time)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
