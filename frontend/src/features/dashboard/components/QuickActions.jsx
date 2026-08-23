import { Link } from 'react-router-dom';
import Card from '../../../components/common/Card/Card';
import { QUICK_ACTIONS } from './quickActionsData';

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {QUICK_ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <Link key={action.to} to={action.to}>
            <Card hoverable padding="md" className="flex flex-col items-center text-center gap-2.5 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 transition-transform duration-200 group-hover:scale-110">
                <Icon size={18} />
              </span>
              <span className="text-xs font-medium">{action.label}</span>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}