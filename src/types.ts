import type { MessagePort, Worker } from 'node:worker_threads';

import type { READY } from './common';
import type { kTransferable, kValue } from './symbols';

export interface StartupMessage {
  filename: string | null
  name: string
  port: MessagePort
  sharedBuffer: Int32Array
  atomics: 'async' | 'sync' | 'disabled'
  niceIncrement: number
}

export interface RequestMessage {
  taskId: string
  task: any
  filename: string
  name: string
  reportStartTime: number
}

export interface ReadyMessage {
  [READY]: true
}

export interface ResponseMessage {
  taskId: string
  result: any
  error: unknown
  // A rejection can be null, so its value alone cannot identify success.
  isError?: true
  // process.hrtime.bigint() when the task began. Unlike performance.now(),
  // its clock is shared by every thread, so the parent can compare it.
  startTime: bigint | null
  // Set when the worker could not post the task's result or error; `error`
  // then holds the DataCloneError.
  serializationFailed?: true
}
export const commonState = {
  isWorkerThread: false,
  workerData: undefined
};

export interface Transferable {
  readonly [kTransferable]: object;
  readonly [kValue]: object;
}

export type ResourceLimits = Worker extends {
  resourceLimits?: infer T;
}
  ? T
  : {};
export type EnvSpecifier = typeof Worker extends {
  new (filename: never, options?: { env: infer T }): Worker;
}
  ? T
  : never;
