![Kirep · Go, Android and open source · Chengdu at dusk](assets/chengdu.svg)

Hi, I'm **Kirep**, a developer in Chengdu, China. I build Android tools and Go services. In open source, I work on the Rego compiler in [Open Policy Agent](https://github.com/open-policy-agent/opa/pull/9824) and metrics in [AIBrix](https://github.com/vllm-project/aibrix/pull/3653).

[My projects](https://github.com/Kirep-06?tab=repositories&type=source) · [Merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AKirep-06+-user%3AKirep-06&type=pullrequests) · [kirep@qq.com](mailto:kirep@qq.com)

<p><img src="assets/go.svg" alt="Go" height="32"> <img src="assets/kotlin.svg" alt="Kotlin" height="32"> <img src="assets/python.svg" alt="Python" height="32"> <img src="assets/mysql.svg" alt="MySQL" height="32"> <img src="assets/redis.svg" alt="Redis" height="32"> <img src="assets/rabbitmq.svg" alt="RabbitMQ" height="32"> <img src="assets/docker.svg" alt="Docker" height="32"></p>

## Tools & projects

**[E7M](https://github.com/Kirep-06/E7M)** · Game automation · [夸克网盘（国内免费下载）](https://pan.quark.cn/s/ce5148915778)

E7M automates tasks in Epic Seven, from refreshing the Secret Shop to running NPC arena battles. It runs on Windows emulators and in the background on Android without root.

**[FindAny](https://github.com/Kirep-06/findany)** · Offline Android search

FindAny lets you search for a file and attach it without leaving Android's file picker. It works offline and needs no network permission.

**[WallFlow](https://github.com/Kirep-06/wallflow)** · Image sharing · [Live demo](https://wall.kirep.top/) · [Vue client](https://github.com/Kirep-06/wallflow-web)

I built the feed and ranking APIs in Go. Before querying Redis, WallFlow checks [gocache](https://github.com/Kirep-06/gocache), a library I wrote that stores entries in ring buffers to reduce garbage collection work.

<details>
<summary>More projects</summary>

- [MIT 6.824 labs](https://github.com/Kirep-06/mit6.824) — Raft, fault-tolerant key-value storage and sharding in Go.
- [KirFeed](https://github.com/Kirep-06/kirfeed) — A short-video feed backend with Redis caching and RabbitMQ workers.

</details>

## Open source

**[AIBrix #3653](https://github.com/vllm-project/aibrix/pull/3653)** · Prometheus metrics

Each refresh added the engine's entire token count to the previous total. I changed the exporter to publish one atomic snapshot so concurrent scrapes see a consistent count.

**[Open Policy Agent #9824](https://github.com/open-policy-agent/opa/pull/9824)** · Rego compiler

I traced a regression in [my earlier change](https://github.com/open-policy-agent/opa/pull/9763) to a cache array that escaped to the heap. Storing four entries inline and skipping redundant rewrites brought allocations back down from **20,473 to 10,217** per operation in the `RewriteDynamics/10000-4` benchmark.

**[Open Policy Agent #9644](https://github.com/open-policy-agent/opa/pull/9644)** · Rego formatter

I fixed a case where formatting an `in` expression could erase a collection's contents and comments.

<details>
<summary>More merged pull requests</summary>

- [FreeCache #154](https://github.com/coocood/freecache/pull/154) — Fixed the touch counter after clearing the cache or resetting statistics, and added a regression test.
- [AIBrix #3563](https://github.com/vllm-project/aibrix/pull/3563) — Limited caching of stale HTTP route status to two seconds.
- [LocalAI #13417](https://github.com/mudler/LocalAI/pull/13417) — Fixed JSON grammar rules to reject unescaped control characters in strings.
- [MaaFramework #1671](https://github.com/MaaXYZ/MaaFramework/pull/1671) — Added E7M to the community project directory.

</details>

## GitHub activity

![GitHub activity from 2025-12-28 to 2027-01-02 — 624 contributions, 454 commits, 138 pull requests and 107 active days](assets/activity.svg)

<!-- Technology icons from https://github.com/simple-icons/simple-icons/tree/a338307deef6e0736d05b83bc93573210a267ba7/icons -->
