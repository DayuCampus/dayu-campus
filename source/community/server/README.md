# 校友信箱服务

[校友共建页](https://dayucampus.github.io/dayu-campus/join.html#board)和漫游信箱调用同一服务。客户端见 [deliver.js](../deliver.js)，审核端见 [review.cjs](../review.cjs)。这里是线上 Worker 的接收模块和建表 SQL，包含读取凭据的公钥与收件公钥标识。

- `POST /api/deliver` 接收一封 `text/plain` 格式的 JWE 密封信。浏览器不附带用户登录状态。服务检查格式、收件标识、大小和全站每分钟与每小时的收件总量。写信和审核两端都检查寄语是否放得下三栏作文纸，地点提议仍限 400 字。寄语的 1000 字线只作提示。联系方式不进入公开清单。
- 回执号取密封包 SHA-256 的前 16 位十六进制字符，加上 `DY-` 前缀。在同一个事务中去重写入并核对原密文。重试原信会取得相同的回执。回执号不授予读信权限。
- `GET /api/health` 检查表结构能否访问。`GET /api/inbox` 需要维护者的限时读请求签名，可按序号分页或按回执号取信。服务不提供公开列表，也没有直接写入 GitHub 的凭据。公开信只来自经审核的 `docs/community.json`。
- 数据表记录自增序号、回执号、密封包与收件时间。应用不把访客的 IP、校牌、照片或浏览历史写入收件表。托管服务的网络日志由托管方管理。

## 独立部署

给 Worker 绑定 D1 数据库 `DB`，按 [schema.sql](schema.sql) 初始化，在 Worker 的 fetch 函数中将上述路径传给 `inbox(request, env.DB)`。项目使用独立的收件与读取密钥对，自建站点请使用自己的密钥，令 [public-keys.json](public-keys.json) 中的 `reader`、`kid` 与客户端的 `reader.json`、`mailbox.json` 一致。更换服务时还需同步 `community/service.json` 及两份网页模板中的 `connect-src`，重新构建并发布。

审核、备份与发布见 [PUBLISH.md](../../../PUBLISH.md)。`community/test.cjs`、`verify-mailbox.cjs` 与 `release/smoke.cjs` 使用本机模拟的回执，不能用它们代替真实网络的收件核查。
