# 01 设计系统基石：Tokens、盒模型与基础规范 (Tokens, Box Model & Foundations)

本规范定义全端界面最底层的视觉物理法则与语义 Token。上层组件与页面需区分**结构不变量（Invariants）**与**表面模态基因（Theme DNA，见 [`../design-dna.manifest.json`](../design-dna.manifest.json)）**：底层几何、对比度与盒模型秩序全端恒定，表层表现力按 Mode A–E 受控释放。

## 顶层极简主义、三效协同与基因解耦 (UX × DX × AX)

1. **The Linear / Apple Notes Standard**：像 Linear 官网或 Apple Notes 一样纯粹克制——**简单目的、简单架构、简单设计、简单实现**。
2. **结构不变量 vs 品牌基因解耦 (Invariants vs Theme DNA)**：防止“所有界面都长得像同一种 AI 模板”的关键，是把**底层秩序不变量**（频次重力、盒模型容积、五态覆盖、触控热区、对比度、工程防呆）与**表层美学基因**（Mode A 纯平作业台 / Mode B 转化入口 / Mode C 内容控端 / Mode D AI 助手 / Mode E 品牌叙事）彻底分离。
3. **空间即解释 (Layout as Explanation)**：删除标语、辅助文本和次要标签，避免不必要的辅助说明。让布局、信息密度与视觉层级自身发挥解释作用——**如果一个页面必须靠辅助文案才能看懂，不要加字，去修复布局**。
4. **UX × DX × AX 三效协同铁律**：每个架构或视觉决定都必须同时提升：
   - **UX（用户体验）**：低认知负荷、高扫描效率、零误操作；
   - **DX（开发者体验）**：组件语义唯一、4px 栅格可预测、无散落硬编码；
   - **AX（智能体体验 / Agent Experience）**：外置确定性变量契约（Design Token + `design-dna.manifest.json` + `components.manifest.json`）与脚本门禁，让 AI 协作时不靠死记硬背、不漂移、直接拼装即正确。

---

## 一、色彩变量体系 (Color System)

B 端产品追求**长时间工作的低视觉疲劳、极高的信息扫描效率、精准的业务状态识别**。

### 1. 颜色分层架构

| 层次 | 变量前缀 | 说明与用法 |
| --- | --- | --- |
| **基础色盘 (Palette)** | `--color-blue-500` 等 | 物理色值阶梯（100-900），包含冷暖灰度与彩阶。业务代码**禁止直接使用**。 |
| **语义 Token (Semantic)** | `--color-brand-primary` 等 | 将色彩赋予功能职责。业务代码**必须使用**此层。 |
| **组件级 Token (Component)** | `--btn-primary-bg` 等 | 组件内部定制重写时使用，默认引用语义 Token。 |

### 2. 中性色微倾向法则 (Tinted Neutrals)

纯黑灰（`#000000` / `#808080`）在现代界面中显得沉闷死板。**中性色灰阶必须带微弱的主题色倾向**：
- 偏科技蓝品牌：中性色混合 2%–4% 的冷蓝（如 `slate` 或 `zinc` 偏蓝倾向），使文字、背景与主色浑然一体。
- 偏温暖/活力品牌：中性色混合极微弱的暖灰（如 `stone`）。

### 3. 核心语义 Token 清单

