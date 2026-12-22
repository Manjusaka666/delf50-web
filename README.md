# DELF50

按 CEFR 级别划分的 50 天网页备考课程，学习者可在顶栏随时切换级别，各级别的计划、进度和记录互不影响。生产地址：<https://delf50-mvp.vercel.app>

| 级别 | 课程 | 每日强度 | 每天的固定材料（最高强度） |
|---|---|---|---|
| B1 | A1+ → DELF B1（`course/`） | 5 / 6.5 / 8 小时 | 12 道语法题、3 套阅读（1 组四文档对照表 + 2 篇文章）、3 段听力（对话、访谈、报道）、2 项写作（各 ≥160 词）、4 轮口语、4 项应用、45 个词块 |
| B2 | B1 → DELF B2，含 B2→C1 衔接（`course/b2/`） | 2 / 3 / 4 小时 | 10 道语法题、3 套阅读（2 篇长文 + 1 个三人论坛）、3 组听力（2 段长录音 + 1 组三段短录音）、1 篇写作（≥250 词，附参考范文）、2 轮口语（独白 + 辩论，附引发文档与考官追问）、2 项转述（médiation）、25 个词块 |
| C1 | B2 → DALF C1（`course/c1/`） | 3 / 5 / 6 小时 | 每天一套完整的 DALF C1 考卷，外加一页文学名著：10 道语法题、2 篇阅读（1 篇思辨长文 25 分 + 1 篇文学选段）、3 段真实电台录音（长录音 18 分 + 两段短录音 7 分）、2 项写作（综述 200–240 词 + 论证文 ≥250 词，附范文）、2 轮口语（exposé + 文学朗读与评论）、1 项转述、20 个词块 |

## 难度：对标官方样卷

阅读、听力和写作按 France Éducation international 公布的 DELF 样卷校准，每天的材料不低于考试的长度、题量和题型，部分略高于考试：

| | B1 | B2 |
|---|---|---|
| 阅读 | 练习 1：四则启事 × 四项标准的对照表（16 格 Oui / Non + 最终选择，“Oui” 约 64%）；练习 2、3：360–440 词文章各 8 题（三选一 + 判断正误） | 两篇 480–560 词文章（信息文、评论）各 8 道三选一，其中 1–2 道为 B2+/C1 层次（言外之意、例子在论证中的作用、作者对所转述观点的态度）；一个三人论坛，7 道观点归属题（陈述均为改述，归属顺序无规律） |
| 听力 | 三段 320–385 词录音（日常对话、电台访谈、报道），6–7 道三选一，各听两遍；对话和访谈的文字稿带口语特征（停顿、自我修正、口头语），报道保持书面语 | 两段 480–580 词长录音各 7–8 道三选一（听两遍）；一组三段电台片段（时评、专访、报道，各带说话人的立场），每段约 150–200 词（约 55–65 秒），共 6–8 道三选一（听一遍） |
| 写作 | 每题不少于 160 词：叙述经历并表达、论证观点；需回复的任务附有收到的邮件或论坛帖 | 每题不少于 250 词：论坛文章、正式信函、评论文章，大多附引发文档（来信、通知、征稿启事），范文均在 250 词以上 |

### C1：真实材料，官方卷面

C1 的题型、时长、分值和答题指令取自 France Éducation international 的样卷、考生手册与评分表（来源列在 `course/c1/course.json` 的 `sources`）：

