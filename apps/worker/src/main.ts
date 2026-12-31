/**
 * Part-time Coder - Supervised Background Worker Entry Point
 */
import { APP_CONFIG, validateServerEnv } from '@ptc/config';

export async function startWorker() {
  // Enforce server environment validation on worker startup
  const env = validateServerEnv();

  const instanceId = `worker-${process.pid}-${Date.now()}`;
  console.log(`[${new Date().toISOString()}] Starting ${APP_CONFIG.name} worker [${instanceId}]...`);

  // Keeps the process alive under its supervisor. Job claiming arrives with IMP-07-06.
  const idleTimer = setInterval(() => {}, env.WORKER_POLL_INTERVAL_MS);

  const shutdown = async (signal: string) => {
    console.log(`[${new Date().toISOString()}] Received ${signal}. Shutting down worker gracefully...`);
    clearInterval(idleTimer);
    process.exit(0);
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));

  console.log(`[${new Date().toISOString()}] Worker ready and idle. No job handlers are registered yet.`);
  return { instanceId };
}

if (require.main === module) {
  startWorker().catch((err) => {
    console.error('Fatal worker error:', err);
    process.exit(1);
  });
}
