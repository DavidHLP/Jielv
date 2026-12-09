---
name: jielv
description: "Jielv（界律）：全局通用前端专业知识与跨端 UI/UX 设计系统底座（Web、移动端、小程序、落地页、聊天协作与管理后台全端通用）。汇聚跨端界面零件标准术语与口语映射（输入状态提示、上下文菜单、字母索引条、小程序胶囊、骨架屏、下拉刷新、标签页/标签栏、页面指示器、空状态、触控热区与网页 10 大区块）、组件选型否定判据(avoidWhen/doNot)、弹窗抽屉模态解耦、深色模式/光学精微/连续曲率与弹簧动效、看板分析闭环、国际化/无障碍与通用前端工程及 AX 排障底线，并内置多框架参考模板与静态审计脚本。用于任意前端页面设计、组件搭建、代码审查、原型还原，或供其他 Skill 共享获取前端专业知识。"
version: 1.0.0
tags: [jielv, frontend, design-system, ui-ux, cross-platform, terminology, components, a11y, i18n, web-engineering]
---

# Jielv（界律）· 全局通用前端专业知识与 UI/UX 设计系统底座

本 Skill 是面向所有 AI 编程助手（Agent、Claude Code、Cursor、Windsurf、Codex 等）以及**其他任意 Skill 共享调用**的通用前端专业知识底座，覆盖 Web 官网、移动 App、微信小程序、即时通讯、SaaS 与企业后台等全端场景。一切向 **Linear 与 Apple Notes 的极致简洁**看齐：简单目的、简单架构、简单设计、简单实现；每个决策必须同时提升 **UX（用户体验）、DX（开发者体验）与 AX（智能体体验）**。

---

## 按需检索路由表 (Progressive Disclosure Router)

先判断当前前端任务命中的知识分支，**只读取对应手册**，不要一次吞下无关章节：

| 任务分支 / 触发信号 | 优先读取 | 解决什么问题 |
| --- | --- | --- |
| 口语界面描述映射为专业零件名；聊天、通讯录、信息流、移动端、微信小程序或落地页区块 | [`glossary.manifest.json`](./glossary.manifest.json) + [`references/08-cross-platform-ui-terminology.md`](./references/08-cross-platform-ui-terminology.md) | 消除 AX 指代歧义；落实输入状态提示、上下文菜单、字母索引条、小程序胶囊、骨架屏/下拉刷新/Tabs/Tab Bar/Page Control/空状态/触控热区与 Web 10 区块红线 |
| 色彩、深色模式、0.5px 微边框、同心/连续曲率圆角、光学居中、阴影四参数、动效物理与去 AI 味 | [`references/01-design-tokens-and-foundations.md`](./references/01-design-tokens-and-foundations.md) | 视觉物理法则、深色模式四铁律、光学居中 3 处修正、连续曲率圆角、弹簧动效与字体样式克制 |
| 按钮、Switch/Checkbox/Radio/Select、Badge/红点与移动端触控热区 | [`references/02-primitive-components.md`](./references/02-primitive-components.md) | Button 五层级与 6 态、Switch/Checkbox/Radio 三分法、Badge 浅底深字与 99+ 点进即消红点、触控热区/防死区/触觉反馈 |
| 弹窗、抽屉、底部面板、气泡确认、高危操作阻力与列表进详情 | [`references/03-overlays-dialog-drawer.md`](./references/03-overlays-dialog-drawer.md) | 模态≠阻断、浮层选型决策树、Bottom Sheet 三分屏、`maskClosable={false}` |
| 数据表格、筛选栏、描述列表、批量浮条、导入流与五态/加载边界 | [`references/04-composite-components.md`](./references/04-composite-components.md) | 表格三向对齐与横滚隔离、五态全覆盖、`<1s`/`>10s` 加载与空态边界 |
| 通用业务页面骨架、数据查询架构、看板联动下钻、跨端响应式断点与 Web 10 大区块 | [`references/05-page-templates-and-archetypes.md`](./references/05-page-templates-and-archetypes.md) | 6 大常见页面原型、查询分层与时间/树多选防呆、看板分析闭环、跨端断点与官网 10 区块语义 |
| 组件选型否定判据、高频反模式、出海 i18n 与 RTL 镜像 | [`references/06-component-priority-and-anti-patterns.md`](./references/06-component-priority-and-anti-patterns.md) + [`components.manifest.json`](./components.manifest.json) | 7 大 `avoidWhen` 退出条件、短词膨胀与伪本地化压测、音标防削顶、RTL 逻辑属性与 5 大 LTR 特例 |
| 语义 HTML、CSS 滚动/`sticky`/层叠上下文/`min-w-0`、异步防重、CLS、无障碍、安全与 AX 排障 | [`references/09-frontend-engineering-essentials.md`](./references/09-frontend-engineering-essentials.md) | `<button>`/`<a>` 分离、层叠上下文与 Flex 防撑爆、幂等防重、XSS/零密钥底线与 AI 三把刀排障协议 |
| 交付前系统走查与验收 | [`references/07-design-system-audit-checklist.md`](./references/07-design-system-audit-checklist.md) | 36 项跨端视觉、触控、动效、看板、i18n、无障碍与前端工程硬门禁 |