```css
:root {
  /* 页面与表面底色 */
  --color-bg-canvas: #f8fafc;       /* 整个 App 页面底色 */
  --color-bg-surface: #ffffff;      /* 卡片、表格、面板等内容承载面 */
  --color-bg-subtle: #f1f5f9;       /* 浅灰底，用于斑马纹、标签背景、输入框悬浮 */
  --color-bg-muted: #e2e8f0;        /* 禁用态背景、次级分割区底色 */

  /* 文字层级（保证对比度 WCAG AA 级以上） */
  --color-text-primary: #0f172a;    /* 主要标题、正文、强强调（Slate 900） */
  --color-text-secondary: #475569;  /* 次要信息、表头、属性标签、说明文案（Slate 600） */
  --color-text-tertiary: #94a3b8;   /* 占位符、图标辅助、不可用提示（Slate 400） */
  --color-text-disabled: #cbd5e1;   /* 禁用文字（Slate 300） */

  /* 边框体系 */
  --color-border-subtle: rgba(226, 232, 240, 0.8); /* 0.5px 精细微边框 */
  --color-border-default: #e2e8f0;                 /* 标准容器外框、输入框默认框 */
  --color-border-hover: #94a3b8;                   /* 悬浮交互态边框 */
  --color-border-focus: #3b82f6;                   /* 聚焦外光圈/主边框 */

  /* 品牌主色 */
  --color-brand-primary: #2563eb;   /* 主行动点、选中高亮、主按键 */
  --color-brand-hover: #1d4ed8;     /* 悬浮加深态 */
  --color-brand-active: #1e40af;    /* 按下激活态 */
  --color-brand-subtle: #eff6ff;    /* 品牌浅底（浅底深字 Badge、选中行背景） */

  /* 状态与语义色（四态） */
  --color-status-success: #16a34a;  /* 成功、正常、已完成、健康 */
  --color-status-success-bg: #f0fdf4;
  --color-status-warning: #ea580c;  /* 预警、待办、审核中、部分异常 */
  --color-status-warning-bg: #fff7ed;
  --color-status-danger: #dc2626;   /* 危险、阻断、错误、严重故障、扣款 */
  --color-status-danger-bg: #fef2f2;
  --color-status-info: #0284c7;     /* 运行中、常规提示、中性系统通知 */
  --color-status-info-bg: #f0f9ff;
}
```

### 4. 深色模式四铁律 (Dark Mode ≠ 简单反色 · EP28)

依据 Apple HIG Dark Mode、Material Design Dark Theme 与 WCAG 2.1，深色模式严禁“黑白简单对调”（纯黑底 + 纯白字），否则卡片与背景糊成一片、写死的深色图标在黑底上消失、白底图片像灯泡一样刺眼。必须严格落实以下四处改造：

1. **背景用深灰，不用纯黑（`#000000`）**：深灰底能让投影仍隐约可见，同时降低高对比浅色文字在纯黑底上带来的眩光与视觉疲劳。
2. **层级靠“越靠前越亮”拉开（Elevation by Luminance）**：浅色模式靠阴影分前后，深色底上阴影几乎隐身，必须靠表面明度递增区分层次——**页面底层背景最暗 $\rightarrow$ 卡片表面亮一档 $\rightarrow$ 弹出的 Popover / Modal / Half-Sheet / Drawer 再亮一档**。iOS 等原生体系准备了基底（Base）与抬升（Elevated）两套系统背景色，半屏面板弹出时自动切至更亮的抬升色阶。
3. **每个语义色与自定义色单独配深色版**：禁止写死浅色字色或图标色；红/绿/蓝等语义色须分别定义亮版与暗版，正文与背景对比度严守 **$\ge 4.5:1$**（小字与高标准场景争取 **$7:1$**，大字 $\ge 3:1$）。
4. **白底图片适度压暗**：直接放进深色页面的白底图（如商品图、架构白底图）会显得发光扎眼，须通过 `filter: brightness(0.85~0.92)` 或提供暗色适配素材适度压暗。

```css
/* 深色模式表面明度递增示范（越靠前越亮） */
.dark {
  --color-bg-canvas: #0f1419;       /* 最暗：页面基底（深灰非纯黑） */
  --color-bg-surface: #182028;      /* 亮一档：卡片与主容器 */
  --color-bg-elevated: #222c37;     /* 再亮一档：Dropdown / Popover / Modal / Drawer */
}
.dark img.light-bg-media {
  filter: brightness(0.88);         /* 防止白底图片在暗色界面发光刺眼 */
}
```

---

## 二、0.5px 精细微边框规范 (0.5px Micro-Borders)

### 1. 核心设计原则
- **拒绝粗黑边框**：B 端系统最容易被浓重的 `1px solid #ccc` 搞得像上世纪表格。现代高级感的核心是**轻盈、通透、边界分明却不抢视觉重心**。
- **高 DPI 适配**：Retina 屏与 2K/4K 屏幕下，支持真正渲染 0.5px 的分割线与微边框。

### 2. 标准工程实现配方

```css
/* 配方 A：Tailwind / CSS 标准半透明微边框（首选） */
.border-subtle {
  border: 1px solid rgba(226, 232, 240, 0.7); /* 视觉效果等价于高清屏下的细腻边线 */
}

/* 配方 B：Retina 级物理 0.5px 分割线（用于卡片组、列表横线） */
.hairline-b {
  position: relative;
}
.hairline-b::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  right: 0;
  height: 1px;
  background-color: var(--color-border-subtle);
  transform: scaleY(0.5);
  transform-origin: 0 100%;
}
```

