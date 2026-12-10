## Hi, I'm Kirep 👋

Go Backend Developer · Chengdu, China ｜ Focused on **high-concurrency services**, **caching**, and **reliable async architectures**

[![Go](https://img.shields.io/badge/Go-1.24-00ADD8?style=flat-square&logo=go&logoColor=white)](https://go.dev/)
[![Gin](https://img.shields.io/badge/Gin-Web-008ECF?style=flat-square)](https://github.com/gin-gonic/gin)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=flat-square&logo=redis&logoColor=white)](https://redis.io/)
[![RabbitMQ](https://img.shields.io/badge/RabbitMQ-MQ-FF6600?style=flat-square&logo=rabbitmq&logoColor=white)](https://www.rabbitmq.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![Linux](https://img.shields.io/badge/Linux-Server-333333?style=flat-square&logo=linux&logoColor=white)](https://kernel.org/)
[![Email](https://img.shields.io/badge/Email-kirep%40qq.com-1F3A5F?style=flat-square&logo=gmail&logoColor=white)](mailto:kirep@qq.com)

---

### Featured Projects

| Project | Architecture & Benchmarks | Links |
| :--- | :--- | :--- |
| **WallFlow**<br><sub>UGC Image Community Backend</sub> | Go + Gin + GORM + MySQL + Redis + RabbitMQ. 3-tier caching (`gocache` + Redis + MySQL), hybrid push/pull following feed, Transactional Outbox, MQ write buffering, and hot ranking with weak ETag `304`. 2C2G loopback benchmarks: discovery feed **875 QPS** (2.1x), hot download **1,619 QPS** (11.2x), hot-rank 304 **4,119 QPS** (5.87x). | [Code](https://github.com/Kirep-06/wallflow)<br>[Live Demo](https://wall.kirep.top) |
| **gocache**<br><sub>Low-GC In-Memory Cache</sub> | Pure Go in-memory cache with 256 sharded locks, zero-pointer ring buffers, approximate LRU eviction, zero-copy `GetWithBuf`, and a RESP pipelining TCP server. 1M entries: heap objects reduced to **1,017** with **~71x** faster GC; concurrent `Set` at **34.8 ns/op (0 allocs)**. Used in production as WallFlow's L1 cache. | [Code](https://github.com/Kirep-06/gocache) |

### Open Source

| Project / PR | Contribution | Status |
| :--- | :--- | :---: |
| **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)**<br><sub>vLLM Ecosystem Go Gateway · 5.2k+ Stars</sub> | Fixed stale route status caching in the Go gateway plugin (previously cached 30s without version check): fail-open during config updates, **2s** short TTL for stale states, deduplicated logging, and 3 unit test suites (`+195/-10` lines). | **Merged** |

<details>
<summary><b>More Projects (4)</b></summary>
<br />

| Project | Description |
| :--- | :--- |
| **[gomedic](https://github.com/Kirep-06/gomedic)** | Zero-dependency CLI diagnostics for Go services that turns raw `pprof` profiles into actionable terminal checkup reports over SSH. |
| **[mit6.824](https://github.com/Kirep-06/mit6.824)** | Go implementation of MIT 6.824 distributed systems labs (Raft consensus, fault-tolerant KV store, and sharded KV). |
| **[findany](https://github.com/Kirep-06/findany)** | Offline, ~2.7 MB Android file search tool (Kotlin, no network permission) integrated into the system file picker. |
| **[E7M](https://github.com/Kirep-06/E7M)** | Open-source Epic Seven automation assistant built on MaaFramework supporting Windows emulators and no-root Android (Shizuku). |

</details>