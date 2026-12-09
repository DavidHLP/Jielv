# 页面模板接入指南

每个框架都提供四个独立组件。先选页面，再复制表中对应的单个文件到现有 TypeScript 应用的源码目录。

| 页面 | React | Vue 3 | Angular | Svelte 5 |
| --- | --- | --- | --- | --- |
| 客户列表 | [TSX](./list-page-template.tsx) | [Vue SFC](./vue/list-page-template.vue) | [Standalone](./angular/list-page-template.component.ts) | [Svelte](./svelte/list-page-template.svelte) |
| 合同表单 | [TSX](./form-page-template.tsx) | [Vue SFC](./vue/form-page-template.vue) | [Standalone](./angular/form-page-template.component.ts) | [Svelte](./svelte/form-page-template.svelte) |
| 客户详情 | [TSX](./detail-page-template.tsx) | [Vue SFC](./vue/detail-page-template.vue) | [Standalone](./angular/detail-page-template.component.ts) | [Svelte](./svelte/detail-page-template.svelte) |
| 指标看板 | [TSX](./dashboard-page-template.tsx) | [Vue SFC](./vue/dashboard-page-template.vue) | [Standalone](./angular/dashboard-page-template.component.ts) | [Svelte](./svelte/dashboard-page-template.svelte) |

在应用中启用 Tailwind CSS，并让源码扫描包含复制后的位置。Tailwind v3 的 `content` 路径要覆盖所用文件扩展名，Angular 的内联模板位于 `.ts` 文件。图标依赖也安装在消费项目中。以列表页为例：

| 框架 | npm 图标依赖 | 复制到同目录后的用法 |
| --- | --- | --- |
| React | `npm install lucide-react` | `import { ListPageTemplate } from './list-page-template'`，在 JSX 中使用 `<ListPageTemplate />`。 |
| Vue 3 | `npm install @lucide/vue` | 在 `<script setup lang="ts">` 中写 `import ListPageTemplate from './list-page-template.vue'`，在模板中使用 `<ListPageTemplate />`。 |
| Angular | `npm install @lucide/angular` | `import { ListPageTemplate } from './list-page-template.component'`，将其加入宿主组件的 `imports`，在模板中使用 `<app-list-page />`。 |
| Svelte 5 | `npm install @lucide/svelte` | 在 `<script lang="ts">` 中写 `import ListPageTemplate from './list-page-template.svelte'`，在标记中使用 `<ListPageTemplate />`。 |

Angular 版本使用独立组件与内置控制流，图标包也需要支持 `@let` 的 Angular 版本。其余页面将示例中的 `list`、`List` 分别替换为对应页面名与首字母大写形式。

列表的删除只影响当前页面的示例数据，抽屉保存只显示反馈。接入业务时请替换样例记录、保存与导航处理，并运行消费项目的构建。系统设置和异常结果页的设计见[页面骨架规范](../references/05-page-templates-and-archetypes.md)。

可选的 Python 3 [设计审计脚本](../SKILL.md#自动化校验脚本-lint-script)可检查四套模板中的常见设计规则。Angular 扫描限于 `.component.ts` 中未取别名的 `@Component` 静态反引号内联模板。复制模板后仍应在消费端运行相应框架的构建与交互检查。

## 独立渐变色板模板

`gradient-palettes/` 是一套独立于上述四个业务页面模板的纯 CSS 颜色规范，不依赖任何前端框架、构建工具或 JavaScript：

- [色板 CSS 规范](./gradient-palettes/gradient-palettes.css)：提供 20 款纹理渐变（`--jielv-textured-gradient-*`、对应平滑渐变 `--jielv-textured-base-*` 及 5 档色值 `--jielv-color-*-0..4`）与 10 款日式风格 UI 渐变（`--jielv-japanese-gradient-*` 及 4 档色值 `--jielv-color-*-0..3`）。
- [独立预览模板](./gradient-palettes/index.html)：零依赖静态色板手册，直接用浏览器打开即可查看 30 款渐变效果、十六进制色值与适用语境。

调用方无需额外容器类名或 `background-size` 声明，只需引入 CSS 并读取变量：

```css
@import "./gradient-palettes.css";

.surface-textured {
  background-image: var(--jielv-textured-gradient-indigo-hour);
}

.surface-japanese {
  background-image: var(--jielv-japanese-gradient-akane);
}
```

该色板仅用于品牌封面、引导页、空状态画布等氛围表面，不映射、不替代 B 端业务语义色（`primary` / `success` / `warning` / `danger`）。
