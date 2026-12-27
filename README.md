# 大余中学 · 双校区漫游

这是一个由校友记忆和公开影像共同完善的非官方校园复原项目。

[打开手机标注页](https://jelsonwang.github.io/dayu-campus/rooms.html) · [老校区教学楼总图](docs/print/old.png) · [老校区逐楼打印版](docs/print/old.pdf) · [双校区打印版](docs/print/campuses.pdf)

## 想起哪一间，就补哪一间

图上从西往东数，用字母表示楼栋，第一位数字表示楼层，最后两位表示位置。譬如 A303 代表建桂街老校区光华楼三层的第三格。实际班号和门牌请按当年的记忆填写，再加上学年或届别。

1. 进入标注页，选择校区和楼，点记得的格子。
2. 写下那年是哪个班，或房间当时的用途。图上没有的位置用“补一处没画的”。
3. 点“复制发群”，自己把文字粘贴到群里。也可导出文件交给整理人。

网页只在你的设备上保存标注。整理人可以用网页右上角的“整理回复”合并多份文件或多条消息。同一间不同年份和说法分别保留。请勿公开个人名单或私密照片。

## 编号依据

老校区四栋教学楼的主要分间参考 [2024 年上半年考点图](https://ygteacher.com/article/90db555a7907ebe15fe106047338a68a.html)和[老校园航拍](https://www.bilibili.com/video/BV1mJ41157Eq/)。虚线用来分区定位。图书馆、综合楼、实验楼、生活区和新校区仍需补充分间，同一个格子可能包含几间房，也可能有一间横跨多格。

## 本地构建

安装 Node.js 和 Chrome，在 `source` 下执行 `npm ci`、`npm run rooms`、`npm run test:rooms`。使用 Edge 时设置环境变量 `BROWSER_CHANNEL=msedge`。生成的网页、简图和表格在 `outputs` 内。

代码采用 [MIT](LICENSE)，项目作者原创的模型和图像采用 [CC BY 4.0](LICENSE-ASSETS.md)。
