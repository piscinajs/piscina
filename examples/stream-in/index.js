'use strict';

// node index [maxQueue]
// example: node index
//   defaults to 100
// example: node index 100
// example: node index 500

const { resolve } = require('path');
const csv = require('csvtojson');
const Pool = require('../..');
const { subscribe } = require('diagnostics_channel');
const { performance, PerformanceObserver, createHistogram } = require('perf_hooks');
const Progress = require('./progress');

const p = new PerformanceObserver((entries) => {
  console.log(entries.getEntries()[0].duration);
});
p.observe({ entryTypes: ['measure'] });

const maxQueue = Math.max(parseInt(process.argv[2] || 100), 50);

const pool = new Pool({
  filename: resolve(__dirname, 'worker.js'),
  maxQueue
});

const stream = csv().fromFile('./data.csv');

pool.on('drain', () => {
  if (stream.isPaused()) {
    console.log('resuming...', pool.queueSize);
    stream.resume();
  }
});

const progress = new Progress();
progress.on('finished', () => {
  console.log(progress.message);
});

performance.mark('A');
stream
  .on('data', (data) => {
    const line = data.toString('utf8');
    progress.incSubmitted();
    pool.run(line)
      .then(() => {
        progress.incCompleted();
      })
      .catch((err) => {
        progress.incFailed();
        stream.destroy(err);
      });
    if (pool.queueSize === maxQueue) {
      console.log('pausing...', pool.queueSize, pool.utilization);
      stream.pause();
    }
  })
  .on('error', (err) => {
    console.log(err.message);
    console.log('run: `node generate` to generate the sample data');
  })
  .on('end', () => {
    // We are done submitting tasks
    progress.done();
    performance.mark('B');
    performance.measure('A to B', 'A', 'B');
  });

// Piscina publishes task timings on diagnostics channels. A histogram records
// integers of at least 1, so record microseconds.
const runTime = createHistogram();
const waitTime = createHistogram();
const toMicros = (ms) => Math.max(1, Math.round(ms * 1000));

subscribe(Pool.channels.taskDone, (message) => {
  if (message.pool !== pool || !message.started) return;
  waitTime.record(toMicros(message.waitTime));
  runTime.record(toMicros(message.runTime));
});

process.on('exit', () => {
  console.log('Mean Wait Time:', waitTime.mean / 1000, 'ms');
  console.log('Mean Run Time:', runTime.mean / 1000, 'ms');
});
