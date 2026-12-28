import * as assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import Piscina, { PiscinaTask, TaskQueue } from '..';

test('will put items into a task queue until they can run', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/wait-for-notify.ts'),
    minThreads: 2,
    maxThreads: 3
  });

  assert.strictEqual(pool.threads.length, 2);
  assert.strictEqual(pool.queueSize, 0);

  const buffers = [
    new Int32Array(new SharedArrayBuffer(4)),
    new Int32Array(new SharedArrayBuffer(4)),
    new Int32Array(new SharedArrayBuffer(4)),
    new Int32Array(new SharedArrayBuffer(4))
  ];

  const results = [];

  results.push(pool.run(buffers[0]));
  assert.strictEqual(pool.threads.length, 2);
  assert.strictEqual(pool.queueSize, 0);

  results.push(pool.run(buffers[1]));
  assert.strictEqual(pool.threads.length, 2);
  assert.strictEqual(pool.queueSize, 0);

  results.push(pool.run(buffers[2]));
  assert.strictEqual(pool.threads.length, 3);
  assert.strictEqual(pool.queueSize, 0);

  results.push(pool.run(buffers[3]));
  assert.strictEqual(pool.threads.length, 3);
  assert.strictEqual(pool.queueSize, 1);

  for (const buffer of buffers) {
    Atomics.store(buffer, 0, 1);
    Atomics.notify(buffer, 0, 1);
  }

  await results[0];
  assert.strictEqual(pool.queueSize, 0);

  await Promise.all(results);
});

test('will reject items over task queue limit', async (t) => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 0,
    maxThreads: 1,
    maxQueue: 2
  });
  const promises = [];

  assert.strictEqual(pool.threads.length, 0);
  assert.strictEqual(pool.queueSize, 0);

  promises.push(pool.run('new Promise(() => {})').catch(err => {
    assert.strictEqual(err.code, 'PISCINA_ERR_ABORT');
    assert.strictEqual(err.cause, 'pool is being destroyed');
  }));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  promises.push(pool.run('new Promise(() => {})').catch(err => {
    assert.strictEqual(err.code, 'PISCINA_ERR_ABORT');
    assert.strictEqual(err.cause, 'pool is being destroyed');
  }));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 1);

  promises.push(pool.run('new Promise(() => {})').catch(err => {
    assert.strictEqual(err.code, 'PISCINA_ERR_ABORT');
    assert.strictEqual(err.cause, 'pool is being destroyed');
  }));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 2);

  promises.push(pool.run('new Promise(() => {})').catch(err => {
    assert.strictEqual(err.code, 'PISCINA_ERR_TASK_QUEUE_LIMIT');
  }));

  await pool.destroy();
  await Promise.all(promises);
});

test('will reject items with an AbortSignal over task queue limit', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/wait-for-notify.ts'),
    minThreads: 1,
    maxThreads: 1,
    maxQueue: 2
  });

  const buffers = Array.from({ length: 5 }, () => new Int32Array(new SharedArrayBuffer(4)));
  const controller = new AbortController();
  const promises: Promise<unknown>[] = [];

  try {
    // Wait for a ready Worker so the next task keeps it busy.
    buffers[0][0] = 1;
    await pool.run(buffers[0]);

    // Queued tasks count towards maxQueue with or without an AbortSignal.
    promises.push(pool.run(buffers[1]));
    promises.push(pool.run(buffers[2], { signal: controller.signal }));
    promises.push(pool.run(buffers[3], { signal: controller.signal }));

    assert.strictEqual(pool.queueSize, 2);

    const limited = pool.run(buffers[4], { signal: controller.signal });
    promises.push(limited);

    await assert.rejects(
      Promise.race([
        limited,
        new Promise((_resolve, reject) => {
          setTimeout(() => reject(new Error('the task was queued instead of being rejected')), 2000).unref();
        })
      ]),
      { code: 'PISCINA_ERR_TASK_QUEUE_LIMIT' }
    );
  } finally {
    // Let the blocked Worker and the queued tasks finish, then clean up.
    for (const buffer of buffers) {
      buffer[0] = 1;
      Atomics.notify(buffer, 0, 1);
    }

    await Promise.allSettled(promises);
    await pool.destroy();
  }
});

