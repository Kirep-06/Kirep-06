## Hi, I'm Kirep

Go backend developer in Chengdu, mostly working with Go, MySQL, Redis, RabbitMQ, and Docker.

### Projects

- **[WallFlow](https://github.com/Kirep-06/wallflow)** ([web](https://github.com/Kirep-06/wallflow-web) / [demo](https://wall.kirep.top)): UGC image community built with Go (Gin/GORM), Vue 3, MySQL, Redis, and RabbitMQ. Uses 3-tier caching (`gocache` + Redis + MySQL), hybrid push/pull following feeds, transactional outbox, MQ write buffering, and ETag 304 hot ranking. On a 2C2G loopback benchmark, discovery feed hits 875 QPS, hot download 1,619 QPS, and hot-rank 304 4,119 QPS.
- **[gocache](https://github.com/Kirep-06/gocache)**: Pure Go low-GC in-memory cache with 256 sharded locks, zero-pointer ring buffers, approximate LRU eviction, zero-copy `GetWithBuf`, and a RESP pipelining TCP server. Holds 1M entries in 1,017 heap objects (~71x faster GC) with 34.8 ns/op (0 allocs) concurrent `Set`; used as WallFlow's L1 cache.

### Open Source

- **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)** (merged): Fixed stale route status caching in the Go gateway plugin by failing open on config updates, adding a 2s TTL for stale states, deduplicating logs, and adding unit tests.

### Other

- **[mit6.824](https://github.com/Kirep-06/mit6.824)**: Go implementation of MIT 6.824 labs (Raft, fault-tolerant KV, sharded KV).
- **[findany](https://github.com/Kirep-06/findany)**: Offline Android file search tool in Kotlin (~2.7 MB, no network permission), integrated with the system file picker.
- **[E7M](https://github.com/Kirep-06/E7M)**: Epic Seven automation assistant built on MaaFramework for Windows emulators and no-root Android (Shizuku).

### Contact

Email: [kirep@qq.com](mailto:kirep@qq.com)
