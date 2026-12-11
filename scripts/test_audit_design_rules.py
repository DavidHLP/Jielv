import os
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "skills/jielv/scripts/audit-design-rules.py"


class AuditCommandTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(prefix="design audit ")
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)

    def run_audit(self, target):
        return subprocess.run(
            [sys.executable, "-B", str(SCRIPT), str(target)],
            cwd=self.root,
            capture_output=True,
            text=True,
        )

    def assert_diagnostics(self, source, expected, suffix=".tsx"):
        target = self.root / f"page{suffix}"
        target.write_text(source, encoding="utf-8")
        result = self.run_audit(target)
        self.assertEqual(result.returncode, int(bool(expected)), result.stdout + result.stderr)
        self.assertEqual(re.findall(r"Line (\d+) \[(?:ERROR|WARN)\] \((DS-\d+) ", result.stdout), expected)

    def test_black_border_literals(self):
        self.assert_diagnostics(
            '<div style="border: 1px solid #000" />\n'
            '<div className="border-[#000]" />\n'
            '<div className="hover:border-[#000000]/50" />\n'
            '<div className="border-[black]" />\n'
            '<div style="border: 1px solid #0008" className="border-[#000080]" />\n',
            [("1", "DS-001"), ("2", "DS-001"), ("3", "DS-001"), ("4", "DS-001")],
        )

    def test_mask_closable_checks_literal_dialog_attributes(self):
        self.assert_diagnostics(
            'const maskClosable = true;\n'
            '<Dialog maskClosable={false} />\n'
            '<Dialog title="Use maskClosable" onClose={() => maskClosable} />\n'
            '<Dialog maskClosable={trueForPreview} />\n'
            '<DialogTitle maskClosable />\n'
            '<Modal data-maskClosable="true" />\n'
            '<Dialog\n  onClose={() => reset()}\n  maskClosable\n/>\n'
            '<ConfirmDialog maskClosable={true} />\n',
            [("9", "DS-003"), ("11", "DS-003")],
        )

    def test_mask_closable_follows_nested_jsx_attribute(self):
        self.assert_diagnostics(
            '<Dialog style={{ color: palette({ shade: 1 }) }} maskClosable />\n'
            '<Modal style={{ color: palette({ shade: 1 }) }} maskClosable={true} />\n'
            '<Dialog style={{ color: palette({ shade: 1 }) }} maskClosable={false} />\n'
            '<Dialog style={{ text: format({ name: " maskClosable " }) }} />\n'
            '<Dialog style={{ text: format({ maskClosable: true }) }} />\n'
            '<DialogTitle style={{ color: palette({ shade: 1 }) }} maskClosable />\n',
            [("1", "DS-003"), ("2", "DS-003")],
        )

    def test_numeric_table_columns_use_header_positions_and_cell_styles(self):
        self.assert_diagnostics(
            '<table><thead>\n'
            '  <tr><th>名称</th><th>年签约额</th><th>数量</th><th>金额说明</th></tr>\n'
            '</thead><tbody>\n'
            '  <tr>\n'
            '    <td>金额</td>\n'
            '    <td className="text-right">{order.total}</td>\n'
            '    <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>2</td>\n'
            '    <td>100 元</td>\n'
            '  </tr>\n'
            '  <tr><td>A</td><td className="tabular-nums">200</td>\n'
            '    <td className="text-end font-mono">3</td><td>200 元</td></tr>\n'
            '  <tr><td colSpan={4}>暂无数据</td></tr>\n'
            '</tbody></table>\n'
            '<table><tr><th>说明</th></tr><tr><td>金额</td></tr></table>\n'
            '<table><tr><th scope="row">价格</th><td>100</td></tr></table>\n'
            '<table><thead><tr><th>金额</th></tr></thead></table>\n'
            '<table><tbody><tr><td>普通单元格</td></tr></tbody></table>\n',
            [("6", "DS-005"), ("10", "DS-005"), ("15", "DS-005")],
        )

    def test_numeric_table_checks_standalone_rows_and_inherited_styles(self):
        self.assert_diagnostics(
            '<tr><th scope="row">金额</th><td>100</td></tr>\n'
            '<tr className="text-right tabular-nums"><th scope="row">金额</th><td>100</td></tr>\n'
            '<table className="tabular-nums"><thead><tr><th>金额</th></tr></thead>\n'
            '  <tbody style={{ textAlign: "end" }}><tr><td>100</td></tr></tbody>\n'
            '  <tbody><tr className="text-right"><td>200</td></tr></tbody>\n'
            '  <tbody><tr><td>300</td></tr></tbody>\n'
            '  <tbody className="text-right"><tr><td className="text-left">400</td></tr></tbody>\n'
            '  <tfoot><tr><th>合计</th></tr></tfoot>\n'
            '</table>\n'
            '<table><thead><tr><th colSpan="2">金额</th></tr></thead>\n'
            '  <tbody><tr><td>合计</td></tr></tbody></table>\n',
            [("1", "DS-005"), ("6", "DS-005"), ("7", "DS-005")],
        )

    def test_tight_line_height_does_not_match_larger_values(self):
        self.assert_diagnostics(
            '<p className="leading-[1]">Tight</p>\n'
            '<p style="line-height: 1">Tight</p>\n'
            '<p style="line-height: 1em;">Tight</p>\n'
            '<p className="leading-[1.25]" style="line-height: 1.5">Normal</p>\n'
            '<p style="line-height: 1.25em">Normal</p>\n',
            [("1", "DS-007"), ("2", "DS-007"), ("3", "DS-007")],
        )

    def test_tight_css_line_height_accepts_equivalent_values_and_units(self):
        self.assert_diagnostics(
            '<p style="line-height: 1%">Tight</p>\n'
            '<p style="line-height: 1pt">Tight</p>\n'
            '<p style="line-height: 1.0">Tight</p>\n'
            '<p style="line-height: 1.00rem">Tight</p>\n'
            '<p style="line-height: 1.25">Normal</p>\n',
            [("1", "DS-007"), ("2", "DS-007"), ("3", "DS-007"), ("4", "DS-007")],
        )

    def test_black_shadow_alpha_uses_the_documented_limit(self):
        cases = (
            ('<div style="box-shadow: 0 0 16px rgba(0, 0, 0, .45)" />', True),
            ('<div style={{ boxShadow: "0 0 20px rgba(0, 0, 0, 0.5)" }} />', True),
            ('<div className="shadow-[0_0_16px_rgba(0,_0,_0,_0.3)]" />', True),
            ('<div style="box-shadow: 0 4px 16px rgba(0,0,0,.2001)" />', True),
            ('<div style="box-shadow: 0 0 16px rgba(0,0,0,1)" />', True),
            ('<div className="shadow-[0_0_16px_rgba(0,0,0,1.0)]" />', True),
            ('<div style="box-shadow: 0 0 1px rgba(0,0,0,.1), 0 2px 5px rgb(0 0 0 / 21%)" />', True),
            ('<div style="box-shadow: 0 2px 16px rgba(0,0,0,.20)" />', False),
            ('<div style="box-shadow: 0 2px 16px rgba(0,0,8,.5); color: rgba(0,0,0,1)" />', False),
        )
        for source, violation in cases:
            with self.subTest(source=source):
                self.assert_diagnostics(source, [("1", "DS-010")] if violation else [])

    def test_black_shadow_defaults_to_fully_opaque_without_alpha(self):
        self.assert_diagnostics(
            '<div style="box-shadow: 0 4px 8px rgb(0 0 0)" />\n'
            '<div style={{ boxShadow: "0 4px 8px rgb(0, 0, 0)" }} />\n'
            '<div className="shadow-[0_4px_8px_rgb(0_0_0)]" />\n'
            '<div style="box-shadow: 0 4px 8px\n'
            '  rgb(0, 0, 0); color: rgb(0, 0, 0)" />\n'
            '<div style="box-shadow: 0 4px 8px\n'
            '  rgb(0 0 0 / 20%); color: rgb(0 0 0)" />\n'
            '<div style={{ boxShadow: "0 4px 8px rgb(0, 0, 8)" }} />\n',
            [("1", "DS-010"), ("2", "DS-010"), ("3", "DS-010"), ("4", "DS-010")],
        )

    def test_angular_audit_is_limited_to_literal_component_templates(self):
        self.assert_diagnostics(
            "import { Component } from '@angular/core';\n"
            "@Component({\n"
            "  options: { template: `<div class='border-black'></div>` },\n"
            "  styles: [`div { border: 1px solid #000; }`],\n"
            "  template: `\n"
            "    <div class='border-[#000]'>Test</div>\n"
            "  `,\n"
            "})\n"
            "export class App { color = 'border-black'; }\n",
            [("6", "DS-001")],
            ".component.ts",
        )
        source = (
            "import { Component } from '@angular/core';\n"
            "// @Component({ template: `<div class='border-black'></div>` })\n"
            "@Component({ templateUrl: './page.html' })\n"
            "const info = { template: `<div class='border-black'></div>` };\n"
        )
        for name in ("unrelated.ts", "external.component.ts"):
            target = self.root / name
            target.write_text(source, encoding="utf-8")
            self.assertEqual(self.run_audit(target).returncode, 2)
        result = self.run_audit(self.root)
        self.assertIn("发现目标待测代码文件: 1 个", result.stdout)

    def test_svelte_components_are_checked(self):
        self.assert_diagnostics(
            '<p class="leading-[1]">Label</p>\n',
            [("1", "DS-007")],
            ".svelte",
        )
        self.assert_diagnostics('<p class="leading-normal">Label</p>', [], ".svelte")

    def test_directory_diagnostics_are_sorted_by_file_then_rule(self):
        for name in ("z.tsx", "a.tsx"):
            (self.root / name).write_text(
                '<p className="leading-none" />\n<p className="border-black" />',
                encoding="utf-8",
            )
        result = self.run_audit(self.root)
        self.assertEqual(result.returncode, 1)
        self.assertEqual(
            re.findall(r"^文件: ([^\n]+)|\((DS-\d+) ", result.stdout, re.MULTILINE),
            [("a.tsx", ""), ("", "DS-001"), ("", "DS-007"),
             ("z.tsx", ""), ("", "DS-001"), ("", "DS-007")],
        )

    def test_missing_target_is_an_error(self):
        result = self.run_audit(self.root / "missing")
        self.assertEqual(result.returncode, 2)
        self.assertNotIn("未检测到", result.stdout)

    def test_directory_without_supported_files_is_an_error(self):
        (self.root / "notes.md").write_text("No frontend source", encoding="utf-8")
        result = self.run_audit(self.root)
        self.assertEqual(result.returncode, 2)
        self.assertNotIn("未检测到", result.stdout)

    def test_unsupported_file_is_an_error(self):
        target = self.root / "notes.md"
        target.write_text("No frontend source", encoding="utf-8")
        result = self.run_audit(target)
        self.assertEqual(result.returncode, 2)
        self.assertNotIn("未检测到", result.stdout)

    def test_unreadable_subdirectory_does_not_pass_a_partial_scan(self):
        (self.root / "clean.tsx").write_text("<main />", encoding="utf-8")
        private = self.root / "private"
        private.mkdir()
        (private / "bad.tsx").write_text('<div className="border-black" />', encoding="utf-8")
        private.chmod(0)
        try:
            if os.access(private, os.R_OK | os.X_OK):
                self.skipTest("当前用户可绕过目录权限，无法复现不可读目录")
            result = self.run_audit(self.root)
            self.assertEqual(result.returncode, 1)
            self.assertIn("private", result.stderr)
            self.assertNotIn("未检测到", result.stdout)
            self.assertNotIn("Traceback", result.stderr)
        finally:
            private.chmod(0o700)

    def test_clean_source_passes_from_another_working_directory(self):
        (self.root / "page.tsx").write_text("export default () => <main />;", encoding="utf-8")
        result = self.run_audit(self.root)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("未检测到", result.stdout)

    def test_violation_returns_failure(self):
        target = self.root / "page.tsx"
        target.write_text('<div className="border-black" />', encoding="utf-8")
        result = self.run_audit(target)
        self.assertEqual(result.returncode, 1)
        self.assertIn("DS-001", result.stdout)

    def test_emoji_in_action_controls_is_flagged_without_prose_false_positives(self):
        self.assert_diagnostics(
            '<p>🎉 欢迎使用新版工作台</p>\n'
            '<button type="button"><Sparkles className="w-4 h-4" /> 生成</button>\n'
            '<button type="button">\n  🚀 立即发布\n</button>\n'
            '<NavLink to="/home">🏠 首页</NavLink>\n'
            '<TabsTrigger value="hot">🔥 热门</TabsTrigger>\n',
            [("4", "DS-012"), ("6", "DS-012"), ("7", "DS-012")],
        )

    def test_narrow_fixed_width_text_inputs_respect_capacity_and_exceptions(self):
        self.assert_diagnostics(
            '<input type="checkbox" className="w-8" />\n'
            '<input type="radio" className="w-8" />\n'
            '<input type="text" maxLength={4} className="w-16" />\n'
            '<input type="text" className="w-full px-3" />\n'
            '<input type="text" className="min-w-[160px] px-3" />\n'
            '<input type="text" className="w-16 px-2" />\n'
            '<Input className="w-[64px] px-2" />\n',
            [("6", "DS-013"), ("7", "DS-013")],
        )

    def test_read_failure_is_reported_without_a_traceback(self):
        target = self.root / "invalid.tsx"
        target.write_bytes(b"\xff")
        result = self.run_audit(target)
        self.assertEqual(result.returncode, 1)
        self.assertIn("IO-ERR", result.stdout)
        self.assertNotIn("Traceback", result.stderr)


