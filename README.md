你好，我是 **Kirep**，目前在成都，专注于 **Go 后端开发**、**高并发服务**、**缓存设计** 与 **可靠异步架构**。

### 核心项目

- **[wallflow](https://github.com/Kirep-06/wallflow)** · [线上体验](https://wall.kirep.top) — UGC 图片社区 Go 后端：三级缓存（`gocache` + Redis + MySQL）、推拉结合关注流、Transactional Outbox、RabbitMQ 互动写削峰、弱 ETag `304` 热门榜及 2C2G 真机压测。
- **[gocache](https://github.com/Kirep-06/gocache)** — 面向百万级 KV 的纯 Go 低 GC 进程内缓存库：256 分段锁、零指针环形缓冲区、近似 LRU 淘汰、零拷贝缓冲读（`GetWithBuf`）与支持流水线的 RESP TCP 服务端，已作 WallFlow L1 缓存线上落地。

### 其他项目

- **[gomedic](https://github.com/Kirep-06/gomedic)** — 零依赖 Go 服务诊断 CLI，通过 SSH 将原始 `pprof` 采样直接转为可操作的终端体检报告。
- **[mit6.824](https://github.com/Kirep-06/mit6.824)** — MIT 6.824 分布式系统实验的 Go 实现，涵盖 Raft 共识、容错 KV 存储与支持动态重配置的分片 KV。
- **[findany](https://github.com/Kirep-06/findany)** — 离线、约 2.7 MB 的 Android 文件搜索工具（Kotlin、无网络权限），原生集成至系统文件选择器。
- **[E7M](https://github.com/Kirep-06/E7M)** — 基于 MaaFramework 的开源《第七史诗》自动化助手，支持 Windows 模拟器与免 Root Android（Shizuku）。

### 开源贡献

- **[vllm-project/aibrix#3563](https://github.com/vllm-project/aibrix/pull/3563)** *（已合并主干）* — 修复 Go 网关插件未校验路由状态版本导致旧就绪态误缓存 30s 的缺陷，实现变更窗口 fail-open、过期态 2s 短 TTL 与日志去重，并补充 3 组单元测试。

### 技术栈

`Go` · `Gin` · `GORM` · `MySQL` · `Redis` · `RabbitMQ` · `Docker` · `Linux`

### 联系我

邮箱：`kirep@qq.com`