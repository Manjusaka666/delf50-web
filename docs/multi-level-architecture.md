# 多级别（B1 → B2 / C1 / C2）数据存储架构

网站现有 DELF B1（`delf-b1`）、DELF B2（`delf-b2`）和 DALF C1（`dalf-c1`，75 天）。存储层按「多课程」设计（迁移 `0004_courses.sql`），加入 B2、C1 时**都没有改数据库结构，也没有搬迁已有数据**；加入 C2 同样如此。本文说明设计、已落地的部分，以及新增级别时的步骤。

## 1. 核心概念

```
Neon Auth 账号（一人一个，跨所有级别）
 └── 课程 course（一个级别一门课）  delf-b1 · delf-b2 · dalf-c1 · dalf-c2
      ├── 学习状态 study_state（当前天、强度等设置；rev）
      ├── 学习记录（答题、语法、主动产出、写作、应用、口语、错题、草稿、词块自评、间隔复习）
      └── 录音（R2：u/<user>/<course>/speaking/<clip>）
 └── 词汇本（跨课程，一份）            vocabulary_items（带 CEFR 级别）+ user_vocabulary + vocabulary_reviews
```

* **课程 ID**：`<考试>-<级别>`，小写。B1、B2 是 DELF，C1、C2 是 DALF：`delf-b1`、`delf-b2`、`dalf-c1`、`dalf-c2`。
* **一个账号可以同时学多个级别**，各级别的 50 天计划、进度、错题和历史互不影响。
* **词汇跨级别共享**：B1 学会的词到 B2 仍然算学过；每个词记录 CEFR 级别（`vocabulary_items.cefr_level`）以及它是在哪门课加入的（`user_vocabulary.course`）。

## 2. 数据模型（已上线）

所有按课程划分的表都有 `course text not null default 'delf-b1'`，并且 **course 是主键的一部分**：

| 表 | 主键 |
|---|---|
| `study_state` | (user_id, **course**) |
| `reading_answers` / `listening_answers` | (user_id, **course**, answer_key) |
| `grammar_attempts`（只追加） | id；最新行索引 (user_id, **course**, answer_key, id desc) |
| `grammar_productions` | (user_id, **course**, prod_key) |
| `writing_submissions` / `application_submissions` / `speaking_attempts` / `error_items` | (user_id, **course**, item_key) |
| `drafts` | (user_id, **course**, kind, draft_key) |
| `lexicon_marks` | (user_id, **course**, mark_key) |
| `review_answers` | (user_id, **course**, answer_key) |
| `media_objects` | (user_id, **course**, clip_id)；R2 键 `u/<user>/<course>/speaking/<clip>.<ext>` |
| `vocabulary_items` | 共享词典，新增 `cefr_level`（A1–C2） |
| `user_vocabulary` / `vocabulary_reviews` | 跨课程；新增 `course` 记录来源 |
| 视图 `daily_activity` | 新增 `course` 列：每人、每天、每门课、每个模块的活动量 |

为什么把 course 放进主键，而不是给内容 ID 加前缀：

1. **内容 ID 可以跨级别重复**（`present-01`、`R01-1`、Day 1–50 在 B2 里也会出现），不需要改写任何题库。
2. **现有 B1 内容和代码完全不变**：列有默认值，未带 course 的请求等同于 `delf-b1`。
3. 按课程查询、统计、导出和删除都只需要一个条件 `course = …`，而且走主键索引。

行级安全（RLS）不变：仍按 `user_id = delf50.uid()` 隔离，course 只是账号内部的划分。

## 3. API 约定（已上线）

* 所有学习接口接受 `?course=<id>`：`bootstrap`、`sync`、`rev`、`media*`。**不带时就是 `delf-b1`**，现在的网站和旧缓存的客户端都不受影响。
* 未注册的课程返回 `400 unknown_course`。注册表在 `api/_lib/courses.js`：新增级别只需加一行。
* `GET /api/v1/courses` → `{courses: [可用课程], enrolled: [{course, rev, updatedAt}]}`：列出账号已开始的课程，未来的「级别切换」和 App 首页可以直接用。
* 词汇：`POST vocab {…, level}` 记录 CEFR 级别；`GET vocab?level=B2` 按级别筛选；加入时的课程自动记入 `course`。

## 4. 客户端（已上线）

