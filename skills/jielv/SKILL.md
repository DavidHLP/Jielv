---
name: jielv
description: "Jielv（界律）：全局通用前端专业知识与跨端 UI/UX 设计系统底座（Web、移动端、小程序、落地页、AI 助手与管理后台全端通用）。提供产品表面模态分级（Mode A-E）与结构不变量/Theme DNA 解耦、跨端界面零件术语映射（输入状态提示、上下文菜单、字母索引条、小程序胶囊、骨架屏、下拉刷新、Tabs/Tab Bar、Page Control、Empty State、Prompt Chips、共享元素转场与网页 10 大区块）、组件选型否定判据(avoidWhen/doNot)、盒模型容量与光学/深色/弹簧动效、Fogg 转化与看板闭环、减法视觉熵预算、出海 i18n/a11y/AX 多模态排障底线，并内置多框架参考模板与静态审计脚本。用于任意前端页面设计、组件搭建、代码审查、原型还原，或供其他 Skill 共享获取前端专业知识。"
version: 2.0.0
tags: [jielv, frontend, design-system, ui-ux, cross-platform, terminology, components, ai-ui, a11y, i18n, web-engineering]
---

# Jielv（界律）· 全局通用前端专业知识与 UI/UX 设计系统底座

本 Skill 是面向所有 AI 编程助手（Agent、Claude Code、Cursor、Windsurf、Codex 等）以及**其他任意 Skill 共享调用**的通用前端专业知识底座，覆盖 Web 官网、移动 App、微信小程序、AI 助手、即时通讯、SaaS 与企业后台等全端场景。设计底层坚持**“结构不变量恒定，表面美学按业务模态生长”**：每个决策必须同时提升 **UX（用户体验）、DX（开发者体验）与 AX（智能体体验）**。

---

## 高阶元协议与产品表面模态路由 (Meta-Protocol & Surface Mode Router)

### 0. 先定模态与基因，再写一行代码（禁止跨模态污染）

每次启动界面生成或重构任务前，先对照 [`design-dna.manifest.json`](./design-dna.manifest.json) 判定当前表面属于哪一模态，**严格隔离表现力预算**：

| 表面模态 | 典型场景 | 表面美学与动效预算 | 严格禁令 |
| :--- | :--- | :--- | :--- |
| **Mode A · 作业台与后台型** | 列表、表单、审批、权限、财务、监控看板 | 纯平微边框 + 单强调色 + 字号 $\le 4$ 档 + 轻量过渡（$\le 120\text{ms}$） | 严禁卡片套卡片、装饰插画、异形容器、渐变卡片与阻塞式转场 |
| **Mode B · 转化与任务入口型** | 下单首页、配送/预约入口、SaaS 试用/定价页 | **Fogg 模型**：优惠与最快时效承诺前置在输入框上方 + 细分能力与微提示 + 压缩 Header | 严禁长导航栏与营销横幅把核心下单表单挤出首屏 |
| **Mode C · 内容消费与数字控制中心** | 读书/活动首页、车控/IoT 控制中心、榜单页 | 频次四层重力场 + 视觉主体突出 + 首页紧凑摘要（详情下沉二级页）+ 榜单 Top 1–3 横向省高 | 严禁全字段瀑布流平铺；顶部渐变须留足文字对比隔离高度 |
| **Mode D · AI 原生对话与助手工作台** | AI Copilot、智能助手、Agent 对话台 | 零空白冷启动（情感欢迎 + 独立结构化状态卡 + 输入框上方带图标 `Prompt Chips`）+ 流式防抖 | 严禁把结构化提醒/确认塞进纯文本气泡；严禁冷启动只有空白输入框 |
| **Mode E · 品牌叙事与强语义活动卡** | 官网首屏 Hero、活动专题、电子票券/凭证 | 允许大字叠压（配 Scrim $\ge 4.5:1$）、超近景边缘裁切、Halftone 网点、语义异形容器与焦点跳色（$\le 2$ 张） | **严禁渗入 Mode A 的数据表格与常规业务表单** |

