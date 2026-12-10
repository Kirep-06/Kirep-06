## Hi, I'm Kirep 👋

Go 后端开发 · 成都 ｜ 专注 **高并发服务**、**缓存架构** 与 **可靠异步链路**

[![Go](https://img.shields.io/badge/Go-1.24-00ADD8?style=flat-square&logo=go&logoColor=white)](https://go.dev/)
[![Gin](https://img.shields.io/badge/Gin-Web-008ECF?style=flat-square)](https://github.com/gin-gonic/gin)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=flat-square&logo=redis&logoColor=white)](https://redis.io/)
[![RabbitMQ](https://img.shields.io/badge/RabbitMQ-MQ-FF6600?style=flat-square&logo=rabbitmq&logoColor=white)](https://www.rabbitmq.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![Linux](https://img.shields.io/badge/Linux-Server-333333?style=flat-square&logo=linux&logoColor=white)](https://kernel.org/)
[![Email](https://img.shields.io/badge/Email-kirep%40qq.com-1F3A5F?style=flat-square&logo=gmail&logoColor=white)](mailto:kirep@qq.com)

---

### 核心项目

| 项目 | 核心架构与实测亮点 | 链接 |
| :--- | :--- | :--- |
| **WallFlow**<br><sub>UGC 图片社区后端</sub> | Go + Gin + GORM + MySQL + Redis + RabbitMQ；三级缓存（`gocache` + Redis + MySQL）、推拉结合关注流、Transactional Outbox、互动写削峰与弱 ETag `304` 热榜；2C2G 真机同机实测发现流 **875 QPS**（2.1x）、热点下载 **1,619 QPS**（11.2x）、热榜 304 **4,119 QPS**（5.87x）。 | [源码](https://github.com/Kirep-06/wallflow)<br>[线上体验](https://wall.kirep.top) |
| **gocache**<br><sub>低 GC 进程内缓存库</sub> | 纯 Go 实现 256 分段锁、零指针环形缓冲区、近似 LRU 淘汰、`GetWithBuf` 零拷贝读与 RESP 流水线 TCP 服务端；百万条目堆对象降至 **1,017**、GC 均值提速 **~71x**；并发写 **34.8 ns/op（0 allocs）**，已作 WallFlow L1 缓存落地。 | [源码](https://github.com/Kirep-06/gocache) |

### 开源贡献

| 项目 / PR | 贡献内容 | 状态 |
| :--- | :--- | :---: |
| **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)**<br><sub>vLLM 生态 Go 开源网关 · 5.2k+ Stars</sub> | 定位 Go 网关插件未校验路由状态版本、将过期就绪态误缓存 30s 的缺陷；实现变更窗口 fail-open、过期态缓存 TTL 降至 **2s** 与日志去重，补充 3 组单元测试（`+195/-10` 行）。 | **已合并主干** |

<details>
<summary><b>更多项目（4）</b></summary>
<br />

| 项目 | 简介 |
| :--- | :--- |
| **[gomedic](https://github.com/Kirep-06/gomedic)** | 零依赖 Go 服务诊断 CLI，通过 SSH 将原始 `pprof` 采样转为终端体检报告。 |
| **[mit6.824](https://github.com/Kirep-06/mit6.824)** | MIT 6.824 分布式系统实验 Go 实现（Raft 共识、容错 KV 与分片 KV）。 |
| **[findany](https://github.com/Kirep-06/findany)** | 离线、约 2.7 MB 的 Android 文件搜索工具（Kotlin、无网络权限），原生集成系统文件选择器。 |
| **[E7M](https://github.com/Kirep-06/E7M)** | 基于 MaaFramework 的开源《第七史诗》自动化助手，支持模拟器与免 Root Android（Shizuku）。 |

</details>