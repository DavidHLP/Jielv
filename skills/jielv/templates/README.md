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

可选的 Python 3 [设计审计脚本](../SKILL.md#自动化校验脚本-lint-script)只扫描其支持的源码扩展名。Angular 内联模板和 Svelte 文件应使用消费端的框架编译器检查。