| | DALF C1 | 材料来源 |
|---|---|---|
| 听力（25 分） | 练习 1：约 4–8 分钟长录音（考试约 6 分钟），听两遍，约 10 题（选择 + 开放），18 分；练习 2：两段短录音，只听一遍，3 + 4 道三选一，7 分 | 法国电台节目 *Libre à vous !*（April / Cause Commune）的原声与文字稿，Art Libre / CC BY-SA |
| 阅读（25 分） | 一篇千词左右的思辨文章，约 12 题：三选一、开放题、判断正误并引用原文（判断与引文都对才得 2 分），50 分钟 | The Conversation France 学者文章，CC BY-ND，连续节选、不改动原文 |
| 写作（25 分） | 综述：把两篇文章合写成 200–240 词，不得带个人观点；论证文 ≥250 词。共 2 小时 30 分 | 同上，每天两篇 |
| 口语（25 分） | 据一组文章做 8–10 分钟 exposé，再与考官讨论；准备 1 小时。Day 41–50 与真实考试一样二选一 | 同上 |
| 文学 | 每天一页法国文学名著（普鲁斯特、福楼拜、雨果、蒙田、伏尔泰……），4 题，并朗读、评论 | Wikisource，公有领域；18 世纪拼写按现行版本的惯例改为现代拼写 |

题目、范文、解析和讲解为本课程编写，材料一律真实并注明作者与链接。语法 20 个点各 26 题，每点至少 12 题取自当天读过、听过的真实句子，作答后显示出处。开放题按要点计分，不计较单复数、阴阳性和常见动词词尾。`scripts/check-dalf.js` 按上表逐天校验卷面结构与分值、引文与原文一字不差、范文字数、综述不照抄原文（无连续 10 词相同）且不用第一人称、材料不重复、每段材料都有出处。

题型按官方新格式（France Éducation international 样卷“Exemple 1”）：阅读和听力只有勾选题，即三选一、B1 的对照表 Oui / Non 和不需摘录的判断正误；不再有简答，也不要求摘录原文作证。官方目前仍有旧格式（含简答和摘录）在正式考试中并行，本课程只练新格式（应用仍支持这两种旧题型，课程数据里已不再使用）。三选一的正确项不会因为“最长”“最短”或绝对化用词而被猜出：`check-course.js` 统计全部题目，正确项最长的比例须 ≤ 40%、最短的比例须 ≤ 45%、正误项平均长度比在 0.87–1.15 之间，绝对化用词在错项中的比例不得明显高于正确项；同一段录音或文章里两道选择题不能考同一处原文；对照表的 “Oui” 比例须在 45%–68% 之间。`TELLS=1 node scripts/check-course.js` 打印这些统计。B2 另有一组只针对新格式的校验（`course.json` 的 `floors.closed`）：只允许三选一；同一套题里正确项不得连续三次在同一位置，也不得按 A-B-C 轮转；“首词与另两项不同的那一项恰是正确项”的比例不得超过 45%；解析必须引用原文。

每道阅读和听力题的解析都引用原文中的依据。这些下限写在各课程 `course.json` 的 `floors` 里，`check-course.js` 逐项校验：低于下限的文本、录音或写作任务不能通过检查。

题目更新后带有版本号（`rev`），旧版本下的作答记录不会算到新题上。

此外每天有按语法点的主动产出提示、间隔复习和“今日挑战”（课外真实任务）。强度只决定当天需要完成其中的多少（固定序列的前缀），超出部分可以选做。Day 41–50 的语法按学习者 Day 1–30 正确率最低的三个语法点自适应补练（打开当天即锁定），并附下一级别的衔接选做题（B1→B2、B2→C1）。

词块按“看中文和例句 → 在空格处写出法语 → 自动核对”练习：拼写（含重音、撇号、连字符）须准确，空格、大小写和标点不计；拼对记为 known，拼错或看答案记为 again。

所有作答、草稿、写作、录音都实时保存在账号中（Neon Postgres + S3 兼容的对象存储），浏览器里不存任何学习数据。