---

## 标准执行工作流 (Standard Workflow)

接收到前端页面生成、修改或代码审查需求时，按需走通以下六步：

```text
[步骤 1: 需求解构与术语对齐] ──► 明确端侧平台、核心角色与标准零件名 (glossary + references/08)
        │
[步骤 2: 结构与骨架匹配]    ──► 选定页面结构：落地页 10 区块 / 6 大通用业务骨架 / 移动与小程序容器 (references/05 & 08)
        │
[步骤 3: 选型否定判据]      ──► 执行 7 大 avoidWhen 与浮层决策树：Modal vs Drawer vs Sheet vs Page (references/03 & 06)
        │
[步骤 4: 原子与视觉约束]    ──► 坚守 Button 6 态、Switch/Checkbox/Radio、深色模式、光学居中与 4px 栅格 (references/01 & 02)
        │
[步骤 5: 工程、i18n 与安全] ──► 落实语义 DOM、异步防重、滚动隔离、短词膨胀、RTL、WCAG 与 XSS 底线 (references/06 & 09)
        │
[步骤 6: 闭环走查]          ──► 对照 36 项硬门禁走查表并按需运行静态审计脚本 (references/07)
```

---

## 全端通用底层硬红线 (Non-Negotiable Redlines)

1. **视觉克制、动效物理与光学精微**：
   - **页面默认平 + 0.5px 微边框**：常规卡片默认纯平，去除按钮发光与装饰性毛玻璃，用半透明微边框切分；阴影仅留给真实浮层并守住顶部单光源四参数（`X=0, Y>0`, `Blur > Y`, `Spread ≤ 0`, 单层黑透明度 `≤ 20%`），留足防 `overflow` 裁切余量。
   - **同心/连续曲率圆角与光学居中**：满足 $R_{outer} = R_{inner} + Padding$，支持场景渐进增强 `corner-shape: squircle` / `.continuous`（微调加大半径补偿偏方观感）；播放三角按重心居中（右移约 $w/6$）、圆/方同列圆形视觉过冲、按钮文字用 `text-box: trim-both cap alphabetic` 裁切余白、弹窗锚定视口 38.2% 黄金分割位。
   - **深色模式四铁律与弹簧动效**：深灰背景非纯黑、越靠前越亮、语义色单独配暗版（对比度 $\ge 4.5:1$）、白底图压暗；手势拖拽与浮层优先弹簧物理动画（默认 `dampingRatio = 1`、传递松手初速度、边界回弹并适配 `prefers-reduced-motion`）。

2. **交互语义与状态严肃性**：
   - **主操作唯一与中立审批**：单个独立操作区最多 1 个 Primary 主按钮；“通过 / 驳回”等责任二选一采用同等次级样式。
   - **Button 6 态与选择控件三分**：按钮覆盖含 **Loading（转圈+锁点击防重）** 与 **Focus-visible（严禁裸删 `outline`）** 在内的 6 态；拨即生效用 `Switch`（禁入保存表单、禁用问句），随表提交或多选用 `Checkbox`（绑定 `<label>`、支持 `indeterminate`），互斥项用 `Radio`（必设默认项）。
   - **Badge 80% 浅底深字与五态边界**：Badge 严禁彩虹乱配色且必带业务文案；数据区块覆盖五态——`< 1s` 不闪 loading、局部小模块用 Spinner、整页固定结构用骨架屏、`> 10s` 用进度条+取消出口、空状态严禁留白。

3. **浮层防丢失与破坏性阻力**：
   - **模态 ≠ 阻断**：查看详情与轻编辑优先侧边抽屉 (`Drawer`) 或同页展开，保留上下文；移动端 Bottom Sheet 遵循 30%/60%/80% 三分屏法则。
   - **防手滑与高危阻力**：含录入表单或高危确认的弹层必须 `maskClosable={false}`；删除/清空/扣费使用 `ConfirmDialog`，标题中立交代对象、描述交代不可逆后果、主危险按钮禁止默认聚焦。

