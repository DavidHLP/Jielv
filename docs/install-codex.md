# 在 Codex 中安装

## 选择安装范围

项目级安装时，将示例路径换成已有项目的绝对路径。

```sh
skill_dir="/absolute/path/to/your-project/.agents/skills/jielv"
```

如需用户级安装，改用 `skill_dir="$HOME/.agents/skills/jielv"`。
在同一终端按[手动复制完整 Skill](install-manual.md)完成安装，再回到使用项目验证。

## 确认发现并调用

在使用该 Skill 的项目中打开 Codex。CLI 或 IDE 扩展中运行 `/skills`，
或输入 `$` 并选择 `jielv`；桌面应用中查看 Skills。
明确调用示例：

```text
$jielv 请根据随附参考规范和检查清单审查客户列表页。
```

Codex 会自动检测 Skill 变化；未出现时重启 Codex。
检查所选 Skill 指向本次安装目录，并让客户端读取一份随附规范。若仍未出现，检查项目级会话所在目录和组织的本地 Skill 设置。

发现目录与调用方式依据 [Codex 官方 Skill 文档](https://learn.chatgpt.com/docs/build-skills)。
