import { resolve } from 'node:path';
import Piscina from '../..';

const pool = new Piscina({
  filename: resolve(__dirname, 'eval.js'),
  maxThreads: 1,
  env: {
    PISCINA_ENABLE_ASYNC_ATOMICS: process.env.PISCINA_ENABLE_ASYNC_ATOMICS
  }
});

pool.run(`
  console.log("A");
  console.log("B");
  console.error("C");
  console.error("D");
  throw new Error("task failed");
`).catch(() => {});
