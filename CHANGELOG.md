# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [6.0.0-rc.6](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.2...v6.0.0-rc.6) (2026-12-04)


### ⚠ BREAKING CHANGES

* replace histograms with diagnostics_channel task and pool events (#1200) (#1227)
* for consumers that call Object.prototype methods
directly on pool.options (e.g. pool.options.hasOwnProperty(...)).

* fix: use sanitized options for resourceLimits validation

* fix: sanitize run/close options with withNullPrototype

Use the existing withNullPrototype helper instead of getOwn; address feedback from @metcoder95

* fix: avoid re-linking Object.prototype in Piscina constructor

(cherry picked from commit bebbda255c2981cecddd36b171b94be2fd41c9a6)
* enable stricter FIFO by default (#1114)
* baseline preparations (#1062) (#1108)

### Features

* add stricterFIFO option for queue fairness ([#1112](https://github.com/piscinajs/piscina/issues/1112)) ([f7f058e](https://github.com/piscinajs/piscina/commit/f7f058e0703605bb344c9f287e11befc815035b5))
* baseline preparations ([#1062](https://github.com/piscinajs/piscina/issues/1062)) ([#1108](https://github.com/piscinajs/piscina/issues/1108)) ([f290ec8](https://github.com/piscinajs/piscina/commit/f290ec8c4d93cb7341d7093ed857ecb4db1ffc58))
* enable stricter FIFO by default ([#1114](https://github.com/piscinajs/piscina/issues/1114)) ([af6bb3e](https://github.com/piscinajs/piscina/commit/af6bb3eb771fc990aef4d0d18740812108e13105))
* replace histograms with diagnostics_channel task and pool events ([#1200](https://github.com/piscinajs/piscina/issues/1200)) ([#1227](https://github.com/piscinajs/piscina/issues/1227)) ([bdf078b](https://github.com/piscinajs/piscina/commit/bdf078b44a2cad8c77ac2849eef22c47118cf0b7))


### Bug Fixes

* don't run tasks rejected with NoTaskQueueAvailable ([#1218](https://github.com/piscinajs/piscina/issues/1218)) ([61db12b](https://github.com/piscinajs/piscina/commit/61db12b4e614938fe42b491da2b117f64d8fe48d))
* enforce maxQueue for tasks submitted with an AbortSignal ([#1239](https://github.com/piscinajs/piscina/issues/1239)) ([42c99fb](https://github.com/piscinajs/piscina/commit/42c99fb54d4338a181ebdf5b2af63d9f078ce6e2))
* keep FixedQueue tasks reachable after a removal empties the head buffer ([#1261](https://github.com/piscinajs/piscina/issues/1261)) ([c55e83a](https://github.com/piscinajs/piscina/commit/c55e83a060b0fcbc603b71a5489a4b68d0de8698))
* keep tasks with an AbortSignal in FIFO order with stricterFIFO ([#1193](https://github.com/piscinajs/piscina/issues/1193)) ([ff2227d](https://github.com/piscinajs/piscina/commit/ff2227d4c1b7a3ddf493fe0f832c8c19ab420f9c))
* let close() finish when the last queued task is aborted ([#1250](https://github.com/piscinajs/piscina/issues/1250)) ([33865a1](https://github.com/piscinajs/piscina/commit/33865a19cfdbac9a1fe17ff8413ea17f970909bc))
* make close() wait for every running task ([#1220](https://github.com/piscinajs/piscina/issues/1220)) ([17be483](https://github.com/piscinajs/piscina/commit/17be483eeb26d92db9d04f07585e1ce5c4a1fdde))
* reject a task whose result can't be cloned instead of crashing its worker ([#1259](https://github.com/piscinajs/piscina/issues/1259)) ([#1267](https://github.com/piscinajs/piscina/issues/1267)) ([db9b91a](https://github.com/piscinajs/piscina/commit/db9b91aabd4ca3d5d10f45c496dac9b6afc98bb6))
* reject run() after the pool has been closed or destroyed ([#1252](https://github.com/piscinajs/piscina/issues/1252)) ([080713d](https://github.com/piscinajs/piscina/commit/080713dcab2d1f0355c31e4de0885cf0392bfac7))
* release abort listeners of tasks that are refused or aborted while queued ([#1256](https://github.com/piscinajs/piscina/issues/1256)) ([be35b8e](https://github.com/piscinajs/piscina/commit/be35b8efecb233bd84a988ad1b15c953e559cccd))
* start workers for queued tasks after a worker is removed ([#1240](https://github.com/piscinajs/piscina/issues/1240)) ([89123fc](https://github.com/piscinajs/piscina/commit/89123fcf8654c0bbdd75e1612c4739b64c9842a5))
* stop close() spinning when a worker goes away ([#1237](https://github.com/piscinajs/piscina/issues/1237)) ([a6cf66a](https://github.com/piscinajs/piscina/commit/a6cf66a7ce9f99516b51b20846f44cb17db52556))
* stop counting tasks that never ran in run time and the queue ([#1238](https://github.com/piscinajs/piscina/issues/1238)) ([fa83d23](https://github.com/piscinajs/piscina/commit/fa83d231b7b1f07e1947f705c607509acd41b13b))


* Merge commit from fork ([5be7bbb](https://github.com/piscinajs/piscina/commit/5be7bbb19e3787bb698862cd516121a578d690f7))

## [6.0.0-rc.5](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.2...v6.0.0-rc.5) (2026-08-28)


### ⚠ BREAKING CHANGES

* for consumers that call Object.prototype methods
directly on pool.options (e.g. pool.options.hasOwnProperty(...)).

* fix: use sanitized options for resourceLimits validation

* fix: sanitize run/close options with withNullPrototype

Use the existing withNullPrototype helper instead of getOwn; address feedback from @metcoder95

* fix: avoid re-linking Object.prototype in Piscina constructor

(cherry picked from commit bebbda255c2981cecddd36b171b94be2fd41c9a6)
* enable stricter FIFO by default (#1114)
* baseline preparations (#1062) (#1108)

### Features

* add stricterFIFO option for queue fairness ([#1112](https://github.com/piscinajs/piscina/issues/1112)) ([f7f058e](https://github.com/piscinajs/piscina/commit/f7f058e0703605bb344c9f287e11befc815035b5))
* baseline preparations ([#1062](https://github.com/piscinajs/piscina/issues/1062)) ([#1108](https://github.com/piscinajs/piscina/issues/1108)) ([f290ec8](https://github.com/piscinajs/piscina/commit/f290ec8c4d93cb7341d7093ed857ecb4db1ffc58))
* enable stricter FIFO by default ([#1114](https://github.com/piscinajs/piscina/issues/1114)) ([af6bb3e](https://github.com/piscinajs/piscina/commit/af6bb3eb771fc990aef4d0d18740812108e13105))


* Merge commit from fork ([5be7bbb](https://github.com/piscinajs/piscina/commit/5be7bbb19e3787bb698862cd516121a578d690f7))

## [6.0.0-rc.4](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.2...v6.0.0-rc.4) (2026-08-21)


### ⚠ BREAKING CHANGES

* enable stricter FIFO by default (#1114)
* baseline preparations (#1062) (#1108)

### Features

* add stricterFIFO option for queue fairness ([#1112](https://github.com/piscinajs/piscina/issues/1112)) ([f7f058e](https://github.com/piscinajs/piscina/commit/f7f058e0703605bb344c9f287e11befc815035b5))
* baseline preparations ([#1062](https://github.com/piscinajs/piscina/issues/1062)) ([#1108](https://github.com/piscinajs/piscina/issues/1108)) ([f290ec8](https://github.com/piscinajs/piscina/commit/f290ec8c4d93cb7341d7093ed857ecb4db1ffc58))
* enable stricter FIFO by default ([#1114](https://github.com/piscinajs/piscina/issues/1114)) ([af6bb3e](https://github.com/piscinajs/piscina/commit/af6bb3eb771fc990aef4d0d18740812108e13105))

## [6.0.0-rc.3](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.2...v6.0.0-rc.3) (2026-07-19)


### ⚠ BREAKING CHANGES

* enable stricter FIFO by default (#1114)
* baseline preparations (#1062) (#1108)

### Features

* add stricterFIFO option for queue fairness ([#1112](https://github.com/piscinajs/piscina/issues/1112)) ([f7f058e](https://github.com/piscinajs/piscina/commit/f7f058e0703605bb344c9f287e11befc815035b5))
* baseline preparations ([#1062](https://github.com/piscinajs/piscina/issues/1062)) ([#1108](https://github.com/piscinajs/piscina/issues/1108)) ([f290ec8](https://github.com/piscinajs/piscina/commit/f290ec8c4d93cb7341d7093ed857ecb4db1ffc58))
* enable stricter FIFO by default ([#1114](https://github.com/piscinajs/piscina/issues/1114)) ([af6bb3e](https://github.com/piscinajs/piscina/commit/af6bb3eb771fc990aef4d0d18740812108e13105))

## [6.0.0-rc.2](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.0...v6.0.0-rc.2) (2026-06-12)


### Features

* Add idleThreads getter ([#1059](https://github.com/piscinajs/piscina/issues/1059)) ([99db27b](https://github.com/piscinajs/piscina/commit/99db27be87b5c26031334d0ac2b3bc7a9fcb7fd5))


### Bug Fixes

* **#1012:** custom name worker functions ([#1047](https://github.com/piscinajs/piscina/issues/1047)) ([8904578](https://github.com/piscinajs/piscina/commit/8904578a79126171a71a8972ee7db3890f1ae387)), closes [#1012](https://github.com/piscinajs/piscina/issues/1012)

## [6.0.0-rc.1](https://github.com/piscinajs/piscina/compare/v6.0.0-rc.0...v6.0.0-rc.1) (2026-05-24)


### Bug Fixes

* **#1012:** custom name worker functions ([#1047](https://github.com/piscinajs/piscina/issues/1047)) ([8904578](https://github.com/piscinajs/piscina/commit/8904578a79126171a71a8972ee7db3890f1ae387)), closes [#1012](https://github.com/piscinajs/piscina/issues/1012)

## [6.0.0-rc.0](https://github.com/piscinajs/piscina/compare/v5.0.0...v6.0.0-rc.0) (2026-05-24)


### ⚠ BREAKING CHANGES

* prepare v6 (#1046)
* drain/needsDrain accounts for task queue (#872)
* make piscina entrypoint easier for typescript (#801)
* apply task id optimization (#858)

### Features

* add explicit resource management support ([#810](https://github.com/piscinajs/piscina/issues/810)) ([d625bba](https://github.com/piscinajs/piscina/commit/d625bbaf17536ba0a5654383206e4126b01db557))
* apply task id optimization ([#858](https://github.com/piscinajs/piscina/issues/858)) ([e3e2d39](https://github.com/piscinajs/piscina/commit/e3e2d39aaae0b57718e9f0bb8c96e981ac5c78fc))
* drain/needsDrain accounts for task queue ([#872](https://github.com/piscinajs/piscina/issues/872)) ([d081228](https://github.com/piscinajs/piscina/commit/d08122804123cbcf90296d9f720d4ca51a08701c))
* make piscina entrypoint easier for typescript ([#801](https://github.com/piscinajs/piscina/issues/801)) ([1a1dbed](https://github.com/piscinajs/piscina/commit/1a1dbed4bec550b7cd907aebde7eb4552a549d0c))
* offload drain events to microtask ([#809](https://github.com/piscinajs/piscina/issues/809)) ([2e6b02f](https://github.com/piscinajs/piscina/commit/2e6b02fd8a877503bc998cb36c4c256663c280c1))
* prepare v6 ([#1046](https://github.com/piscinajs/piscina/issues/1046)) ([302e6bc](https://github.com/piscinajs/piscina/commit/302e6bcf6c2d683414d9948c2fd2752796a222a1))


### Bug Fixes

* **#805:** Fix handling of aborted tasks ([#807](https://github.com/piscinajs/piscina/issues/807)) ([5608520](https://github.com/piscinajs/piscina/commit/5608520bd7d812b253a0373d50572005ab863195))
* add provenance ([#884](https://github.com/piscinajs/piscina/issues/884)) ([5204b9b](https://github.com/piscinajs/piscina/commit/5204b9b3f526a118c94803be7bb2c61a3cb590b1))
* eagerly spawn workers up to maxThreads on cold-pool burst ([#1041](https://github.com/piscinajs/piscina/issues/1041)) ([55fe37b](https://github.com/piscinajs/piscina/commit/55fe37b810665b2007c3bdca14c3fa6fbdd91b7b))
* fix taskDone duplicate listener ([#895](https://github.com/piscinajs/piscina/issues/895)) ([1775b91](https://github.com/piscinajs/piscina/commit/1775b91342b1aac8f0bc43549b42c14b1463e877))
* onWorkerMessage gets skipped in Jest environment  ([#963](https://github.com/piscinajs/piscina/issues/963)) ([2623722](https://github.com/piscinajs/piscina/commit/26237222ddd837dc37bbf0b29337a62618bb8802))
* prevent race condition in idle worker cleanup ([#818](https://github.com/piscinajs/piscina/issues/818)) ([5c24f4f](https://github.com/piscinajs/piscina/commit/5c24f4f675af8ab71944826ea897037aad2f2dd3))
* standardize normalize calculation of stddev ([#923](https://github.com/piscinajs/piscina/issues/923)) ([f4c9ee2](https://github.com/piscinajs/piscina/commit/f4c9ee22d6c4c226afe9f4178b0d24822df51ac6))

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
