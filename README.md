<div align="center">

# Jielv · 界律

**全局通用前端专业知识与跨端 UI/UX 设计系统底座。for AI agents.**

让 AI 在 Web 官网、移动 App、微信小程序、即时通讯、SaaS 与企业后台中，稳定输出资深 UI/UX 设计师与前端架构师水准的界面与代码。

**简体中文** · [English](./README.en.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a?style=flat-square)](./LICENSE)
[![AI Clients](https://img.shields.io/badge/Clients-Cursor%20%7C%20Windsurf%20%7C%20Claude%20Code%20%7C%20Antigravity%20%7C%20Codex-059669?style=flat-square)](#快速开始与客户端安装)
[![Page Archetypes](https://img.shields.io/badge/Page%20Archetypes-9-4f46e5?style=flat-square)](#1-六大经典业务页面骨架)
[![Audit Gates](https://img.shields.io/badge/Audit%20Gates-42%20Checklist%20%2B%2013%20Lint%20Rules-d97706?style=flat-square)](#自动化设计规则校验)

[为什么需要](#为什么需要这个-skill) · [执行闭环](#执行闭环) · [核心能力](#核心能力) · [快速安装](#快速开始与客户端安装) · [自动化校验](#自动化设计规则校验) · [仓库结构](#仓库结构与使用前提)

</div>

> **Jielv（界律）** 已升级为**全局通用前端专业知识与跨端 UI/UX 设计系统底座**（覆盖 Web、移动端、小程序、落地页、聊天协作与管理后台，可供 AI Agent 与其他任意 Skill 共享获取）；来源、许可与维护信息见[来源与归属](#来源与归属)，已有旧版安装时先阅读[旧版迁移](#旧版迁移)。

---

## 为什么需要这个 Skill？

AI 从来不缺写代码的能力，它真正缺少的是成体系的 **「设计决策约束」** 与 **「组件选型否定判据 (`avoidWhen` / `doNot`)」**。

| 典型 AI 生成痛点 | 接入本 Skill 后的确定性约束 |
| :--- | :--- |
| 粗暴堆砌 `Button + Input + Table`，缺乏页面结构与跨端零件共识 | 按场景对齐 **Web 10 区块 / 6 大经典业务骨架 / 移动与小程序容器规范**，并用 `glossary.manifest.json` 对齐零件术语 |
| 查看列表详情直接弹出巨大模态框，遮死上下文 | 贯彻 **模态 ≠ 阻断**：查看与轻编辑首选侧边抽屉 (`Drawer`)，高危操作才使用 `ConfirmDialog` |
| 表单填了一半，误点遮罩空白处静默关闭丢数据 | 录入与确认弹窗强制 `maskClosable={false}`，长表单内置脏检查离开拦截 |
| 状态标签 (`Badge`) 红绿黄紫随机“彩虹配色”，刺眼难扫读 | 坚守 **Badge 80% 浅底深字法则** 与 6 大业务语义映射，严禁无语义乱配色 |
| `1px solid #000` 粗黑线、卡片套卡片、大阴影滥用与裁切 | **页面默认平** + **0.5px 微边框** + **同心圆角** ($R_{outer} = R_{inner} + Padding$)，阴影仅留给真实浮层 |
| 按钮写死 `w-20` 出海翻译撑爆布局，表格数字跳动不齐 | **短词膨胀防护** + 行高 $\ge 1.5$ 防音标削顶 + RTL 逻辑属性 + `tabular-nums` 等宽数字右对齐 |

本仓库将跨端 UI/UX 设计系统、界面零件术语、无障碍与通用前端工程规范转化为 **AI 可按需检索执行的全局知识底座、机器可读术语与组件契约、多框架页面模板与自动化审计脚本**，适用于 Cursor、Windsurf、Claude Code、Google Antigravity、Codex 及任意主流大模型。

---

## 执行闭环

每次接收前端界面设计、跨端交互实现或代码审查任务时，AI 先通过 `SKILL.md` 的**按需检索路由表**定位对应专题手册，再按 6 步工作流推进，确保从术语对齐、骨架选型到交付验收全程可控：

```mermaid
flowchart LR
    S1["1. 模态判定与术语<br/>Mode A-E / 零件词典"] --> S2["2. 线框重力与骨架<br/>频次权重 / 业务与转化原型"]
    S2 --> S3["3. 否定判据<br/>7 大 avoidWhen"]
    S3 --> S4["4. 原子与盒模型<br/>6 态 / 安全盒 / 动效"]
    S4 --> S5["5. 工程与 i18n<br/>语义 DOM / a11y / 安全"]
    S5 --> S6["6. 减法与闭环验收<br/>48 项走查 + 探针 + 脚本"]
```

---

## 核心能力

### 1. 六大经典业务页面骨架

补齐「组件库只讲零件」与「业务页面如何组织」之间的断层，覆盖常见后台高频场景（详见 [`references/05-page-templates-and-archetypes.md`](./skills/jielv/references/05-page-templates-and-archetypes.md)）：

| 页面骨架 (`pageArchetypes`) | 核心交互与布局约束 | 参考模板 |
| :--- | :--- | :--- |
| **查询列表页** (`QueryTableListPage`) | 独立 `PageHeader`、筛选栏三态与慢查询防卡死、独立表格横滚容器、勾选浮出 `BulkActionBar`、抽屉轻编辑 | [React](./skills/jielv/templates/list-page-template.tsx) · [Vue](./skills/jielv/templates/vue/list-page-template.vue) · [Angular](./skills/jielv/templates/angular/list-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/list-page-template.svelte) |
| **分步 / 分组表单页** (`SectionedFormPage`) | Top-aligned 置顶标签、语义分组卡片、失焦即时校验、离开防丢脏检查 | [React](./skills/jielv/templates/form-page-template.tsx) · [Vue](./skills/jielv/templates/vue/form-page-template.vue) · [Angular](./skills/jielv/templates/angular/form-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/form-page-template.svelte) |
| **单据 / 高级详情页** (`StandardDetailPage`) | `DetailHeader`、`DescriptionGrid` 四层亲密度区隔、协同 `Tabs` 与审计时间线 | [React](./skills/jielv/templates/detail-page-template.tsx) · [Vue](./skills/jielv/templates/vue/detail-page-template.vue) · [Angular](./skills/jielv/templates/angular/detail-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/detail-page-template.svelte) |
| **指标工作台与看板** (`MetricDashboardWorkbench`) | 3–4 个核心 KPI 卡（含涨跌与迷你走势线）、图表联动与带面包屑的下钻退回、更新时间与口径说明、等宽数值 | [React](./skills/jielv/templates/dashboard-page-template.tsx) · [Vue](./skills/jielv/templates/vue/dashboard-page-template.vue) · [Angular](./skills/jielv/templates/angular/dashboard-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/dashboard-page-template.svelte) |
| **系统设置页** (`SystemSettingsPage`) | 区分自服务即时生效（`Switch`）与规则配置显式提交（`Checkbox` + 保存） | 规范见 `references/05` |
| **异常与结果页** (`ExceptionResultPage`) | 五态全覆盖（理想 / 空 / 加载 / 错误 / 受限），403 / 404 / 500 四要素配齐 | 规范见 `references/05` |

### 2. 组件选型七大否定判据 (`avoidWhen`)

> **“缺的从来不是‘能用什么’，而是‘不该用什么’。”**

在 [`references/06-component-priority-and-anti-patterns.md`](./skills/jielv/references/06-component-priority-and-anti-patterns.md) 与 [`components.manifest.json`](./skills/jielv/components.manifest.json) 中，每类组件都绑定了严格的退出条件与替代方案：

| 否定维度 | 典型误用（严禁） | 正确替代方案 |
| :--- | :--- | :--- |
| **① 量级不匹配** | 2–4 个选项塞进 `Select`；超 1.5 屏长表单塞进 `Modal` | `< 5` 项用 `Radio` 平铺；超长录入改用 `Drawer` 或独立表单页 |
| **② 频次不匹配** | 高频行内轻操作反复弹出全屏 `Modal` 阻断动线 | 高频单项确认改用 `Popconfirm` 气泡确认 |
| **③ 时长阈值** | `< 1s` 闪现骨架屏；`> 10s` 任务只给无尽转圈 | `< 1s` 直接呈现；`1–3s` 按钮内 Spin；`> 10s` 展示可观测进度或实际处理阶段，并提供取消出口 |
| **④ 重要性错配** | 关键报错藏在 `Tooltip`；普通表单校验弹全局大弹窗 | 关键信息直接外露；字段错误紧贴输入框下方；高危删除必须上 `ConfirmDialog` |
| **⑤ 语义错位** | 原地触发动作写成 `<a>`；需整表提交的开关用 `Switch` | 原地改状态用 `Button`，跨路由跳转用链接；即时生效用 `Switch`，随表提交用 `Checkbox` |
| **⑥ 结构前提不成立** | 需频繁横向比对的数据强拆进 `Tabs`；不定高瀑布流套骨架屏 | 需比对改为垂直平铺；动态高度区块改用局部 Spin |
| **⑦ 输入负担过重** | 身份证号、税号等强记忆字段强迫逐字手填 | 优先提供 OCR 识别或智能粘贴解析 |

### 3. 视觉微调与美学硬门禁

- **0.5px 精细微边框与页面默认平**：常规卡片默认纯平，去除按钮发光与装饰性毛玻璃，使用半透明微边框（如 `border-slate-200/70`）切分层次；阴影仅留给真实离屏浮层（`Modal` / `Popover` / `Drawer`），严禁卡片套卡片。
- **光学同心/连续曲率圆角、视觉重心与弹簧动效**：严格满足 $R_{outer} = R_{inner} + Padding$ 并支持渐进增强 `corner-shape: squircle` / `.continuous`；模态弹窗垂直锚定视口 **38.2% 黄金分割位**；手势拖拽与浮层优先弹簧物理动画（默认 `dampingRatio = 1`、传递松手初速度、边界回弹并适配 `prefers-reduced-motion`）。
- **主操作唯一性与审批中立**：同一独立操作区最多 **1 个 Primary 按钮**；审批“通过 / 驳回”等责任二选一采用同等次级样式，禁止色差诱导。
- **Badge 80% 浅底深字法则**：柔和浅色调底色配高对比深色文字，严格遵循 6 大语义映射且必须携带可读业务文案。
- **按钮 6 态完整实现**：完整覆盖 `Default` / `Hover` / `Active` / `Disabled` / **`Loading`（转圈 + 防重锁）** / **`Focus-visible`（键盘 Tab 聚焦环，禁止裸写 `outline-none`）**。

### 4. 出海国际化与排版微细节 (`i18n` & Typography)

- **短词膨胀定律防护**：欧系语言短词翻译后长度常膨胀 2–3 倍，严禁按钮写死 `w-20` 等固定像素宽度；出海表单首选 **Top-Label 上下结构**。
- **变音符号防削顶**：泰语、越南语、阿拉伯语等含上下变音符号，多语言行高保持 $\ge 1.5$，杜绝单行文本滥用 `overflow: hidden` 削顶削底。
- **RTL 逻辑属性与五大 LTR 特例**：阿语等 RTL 界面统一使用 CSS 逻辑属性（`ms-` / `me-` / `ps-` / `pe-`），同时强制保持 **音视频进度条、音量滑块、电话号码、代码块、纯数字与公式** 为 LTR。
- **等宽数字与防孤字**：看板指标与表格数值强制启用 `tabular-nums` 防跳动；关键标题启用 `text-wrap: balance` 防单字掉行；暗色模式适度降细字重抵消光晕效应。

### 5. 去 AI Slop 极简哲学与 UX × DX × AX 协同

- **Linear / Apple Notes 极简基准**：简单目的、简单架构、简单设计、简单实现；清除“这里展示了所有……”类占位废话与无意义眉标，低频说明按需折叠进 `Tooltip` / `Alert`。
- **全局收敛与样式克制**：全页单一强调色、字号 $\le 4$ 档、禁用全大写小标题与斜体常规说明、`font-mono` 仅用于数字与代码；圆角与色彩收敛为全局 Token；间距严格遵循 4px 倍数与对称内边距。
- **AI 协作防退化与三把刀排障协议 (AX)**：用外置 `components.manifest.json`、`glossary.manifest.json`、规范手册与模板替代口头重复约定；3 轮不对味并行出 3 版重置；同一 UI 问题反复修改超 5 轮未果即开新窗口，以 DevTools 实测坐标与计算样式替代模糊形容词。

### 6. 表单语义、视觉精微与语义区块契约 (EP25/27/28/29/30/32)

- **Switch / Checkbox / Radio 严格三分（EP25）**：拨即生效用 `Switch`，禁入需点保存的长表单，标签保持正向陈述；多选与单项协议用 `Checkbox`，默认不勾并支持半选 `indeterminate`；两个以上互斥项用 `Radio`，必设默认项，否定选择使用明确的“不需要”选项。
- **光学居中三处修正（EP27）**：播放三角按视觉重心居中，圆/方混排避免机械对齐，按钮文字用 CSS `text-box: trim-both cap alphabetic` 裁切上下余白。
- **深色模式四铁律与阴影四参数（EP28/29）**：使用深灰而不是纯黑，越靠前的层级越亮，语义色单独配置暗色版本且对比度 $\ge 4.5:1$，白底图片在暗色模式下降亮度；浮层阴影统一采用顶部单光源（X=0, Y>0）、Blur > Y、Spread $\le 0$、单层纯黑不透明度 $\le 20\%$ 或用底色降明度。
- **标准区块术语与加载/空态边界（EP30/32）**：对齐网页与产品页的 10 大标准区块和 HTML 语义标签，整页加载用骨架屏、局部加载用转圈，`< 1s` 不显示加载态，`> 10s` 展示可观测进度或实际处理阶段，并提供取消出口，空状态禁止纯白留空。

### 7. 跨端界面零件术语库、表面模态路由与通用前端工程底线

- **表面模态分级与吐槽编译器（`design-dna.manifest.json`）**：先将界面判定为 `Mode A（后台作业台）`、`Mode B（Fogg 高转化入口）`、`Mode C（内容/控端首页）`、`Mode D（AI 对话工作台）` 或 `Mode E（品牌叙事/票券）`，解耦恒定结构不变量与可变美学基因，防止“AI 味”和跨模态装饰污染，并支持将口语审美吐槽双向编译为可执行工程动作。
- **跨端界面零件词典（`glossary.manifest.json` + `references/08`）**：沉淀口语描述到专业零件名的机器可读映射与平台硬规则——覆盖聊天**输入状态提示**、**上下文菜单**、通讯录**字母索引条**、小程序**胶囊按钮**、信息流/移动端高频零件（**骨架屏**、**下拉刷新**、**标签页 `Tabs`**、**标签栏 `Tab Bar`**、**页面指示器 `Page Control`**、**空状态**、**触控热区**），以及 AI 原生与动效新零件（**快捷指令标签 `Prompt Chips`**、**共享元素转场 `Shared Element Transition`**、**结构化状态卡 `Structured Insight Card`**、**紧凑榜单 `Compact Ranking List`**）。
- **盒模型容量、减法预算与双模态探针（`references/01` / `02` / `05` / `09`）**：文本盒高按 `line-height` 计、输入框按最大字符数算宽、图标置于三档安全盒并禁系统 Emoji 图标、初稿后执行减法降噪轮（首屏焦点 $\le 2$、强调色 $\le 10\%$）；并涵盖动作 `<button>` 与跳转 `<a>` 分离、`overflow`/`sticky`/层叠上下文/`min-w-0`、幂等防重、防 CLS、WCAG 2.1 AA、安全红线与截图“3 秒眯眼测试”等双模态验收探针。

---

## 快速开始与客户端安装

> [!IMPORTANT]
> **仅在对话框中输入提示词不会安装 Skill 文件或配套规范。** 先安装完整资源包，再在客户端对话中调用它。

### 用 CLI 安装到 Codex 和 Claude Code

在消费项目的 Git 根目录运行。任选一种安装工具，先检查目标目录是否已有同名 Skill。

- **`npx skills`** 需要 Node.js 22.20 或更新版本。它可用 `--copy --yes` 为两个客户端分别复制完整资源，但会替换同名目录，包括自己添加的文件。请整块运行以下首次安装命令。只装一个客户端时，检查路径和 `--agent` 都只保留对应项。

  ```sh
  (
    set -eu
    for skill_dir in .agents/skills/jielv .claude/skills/jielv; do
      if [ -e "$skill_dir" ] || [ -L "$skill_dir" ]; then
        printf '技能路径 %s 已存在。请参阅“更新与移除”。\n' "$skill_dir" >&2
        exit 1
      fi
    done
    npx --yes skills@1.10.0 add DavidHLP/Jielv --skill jielv \
      --agent codex claude-code --copy --yes
  )
  ```

- **`gh skill`** 是 GitHub CLI 的预览功能。使用支持该命令的版本（如 2.106.0），先通过 `gh auth status` 确认已登录。每次选择一个客户端。

  ```sh
  gh skill install DavidHLP/Jielv jielv --agent codex --scope project
  gh skill install DavidHLP/Jielv jielv --agent claude-code --scope project
  ```

| 客户端 | 项目级路径 | 用户级默认路径 |
| :--- | :--- | :--- |
| Codex | `.agents/skills/jielv` | `~/.agents/skills/jielv` |
| Claude Code | `.claude/skills/jielv` | `~/.claude/skills/jielv` |

项目级安装随项目使用。需要跨项目使用时，将上方 `npx skills` 的检查路径改为表中的用户级路径，并给安装命令加 `--global`。若设置了 `CLAUDE_CONFIG_DIR`，检查其中的 `skills/jielv`。使用 `gh skill install` 时改用 `--scope user`。

#### 固定版本

将 `YOUR_COMMIT_SHA` 替换为包含 [`skills/jielv/`](./skills/jielv) 的公开提交 SHA。省略版本时，`npx skills` 使用默认分支，`gh skill` 优先使用最新 GitHub Release 的标签，无 Release 才使用默认分支。候选提交尚未进入这些位置时，请显式固定版本。

使用 `npx skills` 时，将上方首次安装命令中的 `DavidHLP/Jielv` 换成 `'DavidHLP/Jielv#YOUR_COMMIT_SHA'`，并保留路径检查。使用 `gh skill` 时，请运行下面的命令。

```sh
gh skill install DavidHLP/Jielv jielv --pin YOUR_COMMIT_SHA --agent codex --scope project
```

在 GitHub CLI 2.106.0 中，`--pin` 会持久记录固定版本。只在技能名后加 `@SHA` 可以选择本次安装的版本，后续更新仍会跟随上游。可运行 `gh skill list --agent codex --scope project --json skillName,version,pinned`，确认 `version` 为所选 SHA 且 `pinned` 为 `true`。

#### 验证安装与加载

打开消费项目的新会话，在 Codex 输入 `$` 搜索 `jielv`，或在 Claude Code 输入 `/jielv`。要求客户端读取安装目录中的 `references/05-page-templates-and-archetypes.md`，并为客户合同列表页选用模板。用 Python 3 可验证资源和已安装的审计脚本。下例使用 Codex 项目级路径，Claude Code 请将 `.agents` 改为 `.claude`。

```sh
(
  set -eu
  skill_dir="$PWD/.agents/skills/jielv"
  test -f "$skill_dir/SKILL.md"
  test -f "$skill_dir/references/05-page-templates-and-archetypes.md"
  test -f "$skill_dir/references/08-cross-platform-ui-terminology.md"
  test -f "$skill_dir/references/09-frontend-engineering-essentials.md"
  test -f "$skill_dir/templates/list-page-template.tsx"
  test -f "$skill_dir/templates/vue/list-page-template.vue"
  test -f "$skill_dir/templates/angular/list-page-template.component.ts"
  test -f "$skill_dir/templates/svelte/list-page-template.svelte"
  python3 -m json.tool "$skill_dir/components.manifest.json" >/dev/null
  python3 -m json.tool "$skill_dir/glossary.manifest.json" >/dev/null
  sample=$(mktemp -d)
  trap 'rm -r -- "$sample"' EXIT
  printf '<main />\n' > "$sample/clean.tsx"
  printf '<div className="border-black" />\n' > "$sample/violation.tsx"
  python3 "$skill_dir/scripts/audit-design-rules.py" "$sample/clean.tsx"
  if python3 "$skill_dir/scripts/audit-design-rules.py" "$sample/violation.tsx"; then
    exit 1
  else
    test "$?" -eq 1
  fi
)
```

正常样例应退出 `0`，违规样例应报告 `DS-001` 并退出 `1`。

#### 更新与移除

- **`npx skills`** 更新时可能替换整个同名目录，包括 Codex 和 Claude Code 各自的本地文件。升级前先备份，再执行更新。

  1. 将对应范围内现有的两个 Skill 目录分别复制到客户端搜索路径之外的新目录，例如 `~/jielv-backup/codex/` 和 `~/jielv-backup/claude-code/`。若其他客户端也有该 Skill，一并备份。对于符号链接，复制它指向的实际目录，并核对备份中含有本地改动和额外文件。
  2. 跟踪默认分支时，在消费项目根目录运行 `npx --yes skills@1.10.0 update jielv --project --yes`。要更换固定 SHA，先把旧安装移出客户端搜索路径，再用新 SHA 运行上方带路径检查的安装命令。
  3. 核对更新后的资源，对照备份逐项恢复自定义文件或合并本地改动。

  移除项目级安装请运行 `npx --yes skills@1.10.0 remove jielv --yes`。管理用户级安装时，更新命令用 `--global` 替换 `--project`，移除命令加 `--global`。
- **`gh skill`** 用 `gh skill update jielv --dir .agents/skills --dry-run` 查看更新，去掉 `--dry-run` 在交互终端确认。Claude Code 改用 `.claude/skills`，用户级使用上表所示目录的父路径。更新时默认跳过固定版本，可加 `--unpin` 取消固定。要换一个固定 SHA，用 `--pin` 指定新 SHA 重跑安装并确认覆盖。2.106.0 的移除方式是先运行 `gh skill list --scope project`（用户级改用 `--scope user`），再删除列表中要卸载的 `jielv` 文件夹。

#### 旧版迁移

首次安装请直接使用上方的安装命令。已安装 `b-end-design-system` 的用户按客户端和安装范围分别迁移：

1. 将旧 Skill 的完整目录、改过的规则和额外文件备份到客户端搜索路径之外。若目录是符号链接，备份它指向的内容。
2. 保留旧安装，按上文安装 `jielv`。如果目标已存在，先按[更新与移除](#更新与移除)检查。逐项合并自定义内容，并将项目中的调用、路径和规则引用改为新名称。
3. 在新会话中显式调用 `jielv`，让客户端读取一份包内规范和一个模板。若使用 Cursor 的可选规则，同时验证 `.cursor/rules/jielv.mdc`。
4. 验证成功后，使用原安装工具移除对应范围的旧条目，或将手动安装的旧目录和旧 Cursor 规则移出搜索路径，避免重复加载。独立的源码克隆可以保留。

### 支持的 AI 客户端

各客户端的指南也提供手动复制完整资源包的方式。

| 客户端 | 安装指南 | 说明 |
| :--- | :--- | :--- |
| **Cursor** | [`docs/install-cursor.md`](./docs/install-cursor.md) | 安装完整 Skill 至 `.cursor/skills/`，提供可选现代 `.mdc` 规则；仅复制 `.cursorrules` 只能获得精简规则 |
| **Windsurf (Cascade)** | [`docs/install-windsurf.md`](./docs/install-windsurf.md) | 部署完整资源包并保留已有规则，说明 Skill 发现、调用与脚本执行路径 |
| **Claude Code** | [`docs/install-claude-code.md`](./docs/install-claude-code.md) | 复制完整 Skill 资产到本机 Claude Code 发现目录，保留目录结构不覆盖已有配置 |
| **Google Antigravity** | [`docs/install-antigravity.md`](./docs/install-antigravity.md) | 适用于 Antigravity App、CLI 与 IDE 的工作区完整安装流程 |
| **Codex** | [`docs/install-codex.md`](./docs/install-codex.md) | 复制完整 Skill 资产到本机 Codex 发现目录 |

部署完成后，在客户端对话框中触发 Skill（示例为对话提示词，非 Shell 命令）：

```text
请严格遵循 jielv 技能规范，为我生成一个客户合同管理列表页。
```

### 通用大模型快速引导词（无需安装客户端）

如果你在 ChatGPT、Claude 网页版、DeepSeek、Kimi 等通用对话工具中使用，可直接复制下方精简规则作为 System Prompt 或对话前置指令：

<details>
<summary>点击展开通用 Prompt</summary>

```markdown
请你扮演一名资深前端工程架构师与跨端 UI/UX 设计专家。
在接下来的前端页面设计与代码生成（Web / 移动端 / 小程序 / 落地页 / 管理后台）中，你必须严格遵守以下通用前端与设计系统硬门禁：
1. 术语与页面结构：使用标准界面零件名与语义 HTML（`<header>`/`<nav>`/`<main>`/`<footer>`、Hero/CTA、Typing Indicator、Context Menu、Section Index、Capsule Button、Skeleton、Pull to Refresh、Tabs/Tab Bar、Page Control、Empty State）；按场景选用 Web 10 区块、六大经典业务骨架或移动/小程序容器规范；
2. 浮层、隐藏态与防丢数据：查看详情与轻编辑首选侧边抽屉 (Drawer)，移动端 Bottom Sheet 遵循 30%/60%/80% 三分屏；Context Menu 严禁独占入口；高危删除才使用 ConfirmDialog，且含表单/确认弹层必须 `maskClosable={false}`；
3. 原子、跨端防误触与状态闭环：单操作区最多 1 个 Primary 按钮，审批二选一保持中性；按钮完整覆盖含 Loading（锁点击防重）与 Focus-visible 在内的 6 态；Switch 拨即生效禁入保存表单，Checkbox 联动 `<label>` 且支持 `indeterminate`，Radio 必设默认项；Badge 坚守 80% 浅底深字法则；带右侧字母索引条的列表行尾严禁放小箭头；小程序顶栏必须预留右上角胶囊占位并防抢点；实时输入提示空闲隐藏；底部 Tab Bar 常驻不隐藏（区分同层 Tabs），Page Control 超约 10 点改用数字页码，Pull to Refresh 仅作辅助入口且优先自动定时更新；
4. 视觉、出海与工程安全：页面默认纯平，优先 0.5px 微边框与同心圆角，深色模式用深灰非纯黑、越靠前越亮；按钮禁写死固定像素宽，行高 >= 1.5，数值列右对齐启用 `tabular-nums`；动作 `<button>` 与跳转 `<a>` 分离，表单非提交按钮显式 `type="button"`，严禁未清洗 XSS 注入与前端硬编码密钥，外链带 `rel="noopener noreferrer"`。
```

</details>

---

## 自动化设计规则校验

仓库内置零第三方依赖的 Python 3 静态审计脚本 [`scripts/audit-design-rules.py`](./skills/jielv/scripts/audit-design-rules.py)，可对 `.tsx`、`.jsx`、`.vue`、`.svelte`、`.html` 源码进行快速合规扫描，也支持 Angular `.component.ts` 中未取别名的 `@Component` 静态反引号内联模板。

按 [`SKILL.md`](./skills/jielv/SKILL.md#自动化校验脚本-lint-script) 约定，使用 Skill 安装目录与目标源码的绝对路径执行：

```bash
python3 "/absolute/path/to/jielv/scripts/audit-design-rules.py" "/absolute/path/to/your/project"
```

> 递归扫描目录时不会跟随符号链接目录；如需扫描符号链接目标，请显式传入其实际目录路径。正则扫描仅覆盖已实现规则，不能替代 [`references/07-design-system-audit-checklist.md`](./skills/jielv/references/07-design-system-audit-checklist.md) 的 48 项完整人工走查。

**退出码语义**：

| 退出码 | 含义 |
| :---: | :--- |
| `0` | 找到并扫描了受支持源码，未命中已实现规则中的违规项 |
| `1` | 命中至少一条违规（含 `WARNING`），或发生文件读取 / 目录扫描失败 |
| `2` | 目标路径不存在、文件类型不受支持，或目录中未找到受支持的源码文件 |

<details>
<summary>查看内置的 13 条自动化校验规则（DS-001 ~ DS-013）</summary>

| 规则 ID | 级别 | 检查项 |
| :---: | :---: | :--- |
| `DS-001` | `WARNING` | 粗黑边框与硬编码纯黑（如 `border-black`、`border-[#000]`、`1px solid #000`） |
| `DS-002` | `ERROR` | 危险操作通过 `primary` 按钮涂红替代标准 `danger` 变体 |
| `DS-003` | `ERROR` | `Dialog` / `Modal` / `ConfirmDialog` 使用 `maskClosable={true}` 或 JSX 简写 `maskClosable` 允许点击遮罩关闭 |
| `DS-004` | `WARNING` | 界面中残留“这里展示了所有……”等冗余占位废话 |
| `DS-005` | `WARNING` | 可识别的金额、数值及固定格式时间列缺少右对齐或等宽数字 |
| `DS-006` | `WARNING` | 操作按钮写死固定像素宽度（如 `w-16` / `w-20` / `w-24`），存在出海短词膨胀风险 |
| `DS-007` | `WARNING` | 紧缩行高（如 `leading-none`、`leading-tight`、`leading-[1]` 或 `line-height: 1`），存在多语言变音符号削顶风险 |
| `DS-008` | `WARNING` | 常规内容卡片滥用 `shadow-lg` / `shadow-xl` / `shadow-2xl`，违背页面默认平原则 |
| `DS-009` | `WARNING` | 裸写 `outline-none` 且缺失 `focus-visible:ring` 键盘聚焦环 |
| `DS-010` | `WARNING` | CSS、React `boxShadow` 或 Tailwind 任意值中单层纯黑 RGB 阴影的不透明度超过 20% |
| `DS-011` | `WARNING` | 深色模式裸用纯黑背景，破坏层级与阴影可见度 |
| `DS-012` | `WARNING` | 按钮、导航链接或标签控件内混入系统彩色 Emoji 充当功能图标 |
| `DS-013` | `WARNING` | 单行文本输入框写死极窄固定像素宽度（如 `w-16`），忽略字符容量框律 |

</details>

---

## 仓库结构与使用前提

```text
jielv/
├── README.md                                 # 简体中文文档（当前文件）
├── README.en.md                              # English Documentation
├── CONTRIBUTING.md                           # 贡献指南、本地检查与规范联动说明
├── LICENSE                                   # MIT 开源协议
├── .cursorrules                              # Cursor 精简规则入口
├── .windsurfrules                            # Windsurf 精简规则入口
│
├── docs/                                     # 各 AI 客户端安装指南
│   ├── install-cursor.md
│   ├── install-windsurf.md
│   ├── install-claude-code.md
│   ├── install-manual.md                     # Codex 与 Claude Code 共用的手动复制步骤
│   ├── install-antigravity.md
│   └── install-codex.md
│
├── integrations/
│   └── cursor/
│       └── jielv.mdc                         # Cursor 可选现代规则文件
│
├── scripts/                                  # 回归测试与测试样例
│
└── skills/jielv/                             # 可独立安装的全局通用前端底座资源包
    ├── SKILL.md                                  # 按需检索路由表、6 步工作流与全端底层红线
    ├── LICENSE
    ├── components.manifest.json                  # 机器可读组件清单、否定判据与页面原型契约
    ├── design-dna.manifest.json                  # 表面模态（Mode A-E）、Theme DNA 契约与吐槽编译器
    ├── glossary.manifest.json                    # 机器可读跨端界面零件与口语别名词典
    ├── references/                               # 模块化深度规范库（按需检索）
    │   ├── 01-design-tokens-and-foundations.md   # 色彩、深色模式、0.5px 微边框、连续曲率圆角、光学居中、动效物理与排版
    │   ├── 02-primitive-components.md            # Button 6 态与层级、Badge 与红点、输入控件判据、移动端触控热区与触觉
    │   ├── 03-overlays-dialog-drawer.md          # 模态与阻断解耦、Modal vs Drawer vs Bottom Sheet 决策树
    │   ├── 04-composite-components.md            # DataGrid 对齐与横滚隔离、FilterPanel、五态与加载边界
    │   ├── 05-page-templates-and-archetypes.md   # 六大业务页面骨架、查询与看板闭环、跨端断点与 Web 10 区块
    │   ├── 06-component-priority-and-anti-patterns.md # 七大否定判据、高频反模式与出海 i18n/RTL 红线
    │   ├── 07-design-system-audit-checklist.md   # 48 项跨端视觉、盒模型、模态、AI 交互、拓扑、口径、i18n、无障碍与前端工程硬门禁
    │   ├── 08-cross-platform-ui-terminology.md   # 即时通讯/小程序/信息流与移动端高频零件、触控热区与 Web 10 区块词典
    │   └── 09-frontend-engineering-essentials.md # 语义 DOM、溢出/sticky/层叠上下文/min-w-0、异步防重、CLS、WCAG、安全与 AX 排障
    ├── templates/                                # React、Vue、Angular、Svelte 参考组件与独立色板模板
    │   ├── README.md                             # 模板消费端依赖与接入前提
    │   ├── gradient-palettes/                    # 独立纯 CSS 渐变色板规范（20 款纹理渐变 + 10 款日式 UI 渐变）
    │   │   ├── gradient-palettes.css             # 30 款渐变与色标 CSS 变量（零组件类耦合）
    │   │   └── index.html                        # 零依赖独立静态预览模板
    │   ├── list-page-template.tsx                # 查询列表 + 批量浮条 + 抽屉轻编辑 + 确认删除
    │   ├── form-page-template.tsx                # Top-aligned 标签 + 语义分组 + 脏检查防丢失
    │   ├── detail-page-template.tsx              # DetailHeader + DescriptionGrid + Tabs + 时间线
    │   ├── dashboard-page-template.tsx           # 工作台问候 + 4 核心 KPI 卡 + 原生柱状图
    │   ├── vue/
    │   ├── angular/
    │   └── svelte/
    └── scripts/
        └── audit-design-rules.py                 # Python 3 零依赖设计规则审计脚本
```

### 使用前提

- **多框架页面模板（`templates/`）**：从现有 TypeScript 应用选择相应框架的组件，配置 Tailwind CSS 并安装该框架的 Lucide 图标包。各框架的文件路径与导入示例见 [`templates/README.md`](./skills/jielv/templates/README.md)。
- **独立渐变色板模板（`templates/gradient-palettes/`）**：零依赖纯 CSS 变量规范与静态预览页，包含 20 款纹理渐变与 10 款日式风格 UI 渐变，无需框架或构建步骤即可直接引入使用。
- **审计脚本（`skills/jielv/scripts/`）**：仅需 Python 3，完全使用标准库，无需安装任何 `pip` 依赖。

---

## 来源与归属

Jielv（界律）是 [Ludi-Herry/b-end-design-system-skill](https://github.com/Ludi-Herry/b-end-design-system-skill) 的独立 fork，由 [DavidHLP/Jielv](https://github.com/DavidHLP/Jielv) 维护。上游设计规范、模板与审计工具的版权归原作者所有；原始版权声明保留在 [LICENSE](./LICENSE)，本项目依 [MIT License](./LICENSE) 继续分发。

上游共性问题可在[原项目 Issues](https://github.com/Ludi-Herry/b-end-design-system-skill/issues)中查询。

## 贡献与开源协议

欢迎提交 Issue 和 Pull Request，分享你在真实前端业务与跨端交互场景中总结的界面零件、反模式、组件配方或审计规则！

- 提交改动前请先阅读 [贡献指南 (`CONTRIBUTING.md`)](./CONTRIBUTING.md)，了解本地校验命令、跨文档规范同步与提交流程。
- 本项目基于 [MIT License](./LICENSE) 开源，个人学习、团队规范建设与商业项目落地均可自由使用与二次定制；来源、上游链接与版权信息见[来源与归属](#来源与归属)。