4. **跨端高频零件与平台红线**：
   - **输入状态提示 (`Typing Indicator`)**：聊天等实时协同场景双向推送，**无人输入时完全隐藏、什么都不显示**。
   - **上下文菜单 (`Context Menu`)**：长按/右键唤出且仅放当前条目相关操作；因平时隐藏，**所有操作在显性界面也必须能找到**，严禁独占入口。
   - **字母索引条 (`Index` / `Section Index`)**：通讯录等有序长列表右侧提供字母索引；**有索引的列表行尾严禁再放小箭头或其他尾置控件**防误触。
   - **小程序胶囊按钮 (`Capsule Button`)**：每页右上角宿主常驻、不可改内容且仅切深浅色；**自定义顶栏必须空出安全占位，邻近按钮留出间距防抢点**。
   - **信息流与移动端高频零件 (`Skeleton` / `Pull to Refresh` / `Tabs` vs `Tab Bar` / `Page Control` / `Empty State` / `Touch Target`)**：整页加载用骨架屏占位+扫光、局部用 Spinner；内容优先自动定时更新，下拉刷新仅作辅助掌控感入口；严格区分同层切换的 `Tabs`（标签页）与顶层常驻不可隐藏的 `Tab Bar`（标签栏）；`Page Control` 实心点标当前页且超过约 10 点改用数字页码；空状态必给一句话说明与第一步按钮；移动端热区遵循“视觉小、热区大”（$\ge 40\times 40\text{px}$ / 底线 $\ge 28\text{px}$）、同目的地相邻元素合并消除中间死区、边缘留约 `20dp/px` 手势缓冲。
   - **Web 10 大标准区块与看板闭环**：落地页对齐 `<header>`/`<nav>`/`<footer>` 与 Hero（仅放顶区、CTA $\le 2$、动词开头）；数据看板支持图表联动、带面包屑的下钻退回、数据更新时间与指标口径入口，树形多选部分取消收拢为 `20选19`。

5. **出海国际化、无障碍与前端工程底线**：
   - **短词膨胀与音标防削顶**：按钮严禁写死固定像素宽；多语言行高 $\ge 1.5$ 且慎用单行 `overflow: hidden`；RTL 用 CSS 逻辑属性，但进度条、音量、电话、代码、纯数字强制保持 LTR；数值启用 `tabular-nums`、标题启用 `text-wrap: balance`。
   - **工程与安全底线**：动作 `<button>` 与跳转 `<a>` 分离，表单非提交按钮显式 `type="button"`；防 `overflow` 裁阴影与破坏 `sticky`，排查层叠上下文陷阱与 Flex 子项 `min-w-0` 防撑爆；异步防重与竞态丢弃；防 CLS 抖动；严禁未清洗的 XSS 注入与前端硬编码密钥；外链带 `rel="noopener noreferrer"`。
   - **去 AI 味与 AX 精确排障**：全页单一强调色、字号 $\le 4$ 档、4px 对称网格、禁全大写小标题/斜体正文且 `font-mono` 仅留数字与代码；3 轮不对味并行出 3 版；同一问题超 5 轮未果立即新开窗口，以 DevTools 实测坐标与计算样式替代模糊形容词并在真实页面验收。

---

## 深度参考规范库导航 (References Index)

- **基石、视觉与动效法则**：[01-design-tokens-and-foundations.md](./references/01-design-tokens-and-foundations.md)
  - 色彩语义四层分级、深色模式四铁律、0.5px 微边框、同心/连续曲率圆角与光学居中三处修正、浮层阴影四参数、去 AI 味样式克制与弹簧物理动效。
- **基础原子组件与触控工学**：[02-primitive-components.md](./references/02-primitive-components.md)
  - Button 五层视觉阶梯与 6 态规范、主操作判定五步法、Badge 业务映射与点进即消小红点、Switch/Checkbox/Radio 三分法、移动端触控热区/防死区/手势缓冲与触觉反馈。
- **浮层与反馈系统**：[03-overlays-dialog-drawer.md](./references/03-overlays-dialog-drawer.md)
  - 模态与阻断解耦、Modal vs Drawer vs Popconfirm vs Bottom Sheet 选型决策树、尺寸规范与高危操作阻力。
- **复合组件与数据结构**：[04-composite-components.md](./references/04-composite-components.md)
  - DataGrid 列对齐与横滚隔离、FilterPanel 三态、DescriptionGrid 四层区隔、BulkActionBar、导入状态机与五态覆盖法。