界面语言可在中文与 English 之间随时切换（顶栏、登录页或设置），选择保存在账号里、跟随到所有设备。切换只改变讲解、释义和界面文字，法语材料、题目与答案不变；学习记录与语言无关，用哪种语言作答，存下的都完全相同。C1 的听力是真实电台录音（`audio/c1/`），同样逐句定时、高亮。B1、B2 使用预先生成的录音（`audio/b1/`、`audio/b2/`，每篇一个 MP3 和逐句时间表）：由法国法语母语声音（开源 Piper 的 fr_FR 声音：男声 Pierre，女声 Siwis、Jessica）朗读，不依赖浏览器或系统的语音，任何设备无需安装即可播放；对话按台词判断说话人性别分配男女声。词块和例句的朗读仍使用设备自带的法语语音（Web Speech API），可在设置中选择声音和语速。

## 结构

```
index.html          入口（只加载 app/main.js 和 app/app.css）
app/                前端（原生 ES 模块，无构建步骤）
  main.js           登录、路由、外壳（桌面侧栏 / 移动端底栏）、事件委托
  views/            今日 · 语法与主动产出 · 阅读/听力 · 写作/应用 · 口语 · 词块（拼写核对） · 间隔复习 · 错题本 · 进度 · 档案 · 路线 · 指南
  state.js          学习者状态的形状与全部修改操作
  progress.js       进度、完成度、正确率——全部由记录推导，不存储
  course.js         级别（LEVELS）与课程数据加载、每日计划（强度 → 前缀）、Day 41–50 补练选题、间隔复习序列
  store.js          载入与实时保存（差量批次、重试、多设备刷新）
  sync-core.js      状态差量算法（前端与测试共用）
  media.js          录音分段上传 / 下载（经 API 存入对象存储）
  recording.js      听力录音的播放（预生成的法国法语录音：逐句定时、高亮、暂停续播、上一句 / 下一句、语速）
  speech.js         词块与例句的法语朗读（Web Speech API），以及听力原文的切句 segments()
  i18n.js  i18n/   界面语言与文案目录（zh-CN.js · en.js）
  content.js        课程译文叠加（localize）与原文取回（canonical）
  settings.js       账号级偏好：界面语言、外观、朗读声音与语速
  ui.js             模板、法语排版（窄不换行空格、’）、图标、格式化（瑞士时间）
  app.css           设计系统
course/             DELF B1 课程数据（唯一题库）
  course.json       50 天路线、四个阶段、强度配额、考试结构、评分维度、考试方法、拓展资源、资料来源
  grammar.json      语法点：讲解、例句、产出提示（含 B1→B2 衔接）
  questions/        每个语法点一个题库（按需加载）；Day 1–40 依次使用各题库开头的题，补练从其后继续
  days/01–50.json   每天的阅读、听力、写作、口语、应用题目，语法题 ID，45 个词块
  b2/               DELF B2 课程，结构相同（course.json · grammar.json · questions/ · days/），含 B2→C1 衔接
  c1/               DALF C1 课程，结构相同，每天一套完整考卷
  i18n/en/  b2/i18n/en/  c1/i18n/en/   课程的英文译文：与原文同形，只含中文讲解 / 释义的译文
fonts/              自托管字体（EB Garamond、Plus Jakarta Sans，OFL）
api/v1.js           API（Vercel 函数）：Neon Auth 代理、bootstrap、sync、media、vocab
api/_lib/           records.js（状态 ↔ 数据表映射）、session、db、storage（S3 签名与多存储）、media、vocab、courses
db/migrations/      数据库结构（幂等，按序执行）
scripts/            检查与运维脚本；listening-audio.py 生成听力录音
audio/b1/ b2/ c1/   听力录音（MP3 + 逐句时间表），署名见 audio/CREDITS.md
```

## 数据

状态 `S`（`app/state.js`）只有设置和学习记录：

