Hi, I'm **Kirep** — a Go backend developer in Chengdu, China, focused on **Go**, **high-concurrency services**, **caching**, and **reliable async architectures**.

### Featured Projects

- **[wallflow](https://github.com/Kirep-06/wallflow)** · [Live Demo](https://wall.kirep.top) — Go backend for a UGC image community: 3-tier caching (`gocache` + Redis + MySQL), hybrid push/pull following feed, Transactional Outbox, RabbitMQ write buffering, hot ranking with weak ETag `304`, and 2C2G load benchmarks.
- **[gocache](https://github.com/Kirep-06/gocache)** — High-concurrency, low-GC in-memory cache library in Go featuring 256 sharded locks, zero-pointer ring buffers, approximate LRU eviction, zero-copy reads (`GetWithBuf`), and a RESP pipelining server. Used in production as WallFlow's L1 cache.

### Other Projects

- **[gomedic](https://github.com/Kirep-06/gomedic)** — Zero-dependency CLI diagnostics for Go services that turns raw `pprof` profiles into actionable terminal checkup reports over SSH.
- **[mit6.824](https://github.com/Kirep-06/mit6.824)** — Go implementation of MIT 6.824 distributed systems labs: Raft consensus, fault-tolerant KV store, and sharded KV with reconfiguration.
- **[findany](https://github.com/Kirep-06/findany)** — Offline, ~2.7 MB Android file search tool (Kotlin, no network permission) integrated directly into the system file picker.
- **[E7M](https://github.com/Kirep-06/E7M)** — Open-source Epic Seven automation assistant built on MaaFramework supporting Windows emulators and no-root Android (Shizuku).

### Open Source

- **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)** *(Merged)* — Fixed stale route status caching in the Go gateway plugin with fail-open during config updates, a 2s short TTL for stale states, deduplicated logging, and unit tests.

### Tech Stack

`Go` · `Gin` · `GORM` · `MySQL` · `Redis` · `RabbitMQ` · `Docker` · `Linux`

### Contact

Email: `kirep@qq.com`