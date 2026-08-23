// Future-ready type definitions. Not compiled yet (project is plain JS/JSX),
// kept here so a TypeScript migration can adopt these shapes directly.

export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string | null;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  language: string;
  notificationsEnabled: boolean;
}
