import * as assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import Piscina from '..';

test('filename cannot be non-null/non-string',() => {
  assert.throws(() => new Piscina(({
    filename: 12
  }) as any), /options.filename must be a string or null/);
});

test('filename is not tampered', async () => {
  const polluted = { 'filename': 'polluted' };
  const opts1 = {};
  const opts2 = { '__proto__': polluted };

  Object.setPrototypeOf(opts1, polluted);
  await assert.rejects(() => new Piscina(opts2 as any).run({}), 'Error: filename must be provided to run() or in options object');
  await assert.rejects(() => new Piscina(opts1 as any).run({}), 'Error: filename must be provided to run() or in options object');
});

test('name cannot be non-null/non-string', () => {
  assert.throws(() => new Piscina(({
    name: 12
  }) as any), /options.name must be a string or null/);
});

test('name is not tampered',async () => {
  const polluted = { 'name': 'b' };
  const opts1 = { filename: resolve(__dirname, './fixtures/multiple.js') };
  const opts2 = { '__proto__': polluted, filename: resolve(__dirname, './fixtures/multiple.js') };

  const res1 = await new Piscina(opts1 as any).run({});
  const res2 = await new Piscina(opts2 as any).run({});
  
  assert.equal(res1, 'a');
  assert.equal(res2, 'a');
});

test('minThreads must be non-negative integer', () => {
  assert.throws(() => new Piscina(({
    minThreads: -1
  }) as any), /options.minThreads must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    minThreads: 'string'
  }) as any), /options.minThreads must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    minThreads: NaN
  }) as any), /options.minThreads must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    minThreads: 0.5
  }) as any), /options.minThreads must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    minThreads: Infinity
  }) as any), /options.minThreads must be a non-negative integer/);
});

test('maxThreads must be positive integer', () => {
  assert.throws(() => new Piscina(({
    maxThreads: -1
  }) as any), /options.maxThreads must be a positive integer/);

  assert.throws(() => new Piscina(({
    maxThreads: 0
  }) as any), /options.maxThreads must be a positive integer/);

  assert.throws(() => new Piscina(({
    maxThreads: 'string'
  }) as any), /options.maxThreads must be a positive integer/);

  assert.throws(() => new Piscina(({
    maxThreads: NaN
  }) as any), /options.maxThreads must be a positive integer/);

  assert.throws(() => new Piscina(({
    maxThreads: 1.5
  }) as any), /options.maxThreads must be a positive integer/);

  assert.throws(() => new Piscina(({
    maxThreads: Infinity
  }) as any), /options.maxThreads must be a positive integer/);
});

test('concurrentTasksPerWorker must be positive integer', () => {
  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: -1
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);

  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: 0
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);

  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: 'string'
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);

  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: NaN
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);

  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: 1.5
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);

  assert.throws(() => new Piscina(({
    concurrentTasksPerWorker: Infinity
  }) as any), /options.concurrentTasksPerWorker must be a positive integer/);
});

test('idleTimeout must be non-negative integer', () => {
  assert.throws(() => new Piscina(({
    idleTimeout: -1
  }) as any), /options.idleTimeout must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    idleTimeout: 'string'
  }) as any), /options.idleTimeout must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    idleTimeout: NaN
  }) as any), /options.idleTimeout must be a non-negative integer/);
});

test('maxQueue must be non-negative integer', () => {
  assert.throws(() => new Piscina(({
    maxQueue: -1
  }) as any), /options.maxQueue must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    maxQueue: 'string'
  }) as any), /options.maxQueue must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    maxQueue: NaN
  }) as any), /options.maxQueue must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    maxQueue: 1.5
  }) as any), /options.maxQueue must be a non-negative integer/);

  const p = new Piscina({ maxQueue: 'auto', maxThreads: 2 });
  assert.strictEqual(p.options.maxQueue, 4);

  const unlimited = new Piscina({ maxQueue: Infinity, maxThreads: 2 });
  assert.strictEqual(unlimited.options.maxQueue, Infinity);
});

test('atomics must be valid', () => {
  assert.throws(() => new Piscina(({
    atomics: -1
  }) as any), /options.atomics should be a value of sync, sync or disabled./);

  assert.throws(() => new Piscina(({
    atomics: 'string'
  }) as any), /options.atomics should be a value of sync, sync or disabled./);
});

test('resourceLimits must be an object', () => {
  assert.throws(() => new Piscina(({
    resourceLimits: 0
  }) as any), /options.resourceLimits must be an object/);
});

test('taskQueue must be a TaskQueue object', () => {
  assert.throws(() => new Piscina(({
    taskQueue: 0
  }) as any), /options.taskQueue must be a TaskQueue object/);
  assert.throws(() => new Piscina(({
    taskQueue: 'test'
  }) as any), /options.taskQueue must be a TaskQueue object/);
  assert.throws(() => new Piscina(({
    taskQueue: new Date()
  }) as any), /options.taskQueue must be a TaskQueue object/);
  assert.throws(() => new Piscina(({
    taskQueue: { } as any
  }) as any), /options.taskQueue must be a TaskQueue object/);
});

test('niceIncrement must be non-negative integer on Unix', {
  skip: process.platform === 'win32' ? 'Unix options validate' : false
}, () => {
  assert.throws(() => new Piscina(({
    niceIncrement: -1
  }) as any), /options.niceIncrement must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    niceIncrement: 'string'
  }) as any), /options.niceIncrement must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    niceIncrement: NaN
  }) as any), /options.niceIncrement must be a non-negative integer/);
});

test('closeTimeout must be non-negative integer', () => {
  assert.throws(() => new Piscina(({
    closeTimeout: -1
  }) as any), /options.closeTimeout must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    closeTimeout: 'string'
  }) as any), /options.closeTimeout must be a non-negative integer/);

  assert.throws(() => new Piscina(({
    closeTimeout: NaN
  }) as any), /options.closeTimeout must be a non-negative integer/);
});

test('trackUnmanagedFds must be a boolean', () => {
  assert.throws(() => new Piscina(({
    trackUnmanagedFds: -1
  }) as any), /options.trackUnmanagedFds must be a boolean/);

  assert.throws(() => new Piscina(({
    trackUnmanagedFds: 'string'
  }) as any), /options.trackUnmanagedFds must be a boolean/);
});

test('recycleWorkerOnSerializationError must be a boolean', () => {
  assert.throws(() => new Piscina(({
    recycleWorkerOnSerializationError: 1
  }) as any), /options.recycleWorkerOnSerializationError must be a boolean/);
});

test('execArgv is not tampered', async () => {
  (Object.prototype as any).execArgv = ['--not-a-real-flag']

  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1
  })

  try {
    assert.strictEqual(pool.options.execArgv, undefined)
    assert.strictEqual(await pool.run('42'), 42)
  } finally {
    delete (Object.prototype as any).execArgv
    await pool.close()
  }
})

test('loadBalancer is not tampered', async () => {
  let called = false
  ;(Object.prototype as any).loadBalancer = () => { called = true; return null }

  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1
  })

  try {
    assert.strictEqual(pool.options.loadBalancer, undefined)
    assert.strictEqual(await pool.run('42'), 42)
    assert.strictEqual(called, false)
  } finally {
    delete (Object.prototype as any).loadBalancer
    await pool.close()
  }
})

test('env is not tampered', async () => {
  (Object.prototype as any).env = { NODE_OPTIONS: '--title=polluted' }

  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1
  })

  try {
    assert.strictEqual(pool.options.env, undefined)
    assert.strictEqual(await pool.run('42'), 42)
  } finally {
    delete (Object.prototype as any).env
    await pool.close()
  }
})
