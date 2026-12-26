# Hi, I'm Kirep

I'm a Go backend developer based in Chengdu, China. I build APIs, caching systems, and automation tools. I also work on open source, from tracking down stale gateway state to reducing memory allocations in a policy compiler.

**Go · Python · MySQL · Redis · RabbitMQ · Docker**

## Projects

### [WallFlow](https://github.com/Kirep-06/wallflow) · Image sharing community
[Live demo](https://wall.kirep.top/) · [Vue 3 frontend](https://github.com/Kirep-06/wallflow-web) · [Go backend](https://github.com/Kirep-06/wallflow)

I built the feed and ranking APIs with Gin and GORM. The service checks an in-process cache, then Redis, then MySQL. A transactional outbox keeps database changes and queued events in sync. The Vue client uses ETags to avoid downloading unchanged rankings.

### [gocache](https://github.com/Kirep-06/gocache) · In-memory cache for Go

WallFlow uses this library as its first cache layer. It stores entries in ring buffers to reduce garbage collection work and splits writes across 256 shards. The repository includes reproducible benchmarks, a RESP server, and examples of reusing caller-provided buffers.

### [FindAny](https://github.com/Kirep-06/findany) · Offline Android file search

Search local files directly from the Android file picker and attach a result without switching apps. Written in Kotlin, the app works without network permission.

## Merged open source contributions

| Project | What changed | Pull request |
| --- | --- | --- |
| Open Policy Agent | Reduced heap allocations when rewriting dynamic terms in the Rego compiler. | [#9824](https://github.com/open-policy-agent/opa/pull/9824) |
| Open Policy Agent | Reused local bindings for repeated `data` and `input` references while preserving type checks. | [#9763](https://github.com/open-policy-agent/opa/pull/9763) |
| Open Policy Agent | Fixed a formatter bug that could drop collection contents and comments in `in` expressions. | [#9644](https://github.com/open-policy-agent/opa/pull/9644) |
| AIBrix | Fixed double counting in Prometheus metrics by publishing engine counter snapshots atomically. | [#3653](https://github.com/vllm-project/aibrix/pull/3653) |
| AIBrix | Shortened the cache lifetime for stale HTTP route status to two seconds and added regression tests. | [#3563](https://github.com/vllm-project/aibrix/pull/3563) |
| FreeCache | Fixed a counter that stayed nonzero after clearing the cache or resetting statistics. | [#154](https://github.com/coocood/freecache/pull/154) |
| LocalAI | Updated JSON grammar rules to reject unescaped control characters in generated strings. | [#13417](https://github.com/mudler/LocalAI/pull/13417) |
| MaaFramework | Added E7M to the community project directory in the documentation. | [#1671](https://github.com/MaaXYZ/MaaFramework/pull/1671) |

[All merged contributions to other projects](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AKirep-06+-user%3AKirep-06&type=pullrequests)

## More work

- [KirFeed](https://github.com/Kirep-06/kirfeed) · Go backend for a short video feed with Redis caching and RabbitMQ workers.
- [MIT 6.824 labs](https://github.com/Kirep-06/mit6.824) · Implementations of Raft, fault-tolerant key-value storage, and sharding in Go.
- [E7M](https://github.com/Kirep-06/E7M) · Epic Seven automation assistant for Windows emulators and Android devices using MaaFramework and Shizuku.

**Contact** · [kirep@qq.com](mailto:kirep@qq.com)
