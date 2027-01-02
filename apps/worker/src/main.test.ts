import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const workerRoot = resolve(__dirname, '..');
const outDir = mkdtempSync(join(tmpdir(), 'ptc-worker-'));
const bundle = join(outDir, 'main.js');

// Assembled from parts so secret scanners do not mistake it for a real key.
const fakePem = ['BEGIN', 'END'].map((edge) => `-----${edge} PRIVATE KEY-----`).join('\\nfake\\n');

const validEnv = {
  NODE_ENV: 'test',
  APP_ENV: 'test',
  PUBLIC_APP_URL: 'http://localhost:3000',
  MONGODB_URI: 'mongodb://localhost:27017/ptc_worker_test',
  SESSION_SECRET: 'worker_test_session_secret_minimum_32_characters',
  FIREBASE_PROJECT_ID: 'ptc-worker-test',
  FIREBASE_CLIENT_EMAIL: 'worker@ptc-worker-test.iam.gserviceaccount.com',
  FIREBASE_PRIVATE_KEY: fakePem,
};

function runWorker(env: Record<string, string>) {
  const child = spawn(process.execPath, [bundle], {
    env: { PATH: process.env.PATH, ...env } as NodeJS.ProcessEnv,
  });
  let output = '';
  child.stdout.on('data', (chunk) => (output += chunk));
  child.stderr.on('data', (chunk) => (output += chunk));
  const exited = new Promise<number | null>((done) => child.on('close', done));
  return { child, exited, output: () => output };
}

describe('built worker', () => {
  beforeAll(() => {
    const cli = join(workerRoot, 'node_modules/rolldown/bin/cli.mjs');
    execFileSync(process.execPath, [cli, '-c', '--file', bundle], { cwd: workerRoot });
  }, 30_000);

  afterAll(() => rmSync(outDir, { recursive: true, force: true }));

  it('starts, stays running, and stops on SIGTERM', async () => {
    const worker = runWorker(validEnv);
    try {
      await expect.poll(worker.output, { timeout: 5_000 }).toContain('Worker ready');
      await new Promise((done) => setTimeout(done, 300));
      expect(worker.child.exitCode).toBeNull();
    } finally {
      worker.child.kill('SIGTERM');
    }
    const code = await worker.exited;
    // Windows terminates the process without running signal handlers.
    if (process.platform !== 'win32') expect(code).toBe(0);
  }, 10_000);

  it('refuses to start when required configuration is missing', async () => {
    const worker = runWorker({});
    expect(await worker.exited).toBe(1);
    expect(worker.output()).toContain('Server configuration validation failed');
  }, 10_000);
});
