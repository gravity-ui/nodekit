# Changelog

## [2.24.1](https://github.com/gravity-ui/nodekit/compare/v2.24.0...v2.24.1) (2026-12-11)


### Bug Fixes

* **telemetry:** isolate invalid ClickHouse table configurations ([#200](https://github.com/gravity-ui/nodekit/issues/200)) ([b328485](https://github.com/gravity-ui/nodekit/commit/b328485978f35a33d6c66e46717de438ec71554a))

## [2.24.0](https://github.com/gravity-ui/nodekit/compare/v2.23.0...v2.24.0) (2026-12-10)


### Features

* **telemetry:** support nullable ClickHouse columns ([#198](https://github.com/gravity-ui/nodekit/issues/198)) ([21b037d](https://github.com/gravity-ui/nodekit/commit/21b037d676c412c9dd1d38fe1a28d004185f295b))

## [2.23.0](https://github.com/gravity-ui/nodekit/compare/v2.22.3...v2.23.0) (2026-12-09)


### Features

* **context:** add request-scoped debug logging ([#196](https://github.com/gravity-ui/nodekit/issues/196)) ([204926a](https://github.com/gravity-ui/nodekit/commit/204926a00e4644054c871e134af4409232caa927))

## [2.22.3](https://github.com/gravity-ui/nodekit/compare/v2.22.2...v2.22.3) (2026-12-03)


### Bug Fixes

* configure trusted publishing ([#193](https://github.com/gravity-ui/nodekit/issues/193)) ([e955583](https://github.com/gravity-ui/nodekit/commit/e955583cbad43af02b10fc6fc126bf5bdc810f4e))

## [2.22.2](https://github.com/gravity-ui/nodekit/compare/v2.22.1...v2.22.2) (2026-12-02)


### Bug Fixes

* **tracing:** use exporter's gRPC credentials for appTracingDisableTLS ([#189](https://github.com/gravity-ui/nodekit/issues/189)) ([7a35922](https://github.com/gravity-ui/nodekit/commit/7a359227de55fa1032f2a0fbf499742f5ef8b7b2))

## [2.22.1](https://github.com/gravity-ui/nodekit/compare/v2.22.0...v2.22.1) (2026-11-09)


### Bug Fixes

* make release publication retryable ([#184](https://github.com/gravity-ui/nodekit/issues/184)) ([c4ce817](https://github.com/gravity-ui/nodekit/commit/c4ce8176493233f6561c502840b26e7531dcb948))

## [2.22.0](https://github.com/gravity-ui/nodekit/compare/v2.21.0...v2.22.0) (2026-11-03)


### Features

* extend dev mode detection ([#170](https://github.com/gravity-ui/nodekit/issues/170)) ([b86857b](https://github.com/gravity-ui/nodekit/commit/b86857b330682867175f5a8009893b18c1a325b0))

## [2.21.0](https://github.com/gravity-ui/nodekit/compare/v2.20.1...v2.21.0) (2026-10-30)


### Features

* remove sensitive headers from location ([#167](https://github.com/gravity-ui/nodekit/issues/167)) ([ea67878](https://github.com/gravity-ui/nodekit/commit/ea67878a93562d8a98d873efae767fe570b74b53))

## [2.20.1](https://github.com/gravity-ui/nodekit/compare/v2.20.0...v2.20.1) (2026-10-18)


### Performance Improvements

* create AppContext abort controller lazily ([#163](https://github.com/gravity-ui/nodekit/issues/163)) ([c36ab63](https://github.com/gravity-ui/nodekit/commit/c36ab632f9b4792e6fc8515a60208e1801a8f0ab))

## [2.20.0](https://github.com/gravity-ui/nodekit/compare/v2.19.0...v2.20.0) (2026-10-13)


### Features

* support fallback urls for dynamic config ([#161](https://github.com/gravity-ui/nodekit/issues/161)) ([0d7dfa0](https://github.com/gravity-ui/nodekit/commit/0d7dfa016752bfc02eee5119fdc27bb704211aa5))

## [2.19.0](https://github.com/gravity-ui/nodekit/compare/v2.18.1...v2.19.0) (2026-10-12)


### Features

* support environment overrides for dynamic config ([#159](https://github.com/gravity-ui/nodekit/issues/159)) ([7c882cc](https://github.com/gravity-ui/nodekit/commit/7c882cc42f6d26c91eb5ad187955a9bd2d240bc3))

## [2.18.1](https://github.com/gravity-ui/nodekit/compare/v2.18.0...v2.18.1) (2026-09-17)


### Bug Fixes

* suppress dotenv startup banner by default ([#155](https://github.com/gravity-ui/nodekit/issues/155)) ([a1ec62e](https://github.com/gravity-ui/nodekit/commit/a1ec62e1e3f2f0217ce5e6e6518322e66a278267))

## [2.18.0](https://github.com/gravity-ui/nodekit/compare/v2.17.0...v2.18.0) (2026-08-27)


### Features

* read dynamic config from file ([#150](https://github.com/gravity-ui/nodekit/issues/150)) ([8d19a3f](https://github.com/gravity-ui/nodekit/commit/8d19a3f16ab7e854b44b0fb7325ccdd30e4e98f5))

## [2.17.0](https://github.com/gravity-ui/nodekit/compare/v2.16.2...v2.17.0) (2026-08-13)


### Features

* log when SIGTERM/SIGINT is received ([#148](https://github.com/gravity-ui/nodekit/issues/148)) ([ab70c72](https://github.com/gravity-ui/nodekit/commit/ab70c72d0823e2a94ff6c278fd8ce02afca5765c))

## [2.16.2](https://github.com/gravity-ui/nodekit/compare/v2.16.1...v2.16.2) (2026-07-30)


### Bug Fixes

* **config:** support file configs for appName, appVersion, appLogginglevel ([#146](https://github.com/gravity-ui/nodekit/issues/146)) ([7a9c08f](https://github.com/gravity-ui/nodekit/commit/7a9c08f9d8fff7dc5d24597a0ffa11a55975b7e6))

## [2.16.1](https://github.com/gravity-ui/nodekit/compare/v2.16.0...v2.16.1) (2026-07-27)


### Bug Fixes

* **deps:** align OpenTelemetry package versions ([#144](https://github.com/gravity-ui/nodekit/issues/144)) ([5069b8e](https://github.com/gravity-ui/nodekit/commit/5069b8edb8cdeb9c5956a66bdd1b727e0a9a2db6))

## [2.16.0](https://github.com/gravity-ui/nodekit/compare/v2.15.0...v2.16.0) (2026-07-14)


### Features

* add custom fetch to dynamic config poller ([#136](https://github.com/gravity-ui/nodekit/issues/136)) ([1e2469e](https://github.com/gravity-ui/nodekit/commit/1e2469eb3bc6f71f87fd5f48baab74c93a950262))

## [2.15.0](https://github.com/gravity-ui/nodekit/compare/v2.14.0...v2.15.0) (2026-07-08)


### Features

* transform result of DynamicConfigPoller ([#133](https://github.com/gravity-ui/nodekit/issues/133)) ([ec6c240](https://github.com/gravity-ui/nodekit/commit/ec6c240d5ad3552af234e9af42e4c2556f493033))

## [2.14.0](https://github.com/gravity-ui/nodekit/compare/v2.13.0...v2.14.0) (2026-06-23)


### Features

* add shutdownHandler timeout ([#128](https://github.com/gravity-ui/nodekit/issues/128)) ([c5cfe5e](https://github.com/gravity-ui/nodekit/commit/c5cfe5ef693fba241aad9b2e194effaf50cd9b71))

## [2.13.0](https://github.com/gravity-ui/nodekit/compare/v2.12.1...v2.13.0) (2026-06-11)


### Features

* add csrf token to the list of sensitiveHeaders ([#129](https://github.com/gravity-ui/nodekit/issues/129)) ([16ef9b4](https://github.com/gravity-ui/nodekit/commit/16ef9b40d090a3adeacd868b3f9db114bca7185a))

## [2.12.1](https://github.com/gravity-ui/nodekit/compare/v2.12.0...v2.12.1) (2026-05-27)


### Bug Fixes

* bump deps and modernize toolchain ([#126](https://github.com/gravity-ui/nodekit/issues/126)) ([e28c4c6](https://github.com/gravity-ui/nodekit/commit/e28c4c6cd3b5b91d6c2c2ff7b3578222babbb6ce))

## [2.12.0](https://github.com/gravity-ui/nodekit/compare/v2.11.0...v2.12.0) (2026-05-13)


### Features

* bridge OTel Log Records into pino via appTracingLogsBridge ([#122](https://github.com/gravity-ui/nodekit/issues/122)) ([08df274](https://github.com/gravity-ui/nodekit/commit/08df274e6900ae0093c1680da8cd162f66b464b5))

## [2.11.0](https://github.com/gravity-ui/nodekit/compare/v2.10.1...v2.11.0) (2026-03-26)


### Features

* support passing envFilePath to NodeKit constructor ([#116](https://github.com/gravity-ui/nodekit/issues/116)) ([#117](https://github.com/gravity-ui/nodekit/issues/117)) ([e0b4e0f](https://github.com/gravity-ui/nodekit/commit/e0b4e0f1ae820401a6feeac1495b8f4906c2c6f7))

## [2.10.1](https://github.com/gravity-ui/nodekit/compare/v2.10.0...v2.10.1) (2026-03-02)


### Performance Improvements

* avoid redundant work in redactSensitiveHeaders on each call ([#113](https://github.com/gravity-ui/nodekit/issues/113)) ([7a4c58b](https://github.com/gravity-ui/nodekit/commit/7a4c58b79f547e4e765a947a0ede3c8bbe79df82))

## [2.10.0](https://github.com/gravity-ui/nodekit/compare/v2.9.0...v2.10.0) (2025-12-25)


### Features

* add spanExporter to AppContext ([#110](https://github.com/gravity-ui/nodekit/issues/110)) ([ee15edc](https://github.com/gravity-ui/nodekit/commit/ee15edc95ea185212d375e627cf48ecc41569104))

## [2.9.0](https://github.com/gravity-ui/nodekit/compare/v2.8.0...v2.9.0) (2025-11-11)


### Features

* add isEnded function for context ([#106](https://github.com/gravity-ui/nodekit/issues/106)) ([630c485](https://github.com/gravity-ui/nodekit/commit/630c485ae9d3e0707a7509c3792c63b94cc6d7e9))
* end root context on shutdown ([#107](https://github.com/gravity-ui/nodekit/issues/107)) ([2b0d9e1](https://github.com/gravity-ui/nodekit/commit/2b0d9e14f3af363825b086967ac452abb7db863b))

## [2.8.0](https://github.com/gravity-ui/nodekit/compare/v2.7.0...v2.8.0) (2025-11-10)


### Features

* make context name public ([#104](https://github.com/gravity-ui/nodekit/issues/104)) ([e9f3f5f](https://github.com/gravity-ui/nodekit/commit/e9f3f5f9387390786d14564fa7a766a66c6899c6))

## [2.7.0](https://github.com/gravity-ui/nodekit/compare/v2.6.3...v2.7.0) (2025-10-10)


### Features

* enhance DynamicConfigPoller with flexible header support ([#101](https://github.com/gravity-ui/nodekit/issues/101)) ([116995c](https://github.com/gravity-ui/nodekit/commit/116995c6e38b96299f9cefa920c7295bb6f95d9d))


### Bug Fixes

* **context:** correctly log call fails and warnings ([#102](https://github.com/gravity-ui/nodekit/issues/102)) ([1f5bf22](https://github.com/gravity-ui/nodekit/commit/1f5bf2268739e3cfdc4fef6423607553cbd7dedf))

## [2.6.3](https://github.com/gravity-ui/nodekit/compare/v2.6.2...v2.6.3) (2025-10-06)


### Bug Fixes

* **context:** log "Span is undefined" only when tracing is enabled ([#99](https://github.com/gravity-ui/nodekit/issues/99)) ([23a55a2](https://github.com/gravity-ui/nodekit/commit/23a55a2ca767d71c2a5c69e0f3b8bead6ef6150a))

## [2.6.2](https://github.com/gravity-ui/nodekit/compare/v2.6.1...v2.6.2) (2025-09-25)


### Bug Fixes

* **context:** memory leak for abort signals ([#97](https://github.com/gravity-ui/nodekit/issues/97)) ([895194f](https://github.com/gravity-ui/nodekit/commit/895194fc28d1a66880cfac635f1077f8f454c7d4))

## [2.6.1](https://github.com/gravity-ui/nodekit/compare/v2.6.0...v2.6.1) (2025-09-06)


### Bug Fixes

* **context:** check ctx status in abort listener ([#94](https://github.com/gravity-ui/nodekit/issues/94)) ([69ff4ad](https://github.com/gravity-ui/nodekit/commit/69ff4ad807610938090c1fb283be08cc7aa23db9))

## [2.6.0](https://github.com/gravity-ui/nodekit/compare/v2.5.0...v2.6.0) (2025-09-05)


### Features

* **contexts:** add un-inheritable params ([#92](https://github.com/gravity-ui/nodekit/issues/92)) ([b807977](https://github.com/gravity-ui/nodekit/commit/b8079779fef1a8c512aeef9540b669e3809d95bb))

## [2.5.0](https://github.com/gravity-ui/nodekit/compare/v2.4.2...v2.5.0) (2025-08-15)


### Features

* **context:** add abort signals ([#88](https://github.com/gravity-ui/nodekit/issues/88)) ([2d2e439](https://github.com/gravity-ui/nodekit/commit/2d2e4398fd6f5956967d921e002ae722786f8a19))

## [2.4.2](https://github.com/gravity-ui/nodekit/compare/v2.4.1...v2.4.2) (2025-06-10)


### Bug Fixes

* fix dynamic config initialization ([#85](https://github.com/gravity-ui/nodekit/issues/85)) ([9b5c7d0](https://github.com/gravity-ui/nodekit/commit/9b5c7d0ba76075cf23d89d0552e73e38916aad2a))

## [2.4.1](https://github.com/gravity-ui/nodekit/compare/v2.4.0...v2.4.1) (2025-05-13)


### Bug Fixes

* alway override spanId with actual value ([#83](https://github.com/gravity-ui/nodekit/issues/83)) ([a2679b1](https://github.com/gravity-ui/nodekit/commit/a2679b13deccae0bb2594c38f7b74bda1c4c47cf))

## [2.4.0](https://github.com/gravity-ui/nodekit/compare/v2.3.1...v2.4.0) (2025-05-12)


### Features

* add spanId to all logs from ctx ([#81](https://github.com/gravity-ui/nodekit/issues/81)) ([ed17862](https://github.com/gravity-ui/nodekit/commit/ed17862318cb00311d07096800b2226d1640b073))

## [2.3.1](https://github.com/gravity-ui/nodekit/compare/v2.3.0...v2.3.1) (2025-04-23)


### Bug Fixes

* add tracing prop for disabling tls for grpc protocol ([#79](https://github.com/gravity-ui/nodekit/issues/79)) ([ab0749b](https://github.com/gravity-ui/nodekit/commit/ab0749bfd4d55e1a1e7ec5ae909b3c74b2e8b1fe))

## [2.3.0](https://github.com/gravity-ui/nodekit/compare/v2.2.1...v2.3.0) (2025-04-18)


### Features

* add proto and grpc tracing exporters ([#75](https://github.com/gravity-ui/nodekit/issues/75)) ([af6502e](https://github.com/gravity-ui/nodekit/commit/af6502e6f45885380d28ef6999ec59f7ec9a9251))

## [2.2.1](https://github.com/gravity-ui/nodekit/compare/v2.2.0...v2.2.1) (2025-02-10)


### Bug Fixes

* **telemetry:** improve ch escape, fix warn logs level ([dda91ed](https://github.com/gravity-ui/nodekit/commit/dda91edca6fd428de03e9f74fc8ab67aa1d51e86))

## [2.2.0](https://github.com/gravity-ui/nodekit/compare/v2.1.0...v2.2.0) (2024-12-23)


### Features

* add export for initTracing function ([#70](https://github.com/gravity-ui/nodekit/issues/70)) ([e01f2c4](https://github.com/gravity-ui/nodekit/commit/e01f2c42e35604c6be07fa1fca3fd0911bf35de2))

## [2.1.0](https://github.com/gravity-ui/nodekit/compare/v2.0.0...v2.1.0) (2024-12-03)


### Features

* export SpanKind ([#66](https://github.com/gravity-ui/nodekit/issues/66)) ([3fe1487](https://github.com/gravity-ui/nodekit/commit/3fe14874743c2e402e3f532a7040efb745f86505))

## [2.0.0](https://github.com/gravity-ui/nodekit/compare/v1.7.0...v2.0.0) (2024-11-14)


### ⚠ BREAKING CHANGES

* use opentelemetry library for tracing ([#60](https://github.com/gravity-ui/nodekit/issues/60)) ([a2e9653](https://github.com/gravity-ui/nodekit/commit/a2e9653e0952fa8d82d9716570847c45f127475e))

### Features

* refactor logging ([dfeae88](https://github.com/gravity-ui/nodekit/commit/dfeae88759bc642d4cf94789bbab93bb2c77e61a))

## [1.7.0](https://github.com/gravity-ui/nodekit/compare/v1.6.0...v1.7.0) (2024-10-25)


### Features

* add spanId getter for app context ([#57](https://github.com/gravity-ui/nodekit/issues/57)) ([f0b4e02](https://github.com/gravity-ui/nodekit/commit/f0b4e023514f2a32fb8a2b0e4870f23bb11c1af6))

## [1.6.0](https://github.com/gravity-ui/nodekit/compare/v1.5.0...v1.6.0) (2024-10-10)


### Features

* add re-export public consts ([#55](https://github.com/gravity-ui/nodekit/issues/55)) ([acc8dde](https://github.com/gravity-ui/nodekit/commit/acc8dde5d4e4b210948988fc04e7243df667af85))

## [1.5.0](https://github.com/gravity-ui/nodekit/compare/v1.4.0...v1.5.0) (2024-10-10)


### Features

* add ability to attach extra data to log lines ([#50](https://github.com/gravity-ui/nodekit/issues/50)) ([76eb406](https://github.com/gravity-ui/nodekit/commit/76eb4060fdcea61bb2d9a0f1254287835497ab2c))
* add user language param ([#54](https://github.com/gravity-ui/nodekit/issues/54)) ([23aa1f6](https://github.com/gravity-ui/nodekit/commit/23aa1f6273873807e5a4ee060d278abcc007d7c5))


### Bug Fixes

* update dependencies ([#52](https://github.com/gravity-ui/nodekit/issues/52)) ([79cd488](https://github.com/gravity-ui/nodekit/commit/79cd488ba6ff1a49f69a2b8d5fc2f02735cd8d4f))

## [1.4.0](https://github.com/gravity-ui/nodekit/compare/v1.3.0...v1.4.0) (2024-07-25)


### Features

* **utils:** make data redacters settings case insensitive ([#48](https://github.com/gravity-ui/nodekit/issues/48)) ([12a32ca](https://github.com/gravity-ui/nodekit/commit/12a32cae2a24085279ccd44e0c98c11564410ae9))

## [1.3.0](https://github.com/gravity-ui/nodekit/compare/v1.2.1...v1.3.0) (2023-12-08)


### Features

* add userId context param for legacy compatibility ([#42](https://github.com/gravity-ui/nodekit/issues/42)) ([8edc95a](https://github.com/gravity-ui/nodekit/commit/8edc95aded8fb7a4e96b8924d54c082b33cb3956))
* **clickhouse:** make telementry send interval configurable ([#40](https://github.com/gravity-ui/nodekit/issues/40)) ([cd4a9eb](https://github.com/gravity-ui/nodekit/commit/cd4a9ebe649e5a2c35f93b750a967f1f433fe38c))

## [1.2.1](https://github.com/gravity-ui/nodekit/compare/v1.2.0...v1.2.1) (2023-09-20)


### Bug Fixes

* change requestId header name ([#37](https://github.com/gravity-ui/nodekit/issues/37)) ([a9d8173](https://github.com/gravity-ui/nodekit/commit/a9d8173c9000c5a1b490ba5c3de1e1dea208304d))

## [1.2.0](https://github.com/gravity-ui/nodekit/compare/v1.1.1...v1.2.0) (2023-09-19)


### Features

* add requestId to the context ([#35](https://github.com/gravity-ui/nodekit/issues/35)) ([73b93de](https://github.com/gravity-ui/nodekit/commit/73b93de177279811ce424bcdbf8a1928065919cd))

## [1.1.1](https://github.com/gravity-ui/nodekit/compare/v1.1.0...v1.1.1) (2023-09-01)


### Bug Fixes

* **types:** use correct type of isTrueEnvValue ([#33](https://github.com/gravity-ui/nodekit/issues/33)) ([cd2d5e1](https://github.com/gravity-ui/nodekit/commit/cd2d5e1c92c1daaf1b59afab701fce32fbee8362))

## [1.1.0](https://github.com/gravity-ui/nodekit/compare/v1.0.0...v1.1.0) (2023-09-01)


### Features

* **utils:** improve redactSensitiveHeaders types ([#29](https://github.com/gravity-ui/nodekit/issues/29)) ([86763d5](https://github.com/gravity-ui/nodekit/commit/86763d56306068c05c9aa7bcaeca65492fda64b5))


### Bug Fixes

* **utils:** allow undefined input in isTrueEnvValue ([#32](https://github.com/gravity-ui/nodekit/issues/32)) ([41fb0d4](https://github.com/gravity-ui/nodekit/commit/41fb0d42a65f0f85011c6844a1de50485ccf556d))

## [1.0.0](https://github.com/gravity-ui/nodekit/compare/v0.7.0...v1.0.0) (2023-08-31)


### ⚠ BREAKING CHANGES

* **package:** update axios peer dependency
* **loadFileConfigs:** use standard node js algorithm to resolve configs ([#23](https://github.com/gravity-ui/nodekit/issues/23))

### chore

* **package:** update axios peer dependency ([1a5b307](https://github.com/gravity-ui/nodekit/commit/1a5b307bb70511dae9eab2b064ba7af839db7e52))


### Features

* **loadFileConfigs:** use standard node js algorithm to resolve configs ([#23](https://github.com/gravity-ui/nodekit/issues/23)) ([75ab0a7](https://github.com/gravity-ui/nodekit/commit/75ab0a7ef3858ef5a27315fdec02779660a69aaa))

## [0.7.0](https://github.com/gravity-ui/nodekit/compare/v0.6.0...v0.7.0) (2023-08-31)

### Features

- **logging:** add option to control logging level ([#25](https://github.com/gravity-ui/nodekit/issues/25)) ([ab52cb0](https://github.com/gravity-ui/nodekit/commit/ab52cb06fc8cc3b4a767a43bfd2333be35df93ea))
- **tracing:** allow to pass collector endpoint option to tracing reporter ([#26](https://github.com/gravity-ui/nodekit/issues/26)) ([6798b40](https://github.com/gravity-ui/nodekit/commit/6798b4049e1b8527b3d91f4e9768e9bba303b631))

### Bug Fixes

- **tracer:** tracer does not have close method if it is not enabled ([#24](https://github.com/gravity-ui/nodekit/issues/24)) ([98c4a96](https://github.com/gravity-ui/nodekit/commit/98c4a9660279c43e7baf6c18c4998ba417bcf5d0))

## [0.6.0](https://github.com/gravity-ui/nodekit/compare/v0.5.0...v0.6.0)

### Features

- **logging:** add logging destination option ([#22](https://github.com/gravity-ui/nodekit/issues/22)) ([833b5b6](https://github.com/gravity-ui/nodekit/commit/833b5b63794d7aaab77a7ce1c4ce6c7d8dc184d9))

## [0.5.0](https://github.com/gravity-ui/nodekit/compare/v0.4.0...v0.5.0)

### Features

- **package:** update axios ([30e5a6a](https://github.com/gravity-ui/nodekit/commit/30e5a6a16516839fde8e2adc7d8665599e625ee0))

## [0.4.0](https://github.com/gravity-ui/nodekit/compare/v0.3.0...v0.4.0)

### Features

- **utils:** add headers redacter ([#18](https://github.com/gravity-ui/nodekit/issues/18)) ([60318bd](https://github.com/gravity-ui/nodekit/commit/60318bdf501441390c7a594ce6f6000955581d6c))

## [0.3.0](https://github.com/gravity-ui/nodekit/compare/v0.2.0...v0.3.0)

### Features

- add dynamic config poller ([b3fab1f](https://github.com/gravity-ui/nodekit/commit/b3fab1fb0dfa441c99a98aaca996bb368d279fe5))

### Bug Fixes

- improve shutdown handlers ([#13](https://github.com/gravity-ui/nodekit/issues/13)) ([68a9120](https://github.com/gravity-ui/nodekit/commit/68a9120daf7dab90b07a54e28c646a9fb25b9f53))

## [0.2.0](https://github.com/gravity-ui/nodekit/compare/v0.1.0...v0.2.0)

### Features

- add clickhouse telemetry ([#14](https://github.com/gravity-ui/nodekit/pull/14)) ([1913e8c](https://github.com/gravity-ui/nodekit/commit/1913e8c2a7f704d85a7b1fa58ef401d9b6e87ab3))

## 0.1.0

Initial release.