---

## 三、光学对齐与同心圆角 (Optical Alignment & Concentric Radius)

### 1. 同心圆角几何法则 (Concentric Radius Formula)

外层圆角与内层元素圆角如果相同，会出现内角显得“太尖”或留白不匀的视觉挤压缺陷。**必须严格执行同心圆角法则**：

$$R_{outer} = R_{inner} + Padding$$

例如：
- 外层容器内边距 `p-4`（16px），内部按钮圆角为 `r-md`（6px）时：
  $$R_{outer} = 6\text{px} + 16\text{px} = 22\text{px} \approx 20\text{px} \text{ 或 } 24\text{px}$$
- 卡片（`rounded-xl` 即 12px），卡片内边距 `12px`，内部嵌卡圆角应为 $12 - 12 = 0$（平直）或保留微圆角（4px）。

### 2. 全局圆角变量与连续曲率圆角 (Radius Tokens & Continuous Curvature / Squircle)

所有圆角必须通过全局 CSS 变量（Design Token）统一管理，严禁组件内散落手写 `rounded-[14px]` 等魔术数值。

- **为什么普通圆角偏硬**：标准 `border-radius` 让曲率为 `0` 的直线直接拼接最大曲率的 1/4 圆弧，接口处曲率突变（类似入弯猛打死方向盘），大卡片或图标视觉偏生硬；**连续曲率圆角（Continuous Corners / Squircle）** 让曲率从直线平滑渐入弯心再渐出。
- **跨平台渐进增强方案**：
  - **Web CSS**：对卡片、头像框、核心容器可渐进增强使用 `corner-shape: squircle`（现代 Chrome 已支持，Safari 测试中；不支持的浏览器自动安全退回标准 `border-radius`，页面不破坏）；
  - **视觉偏方半径补偿**：同等数值下连续曲率圆角看起来比普通圆角略方，启用 `squircle` 时可将圆角数值适度放大一档以保持视觉圆润度；
  - **Apple 原生 & 设计稿**：iOS / macOS 直接开启官方连续曲率选项（如 SwiftUI `RoundedRectangle(cornerRadius:, style: .continuous)`），Figma 通过圆角平滑（Corner Smoothing）滑块拉高平滑度。

```css
:root {
  --radius-none: 0px;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-full: 9999px;
}
```

| Token | 数值 | 适用场景 |
| --- | --- | --- |
| `radius-none` | 0px | 紧贴屏幕的边栏、大屏全屏模块、折叠连体按钮中段 |
| `radius-xs` | 2px | 微型徽标、极小数值指示器 |
| `radius-sm` | 4px | 默认输入框（Input）、下拉框（Select）、表格内部紧凑按钮、代码块 |
| `radius-md` | 6px | 标准按钮（Button）、Toast 通知、气泡卡片（Popover） |
| `radius-lg` | 8px | 模态弹窗（Dialog/Modal）、抽屉（Drawer）内部模块、下拉浮层菜单 |
| `radius-xl` | 12px | 业务内容卡片（Card）、工作台 KPI 指标卡 |
| `radius-2xl` | 16px | 顶层悬浮面板、独立弹窗主容器 |
| `radius-full` | 9999px | 头像（Avatar）、胶囊状态标签（Badge）、开关滑块（Switch） |

### 3. 光学视觉重心法则 (Optical Center vs Mathematical Center · EP27)
- **拒绝机械盒模型居中**：CSS `flex` 居中只计算元素外接矩形的几何中心（$w/2$），不感知图形内部视觉分量的平衡点。以下 3 处必须做光学修正，且最终须缩至实际显示字号下肉眼复核：
  1. **非对称图标按重心居中（如播放三角）**：向右的三角形左边是整条竖边、右边只是一个尖，重心在离竖边 $w/3$ 处，比外框中心 $w/2$ 偏左 $w/6$。直接复用成熟图标库（如 Google Material `play_circle_filled` 与 Lucide `circle-play` 在 24px 网格中，宽 6px 的三角均已向尖端右移 1px 使重心对准圆心）；若是自绘 SVG 或 CSS 三角，必须向尖端方向手动偏移约 $w/6$。
  2. **圆/方同列时的视觉过冲（Overshoot）**：同等外框尺寸下正方形视觉面积大于圆形，同排混排或图标网格中圆形必须画得略大（如 Material 24px 图标网格方形为 18px、圆形直径为 20px；字形设计中圆形字母 O 比 H 顶底各过冲 1%–3%）。
  3. **按钮文字上下居中裁切行高余白（`text-box`）**：即便按钮 `padding-top === padding-bottom`，字体上下自带的半行距空白（每款字体不同）仍会让文字视觉偏离中线。在现代渲染引擎（Chrome 133+ / Safari 18.2+）中可使用 `text-box: trim-both cap alphabetic;` 裁掉字体上下余白后再居中。
