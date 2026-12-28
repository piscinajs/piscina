import * as assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import Piscina from '..';

test('stricterFIFO keeps queued tasks in submission order', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/task-logger.js'),
    minThreads: 1,
    maxThreads: 1,
    stricterFIFO: true
  });

  const tasks = new Array(20).fill(0).map((_, i) => ({ i }));
  const pending = tasks.map((task) => pool.run(task, { name: 'run' }));
  await Promise.all(pending);

  const log = await pool.run({}, { name: 'getLog' });
  assert.deepEqual(log, tasks);

  await pool.destroy();
});

test('stricterFIFO keeps queued tasks with an AbortSignal in submission order', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/task-logger.js'),
    minThreads: 1,
    maxThreads: 1,
    stricterFIFO: true
  });

  const tasks = new Array(20).fill(0).map((_, i) => ({ i }));
  const pending = tasks.map((task) => pool.run(task, {
    name: 'run',
    signal: new AbortController().signal
  }));
  await Promise.all(pending);

  const log = await pool.run({}, { name: 'getLog' });
  assert.deepEqual(log, tasks);

  await pool.destroy();
});

test('a queued task with an AbortSignal is not overtaken by tasks that can share a Worker', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/sleep.js'),
    minThreads: 1,
    maxThreads: 1,
    concurrentTasksPerWorker: 2,
    stricterFIFO: false
  });
  await pool.run({ time: 0 });

  const order: string[] = [];
  const run = (name: string, time: number, signal?: AbortSignal) =>
    pool.run({ time }, { signal }).then(() => { order.push(name); });

  // When 'first' completes the Worker has room for a shared task, but not for
  // the abortable one, which has to wait for 'second' as well.
  await Promise.all([
    run('first', 50),
    run('second', 200),
    run('abortable', 0, new AbortController().signal),
    run('third', 0),
    run('fourth', 0)
  ]);
  assert.deepEqual(order.slice(0, 3), ['first', 'second', 'abortable']);

  await pool.destroy();
});

test('stricterFIFO must be a boolean', () => {
  assert.throws(
    () => new Piscina({ stricterFIFO: 1 } as any),
    /options.stricterFIFO must be a boolean/
  );
});