| 字段 | 内容 | 数据表 |
|---|---|---|
| `day` `intensity` `startedAt` `onboarded` | 设置 | `study_state.doc` |
| `reading` `listening` | `"<天>:<题组>:<题>"` = 选项 | `reading_answers` / `listening_answers` |
| `grammar` | `"<天>:<题>"` = 作答（只追加历史） | `grammar_attempts` |
| `production` | `"<天>:<语法点>:<提示>"` = 完成 | `grammar_productions` |
| `writing` `application` | 提交的文本 | `writing_submissions` / `application_submissions` |
| `speaking` | 口语轮次（`clip` = 对象存储中的录音） | `speaking_attempts` + `media_objects` |
| `errors` | 错题本（掌握后在库中标记为 resolved） | `error_items` |
| `drafts` | 写作 / 应用草稿 | `drafts` |
| `lexicon` | `"<天>:<词块>"` = known / again（拼写核对结果；早期为自评） | `lexicon_marks` |
| `review` | `"<天>:<g\|v>:<来源天>:<题或词块>"` = 当天完成的复习项 | `review_answers` |
| `remedial` | Day 41–50 锁定的补练语法点 | `study_state.doc` |

账号级偏好（界面语言 `locale`、外观 `theme`、朗读声音 `voice`、语速 `rate`）不是学习记录，存于 `user_settings`（`GET/PUT /api/v1/settings`，PUT 为合并），不区分课程。
每条记录是一行，按 `(user_id, course, key)` 存储，行级安全按用户隔离。保存是差量的：每次修改在 60–300 ms 内只发送变化的行；重放同一批次不会改变数据。服务器上以其他键存储的列表行（例如数据迁移改写过的行）会在下次保存时原地改名，不会重复或丢失。

完成度从记录推导：阅读 / 听力的一篇在所有题都作答后完成；写作、应用、口语在有提交后完成；词块在自评后完成；一天在当前强度下的所有模块都完成后完成。

间隔复习：第 d 天复习第 d−1、d−3、d−7、d−14、d−21、d−30、d−45 天的语法题与词块（由近及远、交替出现），序列由课程数据确定，不随作答变化。

## 检查

```bash
node scripts/verify.js        # 三门课程的数据（逐天逐项）、每日计划、进度引擎、状态操作、拼写核对、法语排版、模块图
node scripts/check-course.js course/b2   # 单独校验一门课程（含 floors：阅读 / 听力的词数与题数、写作的最低词数）
node scripts/check-dalf.js    # 单独校验 C1：逐天按 DALF C1 卷面检查
node scripts/check-i18n.js    # 界面文案目录与课程译文：覆盖完整、键与原文一致、法语词 / 数字 / 标签未被改动
node scripts/verify-cloud.js  # 单元 + API（真实 PostgreSQL）+ 浏览器端到端（Chromium）
node scripts/check-speech.js  # 听力录音：在真实浏览器（Chromium、WebKit）中点击即播放、播完回到开头、暂停 / 继续 / 上下句 / 语速，逐句高亮对齐
```

`verify-cloud.js` 需要一个可清空的数据库（`TEST_DATABASE_URL`，Neon 测试分支或本地 PostgreSQL）和测试依赖 `npm i --no-save pg playwright`（浏览器部分从 `NODE_PATH` 解析 Playwright）。它在测试库中建立 Neon Auth 与 R2 的模拟服务，用 `delf50_api` 角色运行真实的 API，并在 Chromium 中跑完整的学习流程。

`scripts/smoke-live.js` 对真实的 Neon Auth / 数据库 / R2 做冒烟测试（使用测试分支）。

`check-speech.js` 需要 Playwright（从 `NODE_PATH` 解析）；WebKit 可选。它检查听力页点击播放即在点击内开始播放预生成录音、从不调用浏览器语音、播完回到开头并可重播、暂停 / 继续 / 上下句 / 点击原文句子跳转到该句开头、高亮与正在播放的句子一致、语速生效，以及浏览器切分的句子与录音时间表完全一致。

录音的生成：`scripts/listening-audio.py`（见脚本开头：Piper、两个 fr_FR 声音模型、ffmpeg）。修改听力原文后重新运行它；`verify.js` 会检查每篇听力都有录音且句子与原文一致。声音的授权与署名见 `audio/CREDITS.md`。

## 部署

