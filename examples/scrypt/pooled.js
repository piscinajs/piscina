'use strict';

const Piscina = require('../..');
const { resolve } = require('path');
const crypto = require('crypto');
const { promisify } = require('util');
const randomFill = promisify(crypto.randomFill);
const { subscribe } = require('diagnostics_channel');
const { performance, PerformanceObserver, createHistogram } = require('perf_hooks');

const obs = new PerformanceObserver((entries) => {
  console.log(entries.getEntries()[0].duration);
});
obs.observe({ entryTypes: ['measure'] });

const piscina = new Piscina({
  filename: resolve(__dirname, 'scrypt.js'),
  concurrentTasksPerWorker: 10
});

// Piscina publishes task timings on diagnostics channels. A histogram records
// integers of at least 1, so record microseconds.
const runTime = createHistogram();
const waitTime = createHistogram();
const toMicros = (ms) => Math.max(1, Math.round(ms * 1000));

subscribe(Piscina.channels.taskDone, (message) => {
  if (message.pool !== piscina || !message.started) return;
  waitTime.record(toMicros(message.waitTime));
  runTime.record(toMicros(message.runTime));
});

process.on('exit', () => {
  const ms = (us) => us / 1000;
  console.log('Run Time Mean/Stddev:', ms(runTime.mean), ms(runTime.stddev));
  console.log('Run Time Min:', ms(runTime.min));
  console.log('Run Time Max:', ms(runTime.max));
  console.log('Wait Time Mean/Stddev:', ms(waitTime.mean), ms(waitTime.stddev));
  console.log('Wait Time Min:', ms(waitTime.min));
  console.log('Wait Time Max:', ms(waitTime.max));
});

async function * generateInput () {
  let max = parseInt(process.argv[2] || 10);
  const data = Buffer.allocUnsafe(10);
  while (max-- > 0) {
    yield randomFill(data);
  }
}

(async function () {
  performance.mark('start');
  const keylen = 64;

  for await (const input of generateInput()) {
    await piscina.run({ input, keylen });
  }

  performance.mark('end');
  performance.measure('start to end', 'start', 'end');
})();
