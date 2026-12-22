import * as assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { test } from 'node:test';
import Piscina from '..';

test('run() starts a worker when minThreads and maxThreads are undefined', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: undefined,
    maxThreads: undefined
  });
  const timer = new AbortController();

  try {
    const result = pool.run('42');
    result.catch(() => {}); // destroy() rejects a task that is still queued
    const timeout = sleep(10_000, 'still queued', { signal: timer.signal });
    assert.strictEqual(await Promise.race([result, timeout]), 42);
  } finally {
    timer.abort(); // a pending timer would keep the test process alive
    await pool.destroy();
  }
});

for (const value of [undefined, null] as any[]) {
  test(`an option set to ${value} uses its default`, async () => {
    const defaults = new Piscina();
    const pool = new Piscina({
      name: value,
      minThreads: value,
      maxThreads: value,
      idleTimeout: value,
      maxQueue: value,
      concurrentTasksPerWorker: value,
      atomics: value,
      niceIncrement: value,
      trackUnmanagedFds: value,
      closeTimeout: value,
      // The constructor rejects null for these two.
      stricterFIFO: undefined,
      recycleWorkerOnSerializationError: undefined
    });

    try {
      assert.deepStrictEqual({ ...pool.options }, { ...defaults.options });
    } finally {
      await Promise.all([defaults.destroy(), pool.destroy()]);
    }
  });
}

test('name: null runs the default export of an ES module', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/esm-export.mjs'),
    name: null as any,
    minThreads: 1,
    maxThreads: 1
  });

  try {
    assert.strictEqual(await pool.run('42'), 42);
  } finally {
    await pool.destroy();
  }
});