### 1. 四步元执行纪律
1. **先定模态与物理环境，线框定重力**：判定 Mode A–E 与使用环境（办公高分屏 / 户外强光 / 首访低信任），确定首屏 1–4 区面积分配与高频入口位置后再写样式；既有页面改动按「路由 → 区块 → 元素 → 目标状态」精确寻址。
2. **参考图组件级拆解 $\rightarrow$ Token 契约先行**：若提供参考图或“高级感”等模糊形容词，先拆解为容器边角、版式比例、字体/`tabular-nums`、色值角色映射（`Theme DNA`）再编码；人类口语吐槽直接查 `feedbackCompiler` 编译为工程动作。
3. **减法降噪轮 (Subtraction Pass)**：初稿完成后执行一轮“只删不加”——删掉不增加信息量的底色、边框、副标题与装饰图标；首屏竞争焦点 $\le 2$、强调色面积 $\le 10\%$。
4. **双模态自检闭环**：代码静态校验之外，结合渲染截图“3 秒眯眼测试”与 DOM 盒模型/对比度/极值字符探针验收。

---

## 按需检索路由表 (Progressive Disclosure Router)

先判断当前前端任务命中的知识分支，**只读取对应手册**，不要一次吞下无关章节：

| 任务分支 / 触发信号 | 优先读取 | 解决什么问题 |
| --- | --- | --- |
| 判定产品模态 Mode A–E、物理环境档位、反推 Theme DNA 契约或把口语吐槽编译为改版指令 | [`design-dna.manifest.json`](./design-dna.manifest.json) | 防止跨模态污染、户外强光/低信任校准、把“AI 味/太乱/选字误发/被拽回”翻译成精确工程动作 |
| 口语界面描述映射为专业零件名；聊天、通讯录、信息流、AI 零件、浮层/分屏、移动端或小程序 | [`glossary.manifest.json`](./glossary.manifest.json) + [`references/08-cross-platform-ui-terminology.md`](./references/08-cross-platform-ui-terminology.md) | 消除 AX 指代歧义；落实 `Select`/`Dropdown`、`Action Sheet`/`Snackbar`/`Inline Alert`、`Split Pane`、中间省略、控制层玻璃与跨端拓扑词条 |
| 色彩、深色模式、微边框、控制层玻璃、盒模型、减法预算、因果转场与 Mode E 表现力 | [`references/01-design-tokens-and-foundations.md`](./references/01-design-tokens-and-foundations.md) | 不变量 vs 基因解耦、控制层玻璃降级、减法视觉熵预算、盒模型占位几何、因果错峰转场、弹簧/零回晃吸附 |
| 按钮、Switch/Checkbox/Radio/Select/Dropdown、经典图标隐喻、输入框容积与触控热区 | [`references/02-primitive-components.md`](./references/02-primitive-components.md) | Button 6 态、控件三分与 `Select vs Dropdown`、`2-4/5/10` 统一边界、Badge 与红点、图标安全盒与稳定隐喻、触控热区 |
| 弹窗、抽屉、底部面板、Action Sheet、Snackbar、Inline Alert、Tour、Lightbox 与两阶段确认 | [`references/03-overlays-dialog-drawer.md`](./references/03-overlays-dialog-drawer.md) | 模态≠阻断、浮层选型决策树、Bottom Sheet 三分屏、提交前可 `Esc` / 提交中锁死防重 |
| 数据表格、筛选栏、描述列表、批量浮条、导入流与五态/加载边界 | [`references/04-composite-components.md`](./references/04-composite-components.md) | 表格三向对齐与横滚隔离、五态全覆盖、`<1s`/`>10s` 加载与空态边界 |
| 业务页面骨架、Fogg 转化与跨媒介、看板口径、关系图跨端、AI 助手工作台与 Web 10 区块 | [`references/05-page-templates-and-archetypes.md`](./references/05-page-templates-and-archetypes.md) | 6 大业务原型 + Mode B/C/D 原型、指标口径与缺失处理、拓扑跨端降噪、跨页状态连续性与官网 10 区块 |
| 组件选型否定判据、高频反模式、动作安全、出海 i18n 与 RTL 镜像 | [`references/06-component-priority-and-anti-patterns.md`](./references/06-component-priority-and-anti-patterns.md) + [`components.manifest.json`](./components.manifest.json) | 7 大 `avoidWhen` 退出条件、传感器被动误触与户外高对比、短词膨胀与伪本地化压测、RTL 逻辑属性与 5 大 LTR 特例 |
| 语义 HTML、IME 防误发、流式阅读锚点、分屏遮罩、无障碍、安全与 AX 双模态排障 | [`references/09-frontend-engineering-essentials.md`](./references/09-frontend-engineering-essentials.md) | `<button>`/`<a>` 分离、IME 组合态、流式跟随/回看、分屏防吞指针、中间省略、局部寻址与 5 栏交接卡 |
| 交付前系统走查与验收 | [`references/07-design-system-audit-checklist.md`](./references/07-design-system-audit-checklist.md) | 48 项跨端视觉、盒模型、模态隔离、AI 输入/阅读/分屏、拓扑、口径、i18n、a11y 与工程硬门禁 |

