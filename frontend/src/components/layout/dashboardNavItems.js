import {
  FiGrid, FiMessageSquare, FiMail, FiEdit3, FiCode, FiFileText,
  FiBookOpen, FiClock, FiUser, FiSettings,
} from 'react-icons/fi';
import { ROUTES } from '../../constants/routes.constants';

export const DASHBOARD_NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: FiGrid, end: true },
  { to: ROUTES.AI_CHAT, label: 'AI Chat', icon: FiMessageSquare },
  { to: ROUTES.AI_EMAIL_WRITER, label: 'Email Writer', icon: FiMail },
  { to: ROUTES.AI_CONTENT_WRITER, label: 'Content Writer', icon: FiEdit3 },
  { to: ROUTES.CODE_EXPLAINER, label: 'Code Explainer', icon: FiCode },
  { to: ROUTES.TEXT_SUMMARIZER, label: 'Summarizer', icon: FiFileText },
  { to: ROUTES.PROMPT_LIBRARY, label: 'Prompt Library', icon: FiBookOpen },
  { to: ROUTES.HISTORY, label: 'History', icon: FiClock },
  { to: ROUTES.PROFILE, label: 'Profile', icon: FiUser },
  { to: ROUTES.SETTINGS, label: 'Settings', icon: FiSettings },
];
