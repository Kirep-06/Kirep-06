## Kirep

Go backend developer based in Chengdu, China. Writing Go services, tinkering with performance, and building small tools along the way (Go, MySQL, Redis, RabbitMQ, Docker, Linux).

Start with **[WallFlow](https://github.com/Kirep-06/wallflow)** for a full-stack backend system, or **[gocache](https://github.com/Kirep-06/gocache)** for low-level Go performance work.

### Selected Work

- **[WallFlow](https://github.com/Kirep-06/wallflow)** ([Live Demo](https://wall.kirep.top)) — UGC image community backend (Go, Gin, GORM, MySQL, Redis, RabbitMQ) using 3-tier caching (`gocache` + Redis + MySQL), hybrid push/pull following feed, Transactional Outbox, MQ write buffering, and weak ETag `304` hot ranking. 2C2G loopback benchmarks: discovery feed **875 QPS** (2.1x), hot download **1,619 QPS** (11.2x), hot-rank 304 **4,119 QPS** (5.87x).
- **[gocache](https://github.com/Kirep-06/gocache)** — Low-GC in-memory cache in pure Go with 256 sharded locks, zero-pointer ring buffers, approximate LRU eviction, zero-copy `GetWithBuf`, and a RESP pipelining TCP server. At 1M entries: **1,017** heap objects (**~71x** faster GC) and **34.8 ns/op (0 allocs)** concurrent `Set`; runs in production as WallFlow's L1 cache.
- **[gomedic](https://github.com/Kirep-06/gomedic)** — Zero-dependency CLI diagnostics for Go services that turns raw `pprof` profiles into actionable terminal checkup reports over SSH.

### Open Source

- **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)** (**Merged**) — Fixed stale route status caching in the Go gateway plugin (previously cached 30s without version check): fail-open on config updates, **2s** short TTL for stale states, deduplicated logging, and 3 unit test suites (`+195/-10`).

### Scope & Status

- Actively maintained: `wallflow`, `gocache`, `gomedic`.
- Reference / archived: `mit6.824` (Raft & sharded KV labs, complete) and `exchangeapp` (archived learning project).

<details>
<summary>Other projects (3)</summary>

- **[mit6.824](https://github.com/Kirep-06/mit6.824)** — Go implementation of MIT 6.824 distributed systems labs (Raft consensus, fault-tolerant KV, sharded KV).
- **[findany](https://github.com/Kirep-06/findany)** — Offline ~2.7 MB Android file search tool in Kotlin (no network permission), integrated into the system file picker.
- **[E7M](https://github.com/Kirep-06/E7M)** — Open-source Epic Seven automation assistant on MaaFramework for Windows emulators and no-root Android (Shizuku).

</details>

### Contact

Email: [kirep@qq.com](mailto:kirep@qq.com)

<!--
Profile owner: Kirep-06
Last reviewed: 2026-12-10
Review triggers: new merged OSS PR, major wallflow/gocache release, new job/internship search round
-->
