import * as assert from 'node:assert/strict';
import { mock, test } from 'node:test';

test('default maxThreads is a whole number when availableParallelism() is odd', async () => {
  // The defaults are computed when piscina is loaded, so mock before requiring it.
  mock.method(require('node:os'), 'availableParallelism', () => 3);
  const Piscina = require('..');

  const pool = new Piscina({ maxQueue: 'auto' });
  assert.strictEqual(pool.maxThreads, 5);
  assert.strictEqual(pool.options.maxQueue, 25);

  await pool.destroy();
});
