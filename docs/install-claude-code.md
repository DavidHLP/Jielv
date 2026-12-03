# 在 Claude Code 中安装

## 选择安装范围

项目级安装时，将示例路径换成已有项目的绝对路径。

```sh
skill_dir="/absolute/path/to/your-project/.claude/skills/jielv"
```

如需用户级安装，改用 `skill_dir="$HOME/.claude/skills/jielv"`。
在同一终端按[手动复制完整 Skill](install-manual.md)完成安装，再回到使用项目验证。

## 确认发现并调用

在使用该 Skill 的项目中启动 Claude Code，输入 `/`，查找
`jielv`。明确调用示例：

```text
/jielv 请根据随附参考规范和检查清单审查客户列表页。
```

若命令未出现，重启会话。
检查所选 Skill 指向本次安装目录，并让客户端读取一份随附规范。若仍未出现，检查项目级会话所在目录和组织的本地 Skill 设置。

发现目录与调用方式依据 [Claude Code 官方 Skill 文档](https://code.claude.com/docs/en/skills)。
