import { performance } from 'node:perf_hooks';
import { AsyncResource } from 'node:async_hooks';

import type { WorkerInfo } from '../worker_pool';
import type { Task, TaskQueue, PiscinaTask } from './common';

import { onabort } from '../abort';
import { isMovable } from '../common';
import { kTransferable, kValue, kQueueOptions } from '../symbols';


export { ArrayTaskQueue } from './array_queue';
export { FixedQueue } from './fixed_queue';

export type TaskCallback = (err: unknown, result: any, isError: boolean) => void
export type TransferList = StructuredSerializeOptions['transfer']
export type TransferListItem = TransferList extends Array<infer T> ? T : never

type TaskInfoParameters = {
  task : any;
  transferList : TransferList;
  filename : string;
  name : string;
  abortSignal : AbortSignal | null;
  triggerAsyncId : number;
}

/**
 * Verifies if a given TaskQueue is valid
 *
 * @export
 * @param {*} value
 * @return {*}  {boolean}
 */
export function isTaskQueue (value: TaskQueue): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    'size' in value &&
    typeof value.shift === 'function' &&
    typeof value.remove === 'function' &&
    typeof value.push === 'function'
  );
}


function taskIdFactory() {
  let taskIdCounter = 0;
  const maxint = 2147483647;
  return () => {
    taskIdCounter = (taskIdCounter + 1) & maxint;
    return taskIdCounter.toString(36);
  }
}

// Extend AsyncResource so that async relations between posting a task and
// receiving its result are visible to diagnostic tools.
export class TaskInfo extends AsyncResource implements Task {
    static getTaskId: () => string = taskIdFactory();
    callback : TaskCallback;
    task : any;
    transferList : TransferList;
    filename : string;
    name : string;
    taskId : string;
    abortSignal : AbortSignal | null;
    workerInfo : WorkerInfo | null = null;
    created : number;
    started : number;
    aborted = false;
    queued = false;
    donePublished = false;
    workerStartedAt : number | null = null;
    _abortListener: (() => void) = () => { this.aborted = true; };
    _abortCleaner: (() => void) | null = null;

    constructor ({
      task,
      transferList,
      filename,
      name,
      abortSignal,
      triggerAsyncId,
    }: TaskInfoParameters,
    callback: TaskCallback) {
      super('Piscina.Task', { requireManualDestroy: true, triggerAsyncId });
      this.callback = callback;
      this.task = task;
      this.transferList = transferList;

      // If the task is a Transferable returned by
      // Piscina.move(), then add it to the transferList
      // automatically
      if (isMovable(task)) {
        // This condition should never be hit but typescript
        // complains if we dont do the check.
        /* c8 ignore next */
        if (this.transferList == null) {
          this.transferList = [];
        }
        this.transferList = this.transferList.concat(task[kTransferable]);
        this.task = task[kValue];
      }

      this.filename = filename;
      this.name = name;
      this.taskId = TaskInfo.getTaskId();
      this.abortSignal = abortSignal;
      this.created = performance.now();
      this.started = 0;
    }

    onAbort (value: (() => void)) {
      this._abortListener = () => {
        this.aborted = true;
        value();
      };
    }

    setAbortListener(signal: AbortSignal) : void {
      this._abortCleaner = onabort(signal, this._abortListener);
    }

    releaseTask () : any {
      const ret = this.task;
      this.task = null;
      return ret;
    }

    // TODO: implement - helpful for streaming chunks of data from worker to parent
    onResponse(_result: any) {}

    // Only task responses can signal success; failures may have a null reason.
    done (err : unknown, result? : any, isError = true) : void {
      // If an abort signal was used, remove the listener from it when
      // done to make sure we do not accidentally leak. Do it first: the
      // callback publishes piscina:task:done, and a subscriber that aborts
      // the signal must not terminate the Worker's next task.
      this._abortCleaner?.();
      this.runInAsyncScope(this.callback, null, err, result, isError);
      this.emitDestroy(); // `TaskInfo`s are used only once.
    }

    get [kQueueOptions] () : {} | null {
      return this.task?.[kQueueOptions] ?? null;
    }

    get interface (): PiscinaTask {
      return {
        taskId: this.taskId,
        filename: this.filename,
        name: this.name,
        created: this.created,
        isAbortable: this.abortSignal !== null,
        [kQueueOptions]: this[kQueueOptions]
      };
    }
}

export { Task, TaskQueue, PiscinaTask };
