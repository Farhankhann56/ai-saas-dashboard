import { FiGrid, FiUsers, FiClock, FiCreditCard, FiSettings } from 'react-icons/fi';
import { ROUTES } from './routes.constants';

export const ADMIN_NAV_ITEMS = [
  { to: ROUTES.ADMIN_DASHBOARD, label: 'Admin Dashboard', icon: FiGrid, end: true },
  { to: ROUTES.ADMIN_USERS, label: 'User Management', icon: FiUsers },
  { to: ROUTES.ADMIN_PROMPT_HISTORY, label: 'Prompt History', icon: FiClock },
  { to: ROUTES.ADMIN_SUBSCRIPTIONS, label: 'Subscriptions', icon: FiCreditCard },
  { to: ROUTES.ADMIN_SITE_SETTINGS, label: 'Site Settings', icon: FiSettings },
];