---

## 标准执行工作流 (Standard Workflow)

接收到前端页面生成、修改或代码审查需求时，按需走通以下六步：

```text
[步骤 1: 模态判定与术语对齐] ──► 定 Mode A-E 与 Theme DNA 契约，对齐标准零件名 (design-dna + glossary + references/08)
        │
[步骤 2: 线框重力与骨架匹配] ──► 先画线框定高频优先级，选定页面骨架与跨页连续路径 (references/05 & 09)
        │
[步骤 3: 选型否定判据]       ──► 执行 7 大 avoidWhen 与浮层决策树：Modal vs Drawer vs Sheet vs Page (references/03 & 06)
        │
[步骤 4: 原子、盒模型与视觉] ──► 坚守 Button 6 态、图标安全盒与禁 Emoji、输入框算宽、光学/深色与动效预算 (references/01 & 02)
        │
[步骤 5: 工程、i18n 与安全]  ──► 落实语义 DOM、异步防重、滚动隔离、短词膨胀、RTL、WCAG 与 XSS 底线 (references/06 & 09)
        │
[步骤 6: 减法降噪与闭环验收] ──► 执行 Subtraction Pass，对照 48 项门禁、双模态渲染探针与审计脚本 (references/07 & 09)
```

---

## 全端通用底层硬红线 (Non-Negotiable Redlines)

1. **表面模态隔离、减法预算与光学精微**：
   - **页面默认平 + 减法降噪**：Mode A 常规卡片默认纯平、仅留 `0.5px` 微边框与单一强调色；执行减法轮去掉不增加信息量的底色/副标题，控制首屏竞争焦点 $\le 2$、字号 $\le 4$ 档；阴影仅留给真实浮层并守住顶部单光源四参数（`X=0, Y>0`, `Blur > Y`, `Spread ≤ 0`, 单层黑透明度 `≤ 20%`）。Mode E 的大字叠压、边缘裁切、Halftone 与语义异形卡严禁渗入 Mode A。
   - **盒模型占位几何与图标安全盒**：文本盒高以 `line-height` 计算；输入框宽度由最大预期字符数推导；图标置于三档安全盒（`40–80px` / `24–36px` / `12–24px`）并**严禁使用系统彩色 Emoji 充当功能图标**；渐变背景过渡区须留足文字对比安全高度。
   - **同心/连续曲率圆角与光学居中**：满足 $R_{outer} = R_{inner} + Padding$，支持 `corner-shape: squircle` / `.continuous`；播放三角右移约 $w/6$、圆/方同列圆形视觉过冲、按钮文字用 `text-box: trim-both cap alphabetic` 裁切余白、弹窗锚定视口 38.2% 黄金分割位；深色模式四铁律（深灰非纯黑、越靠前越亮、暗版语义色 $\ge 4.5:1$、白底图压暗）。