Vercel（fra1）：静态文件 + `api/v1.js`。环境变量：`DATABASE_URL`（`delf50_api` 角色）、`NEON_AUTH_BASE_URL`、`R2_ACCOUNT_ID`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`、`R2_BUCKET`，以及可选的其他对象存储（见下）。数据库结构变更：`DATABASE_URL=<owner> node scripts/db-migrate.js`。

### 录音存储：可随时增加免费空间

口语录音是唯一会持续增长的数据。它存放在任意多个 S3 兼容的存储里（`api/_lib/storage.js`，不依赖任何厂商 SDK）：每个对象的键记着自己在哪个存储，新录音写入 `STORAGE_PRIMARY` 指定的存储，旧录音留在原处照常可读。增加或更换存储只改环境变量，不迁移数据，也不改表结构。

以 Backblaze B2 为例（名称 `b2` 可换成任意小写名）：

1. 在 Backblaze 建一个**私有**存储桶，再建一个只限该桶读写的 Application Key。
2. 在 Vercel 填入（按 Preview / Production 分别设置）：
   `STORAGE_B2_ENDPOINT=https://s3.<region>.backblazeb2.com`、`STORAGE_B2_BUCKET`、`STORAGE_B2_ACCESS_KEY_ID`、`STORAGE_B2_SECRET_ACCESS_KEY`、`STORAGE_PRIMARY=b2`（地区由 endpoint 自动得出，其他厂商可用 `STORAGE_<名称>_REGION` 指定）。
3. 重新部署后访问 `/api/v1/health?deep=1`，`storage` 应为 `b2`，`r2Reachable` 应为 `true`。

保留原来的 `R2_*` 变量，R2 里的旧录音才能继续播放。`node scripts/storage-usage.js` 列出每个存储的对象数与用量，快满时换下一个。

| 存储 | 长期免费额度（2026-12 官网） | 说明 |
|---|---|---|
| Backblaze B2 | 10 GB；每月免费下行为存储量的 3 倍 | 推荐的主存储：上市公司，S3 兼容，API 调用免费 |
| Cloudflare R2 | 10 GB·月；100 万次写操作 / 月；下行免费 | 现有存储，保留 |
| Tigris | 5 GB；1 万次写、10 万次读；下行免费 | 备用 |
| Supabase Storage | 1 GB | 免费项目闲置一周会暂停，只宜备用 |

按 32 kb/s 录音（约 0.24 MB / 分钟），10 GB 约可存 700 小时。

界面语言与朗读偏好需要迁移 `0007_user_settings`（只新增 `user_settings` 表，不改动任何已有表或记录）。部署前后都可执行：迁移之前 `settings` 接口返回 `available: false`，前端照常运行，只是偏好暂不跨设备保存。

`vercel.json` 设置内容安全策略和缓存：`app/`、`course/` 每次重新验证（ETag），字体长期缓存。

## 多级别

存储层按课程划分（`?course=`，默认 `delf-b1`）；前端地址带级别（`#/b1/…`、`#/b2/…`，不带级别的旧链接打开 B1），登录后打开地址中的级别，否则打开最近学习的级别。见 [docs/multi-level-architecture.md](docs/multi-level-architecture.md)。

## 界面语言

界面文字全部来自文案目录 `app/i18n/<locale>.js`。课程中写给学习者的中文（讲解、释义、目标、题目解析）由课程自带的译文提供：`course/i18n/<locale>/` 与原文同形，`localize()` 只会替换含中文的字符串，因此法语材料、选项和答案不可能被译文改动；被替换的原文仍可经 `canonical()` 取回，记录（如错题解析、题干）始终按原文保存。错题本在其他语言下按原文查找对应译文显示。

新增一种语言：加一个文案目录、在 `LOCALES` 中登记，并为每门课程提供 `i18n/<locale>/`；`check-i18n.js` 会逐条报告缺漏与不一致。设计说明见 [docs/i18n-and-speech.md](docs/i18n-and-speech.md)。
