import mongoose from 'mongoose';
import { env } from './env.js';

mongoose.set('strictQuery', true);

/**
 * Connects once at boot. Deliberately does not crash the process on
 * failure — server.js still starts listening so /api/v1/health can report
 * the DB as down rather than the whole API being unreachable.
 */
export async function connectDatabase() {
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log(`[database] Connected to MongoDB at ${maskUri(env.mongoUri)}`);
    return true;
  } catch (error) {
    console.error('[database] Connection failed:', error.message);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

function maskUri(uri) {
  // Never log credentials if the URI contains user:pass@host.
  return uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@');
}
