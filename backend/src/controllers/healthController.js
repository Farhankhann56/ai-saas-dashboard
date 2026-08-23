import { apiResponse } from '../helpers/apiResponse.js';
import { isDatabaseConnected } from '../config/database.js';

/**
 * TEMPORARY, Phase 0 only — same role as the PHP version's HealthController.
 * Safe to keep as a permanent uptime check once real routes exist.
 */
export function healthCheck(_req, res) {
  apiResponse.ok(
    res,
    {
      status: 'ok',
      phase: 'Phase 0 — Foundation (Node.js + MongoDB)',
      database: isDatabaseConnected() ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    },
    'API scaffold is working.'
  );
}
