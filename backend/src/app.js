import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { corsOptions } from './config/cors.js';
import { env } from './config/env.js';
import apiRoutes from './routes/api.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors(corsOptions));
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));

  if (env.isDev) {
    app.use(morgan('dev'));
  }

  // Serves uploaded avatars (backend/storage/uploads/avatars/<file>) at
  // GET /uploads/avatars/<file> so the frontend can render them directly.
  app.use('/uploads', express.static(path.join(process.cwd(), 'storage', 'uploads')));

  app.use('/api/v1', apiRoutes);

  // Anything that reaches here matched no route.
  app.use(notFoundHandler);

  // Must be registered last — Express identifies error middleware by arity (4 args).
  app.use(errorHandler);

  return app;
}