test('will reject items when task queue is unavailable', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 0,
    maxThreads: 1,
    maxQueue: 0
  });
  const promises = [];

  assert.strictEqual(pool.threads.length, 0);
  assert.strictEqual(pool.queueSize, 0);

  promises.push(pool.run('new Promise(() => {})').catch(err => {
    assert.strictEqual(err.code, 'PISCINA_ERR_ABORT');
    assert.strictEqual(err.cause, 'pool is being destroyed');
  }));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  promises.push(assert.rejects(pool.run('new Promise(() => {})'), /No task queue available and all Workers are busy/));
  await pool.destroy();
  await Promise.all(promises);
});

test('will reject items when task queue is unavailable (fixed thread count)', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1,
    maxQueue: 0
  });

  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  assert.rejects(pool.run('new Promise(() => {})'), /Terminating worker thread/);
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  assert.rejects(pool.run('new Promise(() => {})'), /No task queue available and all Workers are busy/);
  await pool.destroy();
});

test('a task rejected because the task queue is unavailable does not run later', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1,
    maxQueue: 0
  });

  const first = pool.run('new Promise(resolve => setTimeout(resolve, 100))');
  await assert.rejects(
    pool.run('new Promise(resolve => setTimeout(resolve, 500))'),
    /No task queue available and all Workers are busy/);
  assert.strictEqual(pool.queueSize, 0);

  await first;
  // If the rejected task ran, it would occupy the only Worker here.
  assert.strictEqual(await pool.run('42'), 42);

  await pool.destroy();
});

test('an abortable task rejected because the task queue is unavailable does not run later', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    minThreads: 1,
    maxThreads: 1,
    maxQueue: 0
  });

  const first = pool.run('new Promise(resolve => setTimeout(resolve, 100))');
  await assert.rejects(
    pool.run('new Promise(resolve => setTimeout(resolve, 500))', { signal: new AbortController().signal }),
    /No task queue available and all Workers are busy/);
  assert.strictEqual(pool.queueSize, 0);

  await first;
  // If the rejected task ran, it would occupy the only Worker here.
  assert.strictEqual(await pool.run('42'), 42);

  await pool.destroy();
});

test('tasks can share a Worker if requested (both tests blocking)', async (t) => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/wait-for-notify.ts'),
    minThreads: 0,
    maxThreads: 1,
    maxQueue: 0,
    concurrentTasksPerWorker: 2
  });

  assert.strictEqual(pool.threads.length, 0);
  assert.strictEqual(pool.queueSize, 0);

  assert.rejects(pool.run(new Int32Array(new SharedArrayBuffer(4))));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  assert.rejects(pool.run(new Int32Array(new SharedArrayBuffer(4))));
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  await pool.destroy();
});

test('tasks can share a Worker if requested (one test finishes)', async (t) => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/wait-for-notify.js'),
    minThreads: 0,
    maxThreads: 1,
    maxQueue: 0,
    concurrentTasksPerWorker: 2
  });

  const buffers = [
    new Int32Array(new SharedArrayBuffer(4)),
    new Int32Array(new SharedArrayBuffer(4))
  ];

  assert.strictEqual(pool.threads.length, 0);
  assert.strictEqual(pool.queueSize, 0);

  const firstTask = pool.run(buffers[0]);
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  const secondTask =  pool.run(
    '42',
    { filename: resolve(__dirname, 'fixtures/eval.js') })
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  Atomics.store(buffers[0], 0, 1);
  Atomics.notify(buffers[0], 0, 1);

  await firstTask;
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);
  await secondTask;
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);
});

test('tasks can share a Worker if requested (both tests finish)', async () => {
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/wait-for-notify.ts'),
    minThreads: 1,
    maxThreads: 1,
    maxQueue: 0,
    concurrentTasksPerWorker: 2
  });

  const buffers = [
    new Int32Array(new SharedArrayBuffer(4)),
    new Int32Array(new SharedArrayBuffer(4))
  ];

  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  const firstTask = pool.run(buffers[0]);
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  const secondTask = pool.run(buffers[1]);
  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);

  Atomics.store(buffers[0], 0, 1);
  Atomics.store(buffers[1], 0, 1);
  Atomics.notify(buffers[0], 0, 1);
  Atomics.notify(buffers[1], 0, 1);
  Atomics.wait(buffers[0], 0, 1);
  Atomics.wait(buffers[1], 0, 1);

  await firstTask;
  assert.strictEqual(buffers[0][0], -1);
  await secondTask;
  assert.strictEqual(buffers[1][0], -1);

  assert.strictEqual(pool.threads.length, 1);
  assert.strictEqual(pool.queueSize, 0);
});

