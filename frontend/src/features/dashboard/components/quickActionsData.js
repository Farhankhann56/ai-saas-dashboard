import { FiCode, FiEdit3, FiFileText, FiMail, FiMessageSquare } from 'react-icons/fi';
import { ROUTES } from '../../../constants/routes.constants';

export const QUICK_ACTIONS = [
  { to: ROUTES.AI_CHAT, icon: FiMessageSquare, label: 'AI Chat' },
  { to: ROUTES.AI_EMAIL_WRITER, icon: FiMail, label: 'Email Writer' },
  { to: ROUTES.AI_CONTENT_WRITER, icon: FiEdit3, label: 'Content Writer' },
  { to: ROUTES.CODE_EXPLAINER, icon: FiCode, label: 'Code Explainer' },
  { to: ROUTES.TEXT_SUMMARIZER, icon: FiFileText, label: 'Summarizer' },
];