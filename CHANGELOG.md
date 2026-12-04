# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [5.4.0](https://github.com/piscinajs/piscina/compare/v5.3.0...v5.4.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* for consumers that call Object.prototype methods
directly on pool.options (e.g. pool.options.hasOwnProperty(...)).

* fix: use sanitized options for resourceLimits validation

* fix: sanitize run/close options with withNullPrototype

Use the existing withNullPrototype helper instead of getOwn; address feedback from @metcoder95

* fix: avoid re-linking Object.prototype in Piscina constructor

(cherry picked from commit bebbda255c2981cecddd36b171b94be2fd41c9a6)

### Bug Fixes

* **backport:** don't run tasks rejected with NoTaskQueueAvailable ([#1221](https://github.com/piscinajs/piscina/issues/1221)) ([ba3b361](https://github.com/piscinajs/piscina/commit/ba3b361a551f376c88d7d5e39401d04eb49aaefa))
* keep FixedQueue tasks reachable after a removal empties the head buffer ([#1260](https://github.com/piscinajs/piscina/issues/1260)) ([a071bbe](https://github.com/piscinajs/piscina/commit/a071bbe30cf80ffbce1283d8a882efd3e53a7d51))
* keep replacing crashed workers after aborting a task on a starting worker ([#1245](https://github.com/piscinajs/piscina/issues/1245)) ([#1249](https://github.com/piscinajs/piscina/issues/1249)) ([d3eb2ae](https://github.com/piscinajs/piscina/commit/d3eb2aea5c713f226ddf75aa173ad2d9507a91d7))
* keep tasks with an AbortSignal in FIFO order with stricterFIFO ([#1194](https://github.com/piscinajs/piscina/issues/1194)) ([70b39ac](https://github.com/piscinajs/piscina/commit/70b39ac48d91c5b895bfd02b5d4777bf2985f169))
* lockfile ([5bbe974](https://github.com/piscinajs/piscina/commit/5bbe974287dc5ba5e9feffed5d294cb11d785384))
* make close() wait for every running task ([#1219](https://github.com/piscinajs/piscina/issues/1219)) ([091369b](https://github.com/piscinajs/piscina/commit/091369bc0a1bb1d6f6ec9881b8d797eabf6ac3e3))
* **revert:** 1249 ([#1251](https://github.com/piscinajs/piscina/issues/1251)) ([99a8599](https://github.com/piscinajs/piscina/commit/99a8599ca9f030a858fb748fec938cb3694d85e1))
* stop close() spinning when a worker goes away ([#1236](https://github.com/piscinajs/piscina/issues/1236)) ([#1243](https://github.com/piscinajs/piscina/issues/1243)) ([6b3a75b](https://github.com/piscinajs/piscina/commit/6b3a75b8989d6a48de228d30842230a8e4fd5be3))


* Merge commit from fork ([2f69f67](https://github.com/piscinajs/piscina/commit/2f69f67159a0e48b38fd61fa4a91c2fdc19fff72))

### [5.3.2](https://github.com/piscinajs/piscina/compare/v5.3.0...v5.3.2) (2026-08-28)


### ⚠ BREAKING CHANGES

* for consumers that call Object.prototype methods
directly on pool.options (e.g. pool.options.hasOwnProperty(...)).

* fix: use sanitized options for resourceLimits validation

* fix: sanitize run/close options with withNullPrototype

Use the existing withNullPrototype helper instead of getOwn; address feedback from @metcoder95

* fix: avoid re-linking Object.prototype in Piscina constructor

(cherry picked from commit bebbda255c2981cecddd36b171b94be2fd41c9a6)

* Merge commit from fork ([2f69f67](https://github.com/piscinajs/piscina/commit/2f69f67159a0e48b38fd61fa4a91c2fdc19fff72))

### [5.3.1](https://github.com/piscinajs/piscina/compare/v5.3.0...v5.3.1) (2026-08-21)

## [5.3.0](https://github.com/piscinajs/piscina/compare/v5.2.0...v5.3.0) (2026-07-19)


### Features

* add stricterFIFO option for queue fairness ([#1100](https://github.com/piscinajs/piscina/issues/1100)) ([#1113](https://github.com/piscinajs/piscina/issues/1113)) ([8b79055](https://github.com/piscinajs/piscina/commit/8b79055060796ff380641ae0d4b318f635d173f4))

## [5.2.0](https://github.com/piscinajs/piscina/compare/v5.1.4...v5.2.0) (2026-06-12)


### Features

* Add idleThreads getter ([#1059](https://github.com/piscinajs/piscina/issues/1059)) ([6beabe0](https://github.com/piscinajs/piscina/commit/6beabe0ef395a4d086a81ce8162f7b77c9a6d180))


### Bug Fixes

* eagerly spawn workers up to maxThreads on cold-pool burst ([#1043](https://github.com/piscinajs/piscina/issues/1043)) ([779c640](https://github.com/piscinajs/piscina/commit/779c6402dc09b8746679fae56843d2898c4607ec))
* include skipQueue in queueSize calculation ([#1030](https://github.com/piscinajs/piscina/issues/1030)) ([b7d4d61](https://github.com/piscinajs/piscina/commit/b7d4d614450bdaf8a833c9fc5ebe7ccd6d81f6f6))
* interface name and add missing curly brace ([#951](https://github.com/piscinajs/piscina/issues/951)) ([8cd51f2](https://github.com/piscinajs/piscina/commit/8cd51f24437d4a4fa09b63cb12dd284e1d7fe6e0))
* onWorkerMessage gets skipped in Jest environment  ([#968](https://github.com/piscinajs/piscina/issues/968)) ([54de192](https://github.com/piscinajs/piscina/commit/54de1929e02862f9bb82d84a913b6f09c5e70b09))

### [5.1.4](https://github.com/piscinajs/piscina/compare/v5.1.3...v5.1.4) (2025-11-07)


### Bug Fixes

* add provenance ([#885](https://github.com/piscinajs/piscina/issues/885)) ([ca951fe](https://github.com/piscinajs/piscina/commit/ca951febd2fab0b1371d9d2b18e4e0d729846fd5))
* standardize normalize calculation of stddev ([#924](https://github.com/piscinajs/piscina/issues/924)) ([260a87c](https://github.com/piscinajs/piscina/commit/260a87c6741f5a8ad4ded28735d549e15d62d0ce))

### [5.1.3](https://github.com/piscinajs/piscina/compare/v5.1.2...v5.1.3) (2025-07-09)


### Features

* offload drain events to microtask ([#835](https://github.com/piscinajs/piscina/issues/835)) ([76fe7a8](https://github.com/piscinajs/piscina/commit/76fe7a8138089750183836e8db2968337d8a97b0))

### [5.1.2](https://github.com/piscinajs/piscina/compare/v5.1.1...v5.1.2) (2025-06-26)

### [5.1.1](https://github.com/piscinajs/piscina/compare/v5.1.0...v5.1.1) (2025-06-19)


### Bug Fixes

* prevent race condition in idle worker cleanup ([#818](https://github.com/piscinajs/piscina/issues/818)) ([cafae5d](https://github.com/piscinajs/piscina/commit/cafae5d17340fa07e03bdb39a801fa4733dfb14f))

## [5.1.0](https://github.com/piscinajs/piscina/compare/v5.0.0...v5.1.0) (2025-06-15)


### Features

* add explicit resource management support ([#810](https://github.com/piscinajs/piscina/issues/810)) ([d625bba](https://github.com/piscinajs/piscina/commit/d625bbaf17536ba0a5654383206e4126b01db557))


### Bug Fixes

* **#805:** Fix handling of aborted tasks ([#807](https://github.com/piscinajs/piscina/issues/807)) ([5608520](https://github.com/piscinajs/piscina/commit/5608520bd7d812b253a0373d50572005ab863195))

## [5.0.0](https://github.com/piscinajs/piscina/compare/v5.0.0-alpha.2...v5.0.0) (2025-05-02)


### ⚠ BREAKING CHANGES

* drop v18 (#782)

* drop v18 ([#782](https://github.com/piscinajs/piscina/issues/782)) ([7a87d6b](https://github.com/piscinajs/piscina/commit/7a87d6b16844943ebb237de6bd8285baa81bba0b))

## [5.0.0-alpha.2](https://github.com/piscinajs/piscina/compare/v5.0.0-alpha.1...v5.0.0-alpha.2) (2025-03-16)


### Features

* Allow long-running threads ([#757](https://github.com/piscinajs/piscina/issues/757)) ([f0f4fd3](https://github.com/piscinajs/piscina/commit/f0f4fd39d50dac47b411a2a7aee1ac2d744f0e2f))

## [5.0.0-alpha.1](https://github.com/piscinajs/piscina/compare/v5.0.0-alpha.0...v5.0.0-alpha.1) (2025-01-10)


### ⚠ BREAKING CHANGES

* **#305:** Expose new `PiscinaHistogram` abstraction (#723)

### Features

* **#305:** Expose new `PiscinaHistogram` abstraction ([#723](https://github.com/piscinajs/piscina/issues/723)) ([86d736c](https://github.com/piscinajs/piscina/commit/86d736cf4c239d20e1a403d11a82b7ead0611aa8)), closes [#305](https://github.com/piscinajs/piscina/issues/305)

## [5.0.0-alpha.0](https://github.com/piscinajs/piscina/compare/v4.6.1...v5.0.0-alpha.0) (2024-12-04)


### Features

* Custom Balancer ([#590](https://github.com/piscinajs/piscina/issues/590)) ([5c42b28](https://github.com/piscinajs/piscina/commit/5c42b28942f39399ea4aad39dd1f4367959c1e8f))
* support Atomics.waitAsync ([#687](https://github.com/piscinajs/piscina/issues/687)) ([9c5a19e](https://github.com/piscinajs/piscina/commit/9c5a19ea491b159b82f23512811555a5c4aa2d3f))
* use @napi-rs/nice to support Windows ([#655](https://github.com/piscinajs/piscina/issues/655)) ([c567394](https://github.com/piscinajs/piscina/commit/c56739465000f455fcf7abc2f83501054cab22a4))


### Bug Fixes

* adjust docusaurus ([5c3d2c9](https://github.com/piscinajs/piscina/commit/5c3d2c90ff0a00f338d194b20efdc6772d8e01e3))

### [4.6.1](https://github.com/piscinajs/piscina/compare/v4.6.0...v4.6.1) (2024-06-26)

## [4.6.0](https://github.com/piscinajs/piscina/compare/v4.5.2...v4.6.0) (2024-06-18)


### Features

* expose task interface ([#565](https://github.com/piscinajs/piscina/issues/565)) ([285aa82](https://github.com/piscinajs/piscina/commit/285aa82b45cfb1f33210812c441c83a44c78ed34))


### Bug Fixes

* close pool with minThreads=0 ([#584](https://github.com/piscinajs/piscina/issues/584)) ([776bacb](https://github.com/piscinajs/piscina/commit/776bacbebbc7f3adcde767a7dfada574da58bfe6))

### [4.5.1](https://github.com/piscinajs/piscina/compare/v4.5.0...v4.5.1) (2024-05-22)


### Bug Fixes

* support nodejs v16.x again ([#572](https://github.com/piscinajs/piscina/issues/572)) ([d50391f](https://github.com/piscinajs/piscina/commit/d50391fe93a6319c2a554f34d39cce0c946564ec))

## [4.5.0](https://github.com/piscinajs/piscina/compare/v4.4.0...v4.5.0) (2024-05-20)


### Features

* allow generic when creating Piscina ([#569](https://github.com/piscinajs/piscina/issues/569)) ([108440c](https://github.com/piscinajs/piscina/commit/108440c5586bad0be376c65a56836875fce5bef9))
* Use fixed queue ([#555](https://github.com/piscinajs/piscina/issues/555)) ([8afa70f](https://github.com/piscinajs/piscina/commit/8afa70faaefeb7ed87516af06aad5924a4dbe7f0))
* use os.availableConcurrency ([#556](https://github.com/piscinajs/piscina/issues/556)) ([d1fbba2](https://github.com/piscinajs/piscina/commit/d1fbba2cae4c189b822672bb63f50b7381cbb6ab))

## [4.4.0](https://github.com/piscinajs/piscina/compare/v4.3.2...v4.4.0) (2024-02-28)


### Features

* add option to disable run/wait time recording ([#518](https://github.com/piscinajs/piscina/issues/518)) ([4a94cee](https://github.com/piscinajs/piscina/commit/4a94cee847395a0395cce68743332009214243f2))
* allow named import usage ([#517](https://github.com/piscinajs/piscina/issues/517)) ([6a7c6e1](https://github.com/piscinajs/piscina/commit/6a7c6e170b19d1c6285c0230ad02f1a259fc69a3))

### [4.3.2](https://github.com/piscinajs/piscina/compare/v4.3.1...v4.3.2) (2024-02-16)


### Bug Fixes

* **#513:** forward errors correctly to Piscina ([#514](https://github.com/piscinajs/piscina/issues/514)) ([6945d21](https://github.com/piscinajs/piscina/commit/6945d21d47b72dfa801e0309948fea9fbf708c91)), closes [#513](https://github.com/piscinajs/piscina/issues/513)

### [4.3.1](https://github.com/piscinajs/piscina/compare/v4.3.0...v4.3.1) (2024-01-30)


### Bug Fixes

* **#491:** out of bounds histogram value ([#496](https://github.com/piscinajs/piscina/issues/496)) ([0b4eada](https://github.com/piscinajs/piscina/commit/0b4eada2485a0f722f5b6d39d657fd51975df0f3)), closes [#491](https://github.com/piscinajs/piscina/issues/491)

## [4.3.0](https://github.com/piscinajs/piscina/compare/v4.2.1...v4.3.0) (2024-01-16)


### Features

* use native Node.js histogram support ([#482](https://github.com/piscinajs/piscina/issues/482)) ([aa5b140](https://github.com/piscinajs/piscina/commit/aa5b1408e33420e7c29725381d7824b0b40d26e8))

### [4.2.1](https://github.com/piscinajs/piscina/compare/v4.2.0...v4.2.1) (2023-12-13)


### Bug Fixes

* default minThreads with odd CPU count ([#457](https://github.com/piscinajs/piscina/issues/457)) ([f4edf87](https://github.com/piscinajs/piscina/commit/f4edf87c8c4883e06ab70e99a8a5050eded89c5d))

## [4.2.0](https://github.com/piscinajs/piscina/compare/v4.1.0...v4.2.0) (2023-11-19)


### Features

* Add `Piscina#close` API ([#396](https://github.com/piscinajs/piscina/issues/396)) ([5378e4c](https://github.com/piscinajs/piscina/commit/5378e4cf9143587d9457d3cef6b88aa9653749bd))


### Bug Fixes

* add signal reason support ([#403](https://github.com/piscinajs/piscina/issues/403)) ([66809f9](https://github.com/piscinajs/piscina/commit/66809f94868b4b4597401e10252e1285fabc63c2))
* do not re-create threads when calling `.destory()` ([#430](https://github.com/piscinajs/piscina/issues/430)) ([ec21ff2](https://github.com/piscinajs/piscina/commit/ec21ff28f90a4d5e001ba694fe3dcd6abec3f553))
* migrate to EventEmitterAsyncResource from core ([#433](https://github.com/piscinajs/piscina/issues/433)) ([0a539e2](https://github.com/piscinajs/piscina/commit/0a539e23e7c413cc33631f1adb32ab28b468297b))