2. **交互语义、状态严肃性与因果动效**：
   - **主操作唯一与中立审批**：单个独立操作区最多 1 个 Primary 主按钮；“通过 / 驳回”等责任二选一采用同等次级样式。
   - **Button 6 态与选择控件三分**：按钮覆盖含 **Loading（转圈+锁点击防重）** 与 **Focus-visible（严禁裸删 `outline`）** 在内的 6 态；拨即生效用 `Switch`（禁入保存表单、禁用问句），随表提交或多选用 `Checkbox`（绑定 `<label>`、支持 `indeterminate`），互斥项用 `Radio`（必设默认项）。
   - **Badge 80% 浅底深字与五态边界**：Badge 严禁彩虹乱配色且必带业务文案；数据区块覆盖五态——`< 1s` 不闪 loading、局部小模块用 Spinner、整页固定结构用骨架屏、`> 10s` 展示可观测进度或实际处理阶段，并提供取消出口、空状态严禁留白。
   - **弹簧物理与因果转场编排**：手势拖拽与浮层优先弹簧物理（默认 `dampingRatio = 1`、传递初速度、边界回弹）；非高频切页详情下钻优先共享元素转场 + `40–60ms` 错峰（总序列 $\le 300\text{ms}$）+ 收尾 `tabular-nums` 数字滚动/路径描边，返回恢复现场并适配 `prefers-reduced-motion`。

3. **浮层防丢失与破坏性阻力**：
   - **模态 ≠ 阻断**：查看详情与轻编辑优先侧边抽屉 (`Drawer`) 或同页展开，保留上下文；移动端 Bottom Sheet 遵循 30%/60%/80% 三分屏法则。
   - **防手滑与两阶段高危阻力**：含录入表单或高危确认的弹层必须 `maskClosable={false}`；`ConfirmDialog` 危险主按钮禁默认聚焦且提交前保留 `Esc` 安全取消，提交进行中锁死连击与退出；可逆操作优先 `Snackbar` 撤销，`Inline Alert` 持续至改对，`Action Sheet` 底行独立取消。
   - **选值 vs 命令分离**：`2–4` 项互斥平铺 `Radio`，`>= 5` 项用带框 `Select`（`> 10` 项带搜索，生日直输），行内即时命令集合用无框 `Dropdown`，严禁混穿外观。

4. **信息架构、跨端高频零件与平台红线**：
   - **频次重力场、Fogg 转化与 AI 原生工作台**：工具/控端首页按频次分四层并把详情下沉二级页；内容/榜单页独立搜索栏、去冗余底色、Top 1–3 横向紧凑排布；下单转化页按 Fogg 模型把优惠与最快时效承诺前置输入框上方；AI 工作台实现零空白冷启动、结构化状态卡与对话气泡分离及输入框上方带图标 `Prompt Chips`。
   - **跨端高频零件红线**：`Typing Indicator` 空闲完全隐藏；`Context Menu` 无独占入口；`Section Index` 列表行尾禁放小箭头；小程序顶栏预留 `Capsule Button` 占位；区分 `Tabs` 与常驻 `Tab Bar`；`Page Control` 超约 10 点改数字页码；`Pull to Refresh` 仅作辅助入口；移动端触控热区遵循“视觉小、热区大”（$\ge 40\times 40\text{px}$ / 底线 $\ge 28\text{px}$）、合并同目的地热区消除死区、边缘留约 `20dp/px` 手势缓冲；Web 落地页对齐 10 大区块与语义地标，看板支持联动、面包屑下钻、更新时间与口径说明。

5. **出海国际化、无障碍、前端工程与 AX 双模态排障**：
   - **短词膨胀与音标防削顶**：按钮严禁写死固定像素宽；多语言行高 $\ge 1.5$ 且慎用单行 `overflow: hidden`；RTL 用 CSS 逻辑属性，进度条/音量/电话/代码/纯数字强制保持 LTR；数值启用 `tabular-nums`、标题启用 `text-wrap: balance`。
   - **工程、AI 交互与安全底线**：动作 `<button>` 与跳转 `<a>` 分离，表单非提交按钮显式 `type="button"`；防 `overflow` 裁阴影与破坏 `sticky`，排查层叠上下文与 Flex `min-w-0`；异步防重与竞态丢弃，避免 CLS 抖动；IME 组合态禁误发、流式输出区分跟随最新与阅读历史、分屏拖动加指针命中遮罩与 `Esc` 复位、附件中间省略保留扩展名；严禁未清洗 XSS 与前端硬编码密钥；外链带 `rel="noopener noreferrer"`。
   - **AX 防退化与双模态探针**：先线框与 Token 契约再编码，局部改版按「路由 → 区块 → 元素 → 目标状态」寻址；3 轮不对味并行出 3 版；超 5 轮未果新开会话只带 5 栏交接卡，以 DevTools 实测坐标、计算样式、截图“3 秒眯眼测试”与极值内容压测替代模糊形容词。