test('custom task queue works', async () => {
  let sizeCalled : boolean = false;
  let shiftCalled : boolean = false;
  let pushCalled : boolean = false;

  class CustomTaskPool implements TaskQueue {
    tasks: PiscinaTask[] = [];

    get size () : number {
      sizeCalled = true;
      return this.tasks.length;
    }

    shift () : PiscinaTask | null {
      shiftCalled = true;
      return this.tasks.length > 0 ? this.tasks.shift() as PiscinaTask : null;
    }

    push (task : PiscinaTask) : void {
      pushCalled = true;
      this.tasks.push(task);

      assert.ok(Piscina.queueOptionsSymbol in task);
      if ((task as any).task.a === 3) {
        assert.strictEqual(task[Piscina.queueOptionsSymbol], null);
      } else {
        assert.strictEqual(task[Piscina.queueOptionsSymbol].option,
          (task as any).task.a);
      }
    }

    remove (task : PiscinaTask) : void {
      const index = this.tasks.indexOf(task);
      this.tasks.splice(index, 1);
    }
  };

  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/eval.js'),
    taskQueue: new CustomTaskPool(),
    // Setting maxThreads low enough to ensure we queue
    maxThreads: 1,
    minThreads: 1
  });

  function makeTask (task, option) {
    return { ...task, [Piscina.queueOptionsSymbol]: { option } };
  }

  const ret = await Promise.all([
    pool.run(makeTask({ a: 1 }, 1)),
    pool.run(makeTask({ a: 2 }, 2)),
    pool.run({ a: 3 }) // No queueOptionsSymbol attached
  ]);

  assert.strictEqual(ret[0].a, 1);
  assert.strictEqual(ret[1].a, 2);
  assert.strictEqual(ret[2].a, 3);

  assert.ok(sizeCalled);
  assert.ok(pushCalled);
  assert.ok(shiftCalled);
});

test('custom task queue decides the order of tasks with an AbortSignal', async () => {
  class PriorityQueue implements TaskQueue {
    tasks: PiscinaTask[] = [];

    get size () : number { return this.tasks.length; }

    shift () : PiscinaTask | null { return this.tasks.shift() ?? null; }

    push (task : PiscinaTask) : void {
      const priority = (task : PiscinaTask) : number => (task[Piscina.queueOptionsSymbol] as any).priority;
      this.tasks.push(task);
      this.tasks.sort((a, b) => priority(b) - priority(a));
    }

    remove (task : PiscinaTask) : void {
      const index = this.tasks.indexOf(task);
      assert.notStrictEqual(index, -1);
      this.tasks.splice(index, 1);
    }
  }

  const taskQueue = new PriorityQueue();
  const pool = new Piscina({
    filename: resolve(__dirname, 'fixtures/sleep.js'),
    taskQueue,
    minThreads: 1,
    maxThreads: 1
  });
  // Wait for a ready Worker so the next task keeps it busy.
  await pool.run({ time: 0 });

  const order : number[] = [];
  const run = (priority : number, signal? : AbortSignal) =>
    pool.run({ time: 0, [Piscina.queueOptionsSymbol]: { priority } }, { signal })
      .then(() => { order.push(priority); });

  const blocker = pool.run({ time: 50 });
  const controller = new AbortController();
  const aborted = assert.rejects(run(4, controller.signal), /The task has been aborted/);
  const pending = [
    run(1, new AbortController().signal),
    run(2),
    run(3, new AbortController().signal)
  ];

  assert.strictEqual(taskQueue.size, 4);
  assert.strictEqual(pool.queueSize, 4);

  controller.abort();
  await aborted;
  assert.strictEqual(taskQueue.size, 3);

  await blocker;
  await Promise.all(pending);
  assert.deepStrictEqual(order, [3, 2, 1]);

  await pool.destroy();
});
