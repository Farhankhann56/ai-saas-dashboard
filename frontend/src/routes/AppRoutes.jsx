import { Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Home from '../features/marketing/pages/Home';
import Features from '../features/marketing/pages/Features';
import Pricing from '../features/marketing/pages/Pricing';
import About from '../features/marketing/pages/About';
import Contact from '../features/marketing/pages/Contact';
import Login from '../features/auth/pages/Login';
import Register from '../features/auth/pages/Register';
import ForgotPassword from '../features/auth/pages/ForgotPassword';
import Dashboard from '../features/dashboard/pages/Dashboard';
import AiChat from '../features/ai-chat/pages/AiChat';
import AiEmailWriter from '../features/ai-email-writer/pages/AiEmailWriter';
import AiContentWriter from '../features/ai-content-writer/pages/AiContentWriter';
import CodeExplainer from '../features/code-explainer/pages/CodeExplainer';
import TextSummarizer from '../features/text-summarizer/pages/TextSummarizer';
import PromptLibrary from '../features/prompt-library/pages/PromptLibrary';
import History from '../features/history/pages/History';
import Profile from '../features/profile/pages/Profile';
import Settings from '../features/settings/pages/Settings';
import AdminRoute from './AdminRoute';
import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../features/admin/admin-dashboard/pages/AdminDashboard';
import AdminLogin from '../features/auth/pages/AdminLogin';
import UserManagement from '../features/admin/user-management/pages/UserManagement';
import PromptHistory from '../features/admin/prompt-history/pages/PromptHistory';
import Subscriptions from '../features/admin/subscriptions/pages/Subscriptions';
import SiteSettings from '../features/admin/site-settings/pages/SiteSettings';

/**
 * Central route table.
 *  - Phase 1-5 (done): everything user-facing.
 *  - Phase 6 (in progress): Admin Dashboard done; User Management, Prompt
 *    History, Subscriptions, Site Settings follow the same pattern.
 *
 * See src/constants/routes.constants.js for the path strings used here.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/chat" element={<AiChat />} />
          <Route path="/dashboard/email-writer" element={<AiEmailWriter />} />
          <Route path="/dashboard/content-writer" element={<AiContentWriter />} />
          <Route path="/dashboard/code-explainer" element={<CodeExplainer />} />
          <Route path="/dashboard/summarizer" element={<TextSummarizer />} />
          <Route path="/dashboard/prompts" element={<PromptLibrary />} />
          <Route path="/dashboard/history" element={<History />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/prompt-history" element={<PromptHistory />} />
          <Route path="/admin/subscriptions" element={<Subscriptions />} />
          <Route path="/admin/site-settings" element={<SiteSettings />} />
        </Route>
      </Route>
    </Routes>
  );
}