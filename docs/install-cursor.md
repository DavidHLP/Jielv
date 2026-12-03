# 在 Cursor 中安装

将完整 Skill 安装到使用它的项目的 `.cursor/skills/` 目录。仅复制旧版 `.cursorrules` 只能获得精简规则，不包含其中引用的规范、模板、组件清单和审计脚本。

## 安装项目级 Skill

需要 Git 和 POSIX Shell，例如 `sh`、Bash 或 Zsh；Windows 可使用 WSL 或 Git Bash。在目标项目之外、未包含 `jielv` 的目录中执行：

```sh
git clone https://github.com/DavidHLP/jielv.git jielv
cd jielv
pwd
```

已有克隆时，先确认其中包含 `skills/b-end-design-system/SKILL.md`。如果缺少该文件，请检出包含资源包的版本，或使用旧版本随附的安装指南。
在仓库根目录运行 `pwd`，用输出替换下方的 `/absolute/path/to/jielv`。将 `/absolute/path/to/your-project` 换成在 Cursor 中打开的已有应用项目的绝对路径。子 Shell 遇到错误立即退出，`mkdir` 会拒绝已有 Skill 目录，避免合并或覆盖安装。

```sh
(
  set -eu
  package_dir="/absolute/path/to/jielv/skills/b-end-design-system"
  if [ ! -f "$package_dir/SKILL.md" ]; then
    printf '%s\n' "找不到技能包中的 $package_dir/SKILL.md。" \
      '请检出包含此文件的版本，或按旧版本随附的安装指南操作。' >&2
    exit 1
  fi
  project_dir=$(cd "/absolute/path/to/your-project" && pwd)
  skill_dir="$project_dir/.cursor/skills/b-end-design-system"
  mkdir -p "$(dirname "$skill_dir")"
  mkdir "$skill_dir"
  cp -R "$package_dir/." "$skill_dir/"
)
```

复制失败时，先检查新建目录再重试；命令同样拒绝覆盖不完整的安装。项目原有 `.cursorrules` 不会被修改。

确认完整资源包可用后，也可用文件管理器在目标项目中新建 `.cursor/skills/b-end-design-system` 目录，从 `skills/b-end-design-system/` 将 `SKILL.md`、`LICENSE`、`components.manifest.json` 和完整的 `references`、`templates`、`scripts` 目录复制进去。目标已存在时停止。

如需用户级安装，将复制命令中的路径赋值替换为 `skill_dir="$HOME/.cursor/skills/b-end-design-system"`。选择一个安装范围即可，避免重复加载。下面的可选规则面向项目级安装，不能原样用于用户级路径。

原 Cursor 文档入口现在跳转至 Grok 的 [Agent Skills 文档](https://docs.grok.com/build/agents-window/skills#skill-directories)，其中仍列出这些项目级和用户级路径。

## 可选：添加项目规则

Cursor 可按任务相关性选用 Skill，也支持手动调用。如需持续提醒 Agent 在 B 端界面任务中使用该 Skill，可在完成项目级安装后添加随附的 `.mdc` 规则。规则模板存放在源码仓库的 `integrations/cursor/`，避免在尚未安装 Skill 的源码仓库中自动生效。

```sh
(
  set -eu
  source_dir=$(cd "/absolute/path/to/jielv" && pwd)
  project_dir=$(cd "/absolute/path/to/your-project" && pwd)
  rule_source="$source_dir/integrations/cursor/b-end-design-system.mdc"
  test -f "$rule_source"
  test -r "$rule_source"
  test -f "$project_dir/.cursor/skills/b-end-design-system/SKILL.md"
  mkdir -p "$project_dir/.cursor/rules"
  set -C
  cat "$rule_source" > "$project_dir/.cursor/rules/b-end-design-system.mdc"
)
```

`set -C` 会拒绝已有规则文件；如有同名规则，请先检查其内容。规则使用 `alwaysApply: true`，正文将设计工作流限定于 B 端界面任务。现行 [Rules 文档](https://docs.grok.com/build/agents-window/rules#rule-file-structure)说明了 `.cursor/rules/` 中 `.mdc` 文件的 frontmatter。规则中的文件引用由 Agent 按需读取。

## 在目标项目中验证

新建 Cursor 会话并打开目标项目，让启动发现机制运行。在 **Customize → Skills** 中确认出现 `b-end-design-system`。在 Agent 对话中输入 `/`，搜索并选择该 Skill；要求它读取已安装的 `SKILL.md`，从 Skill 目录打开 `references/05-page-templates-and-archetypes.md`，再选择适合的模板生成页面。这能检查完整资源是否可访问。若安装了可选规则，也请在 **Customize → Rules** 中确认该规则。

可选审计脚本需要 Python 3。在目标项目目录中，通过安装后的绝对路径调用脚本，并指定已有源码文件或目录：

```sh
(
  set -eu
  cd "/absolute/path/to/your-project"
  python3 "$PWD/.cursor/skills/b-end-design-system/scripts/audit-design-rules.py" src
)
```

源码目录名称不同时，请替换 `src`，并确认输出中的待测文件数量符合预期。该脚本基于启发式检查，不能替代人工检查清单，也不能证明 Cursor 已加载 Skill。用户级安装对应的脚本路径为 `"$HOME/.cursor/skills/b-end-design-system/scripts/audit-design-rules.py"`。

复制页面模板时，按项目框架从已安装的 `templates/` 中选取对应文件。各框架的依赖与导入方式见[模板接入指南](../skills/b-end-design-system/templates/README.md)。

本指南的文件复制与脚本命令已在临时目录验证；尚未实测 Cursor 客户端界面的加载与调用，请按上方步骤人工验收。