---

## 深度参考规范库导航 (References Index)

- **基石、模态边界与动效法则**：[01-design-tokens-and-foundations.md](./references/01-design-tokens-and-foundations.md)
  - 色彩语义四层分级、不变量 vs Theme DNA 解耦、控制层玻璃材质边界与降级、减法视觉熵预算、盒模型占位几何律、深色模式四铁律、0.5px 微边框、同心/连续曲率圆角与光学居中、浮层阴影四参数、弹簧物理/零回晃吸附与因果转场编排、Mode E 品牌表现力边界。
- **基础原子组件、安全盒与触控工学**：[02-primitive-components.md](./references/02-primitive-components.md)
  - Button 五层视觉阶梯与 6 态规范、Badge 映射与点进即消红点、Switch/Checkbox/Radio/`Select vs Dropdown`（2–4/5/10 统一边界与生日直输）、输入框字数算宽、图标三档 Safe Box/禁 Emoji/约定隐喻稳定性、移动端触控热区/防死区/手势缓冲与触觉反馈。
- **浮层与反馈系统**：[03-overlays-dialog-drawer.md](./references/03-overlays-dialog-drawer.md)
  - 模态与阻断解耦、Modal vs Drawer vs Popconfirm vs Bottom Sheet vs Action Sheet vs Snackbar vs Inline Alert vs Tour/Lightbox 选型决策、尺寸规范与两阶段高危阻力。
- **复合组件与数据结构**：[04-composite-components.md](./references/04-composite-components.md)
  - DataGrid 列对齐与横滚隔离、FilterPanel 三态、DescriptionGrid 四层区隔、BulkActionBar、导入状态机与五态覆盖法。
- **页面模板、转化与 AI 原生原型**：[05-page-templates-and-archetypes.md](./references/05-page-templates-and-archetypes.md)
  - 6 大业务页面原型 + Mode B（Fogg 转化与跨媒介一致性）/ Mode C（频次控端与榜单内容页）/ Mode D（AI 助手工作台）、看板指标口径与关系图跨端降噪、跨页面状态连续性、跨端断点、Web/SaaS 10 大标准区块。
- **否定判据、反模式、实地校准与出海 i18n**：[06-component-priority-and-anti-patterns.md](./references/06-component-priority-and-anti-patterns.md)
  - 7 大 `avoidWhen` 否定判据、高频反模式红线（含跨端零件、Select/Dropdown 混穿、玻璃渗入内容层、户外强光实地可读性、动作传感器防误触与角落跳过陷阱）与出海 i18n/伪本地化/RTL 规约。
- **交付前自查硬清单**：[07-design-system-audit-checklist.md](./references/07-design-system-audit-checklist.md)
  - 48 项跨端视觉、盒模型、模态隔离、AI 输入/阅读/分屏、关系拓扑、指标口径、Fogg/AI UI、动效、i18n、无障碍与前端工程交付硬门禁。
- **跨端界面零件词典与平台红线**：[08-cross-platform-ui-terminology.md](./references/08-cross-platform-ui-terminology.md)
  - 输入状态提示、上下文菜单、字母索引条、小程序胶囊按钮、信息流/移动端高频零件、`Select vs Dropdown`、`Action Sheet`/`Snackbar`/`Inline Alert`/`Tour`/`Lightbox`、`Split Pane`/中间省略/控制层玻璃/跨端拓扑、AI 原生与内容消费零件、Web 10 大区块与持续扩展词条规范（配套 [`glossary.manifest.json`](./glossary.manifest.json)）。
- **通用前端工程、无障碍、安全与 AX 排障**：[09-frontend-engineering-essentials.md](./references/09-frontend-engineering-essentials.md)
  - 语义 DOM、CSS 溢出/`sticky`/层叠上下文/`min-w-0` 避坑、异步防重与竞态、IME 防误发、流式智能跟随与分屏遮罩、附件中间省略、Core Web Vitals 防 CLS、WCAG 2.1 AA、前端安全红线、AX 多模态输入协议、局部寻址与 5 栏交接卡。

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
