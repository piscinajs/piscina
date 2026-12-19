import * as assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { test } from 'node:test';
import Piscina from '..';

const missingFile = resolve(__dirname, 'fixtures/does-not-exist.js');

// Settles to the task's outcome, or to 'pending' if it hasn't settled in time.
function outcome (task: Promise<unknown>): Promise<string> {
  return Promise.race([
    task.then(() => 'resolved', (err: Error) => `rejected: ${(err as Error & { code?: string }).code ?? err.message}`),
    sleep(3000).then(() => 'pending')
  ]);
}

test('queued tasks are rejected when the only worker fails to start', { timeout: 10000 }, async () => {
  const pool = new Piscina({ filename: missingFile, minThreads: 0, maxThreads: 1 });
  pool.on('error', () => {});

  const results = await Promise.all([
    outcome(pool.run(1)),
    outcome(pool.run(2, { signal: new AbortController().signal }))
  ]);

  assert.deepStrictEqual(results, [
    'rejected: ERR_MODULE_NOT_FOUND',
    'rejected: ERR_MODULE_NOT_FOUND'
  ]);
  assert.strictEqual(pool.queueSize, 0);
  await pool.destroy();
});

test('queued tasks are rejected when the only worker exits while starting', { timeout: 10000 }, async () => {
  // No 'error' listener: a worker that exits emits no 'error' event.
  const pool = new Piscina({ filename: resolve(__dirname, 'fixtures/exit-at-load.js'), minThreads: 0, maxThreads: 1 });

  const results = await Promise.all([outcome(pool.run(1)), outcome(pool.run(2))]);

  assert.deepStrictEqual(results, [
    'rejected: worker exited with code: 1',
    'rejected: worker exited with code: 1'
  ]);
  await pool.destroy();
});

test('queued tasks are rejected when the replacement of a failed worker fails to start', { timeout: 10000 }, async () => {
  const pool = new Piscina({ filename: missingFile, minThreads: 1, maxThreads: 1 });
  pool.on('error', () => {});

  // The first task goes to the initial worker; the rest wait in the queue
  // for its replacement, which fails to start as well.
  const results = await Promise.all([1, 2, 3].map((n) => outcome(pool.run(n))));

  assert.deepStrictEqual(results, [
    'rejected: ERR_MODULE_NOT_FOUND',
    'rejected: ERR_MODULE_NOT_FOUND',
    'rejected: ERR_MODULE_NOT_FOUND'
  ]);
  assert.strictEqual(pool.queueSize, 0);
  await pool.destroy();
});

test('close() does not wait for closeTimeout when no worker can start', { timeout: 10000 }, async () => {
  const pool = new Piscina({ filename: missingFile, minThreads: 0, maxThreads: 1, closeTimeout: 5000 });
  pool.on('error', () => {});

  const task = outcome(pool.run(1));
  const closed = pool.close().then(() => 'closed');

  assert.strictEqual(await task, 'rejected: ERR_MODULE_NOT_FOUND');
  assert.strictEqual(await Promise.race([closed, sleep(3000).then(() => 'still closing')]), 'closed');
});