FIXTURES = Path(__file__).with_name("fixtures").resolve()
RULE_IDS = tuple(f"DS-{number:03}" for number in range(1, 14))


class RuleFixtureRegressionTests(unittest.TestCase):
    def run_audit(self, target):
        return subprocess.run(
            [sys.executable, "-B", str(SCRIPT), str(target)],
            cwd=FIXTURES,
            capture_output=True,
            text=True,
        )

    def test_positive_fixtures_report_the_expected_rule(self):
        for rule_id in RULE_IDS:
            with self.subTest(rule_id=rule_id):
                result = self.run_audit(FIXTURES / "positive" / f"{rule_id}.tsx")
                self.assertEqual(result.returncode, 1, result.stderr)
                self.assertIn(f"({rule_id} ", result.stdout)
                for other_id in RULE_IDS:
                    if other_id != rule_id:
                        self.assertNotIn(f"({other_id} ", result.stdout)

    def test_clean_fixtures_have_zero_false_positives(self):
        for rule_id in RULE_IDS:
            with self.subTest(rule_id=rule_id):
                result = self.run_audit(FIXTURES / "clean" / f"{rule_id}.tsx")
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertIn("未检测到", result.stdout)
                for other_id in RULE_IDS:
                    self.assertNotIn(f"({other_id} ", result.stdout)


if __name__ == "__main__":
    unittest.main()