* `app/course.js` 的 `LEVELS` 列出可切换的级别及其数据根目录：`delf-b1` → `course/`，`delf-b2` → `course/b2/`，`dalf-c1` → `course/c1/`。每门课程的数据和题库各自缓存。
* `app/api.js` 把当前课程附加到每个学习请求上（Neon Auth 的请求不附加）。加载、实时保存、多设备刷新、录音上传都按课程进行，内存中的应用状态也只属于当前课程。
* 地址带级别：`#/b2/day/3`。应用内的链接不带级别时沿用当前级别，并改写为带级别的地址；不带级别的旧书签打开 B1。登录后打开地址中的级别，否则打开最近保存过的级别（`GET courses` 按更新时间排序）。
* 切换级别前会等待当前级别的所有改动保存完毕（`whenSaved`），再载入新级别的数据和记录；保存失败时不切换。
* 课程可以重命名模块（`course.json` 的 `labels`，例如 B2 的 application 模块为“转述 · Médiation”），并各自提供考试结构（`exam`）、评分维度（`rubrics`）、考试方法（`methods`）和拓展资源（`resources`）。

## 5. 新增一个级别的步骤（以 B2 为例）

B2、C1 都按以下步骤上线；C2 照做即可（以下以 C1 的路径为例）：

1. **内容**：照 `course/` 的结构编写（C1：`course/c1/course.json`、`grammar.json`、`questions/`、`days/NN.json`），C1 用 `node scripts/check-dalf.js` 校验，DELF 级别用 `node scripts/check-course.js <目录>`，并加入 `scripts/verify.js` 的 `ROOTS`。内容 ID 在课程内部唯一即可，不必避开其他级别。课程在 `course.json` 的 `floors` 中声明本级别考试的下限（阅读 / 听力的词数与题数、写作的最低词数），校验脚本据此拒绝低于考试水平的材料；替换已发布的题目时给它加上 `rev`，旧作答不会算到新题上。
2. **前端**：在 `app/course.js` 的 `LEVELS` 中给 新级别填上 `root`（C1 为 `/course/c1`）。
3. **注册**：在 `api/_lib/courses.js` 加一行 `'dalf-c1': { level: 'C1', exam: 'DALF', days: …, title: … }`。
   天数取自课程自己的 `days`（B1、B2 为 50，C1 为 75）；`app/state.js` 的 `MAX_DAYS` 是记录允许的上限。
4. **新题型**：如果 B2 应用写入了 B1 没有的记录类型（例如 S 中新增的一个字段），在 `api/_lib/records.js` 的 `COLLECTIONS` 里加一项，并新建迁移创建对应的表（同样带 `course`，主键含 course）。已有的 B1 表不受影响。
5. **验证**：`scripts/verify-cloud.js` 已包含跨课程隔离测试（同一账号、同样的题目 ID、同样的录音 ID 在两门课中互不干扰）；为新课程加上它自己的往返测试，并在 Vercel Sandbox 中对 Neon 测试分支运行。

**不需要**：修改已有表结构、迁移已有数据、改动 B1 内容，或者新建账号。

## 6. 容量：哪些数据会增长，放在哪里

| 数据 | 位置 | 增长 | 说明 |
|---|---|---|---|
| 课程、听力录音（B1/B2/C1） | Git 仓库 → Vercel 静态文件 | 不随用户增长 | 不占用数据库或对象存储 |
| 学习记录（作答、草稿、进度） | Neon Postgres | 每人几 MB 以内 | 一条记录一行，按用户与课程隔离 |
| 口语录音 | S3 兼容对象存储 | 唯一的大头，约 0.24 MB / 分钟 | 可并列多个存储，见下 |

`api/_lib/storage.js` 只使用 S3 协议。对象键的前缀说明它在哪个存储：没有前缀的是最初的 R2，`b2:…` 是名为 `b2` 的存储。因此：

* 换主存储（`STORAGE_PRIMARY`）只影响新录音；旧录音继续从原存储读取，不搬迁数据，也不需要数据库迁移。
* 某个存储快满时，加一组 `STORAGE_<名称>_*` 环境变量并切换主存储即可；同一账号的多个项目各用各的桶或供应商，互不挤占。
* 撤掉一个存储之前，必须先把其中的对象复制走，并改写 `media_objects` 中的键前缀；否则那些录音无法播放。

配置步骤与各家免费额度见 README 的「录音存储」。

## 7. 以后可以扩展的方向（按需再做）

* **跨级别进度看板**：直接用 `daily_activity` 按 `course` 汇总，或者建一个按课程的物化视图。
* **语法点跨级别衔接**：若 B2 复用 B1 的语法点 ID（例如 `subjonctif`），`grammar_attempts.node_id` 可以跨课程统计掌握度；新的高级语法点另起 ID 即可。
* **分级词表**：`vocabulary_items.cefr_level` 已就位，可以批量导入官方分级词表，把「词块」练习升级为逐词记录（接口 `vocab` 已支持 SM-2 复习）。
* **课程级设置**：强度、考试日期等放在各课程的 `study_state.doc` 中，天然按课程隔离。
