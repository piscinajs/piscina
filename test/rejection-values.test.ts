import * as assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { subscribe, unsubscribe } from 'node:diagnostics_channel';
import Piscina from '..';
import type { PiscinaTaskDoneMessage } from '..';

for (const atomics of ['sync', 'async', 'disabled'] as const) {
  test(`preserves thrown and rejected values (${atomics})`, async (context) => {
    const pool = new Piscina({
      filename: resolve(__dirname, 'fixtures/eval.js'),
      minThreads: 1,
      maxThreads: 1,
      atomics
    });
    const completions: PiscinaTaskDoneMessage[] = [];
    const onTaskDone = (message: unknown) => {
      const completion = message as PiscinaTaskDoneMessage;
      if (completion.pool === pool) completions.push(completion);
    };
    subscribe('piscina:task:done', onTaskDone);
    context.after(async () => {
      unsubscribe('piscina:task:done', onTaskDone);
      await pool.destroy();
    });

    for (const [expression, expectedReason] of [
      ['null', null],
      ['undefined', undefined],
      ['false', false],
      ['0', 0],
      ['""', '']
    ] as const) {
      for (const task of [`throw ${expression}`, `Promise.reject(${expression})`]) {
        await context.test(task, async () => {
          const completedBefore = completions.length;
          await assert.rejects(pool.run(task), (reason: unknown) => {
            assert.strictEqual(reason, expectedReason);
            return true;
          });
          assert.strictEqual(completions.length, completedBefore + 1);
          assert.strictEqual(completions[completedBefore].error, expectedReason);
        });
      }
    }

    await context.test('an uncaught null rejects', async () => {
      const completedBefore = completions.length;
      await assert.rejects(pool.run('setImmediate(() => { throw null }); new Promise(() => {})'), (reason: unknown) => {
        assert.strictEqual(reason, null);
        return true;
      });
      assert.strictEqual(completions.length, completedBefore + 1);
      assert.strictEqual(completions[completedBefore].error, null);
    });
    await context.test('a task getter that throws null rejects', async () => {
      const completedBefore = completions.length;
      await assert.rejects(pool.run({
        get value () {
          // eslint-disable-next-line no-throw-literal -- exercise a valid non-Error rejection reason.
          throw null;
        }
      }), (reason: unknown) => {
        assert.strictEqual(reason, null);
        return true;
      });
      assert.strictEqual(completions.length, completedBefore + 1);
      assert.strictEqual(completions[completedBefore].error, null);
    });

    await context.test('a returned null fulfills', async () => {
      assert.strictEqual(await pool.run('null'), null);
    });
    await context.test('an Error rejects', async () => {
      await assert.rejects(pool.run('throw new Error("expected")'), { message: 'expected' });
    });
    await context.test('a following task succeeds', async () => {
      assert.strictEqual(await pool.run('42'), 42);
    });
  });
}