- **弹窗垂直对齐**：模态弹窗（Modal）严禁放在屏幕正中垂直 50% 处（会产生“下坠”错觉），必须上浮，垂直位置固定在视口高度的 **38.2% 黄金分割位** 或 `margin-top: max(80px, 15vh)`。

### 4. 盒模型背景框与背景过渡安全区 (Bounding Box & Bleed Rules)
AI 布局微偏往往源于把“肉眼可见的笔画边缘”当成“排版占位外框（Bounding Box）”。所有页面几何计算必须遵守四条盒模型律：
1. **文本占位盒高度由 `line-height` 决定**：计算垂直对齐与块间距时，文本块外框高度等于 `line-height` 而非 `font-size`（例如 `14px` 字号配 `24px` 行高，其实际占位盒高为 `24px`）。
2. **无边框组件仍以隐式矩形外框对齐**：即使卡片或图文模块没有背景底色与描边，排版引擎依然按“内部元素 + 四周内边距”构成的组件矩形外框排列队列与计算间距；文字换行增高时，整体外框同步顺延。
3. **单行输入框容量驱动宽度**：输入框宽度必须按最大预期字符数推导（`min-width >= maxChars × fontSize + paddingX`），详见 [02 §三.3](./02-primitive-components.md#三输入与选择控件二选一否定判据-inputs--selectors)。
4. **顶部渐变与底纹安全隔离高度 (Bleed Clearance)**：头部使用弥散渐变或氛围背景图时，必须拉高背景容器高度并保持过渡柔和，确保顶栏标题与搜索栏文字完全落在对比度稳定区域（$\ge 4.5:1$），绝不压在模糊色界边缘。

---

## 四、阴影、层级与防裁切余量规范 (Shadows & Overflow Clearance)

### 1. 现代柔和弥散投影配方与四参数铁律 (Layered Soft Shadows · EP29)

常规静态卡片默认纯平（见第七节），仅真实浮层与抬升组件才使用投影；凡使用投影，必须严守四参数与分层规范，杜绝“四周一圈高透明度黑边”的脏手印效果：

1. **偏移（Offset）与单光源统一**：横向 `X = 0`、纵向 `Y > 0`（只向下投）；**全页只当存在一个顶部光源**，所有浮层阴影方向一致，严禁此卡向下、彼卡向右或 `0 0 20px` 四周发黑。
2. **模糊（Blur）大于偏移**：柔和投影须满足 `Blur > Y`（如 Tailwind `shadow-md` 为 `Y=4px, Blur=6px`）；层级抬升越高，`Y` 与 `Blur` 按比例同步增大。
3. **扩散（Spread）不向外撑**：默认 `0` 或使用**负值收紧**（如 Tailwind 第二层用 `-1px / -2px / -4px`；Material 规范最多也只扩 `2px`），避免把阴影向外撑成一圈灰边。
4. **低不透明度或背景色降明度**：严禁纯黑 50% 等高浓度黑影；纯黑叠层每层不透明度控制在 **$\le 20\%$**（Tailwind 每层 10%、Material 三层约 12%–20%）；彩色或带色调底面上优先取背景色同色相降低亮度作为阴影色（Tinted Shadow）。
5. **近清晰远柔和的分层叠加**：浮层推荐 **2 层（Tailwind）或 3 层（Material，如 Elevation 8 叠 20% / 14% / 12%）叠加**——近层小而清晰贴底锚定，远层大而柔和扩散；四参数调对时单层也可保持干净，避免 5+ 层叠加带来过高渲染开销。

```css
:root {
  /* 0 级：无阴影（常规静态卡片、内嵌模块默认态） */
  --shadow-none: 0 0 #0000;

  /* 1 级：低位微浮（特殊交互卡片抬升、表格冻结列切分） */
  --shadow-card: 0 1px 3px 0 rgba(15, 23, 42, 0.06), 0 1px 2px -1px rgba(15, 23, 42, 0.06);

  /* 2 级：中位交互浮起（Dropdown 下拉菜单、Popover 气泡卡片） */
  --shadow-popover: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.06);

  /* 3 级：高位悬浮层（Drawer 抽屉、Modal 模态弹窗、BulkActionBar 批量浮条） */
  --shadow-dialog: 0 20px 25px -5px rgba(15, 23, 42, 0.10), 0 8px 10px -6px rgba(15, 23, 42, 0.06);
}
```

### 2. 阴影被裁切的硬门禁 (Shadow Overflow Rule)

> **致命高频 Bug**：带阴影的卡片或浮层被父级 `overflow: hidden`、`overflow: auto` 或 `clip-path` 裁切成半截。

**铁律**：
- 阴影所在元素距离任意具有裁切属性（`overflow != visible`）的祖先容器边缘，其间距必须满足：
  $$\text{Margin/Padding} \ge \text{OffsetY} + \text{Blur} + \text{Spread}$$
- 当容器无法提供足够余量时，**严禁在内层挂深投影**；应将投影移至外层无裁切容器，或将内层降级为纯 `0.5px` 微边框描边区分层级。

---

## 五、间距与空间网格系统 (Spacing & Grid)

全站间距**严格以 4px 的倍数（4px 网格）作为唯一步进标准**，严禁使用 `10px`、`14px`、`18px`、`22px` 等非 4 倍数随机值；根据逻辑嵌套关系（外部隔离 > 内部凝聚）分配元素间距，元素嵌套时在必要场景下保持**上下左右内边距一致（Symmetric Padding）**，确保视觉框线平衡呼吸：

| 间距 Token | 数值 | 语义用法 |
| --- | --- | --- |
| `space-1` | 4px | 图标与文字间隙、内联标签小间距 |
| `space-2` | 8px | 紧凑表单行距、按钮内图标与文本间距、列表项内部元素空隙 |
| `space-3` | 12px | 表单项之间间距、卡片紧凑内边距（Compact Card Padding） |
| `space-4` | 16px | 标准容器内边距（Default Padding）、按钮两端留白、列表列间距 |
| `space-6` | 24px | 卡片与卡片之间间隙、区块（Section）纵向隔离、模态弹窗内边距 |
| `space-8` | 32px | 页面大模块（Section）分隔、空状态（Empty）留白 |
| `space-12` | 48px | 页面级主内容区与导航的大留白 |

---

## 六、排版与字阶 (Typography Hierarchy)

### 1. 字阶标准

| 级别 | 字号 / 行高 | 字重 (Font Weight) | 用途 |
| --- | --- | --- | --- |
| **Page Title** | 20px / 28px | 600 (Semibold) | 页面级一级主标题（PageHeader） |
| **Section Title** | 16px / 24px | 600 (Semibold) | 卡片大标题、模块分类标题、弹窗/抽屉主标题 |
| **Content Body** | 14px / 20px | 400 (Regular) | B 端核心正文、表格单元格数据、表单输入值、常规描述 |
| **Content Bold** | 14px / 20px | 500 (Medium) | 表格列头、关键字段名、高亮数值、主按钮文字 |
| **Caption / Help** | 12px / 16px | 400 (Regular) | 表单下方校验提示、次要辅助说明、时间戳、状态标签文案 |

### 2. 移除不必要 UX 文案与折叠披露 (Zero Fluff & Progressive Disclosure)
- **明确页面定位，只留核心**：先明确当前页面唯一核心定位，页面仅保留主标题与关键键值对（Key-Value）信息。**删除标语、占位式副标题与冗余辅助标签**（如标题是“用户列表”，禁止下面挂灰字“这里展示了所有用户”）。如果一个页面需要解释文字才能让人看懂，直接修复布局结构。
- **书面表达规范**：说明性文本必须符合克制、准确、中立的书面表达规范，**严禁使用营销话术或轻浮口语**（如“快来体验！”、“秒速搞定！”）；输入框占位符仅留必要格式提示。
- **按频次折叠，禁止常驻干扰**：低频业务规则与详细解释不得常驻铺满画面，根据用户可能的使用频率，统一采用 **`Tooltip`（悬停提示）**、**内联可关闭 `Alert`** 或折叠面板方式收纳。

### 3. 排版高阶工程微细节 (Craftsmanship Details)

1. **暗色模式视网膜欺骗术 (Dark Mode Weight Compensation)**：
   - 人眼对“黑底白字”存在天然的光晕扩散错觉（Irradiation Phenomenon），导致深色背景下的字重看起来比浅色模式粗约 10%–15%，极易造成视觉发胖与刺眼疲劳；
   - **大厂规约**：切换为暗色模式（Dark Mode）时，代码层自动将全局主要字重**偷偷下调一档**（例如将 `font-medium (500)` 降为 `font-normal (400)`，`font-semibold (600)` 降为 `font-medium (500)`）。为了让人眼看起来一样粗，故意让代码参数不一样。
2. **等宽数字强制锁死 (Tabular Numerals 防抖)**：
   - B 端监控指标、KPI 看板、数据表格数值列、倒计时与金额统计，**必须全量启用等宽数字**：
     ```css
     .tabular-numbers {
       font-variant-numeric: tabular-nums;
     }
     ```
     在 Tailwind 中直接添加 `tabular-nums`。保证数字 0–9 拥有完全相等的排版物理宽度，彻底消灭数值动态递增、流式推送或筛选刷新时的左右横向乱抖。
3. **排版防孤字成行 (Text Wrap Balancing)**：
   - 页面主标题、卡片标题、表单引导文案统一启用 `text-wrap: balance` 或 `text-wrap: pretty`：
     ```css
     h1, h2, h3, .card-title {
       text-wrap: balance;
     }
     ```
     排版引擎自动平摊各行字数，绝不允许最后一行的末尾孤零零地掉下单字。
4. **行内图标 1/8 字高光学居中 (Inline Icon Optical Baseline)**：
   - 正文与按钮行内嵌图标（如 Lucide / Phosphor 图标）与相邻文字混合排版时，由于字体基线与图标盒模型的差异，图标重心往往偏上；
   - 统一对行内图标施加 `translate-y-[0.125em]` 或 `vertical-align: -0.125em`（即下移 1/8 个字高），使图标视觉质心与文字 x-height 精准咬合。

---

## 七、去 AI 味四大纯粹性铁律 (Anti-AI Taste & Tw93 Craftsmanship)

源自真实生产环境高频踩坑反思（EP20）：AI 自动生成的界面最容易陷入“五颜六色、卡片套卡片、大阴影发光”的廉价模板感，必须严格执行以下四大约束：

### 1. 页面默认平、去发光与去无意义毛玻璃 (Zero Shadow, Glow & Glassmorphism Fluff)
- **页面不平是最大的 AI 味**：AI 最喜欢给每一个卡片挂 `shadow-lg`、给按钮加外发光（Glow）、顶部堆装饰性毛玻璃（Glassmorphism），还在卡片里再套一层卡片，导致页面廉价漂浮。
- **规约**：去掉按钮发光、去掉无功能意义的毛玻璃、拆掉卡片套卡片；页面所有常规卡片、表格容器、表单区域**一律默认纯平**，仅使用 `0.5px` 或 `1px` 微边框（`border border-border/40`）或微对比明度阶（相邻层亮度差约 `1%–3%`）切分层级；输入框聚焦可用柔和双环阴影整体加深咬合，替代刺眼高饱和外框；视线从外向内穿过框线尽量 `<= 1` 层，框内辅助按钮默认无边框仅 Hover 显底色，选中描边采用内缩（`inset` / `ring-inset`）防止撑大相邻格尺寸。
- **控制层透明/液态玻璃的唯一合法边界（Control Layer Only）**：玻璃或半透明折射材质**仅允许用于必须与下方滚动内容分层的上层交互控制区**（如浮动胶囊底栏、悬浮工具条、浮层、开关/滑块按住拖动的瞬态状态），**严禁铺在底层内容卡片、列表项或图文流上**；跨明暗及复杂图片背景滑动时须动态适配底色保持图标与选中态清晰，系统开启“降低透明度”（`prefers-reduced-transparency`）或效果不可用时安全回落为高对比实体表面；底栏随滚动收缩为紧凑胶囊时仍须保留可达导航入口。
- **阴影的唯一合法归宿**：**重阴影只留给离屏真实浮层**（如打开的下拉菜单 Dropdown、气泡卡片 Popover、弹出对话框 Modal、侧边抽屉 Drawer），满页重影反而让真正浮在上面的层不再显眼。

### 2. 全页仅一个强调色 (Single Accent Rule)
- 严禁在同一屏内同时出现蓝主按钮、紫渐变标题、黄色卡片底纹与红绿混杂的标签；
- **一个界面只允许一个强调色**：用于唯一的主行动按钮（Primary Action），其余所有次要操作、标签、图标一律收敛为暖中性灰（Zinc/Stone）；只有在触发危险警告或成功终态时才允许出现少量的 Semantic 红/绿。

### 3. 灰用暖灰与字号 $\le 4$ 档
- **灰用暖灰**：严禁使用冷青灰（看起来像系统未响应死机）或纯黑底白字；优先采用带微温的暖灰阶（如 Zinc / Stone），呈现如纸张般的呼吸温润感；
- **字号严格 $\le 4$ 档**：坚决消灭只相差 1–2px 的杂乱层级。全页严格限定 4 档：**大数字 (24/28px) $\rightarrow$ 模块标题 (16px) $\rightarrow$ 正文与表格 (14px) $\rightarrow$ 辅助说明与标签 (12px)**。

### 4. 标题纯粹性、字体样式克制与数字格式化
- **杜绝无意义悬顶小标签 (No Eyebrow)**：严禁在标题上方加一行无意义的大写灰小字（如 `DASHBOARD`、`ANALYTICS`）；靠排版层级直接说话；
- **杜绝标题内单词突兀着色**：严禁在标题中挑选一个单词刻意标蓝或倾斜（典型 AI 模板套路）；
- **字体样式克制（满页强调 = 处处无强调）**：小标题禁用全大写英文（ALL-CAPS）；普通说明正文禁用斜体（Italic）；**等宽字体（`font-mono`）只留给数字指标、倒计时与代码片段**，严禁滥用于普通标签或正文；
- **数字必须带格式与物理单位**：所有金额、指标必须带千分位（如 `1,280,000.00`）并紧随单位（如“元”、“QPS”），严禁裸露无格式数字；
- **三轮审美失灵并行重置**：对同一张页面来回微调 3 轮仍觉不对味时，严禁在原对话里继续小修小补，让 AI 一次给出 **3 个结构迥异的方案**并排对比，选出最顺眼的一版再细化（详见 [09-frontend-engineering-essentials.md §7](./09-frontend-engineering-essentials.md#7-ai-协作防上下文退化与精确排障协议-ax-context-hygiene--ui-debugging-protocol)）。

### 5. 减法降噪轮与视觉熵预算 (Subtraction Pass & Entropy Budget)
好设计的核心能力不是堆砌规范，而是**控制信息熵与主动做减法**。任何页面初稿完成后、交付前必须执行一轮“只删不加”的降噪扫描：
- **视觉熵硬预算**：同一首屏视口内，同时竞争注意力的主焦点数量 $\le 2$；主强调色面积占比 $\le 10\%$；字重组合 $\le 3$ 种。
- **逐元素存在性拷问**：对每一个灰底块、细边框、装饰图标、副标题执行测试——“删掉它之后，用户理解层级或完成任务的速度会下降吗？”若不会，一律删除，改用纯留白间距（`8px / 16px / 24px`）建立格式塔分组。

---

## 八、动效物理法则：弹簧动画与因果转场编排 (Motion, Spring Physics & Choreography)

固定时长贝塞尔曲线（如默认的 `0.3s ease`）把起步与停靠写死在固定时间里——轻滑与猛甩都走 0.3 秒、直接丢弃手指松开瞬间的初速度、到边死停，界面触感发虚像“塑料”。依据 Apple WWDC 2018 流体界面（Fluid Interfaces）设计准则，交互动效按动效类型分流：

### 1. 何时用弹簧物理 vs 何时保持轻量过渡 vs 零延迟吸附
- **使用弹簧物理动画（Spring Physics）**：所有**手势自由拖拽与空间位移动效**——卡片拖拽、底部面板（Bottom Sheet）拉起与下滑关闭、侧边抽屉（Drawer）、弹出层展开、页面转场、列表越界回弹，以及点赞/复制成功对勾的轻快回弹反馈（复制成功状态在短时约 `2.0s–2.5s` 后自动复位，不长期占用版面）。
- **零延迟瞬间吸附（Zero-Bounce Snap）**：侧边栏或左右分屏分割条拖动吸附目标位置松手时，必须干净利落直接咬死落位，严禁来回晃动拖泥带水。
- **保持轻量 CSS 过渡（避免滥用弹簧）**：纯颜色、边框或透明度的微状态反馈（如桌面端按钮 Hover 颜色微深 150ms）继续使用轻量 CSS `transition`；AI 思考区/折叠详情展开可用 CSS Grid `grid-template-rows: 0fr -> 1fr` 实现自适应丝滑撑开，避免 JS 硬算高度抖动。

### 2. 弹簧动效四项工程准则
1. **以阻尼比（Damping Ratio）为主调参，不定死时长**：用质量、刚度与阻尼比描述物理分量，而非硬写 `300ms`：
   - **`dampingRatio = 1`（100% 临界阻尼，推荐起点）**：卡片稳稳停住不回晃；Apple 建议默认从 `1.0` 开始调，日常操作不晃，仅在手上带劲猛甩时给出克制回弹；
   - **`dampingRatio < 1`（欠阻尼，如 `0.8`）**：停靠时略带弹性与微挤压（如 iOS 音乐播放页下滑关闭约 80% 阻尼），用于需增强活力的轻快收起场景；严禁调得过低出现廉价果冻乱晃。
2. **传递松手初速度（Velocity Preservation）**：将手指/指针松开瞬间的速度直接注入弹簧初速度，让轻滑与猛甩自然走出两条不同的物理轨迹。
3. **边界回弹（Rubber-Banding / Bounce）**：可滚动列表或拖拽容器到达边界时给予克制回弹，明确向用户反馈“已到头且界面有响应”，避免死停被误以为程序卡死。
4. **尊重减弱动态效果（`prefers-reduced-motion`）**：当用户系统开启 `prefers-reduced-motion: reduce` 时，所有弹性位移自动降级为短时长透明度淡入淡出，取消大幅位移与回弹。

### 3. 因果转场与多元素编排 (Shared Element Choreography)
- **空间因果连续性（Shared Element Transition）**：从概览卡片点击下钻到详情分析页时，避免生硬切页或无源右滑；支持场景使用**共享元素转场**（周围元素淡出退场，被点击卡片平滑位移并形变展开为主分析卡片），让用户明确感知“新视图从何处长出”。
- **错峰级联与收尾显形**：关联子卡片依次滑入时，相邻元素采用约 **`40ms–60ms` 短错峰**（总序列入场时间控制在 `300ms` 内）；在卡片位移即将落定前，触发指标数字滚动（强制配合 `tabular-nums` 防左右抖动）与折线路径描边绘制。
- **适用边界与回退恢复**：
  - **B 端高频效率豁免（Mode A）**：高频重复录入/审批或表格行切换严禁强加超过 `120ms` 的叙事转场拖慢操作节奏；
  - **返回现场无损还原**：从共享元素展开的详情返回时，必须可逆收拢并完整恢复原列表滚动位置与筛选状态；
  - **减弱动态降级**：命中 `prefers-reduced-motion: reduce` 时关闭位移动画、错峰与数字滚动，直接呈现终态。

---

## 九、品牌叙事与强语义活动表现力边界 (Mode E Visual Expression)

以下视觉技法**仅适用于 Mode E（品牌官网 Hero、活动封面、电子票券/凭证等强语义卡片）**，**严禁渗入 Mode A 后台数据表格与常规业务表单**：
1. **大字叠压与超近景边缘裁切**：Hero 粗体大标题可与主体摄影/视觉图形适度叠压穿插，或让主体故意超出画框边界制造构图纵深；**硬底线**：叠压区文字必须配局部 Scrim 渐变遮罩确保对比度 $\ge 4.5:1$，且不遮蔽关键识别信息。
2. **肌理对比与半调网点（Halftone）**：可通过极简平面几何色块与真实材质或 CSS/SVG 半调圆点阵（暗处点大密、亮处点小疏）提升海报印刷生命力，严禁加满噪点干扰正文阅读。
3. **强隐喻语义异形容器与焦点跳色**：电子票务、优惠券、凭证类卡片可结合业务语义采用票据齿孔或切角造型；焦点运营卡可引入 [`gradient-palettes.css`](../templates/gradient-palettes/gradient-palettes.css) 氛围渐变从中性网格跳脱，但同屏跳色卡严禁超过 1–2 张。
4. **标题局部视觉分层**：活动主标题允许使用极简辅助线条或单处图形笔画替换增强氛围表达，辅助信息保持精炼分层。
