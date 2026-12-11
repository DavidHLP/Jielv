# 手动复制完整 Skill

先按使用的客户端选择项目级或用户级安装目录，并在当前终端设置 `skill_dir`：[Codex](install-codex.md#选择安装范围) 或 [Claude Code](install-claude-code.md#选择安装范围)。已有旧版安装时，先按[旧版迁移](../README.md#旧版迁移)备份。

## 获取源码

以下命令需要 Git 和 POSIX shell（如 Bash 或 Windows 的 Git Bash）。在存放源码的目录运行：

```sh
git clone https://github.com/DavidHLP/Jielv.git jielv
cd jielv
```

已有克隆时，直接进入仓库根目录。确认 [skills/jielv/](../skills/jielv) 中有 `SKILL.md`；较早的检出请使用随版本提供的指南。

## 复制到所选目录

在设置了 `skill_dir` 的同一终端，从仓库根目录运行：

```sh
(
  set -eu
  : "${skill_dir:?请先按客户端指南设置安装目录 skill_dir}"
  package_dir="skills/jielv"
  if [ ! -f "$package_dir/SKILL.md" ]; then
    printf '%s\n' "找不到 $package_dir/SKILL.md，请检查当前目录和仓库版本。" >&2
    exit 1
  fi
  mkdir -p "$(dirname "$skill_dir")"
  mkdir "$skill_dir"
  cp -R "$package_dir/." "$skill_dir/"
)
```

目标已存在时，`mkdir` 会使复制流程停止，保留原有内容。如果复制中途失败，请先检查新建目录再重试。

使用文件管理器时，同样先检查源包，再新建目标目录；若目标已存在则停止。复制整个包的内容，确保 `SKILL.md`、`LICENSE`、`components.manifest.json`、`design-dna.manifest.json`、`glossary.manifest.json` 与 `references/`、`templates/`、`scripts/` 直接位于目标目录内。

## 验证安装

回到使用项目，按 [Codex 调用示例](install-codex.md#确认发现并调用)或 [Claude Code 调用示例](install-claude-code.md#确认发现并调用)验证客户端发现与调用。客户端 UI 的加载情况需在对应客户端中确认。

需要审计业务源码时，在保留了 `skill_dir` 的终端执行以下命令，将示例路径换成实际存在的源码目录。审计需要 Python 3。

```sh
python3 "$skill_dir/scripts/audit-design-rules.py" "/absolute/path/to/your-project/src"
```

核对输出中的扫描文件数，并结合 `references/` 中的人工检查清单走查。使用页面模板时，请按[模板接入指南](../skills/jielv/templates/README.md)选择框架并配置依赖。