- **页面模板与架构原型**：[05-page-templates-and-archetypes.md](./references/05-page-templates-and-archetypes.md)
  - 6 大常见业务页面原型、数据查询与树多选/时间检索防呆、看板联动下钻闭环、跨端响应式断点、Web/SaaS 10 大标准区块与语义契约。
- **否定判据、反模式与出海 i18n**：[06-component-priority-and-anti-patterns.md](./references/06-component-priority-and-anti-patterns.md)
  - 7 大 `avoidWhen` 否定判据、高频反模式红线（含触控热区/弹簧动效/红点/跨端零件）与出海 i18n/伪本地化/RTL 规约。
- **交付前自查硬清单**：[07-design-system-audit-checklist.md](./references/07-design-system-audit-checklist.md)
  - 36 项跨端视觉、触控、动效、看板、i18n、无障碍与前端工程交付硬门禁。
- **跨端界面零件词典与平台红线**：[08-cross-platform-ui-terminology.md](./references/08-cross-platform-ui-terminology.md)
  - 输入状态提示、上下文菜单、字母索引条、小程序胶囊按钮、信息流/移动端高频零件（Skeleton/Pull to Refresh/Tabs/Tab Bar/Page Control/Empty State/Touch Target）、Web 10 大区块与持续扩展词条规范（配套 [`glossary.manifest.json`](./glossary.manifest.json)）。
- **通用前端工程、无障碍、安全与 AX 排障**：[09-frontend-engineering-essentials.md](./references/09-frontend-engineering-essentials.md)
  - 语义 DOM、CSS 溢出/`sticky`/层叠上下文/`min-w-0` 避坑、异步防重与竞态、Core Web Vitals 防 CLS、WCAG 2.1 AA、前端安全红线与 AI 协作防退化三把刀协议。

---

## 开箱即用实战模板 (Templates)

当业务需要常见管理/数据界面骨架时，可按需选择查询列表（`list`）、分组表单（`form`）、详情（`detail`）或指标看板（`dashboard`），再复制对应框架原生组件。下列路径相对于本 Skill 的安装目录，将 `<page>` 替换为所选页面名：

| 业务项目 | 模板路径 |
| --- | --- |
| React | `templates/<page>-page-template.tsx` |
| Vue 3 | `templates/vue/<page>-page-template.vue` |
| Angular | `templates/angular/<page>-page-template.component.ts` |
| Svelte 5 | `templates/svelte/<page>-page-template.svelte` |

各版本共用同一套布局、业务文案与示例数据。复制前请按[模板接入指南](./templates/README.md)配置 TypeScript、Tailwind CSS 和对应框架的 Lucide 图标包。

### 独立颜色规范模板 (Standalone Color Spec)

如需氛围背景、引导页、空状态画布或品牌封面渐变，可直接引入独立色板规范，不耦合业务页面模板或任何前端框架：

- **CSS 颜色规范**：[`templates/gradient-palettes/gradient-palettes.css`](./templates/gradient-palettes/gradient-palettes.css)（含 20 款纹理渐变 `--jielv-textured-gradient-*` 与 10 款日式风格 UI 渐变 `--jielv-japanese-gradient-*`，以及各自色标变量 `--jielv-color-*`）
- **静态预览模板**：[`templates/gradient-palettes/index.html`](./templates/gradient-palettes/index.html)（零框架零 JS，浏览器直接打开即可查阅全部 30 款色板与变量名）

> 该色板仅作氛围表面色规范，严禁替代业务语义色（`primary` / `success` / `warning` / `danger`）。

---

## 自动化校验脚本 (Lint Script)

使用 Python 3 运行随包提供的审计脚本。请根据当前 `SKILL.md` 所在目录定位脚本，不要相对于业务项目的工作目录查找。将下方两个绝对路径分别替换为 Skill 安装目录和待扫描源码目录：

```bash
python3 "/absolute/path/to/jielv/scripts/audit-design-rules.py" "/absolute/path/to/your/project"
```

支持 `.tsx`、`.jsx`、`.vue`、`.svelte`、`.html` 文件，以及 Angular `.component.ts` 中未取别名的 `@Component` 静态反引号内联模板。递归扫描目录时不进入符号链接目录；请按需单独指定其实际目录。

退出码：`0` 表示已检查源码且未检测到违规，`1` 表示检测到违规或文件/目录读取失败，`2` 表示目标不存在、文件类型不受支持，或目录中没有受支持的源码文件。此正则检查仅覆盖已实现的规则，通过检查不能替代完整设计走查。
