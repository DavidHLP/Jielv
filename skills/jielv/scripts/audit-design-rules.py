#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Jielv（界律）规则自动化审计脚本 (Design Rules Linter)
扫描 .tsx、.jsx、.vue、.html 和 .svelte 源文件。Angular 仅扫描
.component.ts 中未取别名的 @Component 装饰器里的静态反引号 template。

DS-001 至 DS-013 检查粗黑边框、危险按钮样式、字面量 maskClosable、
占位说明、简单表格数值对齐与等宽、固定按钮宽度、紧缩行高、常规卡片大阴影、
缺少可见聚焦环、高不透明度纯黑 RGB/RGBA 阴影、深色模式纯黑背景、
操作/导航控件内混入 Emoji 图标，以及单行文本输入框写死过窄固定宽度。
规则匹配源码文本和有限的标签结构。动态表达式、外部样式和完整业务语义需人工检查。
"""

import sys
import os
import re
from bisect import bisect_right
from decimal import Decimal
from itertools import accumulate
from pathlib import Path

BACKTICK_LITERAL = r"`(?:[^`\\]|\\.)*`"
QUOTED = rf"""(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|{BACKTICK_LITERAL})"""
EXPRESSION_ITEM = rf"""(?:{QUOTED}|[^{{}}'"`])"""
# shortcut: three brace levels for literal attributes, upgrade to a parser for arbitrary expressions.
EXPRESSION = rf"\{{{EXPRESSION_ITEM}*\}}"
for _ in range(2):
    EXPRESSION = rf"\{{(?:{EXPRESSION_ITEM}|{EXPRESSION})*\}}"
TAG_ATTRIBUTES = rf"""(?:{QUOTED}|{EXPRESSION}|[^<>{{}}'"`])*"""
ATTRIBUTE = re.compile(
    rf"""(?<!\S)(?P<name>[^\s=/'"`<>{{}}]+)"""
    rf"""(?:\s*=\s*(?P<value>{QUOTED}|{EXPRESSION}|[^\s'"`=<>/{{}}]+))?"""
    rf"""|{QUOTED}|{EXPRESSION}"""
)
DIALOG_TAG = re.compile(rf"<(?:Dialog|Modal|ConfirmDialog)(?=[\s/>])({TAG_ATTRIBUTES})>")
TABLE = (
    rf"<table(?=[\s>])(?P<table_attrs>{TAG_ATTRIBUTES})>"
    r"(?P<table_body>(?:(?!</?table[\s>])[\s\S])*)</table\s*>"
)
ROW = (
    rf"<tr(?=[\s>])(?P<row_attrs>{TAG_ATTRIBUTES})>"
    r"(?P<row_body>(?:(?!</?tr[\s>])[\s\S])*)</tr\s*>"
)
TABLE_OR_ROW = re.compile(rf"{TABLE}|{ROW}", re.IGNORECASE)
TABLE_ROW_OR_SECTION = re.compile(
    rf"{ROW}|<(?P<section_end>/)?(?P<section>thead|tbody|tfoot)"
    rf"(?=[\s>])(?P<section_attrs>{TAG_ATTRIBUTES})>",
    re.IGNORECASE,
)
CELL = re.compile(
    rf"<(th|td)(?=[\s>])({TAG_ATTRIBUTES})>((?:(?!</?t[hd][\s>])[\s\S])*)</\1\s*>",
    re.IGNORECASE,
)
NUMERIC_HEADER = re.compile(
    r"(?:金额|价格|签约额|收入|支出|总额|数量|计数|数值|百分比|比率|比例|时间(?:戳)?|日期)"
    r"\s*(?:[（(][^）)]*[）)])?$"
    r"|^(?:(?:total )?amount|total|price|revenue|quantity|count|percentage|rate|date|time(?:stamp)?)$",
    re.IGNORECASE,
)
ALIGNMENT = r"(right|end|left|start|center|justify)"
ALIGN_CLASS = re.compile(rf"(?<![\w:-])text-{ALIGNMENT}(?![\w-])")
ALIGN_STYLE = re.compile(rf"""\btext(?:-align|Align)\s*:\s*['"]?{ALIGNMENT}\b""")
TABULAR_CLASS = re.compile(r"(?<![\w:-])(tabular-nums|font-mono|normal-nums|proportional-nums)(?![\w-])")
TABULAR_STYLE = re.compile(
    r"""\bfont(?:-variant-numeric|VariantNumeric)\s*:\s*['"]?(tabular-nums|proportional-nums|normal)\b"""
)
CELL_SPAN_ATTRS = {"colspan", "rowspan", "[attr.colspan]", "[attr.rowspan]", ":colspan", ":rowspan"}
SHADOW_VALUE = re.compile(
    rf"""(?<![\w-])(?:box-shadow\s*:\s*(?P<css>[^;"'`{{}}<>]+)"""
    rf"|boxShadow\s*:\s*(?P<react>{QUOTED})"
    r"|shadow-\[(?P<tailwind>[^\]\n]+)\])",
    re.IGNORECASE,
)
BLACK_ALPHA = re.compile(
    r"\brgba?\(\s*(?:0\s*,\s*0\s*,\s*0(?=\s*[,)])|0\s+0\s+0(?=\s*[/)]))"
    r"(?:\s*[,/]\s*(\d+(?:\.\d+)?|\.\d+)(%?))?\s*\)",
    re.IGNORECASE,
)
ACTION_CONTROL_TAG = re.compile(
    rf"<(?P<tag>button|Button|a|NavLink|TabsTrigger|Tab|MenuItem)(?=[\s>])"
    rf"(?P<attrs>{TAG_ATTRIBUTES})>"
    r"(?P<body>(?:(?!</?(?:button|Button|a|NavLink|TabsTrigger|Tab|MenuItem)[\s>])[\s\S])*)</(?P=tag)\s*>"
)
EMOJI_ICON = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
INPUT_TAG = re.compile(rf"<(?:input|Input)(?=[\s/>])(?P<attrs>{TAG_ATTRIBUTES})/?>")
NARROW_INPUT_WIDTH = re.compile(
    r"(?<![\w-])(?:w-8|w-10|w-12|w-14|w-16|w-20|w-\[(?:[1-7]\d|\d)px\])(?![\w-])"
)
NON_TEXT_INPUT_TYPES = {"checkbox", "radio", "hidden", "color", "range", "file", "image"}
ANGULAR_TOKEN = re.compile(
    rf"""//[^\n]*|/\*[\s\S]*?\*/"""
    rf"""|(?P<angular_import>\bimport\s*\{{(?:[^}},]*,)*\s*Component\s*(?:,[^}}]*)?\}}\s*from\s*['"]@angular/core['"])"""
    rf"""|(?P<component>@Component\s*\(\s*\{{)"""
    rf"""|\btemplate\s*:\s*(?P<template>{BACKTICK_LITERAL})(?=\s*[,}}])"""
    rf"""|{QUOTED}|(?P<open>[{{(\[])|(?P<close>[}})\]])"""
)
SOURCE_EXTENSIONS = (".tsx", ".jsx", ".vue", ".html", ".svelte")


def angular_markup(content):
    # shortcut: static backtick templates on the unaliased @Component decorator.
    imported = False
    depth = 0
    cursor = 0
    parts = []
    for token in ANGULAR_TOKEN.finditer(content):
        if token["angular_import"]:
            imported = True
        elif imported and token["component"] and depth == 0:
            depth = 1
        elif depth and token["open"]:
            depth += 1
        elif depth and token["close"]:
            depth -= 1
        elif depth == 1 and token["template"] and "${" not in token["template"]:
            start, end = token.span("template")
            parts.extend((re.sub(r"\S", " ", content[cursor:start + 1]), content[start + 1:end - 1]))
            cursor = end - 1
    if parts:
        parts.append(re.sub(r"\S", " ", content[cursor:]))
        return "".join(parts)


def supports_path(path):
    return path.suffix.lower() in SOURCE_EXTENSIONS or path.name.lower().endswith(".component.ts")


def mask_closable_offsets(content):
    for tag in DIALOG_TAG.finditer(content):
        for attr in ATTRIBUTE.finditer(tag[1]):
            if attr["name"] == "maskClosable" and (
                attr["value"] is None
                or re.fullmatch(r"true|\{\s*true\s*\}", attr["value"])
            ):
                yield tag.start(1) + attr.start()


def numeric_header(cell):
    return cell[1].lower() == "th" and NUMERIC_HEADER.search(re.sub(r"<[^>]*>", "", cell[3]).strip())


def numeric_styles(attributes, inherited=(False, False)):
    attrs = {
        attr["name"].lower(): attr["value"].strip("\"'")
        for attr in ATTRIBUTE.finditer(attributes)
        if attr["name"] and attr["value"]
    }
    classes = attrs.get("class", attrs.get("classname", ""))
    style = attrs.get("style", "")
    alignment = ALIGN_STYLE.search(style) or ALIGN_CLASS.search(classes)
    numerals = TABULAR_STYLE.search(style) or TABULAR_CLASS.search(classes)
    align = alignment[1] if alignment else attrs.get("align")
    right = align in ("right", "end") if align else inherited[0]
    tabular = numerals[1] in ("tabular-nums", "font-mono") if numerals else inherited[1]
    return right, tabular


def has_cell_spans(cells):
    return any(
        attr["name"] and attr["name"].lower() in CELL_SPAN_ATTRS
        for cell in cells
        for attr in ATTRIBUTE.finditer(cell[2])
    )


def numeric_row_offsets(row_attrs, cells, inherited_styles, headers=None):
    if has_cell_spans(cells):
        return
    row_styles = numeric_styles(row_attrs, inherited_styles)
    # A label and value in the same row can also form a numeric field.
    pairs = zip(headers, cells) if headers is not None else zip(cells, cells[1:])
    for header, cell in pairs:
        if (
            numeric_header(header)
            and cell[1].lower() == "td"
            and not all(numeric_styles(cell[2], row_styles))
        ):
            yield cell.start()


def numeric_column_offsets(content):
    # shortcut: literal, flat rows with explicit closing tags. Upgrade to a parser for spans or generated columns.
    for match in TABLE_OR_ROW.finditer(content):
        if match["row_body"] is not None:
            cells = list(CELL.finditer(match["row_body"]))
            for offset in numeric_row_offsets(match["row_attrs"], cells, (False, False)):
                yield match.start("row_body") + offset
            continue
        table_styles = numeric_styles(match["table_attrs"])
        section, section_styles = None, table_styles
        rows = []
        header_rows = []
        for token in TABLE_ROW_OR_SECTION.finditer(match["table_body"]):
            if token["section_end"]:
                section, section_styles = None, table_styles
            elif token["section"]:
                section = token["section"].lower()
                section_styles = numeric_styles(token["section_attrs"], table_styles)
            else:
                cells = list(CELL.finditer(token["row_body"]))
                if section != "tfoot" and cells and all(cell[1].lower() == "th" for cell in cells):
                    header_rows.append(len(rows))
                rows.append((token, cells, section_styles))
        if len(header_rows) > 1:
            continue
        header_index = header_rows[0] if header_rows else -1
        headers = rows[header_index][1] if header_rows else None
        if headers is not None and has_cell_spans(headers):
            continue
        for token, cells, styles in rows[header_index + 1:]:
            if headers is not None and len(headers) != len(cells):
                continue
            for offset in numeric_row_offsets(token["row_attrs"], cells, styles, headers):
                yield match.start("table_body") + token.start("row_body") + offset


def opaque_black_shadow_offsets(content):
    for shadow in SHADOW_VALUE.finditer(content):
        value = shadow[shadow.lastgroup]
        if shadow.lastgroup == "tailwind":
            value = value.replace("_", " ")
        if any(
            not alpha or Decimal(alpha) > (20 if percent else Decimal("0.20"))
            for alpha, percent in BLACK_ALPHA.findall(value)
        ):
            yield shadow.start()


def emoji_in_action_control_offsets(content):
    for match in ACTION_CONTROL_TAG.finditer(content):
        emoji = EMOJI_ICON.search(match["body"])
        if emoji:
            yield match.start("body") + emoji.start()


def narrow_fixed_input_offsets(content):
    for tag in INPUT_TAG.finditer(content):
        attrs = {
            attr["name"].lower(): attr["value"].strip("\"'{} ")
            for attr in ATTRIBUTE.finditer(tag["attrs"])
            if attr["name"] and attr["value"]
        }
        input_type = attrs.get("type", "text").lower()
        if input_type in NON_TEXT_INPUT_TYPES:
            continue
        maxlength = attrs.get("maxlength", "")
        if maxlength.isdigit() and int(maxlength) <= 4:
            continue
        classes = attrs.get("class", attrs.get("classname", ""))
        if re.search(r"(?<![\w-])(?:w-full|flex-1|min-w-)", classes):
            continue
        if NARROW_INPUT_WIDTH.search(classes):
            yield tag.start()


# 违规规则定义
RULES = [
    {
        "id": "DS-001",
        "name": "粗黑边框与硬编码纯黑",
        "severity": "WARNING",
        "pattern": (
            r"(?<![\w-])border-(?:(?:black|gray-800|gray-900)(?![\w-])|\[(?:#000(?:000)?|black)\])"
            r"|(?<![\w.])1px\s+solid\s+(?:#000(?:000)?|black)(?![\w-])"
        ),
        "message": "检测到粗黑或深黑硬编码边框。B端现代界面推荐使用 0.5px 精细微边框或半透明边框 (如 border-slate-200/70)。",
    },
    {
        "id": "DS-002",
        "name": "危险操作样式违规",
        "severity": "ERROR",
        "pattern": r'(?:variant=["\']primary["\'][^>]*?(?:bg-red|text-red|bg-rose)|btn-primary[^>]*?(?:danger|delete))',
        "message": "检测到危险操作试图通过 primary 按钮涂红实现。必须使用标准 variant=\"danger\"。",
    },
    {
        "id": "DS-003",
        "name": "表单弹窗误触遮罩易丢数据",
        "severity": "ERROR",
        "find_offsets": mask_closable_offsets,
        "message": "弹窗以裸属性或显式 true 开启了 maskClosable，用户误触空白处易造成数据丢失。录入或确认弹窗必须显式设为 false。",
    },
    {
        "id": "DS-004",
        "name": "占位说明废话",
        "severity": "WARNING",
        "pattern": r'(?:这里展示了所有|请在这里输入该|用于展示.*?列表的信息)',
        "message": "检测到冗余占位废话。卡片与表单应去除无意义副标题，依靠排版层级与精准标签本身说话。",
    },
    {
        "id": "DS-005",
        "name": "表格数值未右对齐或未使用等宽数字",
        "severity": "WARNING",
        "find_offsets": numeric_column_offsets,
        "message": "可识别的数值列应右对齐并使用等宽数字，例如 text-right tabular-nums。",
    },
    {
        "id": "DS-006",
        "name": "操作按钮写死固定宽度（出海短词膨胀隐患）",
        "severity": "WARNING",
        "pattern": r'<(?:button|Button)[^>]*?(?<![\w-])(?:w-20|w-16|w-24|w-\[80px\]|w-\[72px\])\b',
        "message": "检测到操作按钮写死固定像素宽度。欧系多语言短词翻译后长度暴涨2-3倍（短词膨胀定律），按钮应使用弹性填充或 min-w + px 自适应。",
    },
    {
        "id": "DS-007",
        "name": "紧缩行高导致多语言变音符号削顶隐患",
        "severity": "WARNING",
        "pattern": (
            r"(?<![\w-])leading-(?:(?:none|tight)(?![\w-])|\[1\])"
            r"|(?<![\w-])line-height\s*:\s*1(?:\.0+)?(?:px|rem|em|pt|%)?"
            r"(?=\s*(?:[;!}\"'>]|$))"
        ),
        "message": "检测到紧缩行高。泰语、越南语、阿拉伯语等带有上下变音符号，过紧行高会被削顶削底，出海多语言建议 leading-normal 或 >= 1.5。",
    },
    {
        "id": "DS-008",
        "name": "常规内容卡片滥用大阴影（违背页面默认平原则）",
        "severity": "WARNING",
        "pattern": r'<(?:Card|\w+Card)[^>]*?\b(?:shadow-lg|shadow-xl|shadow-2xl)\b',
        "message": "检测到常规卡片使用了大阴影。根据页面默认平原则，卡片应默认纯平用 0.5px/1px 微边框切分，大阴影仅留给真实浮层（Modal/Popover/Drawer）。",
    },
    {
        "id": "DS-009",
        "name": "裸写 outline-none 且缺失键盘聚焦外框（违反按钮 6 态与 WCAG）",
        "severity": "WARNING",
        "pattern": r'<(?:button|Button|a|input|select)[^>]*?\b(?:outline-none|focus:outline-none)\b(?![^>]*?\b(?:focus-visible:ring|focus:ring)\b)',
        "message": "检测到清除了默认 outline 但未补充 focus-visible:ring 聚焦环。键盘 Tab 导航用户将彻底丢失焦点位置，必须为交互控件补齐 Focus 态。",
    },
    {
        "id": "DS-010",
        "name": "纯黑阴影不透明度过高（违反 EP29 阴影规范）",
        "severity": "WARNING",
        "find_offsets": opaque_black_shadow_offsets,
        "message": "检测到单层纯黑阴影不透明度超过 20%。降低该层不透明度或用背景色调深。",
    },
    {
        "id": "DS-011",
        "name": "深色模式裸用纯黑背景（违反 EP28 深色模式四铁律）",
        "severity": "WARNING",
        "pattern": r'(?<![\w-])dark:bg-(?:black(?![\w-])|\[#000(?:000)?\])',
        "message": "检测到深色模式使用了纯黑背景(#000000)。深色底色应采用深灰而非纯黑，以保留阴影可见度、降低浅色字眩光，并按“越靠前越亮”拉开层级。",
    },
    {
        "id": "DS-012",
        "name": "交互或导航控件内混入 Emoji 充当图标",
        "severity": "WARNING",
        "find_offsets": emoji_in_action_control_offsets,
        "message": "检测到按钮、链接或标签控件内使用了系统彩色 Emoji。功能与导航区应统一使用同源单色矢量图标库（如 Lucide / Phosphor），保持视觉秩序。",
    },
    {
        "id": "DS-013",
        "name": "单行文本输入框写死过窄固定宽度（违反容量框律）",
        "severity": "WARNING",
        "find_offsets": narrow_fixed_input_offsets,
        "message": "检测到单行输入框写死极窄固定像素宽度。输入框应按最大预期字符数推算 min-width（或使用 w-full / flex-1），防止输入文本截断。",
    },
]

def audit_file(file_path: Path):
    violations = []
    try:
        content = file_path.read_text(encoding="utf-8")
    except Exception as e:
        return [{"id": "IO-ERR", "line": 0, "rule": "读取失败", "severity": "ERROR", "message": str(e)}]

    lines = content.splitlines(keepends=True)
    if file_path.suffix.lower() == ".ts":
        content = angular_markup(content)
        if content is None:
            return None
    scan_lines = content.splitlines()
    line_ends = list(accumulate(map(len, lines)))
    for rule in RULES:
        if "find_offsets" in rule:
            indices = sorted({bisect_right(line_ends, offset) for offset in rule["find_offsets"](content)})
        else:
            indices = (
                idx for idx, line in enumerate(scan_lines)
                if re.search(rule["pattern"], line, re.IGNORECASE)
            )
        for idx in indices:
            violations.append({
                "id": rule["id"],
                "line": idx + 1,
                "rule": rule["name"],
                "severity": rule["severity"],
                "message": rule["message"],
                "code_snippet": lines[idx].strip()[:80]
            })
    return violations

def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    target_path = Path(target).resolve()

    if not target_path.exists():
        print(f"目标不存在： {target_path}", file=sys.stderr)
        sys.exit(2)

    files_to_check = []
    if target_path.is_file():
        if not supports_path(target_path):
            print(f"不支持的源码文件类型：{target_path}", file=sys.stderr)
            sys.exit(2)
        files_to_check.append(target_path)
    else:
        scan_errors = []
        for directory, _, filenames in os.walk(target_path, onerror=scan_errors.append):
            files_to_check.extend(
                Path(directory) / name for name in filenames
                if supports_path(Path(name))
            )
        if scan_errors:
            for error in scan_errors:
                print(f"目录扫描失败：{error}", file=sys.stderr)
            sys.exit(1)

    checked_files = []
    for file_path in sorted(files_to_check):
        results = audit_file(file_path)
        if results is not None:
            checked_files.append((file_path, results))

    total_violations = 0
    print(f"[Jielv Linter] 正在走查设计系统规则: {target_path}")
    print(f"发现目标待测代码文件: {len(checked_files)} 个\n")

    if not checked_files:
        print("未找到受支持的源码文件（.tsx、.jsx、.vue、.html、.svelte 或 Angular 内联模板 .component.ts）。", file=sys.stderr)
        sys.exit(2)

    for f, results in checked_files:
        if results:
            print(f"文件: {f.relative_to(target_path) if target_path.is_dir() else f.name}")
            for r in results:
                total_violations += 1
                color_tag = "[ERROR]" if r["severity"] == "ERROR" else "[WARN]"
                print(f"  Line {r['line']} {color_tag} ({r['id']} {r['rule']}): {r['message']}")
                if "code_snippet" in r:
                    print(f"    代码片段: `{r['code_snippet']}`")
            print()

    if total_violations == 0:
        print("走查完成，未检测到已实现规则覆盖的违规项；仍需人工设计检查。")
        sys.exit(0)
    else:
        print(f"走查完成，共发现 {total_violations} 处需优化的设计或交互项。")
        sys.exit(1)

if __name__ == "__main__":
    main()
