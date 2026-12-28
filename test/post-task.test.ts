import * as assert from 'node:assert/strict';
import { test, TestContext } from 'node:test';
import { EventEmitter } from 'node:events';
import { MessageChannel } from 'node:worker_threads';
import { resolve } from 'node:path';

import Piscina from '..';
import { getAvailableParallelism } from '../dist/common';

test('postTask() can transfer ArrayBuffer instances', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/simple-isworkerthread.ts')
  });

  const ab = new ArrayBuffer(40);
  await pool.run({ ab }, { transferList: [ab] });
  assert.strictEqual(pool.completed, 1);
  assert.strictEqual(ab.byteLength, 0);
});

test('postTask() cannot clone build-in objects', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/simple-isworkerthread.ts')
  });

  const obj = new MessageChannel().port1;
  assert.rejects(pool.run({ obj }));
});

test('postTask() resolves with a rejection when the handler rejects', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('Promise.reject(new Error("foo"))'), /foo/);
});

test('postTask() resolves with a rejection when the handler throws', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('throw new Error("foo")'), /foo/);
});

test('postTask() validates transferList', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('0', { transferList: 42 as any }),
    /transferList argument must be an Array/);
});

test('postTask() validates filename', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('0', { filename: 42 as any }),
    /filename argument must be a string/);
});

test('postTask() validates name', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('0', { name: 42 as any }),
    /name argument must be a string/);
});

test('postTask() validates abortSignal', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run('0', { signal: 42 as any }),
    /signal argument must be an object/);
});

test('postTask() rejects a signal that is not an AbortSignal', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  // EventEmitter-based signals are no longer supported. run() must still
  // return a rejected Promise instead of throwing synchronously.
  let ret : Promise<unknown> | undefined;
  assert.doesNotThrow(() => {
    ret = pool.run('0', { signal: new EventEmitter() as any });
  });
  await assert.rejects(ret!, {
    name: 'ValidationError',
    message: 'signal argument must be an AbortSignal'
  });
  assert.strictEqual(pool.queueSize, 0);

  await pool.destroy();
});

test('Piscina exposes/emits drain/needsDrain to true when capacity is exceeded', async (t: TestContext) => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    maxQueue: 3,
    maxThreads: 1
  });

  t.plan(4);

  pool.once('drain', () => {
    t.assert.ok(true);
    t.assert.ok(pool.queueSize < 3);
  });
  pool.once('needsDrain', () => {
    t.assert.ok(pool.needsDrain);
    t.assert.equal(pool.queueSize, 3);
  });

  await Promise.all([
    pool.run('123'),
    pool.run('123'),
    pool.run('123'),
    pool.run('123')
  ]);
});

test('Piscina exposes/emits drain/needsDrain for tasks with an AbortSignal', async () => {
  for (const concurrentTasksPerWorker of [1, 2]) {
    const pool = new Piscina({
      filename: resolve(__dirname, 'fixtures/eval.js'),
      maxQueue: 2,
      maxThreads: 1,
      concurrentTasksPerWorker
    });
    const events: string[] = [];
    pool.on('needsDrain', () => events.push('needsDrain'));
    pool.on('drain', () => events.push('drain'));

    const { signal } = new AbortController();
    // One task runs, the other two fill the queue.
    const tasks = [
      pool.run('123', { signal }),
      pool.run('123', { signal }),
      pool.run('123', { signal })
    ];
    assert.strictEqual(pool.queueSize, 2);
    assert.strictEqual(pool.needsDrain, true);

    await Promise.all(tasks);
    assert.strictEqual(pool.needsDrain, false);
    assert.deepStrictEqual(events, ['needsDrain', 'drain']);

    await pool.destroy();
  }
});

test('Piscina can use async loaded workers', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval-async.js')
  });

  assert.strictEqual(await pool.run('1'), 1);
});

test('Piscina can use async loaded esm workers', {}, async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/esm-async.mjs')
  });

  assert.strictEqual(await pool.run('1'), 1);
});

test('Piscina.run options is correct type', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.rejects(pool.run(42, 1 as any), /options must be an object/);
});

test('Piscina.maxThreads should return the max number of threads to be used (default)', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  const maxThreads = Math.ceil(getAvailableParallelism() * 1.5);

  assert.strictEqual(pool.maxThreads, maxThreads);
});

test('Piscina.minThreads should return the max number of threads to be used (custom)', () => {
  const maxThreads = 3;
  const pool = new Piscina({
    maxThreads,
    filename: resolve(__dirname, 'fixtures/eval.js')
  });

  assert.strictEqual(pool.maxThreads, maxThreads);
});

test('Piscina.minThreads should return the max number of threads to be used (default)', () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js')
  });
  const minThreads = Math.max(Math.floor(getAvailableParallelism() / 2), 1);

  assert.strictEqual(pool.minThreads, minThreads);
});

test('Piscina.minThreads should return the max number of threads to be used (custom)', () => {
  const minThreads = 2;
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads
  });

  assert.strictEqual(pool.minThreads, minThreads);
});
