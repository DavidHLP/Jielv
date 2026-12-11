import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote_to_bytes


ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "DavidHLP/Jielv"
SKILL = "jielv"
PACKAGE = ROOT / "skills" / SKILL
INSTALL_REF = os.environ.get("JIELV_INSTALL_REF")
AGENT_DIRS = {"codex": ".agents", "claude-code": ".claude"}
REFERENCES = (
    "01-design-tokens-and-foundations.md",
    "02-primitive-components.md",
    "03-overlays-dialog-drawer.md",
    "04-composite-components.md",
    "05-page-templates-and-archetypes.md",
    "06-component-priority-and-anti-patterns.md",
    "07-design-system-audit-checklist.md",
    "08-cross-platform-ui-terminology.md",
    "09-frontend-engineering-essentials.md",
)
TEMPLATES = ("dashboard", "detail", "form", "list")
TEXTURED_GRADIENTS = (
    "indigo-hour",
    "cedar-smoke",
    "moon-haze",
    "kyoto-dusk",
    "harbor-dawn",
    "moss-light",
    "yuzu-grove",
    "aurora-field",
    "sage-horizon",
    "kelp-forest",
    "low-tide",
    "fuji-morning",
    "snow-country",
    "lantern-dusk",
    "tottori-dunes",
    "autumn-ridge",
    "persimmon-haze",
    "plum-ember",
    "shrine-gate",
    "red-horizon",
)
JAPANESE_GRADIENTS = (
    "akane",
    "seiji",
    "kohaku",
    "fuji",
    "koke",
    "benibana",
    "ruri",
    "hinoki",
    "shiso",
    "sumi",
)


class EditorRuleTests(unittest.TestCase):
    def test_standalone_rules_match(self):
        cursor = ROOT / ".cursorrules"
        windsurf = ROOT / ".windsurfrules"
        for rules in (cursor, windsurf):
            self.assertFalse(rules.is_symlink(), rules)
            self.assertIn("异常与结果页", rules.read_text(encoding="utf-8"))
        self.assertEqual(cursor.read_bytes(), windsurf.read_bytes())


class SkillInstallTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory(prefix="jielv install ")
        self.addCleanup(directory.cleanup)
        self.project = Path(directory.name) / "project"
        self.project.mkdir()
        self.run_command("git", "init", "--quiet")

    def run_command(self, *command, env=None, expected_exit=0):
        result = subprocess.run(
            command, cwd=self.project, capture_output=True, text=True, env=env, timeout=120
        )
        self.assertEqual(result.returncode, expected_exit, result.stdout + result.stderr)
        return result.stdout

    def assert_nonempty_file(self, path):
        self.assertTrue(path.is_file(), path)
        self.assertGreater(path.stat().st_size, 0, path)

    def assert_usable_skill(self, installed):
        self.assertFalse(installed.is_symlink(), installed)
        self.assertEqual(
            {entry.name for entry in installed.iterdir()},
            {
                "SKILL.md",
                "LICENSE",
                "components.manifest.json",
                "design-dna.manifest.json",
                "glossary.manifest.json",
                "references",
                "scripts",
                "templates",
            },
        )
        for entry in installed.rglob("*"):
            self.assertFalse(entry.is_symlink(), entry)
        skill_text = (installed / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn(f"name: {SKILL}", skill_text)
        self.assertIn("(./design-dna.manifest.json)", skill_text)
        self.assertIn("(./glossary.manifest.json)", skill_text)
        for reference in REFERENCES:
            self.assertIn(f"(./references/{reference})", skill_text)
            self.assert_nonempty_file(installed / "references" / reference)
        self.assert_nonempty_file(installed / "templates/README.md")
        for page in TEMPLATES:
            for relative_path in (
                f"{page}-page-template.tsx",
                f"vue/{page}-page-template.vue",
                f"angular/{page}-page-template.component.ts",
                f"svelte/{page}-page-template.svelte",
            ):
                template_path = installed / "templates" / relative_path
                self.assert_nonempty_file(template_path)
                template_text = template_path.read_text(encoding="utf-8")
                self.assertNotIn("gradient-palettes", template_text)
                self.assertNotIn("--jielv-textured-gradient-", template_text)
                self.assertNotIn("--jielv-japanese-gradient-", template_text)
        self.assert_gradient_palettes(installed, skill_text)
        manifest = json.loads((installed / "components.manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest["name"], SKILL)
        self.assertTrue(manifest["components"])
        component_names = {item["name"] for item in manifest["components"]}
        for expected_component in ("Select", "Dropdown", "ActionSheet", "Snackbar", "SplitPane"):
            self.assertIn(expected_component, component_names)
        for item in manifest["components"]:
            self.assertTrue(item.get("useWhen"), item["name"])
            self.assertTrue(item.get("avoidWhen"), item["name"])
            self.assertTrue(item.get("doNot"), item["name"])
        self.assert_design_dna_manifest(installed)
        self.assert_glossary_manifest(installed)
        self.assert_reference_consistency(installed, skill_text)
        self.assertEqual((installed / "LICENSE").read_bytes(), (ROOT / "LICENSE").read_bytes())
        clean = self.project / "clean.tsx"
        clean.write_text("<main />", encoding="utf-8")
        violation = self.project / "violation.tsx"
        violation.write_text('<div className="border-black" />', encoding="utf-8")
        audit = installed / "scripts/audit-design-rules.py"
        self.run_command(sys.executable, "-B", str(audit), str(clean))
        self.run_command(
            sys.executable,
            "-B",
            str(audit),
            str(installed / "templates/gradient-palettes/index.html"),
        )
        output = self.run_command(sys.executable, "-B", str(audit), str(violation), expected_exit=1)
        self.assertIn("DS-001", output)

    def assert_design_dna_manifest(self, installed):
        dna = json.loads((installed / "design-dna.manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(dna["name"], SKILL)
        modes = dna.get("surfaceModes")
        self.assertTrue(isinstance(modes, list) and len(modes) == 5)
        self.assertEqual(
            {mode["id"] for mode in modes},
            {
                "mode-a-workstation",
                "mode-b-conversion",
                "mode-c-content-control",
                "mode-d-ai-assistant",
                "mode-e-brand-editorial",
            },
        )
        for mode in modes:
            self.assertTrue(mode.get("coreRules"), mode["id"])
            self.assert_nonempty_file(installed / mode["reference"])
        self.assertTrue(dna.get("invariants"))
        env_profiles = dna.get("environmentProfiles")
        self.assertTrue(isinstance(env_profiles, list) and env_profiles)
        self.assertEqual(
            {profile["id"] for profile in env_profiles},
            {"office-high-dpi", "outdoor-field-glare", "low-trust-first-time"},
        )
        required_fields = dna.get("themeDnaSchema", {}).get("requiredFields", [])
        self.assertIn("environmentProfile", required_fields)
        self.assertTrue(dna.get("feedbackCompiler"))
        for item in dna["feedbackCompiler"]:
            self.assertTrue(item.get("colloquial"))
            self.assertTrue(item.get("actions"))
            self.assert_nonempty_file(installed / item["reference"])

    def assert_glossary_manifest(self, installed):
        glossary = json.loads((installed / "glossary.manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(glossary["name"], SKILL)
        self.assertTrue(isinstance(glossary.get("entries"), list) and glossary["entries"])
        seen_ids = set()
        str_fields = ("id", "term", "english", "category", "reference")
        list_fields = ("aliases", "platforms", "useWhen", "avoidWhen", "rules")
        heading_slugs_cache = {}
        for entry in glossary["entries"]:
            for key in str_fields:
                value = entry.get(key)
                self.assertIsInstance(value, str, f"{entry.get('id')}.{key}")
                self.assertTrue(value.strip(), f"{entry.get('id')}.{key} is empty")
            for key in list_fields:
                value = entry.get(key)
                self.assertIsInstance(value, list, f"{entry.get('id')}.{key}")
                self.assertTrue(value, f"{entry.get('id')}.{key} is empty")
                for item in value:
                    self.assertIsInstance(item, str, f"{entry.get('id')}.{key}")
                    self.assertTrue(item.strip(), f"{entry.get('id')}.{key} contains blank item")
            self.assertNotIn(entry["id"], seen_ids)
            seen_ids.add(entry["id"])
            ref_parts = entry["reference"].split("#", 1)
            ref_path = installed / ref_parts[0]
            self.assert_nonempty_file(ref_path)
            if len(ref_parts) == 2:
                anchor = ref_parts[1]
                if ref_path not in heading_slugs_cache:
                    slugs = set()
                    for line in ref_path.read_text(encoding="utf-8").splitlines():
                        match = re.match(r"^#{1,6}\s+(.*)$", line)
                        if match:
                            heading = match.group(1).strip().lower()
                            heading = re.sub(r"[^\w\s-]", "", heading)
                            heading = heading.replace(" ", "-")
                            slugs.add(heading)
                    heading_slugs_cache[ref_path] = slugs
                self.assertIn(anchor, heading_slugs_cache[ref_path], entry["reference"])
        for expected_id in (
            "typing-indicator",
            "context-menu",
            "section-index",
            "capsule-button",
            "skeleton",
            "pull-to-refresh",
            "tabs",
            "tab-bar",
            "page-control",
            "empty-state",
            "touch-target",
            "prompt-chips",
            "shared-element-transition",
            "structured-insight-card",
            "compact-ranking-list",
            "select-vs-dropdown",
            "action-sheet",
            "snackbar",
            "inline-alert",
            "tour",
            "lightbox",
            "split-pane",
            "middle-truncation",
            "liquid-glass-control-layer",
            "topology-collapse-graph",
        ):
            self.assertIn(expected_id, seen_ids)

    def assert_reference_consistency(self, installed, skill_text):
        ref02 = (installed / "references/02-primitive-components.md").read_text(encoding="utf-8")
        ref06 = (installed / "references/06-component-priority-and-anti-patterns.md").read_text(encoding="utf-8")
        ref07 = (installed / "references/07-design-system-audit-checklist.md").read_text(encoding="utf-8")
        self.assertNotIn("3-5 个选项", ref02)
        self.assertNotIn("> 6 个", ref06)
        self.assertIn(">= 5 个选项", ref02)
        self.assertIn(">= 5 项", ref06)
        self.assertIn(">= 5` 项", ref07)
        self.assertIn("48 项", ref07)
        self.assertIn("48 项", skill_text)

    def assert_gradient_palettes(self, installed, skill_text):
        css_path = installed / "templates/gradient-palettes/gradient-palettes.css"
        html_path = installed / "templates/gradient-palettes/index.html"
        self.assert_nonempty_file(css_path)
        self.assert_nonempty_file(html_path)
        self.assertIn("./templates/gradient-palettes/gradient-palettes.css", skill_text)
        self.assertIn("./templates/gradient-palettes/index.html", skill_text)

        css_text = css_path.read_text(encoding="utf-8")
        html_text = html_path.read_text(encoding="utf-8")
        self.assertIn('href="./gradient-palettes.css"', html_text)

        css_without_comments = re.sub(r"/\*.*?\*/", "", css_text, flags=re.S)
        blocks = re.findall(r"([^{}]+)\{([^{}]*)\}", css_without_comments)
        self.assertEqual([selector.strip() for selector, _ in blocks], [":root"])

        root_body = blocks[0][1]
        # Match each quoted URL whole so semicolons inside SVGs stay in the value.
        declarations = [
            item.strip() for item in re.findall(r'(?:url\("[^"]*"\)|[^;])+', root_body)
            if item.strip()
        ]
        self.assertTrue(declarations)
        css_props = {}
        for decl in declarations:
            self.assertIn(":", decl, decl)
            prop, val = decl.split(":", 1)
            prop = prop.strip()
            self.assertTrue(prop.startswith("--"), f"Non-custom property in :root: {decl}")
            self.assertNotIn(prop, css_props, f"Duplicate CSS variable: {prop}")
            css_props[prop] = val.strip()

        texture_tokens = [key for key in css_props if key.startswith("--jielv-texture-")]
        self.assertEqual(len(texture_tokens), 20)
        for token in texture_tokens:
            with self.subTest(texture=token):
                data_uri = re.fullmatch(r'url\("data:image/svg\+xml,([^"]+)"\)', css_props[token])
                self.assertIsNotNone(data_uri)
                svg = ET.fromstring(unquote_to_bytes(data_uri.group(1)))
                self.assertEqual(svg.tag, "{http://www.w3.org/2000/svg}svg")
                width, height = (int(svg.attrib[axis]) for axis in ("width", "height"))
                self.assertGreater(width, 0)
                self.assertGreater(height, 0)
                if token == "--jielv-texture-ascii":
                    self.assertLessEqual(height, 72)
                    glyphs = set("".join(node.text or "" for node in svg.findall(".//{*}text")))
                    self.assertLessEqual(set(".:-=+*#%@"), glyphs)
                if token == "--jielv-texture-bayer-dither":
                    self.assertEqual((width, height), (40, 40))
                    self.assert_bayer_dither_period(svg)

        textured_tokens = [k for k in css_props if k.startswith("--jielv-textured-gradient-")]
        expected_textured = {f"--jielv-textured-gradient-{slug}" for slug in TEXTURED_GRADIENTS}
        self.assertEqual(len(textured_tokens), 20)
        self.assertEqual(set(textured_tokens), expected_textured)

        base_tokens = [k for k in css_props if k.startswith("--jielv-textured-base-")]
        expected_bases = {f"--jielv-textured-base-{slug}" for slug in TEXTURED_GRADIENTS}
        self.assertEqual(len(base_tokens), 20)
        self.assertEqual(set(base_tokens), expected_bases)

        japanese_tokens = [k for k in css_props if k.startswith("--jielv-japanese-gradient-")]
        expected_japanese = {f"--jielv-japanese-gradient-{slug}" for slug in JAPANESE_GRADIENTS}
        self.assertEqual(len(japanese_tokens), 10)
        self.assertEqual(set(japanese_tokens), expected_japanese)

        expected_cards = {}
        for slug in TEXTURED_GRADIENTS:
            token = f"--jielv-textured-gradient-{slug}"
            base_val = css_props[f"--jielv-textured-base-{slug}"]
            stops = re.findall(r"var\((--jielv-color-[a-z0-9-]+)\)\s+(\d+%)", base_val)
            self.assertEqual(len(stops), 5, slug)
            expected_stops = []
            for idx, (stop_var, pct) in enumerate(stops):
                self.assertEqual(stop_var, f"--jielv-color-{slug}-{idx}")
                hex_val = css_props[stop_var]
                self.assertRegex(hex_val, r"^#[0-9a-f]{6}$")
                expected_stops.append((stop_var, hex_val.upper(), pct))
            expected_cards[token] = expected_stops

        for slug in JAPANESE_GRADIENTS:
            token = f"--jielv-japanese-gradient-{slug}"
            grad_val = css_props[token]
            stops = re.findall(r"var\((--jielv-color-[a-z0-9-]+)\)\s+(\d+%)", grad_val)
            self.assertEqual(len(stops), 4, slug)
            expected_stops = []
            for idx, (stop_var, pct) in enumerate(stops):
                self.assertEqual(stop_var, f"--jielv-color-{slug}-{idx}")
                hex_val = css_props[stop_var]
                self.assertRegex(hex_val, r"^#[0-9a-f]{6}$")
                expected_stops.append((stop_var, hex_val.upper(), pct))
            expected_cards[token] = expected_stops

        cards = re.findall(r'<article class="palette-card">(.*?)</article>', html_text, flags=re.S)
        self.assertEqual(len(cards), 30)
        seen_tokens = set()
        for card in cards:
            preview_match = re.search(r"--preview-bg:\s*var\((--jielv-[a-z0-9-]+)\)", card)
            token_match = re.search(r'<div class="token-line">([^<]+)</div>', card)
            self.assertIsNotNone(preview_match)
            self.assertIsNotNone(token_match)
            token = preview_match.group(1)
            self.assertEqual(token_match.group(1).strip(), token)
            self.assertNotIn(token, seen_tokens)
            seen_tokens.add(token)

            swatches = re.findall(
                r'--swatch-color:\s*var\((--jielv-color-[a-z0-9-]+)\)"></span>'
                r'<span class="swatch-hex">(#[0-9A-Fa-f]{6})</span>'
                r'<span class="swatch-stop">(\d+%)</span>',
                card,
            )
            self.assertEqual(
                [(var, hx.upper(), pct) for var, hx, pct in swatches],
                expected_cards[token],
                token,
            )
        self.assertEqual(seen_tokens, set(expected_cards))

        style_match = re.search(r"<style>(.*?)</style>", html_text, flags=re.S)
        self.assertIsNotNone(style_match)
        font_sizes = {float(v) for v in re.findall(r"font-size:\s*([0-9.]+)px", style_match.group(1))}
        self.assertLessEqual(len(font_sizes), 4, font_sizes)
        self.assertGreaterEqual(min(font_sizes), 12.0, font_sizes)

    def assert_bayer_dither_period(self, svg):
        self.assertEqual(svg.attrib["viewBox"], "0 0 40 40")
        paths = svg.findall("{*}path")
        self.assertEqual({path.attrib["fill"] for path in paths}, {"#ffffff", "#5a1d10"})
        square = r"M(\d+) (\d+)h4v4h-4Z"
        cells = {}
        for path in paths:
            data = path.attrib["d"]
            self.assertRegex(data, rf"^(?:{square})+$")
            for x, y in re.findall(square, data):
                position = (int(x), int(y))
                for axis in position:
                    self.assertIn(axis, range(0, 40, 5))
                self.assertNotIn(position, cells)
                cells[position] = path.attrib["fill"]

        # Any shorter period on the 5px grid would also repeat at 20px.
        for dx, dy in ((20, 0), (0, 20)):
            shifted = {((x + dx) % 40, (y + dy) % 40): fill for (x, y), fill in cells.items()}
            self.assertNotEqual(cells, shifted, f"Bayer tile repeats at offset {(dx, dy)}")

    def test_manual_copy_is_self_contained(self):
        installed = self.project / ".agents" / "skills" / SKILL
        shutil.copytree(PACKAGE, installed, symlinks=True)
        self.assert_usable_skill(installed)

    @unittest.skipUnless(INSTALL_REF, "set JIELV_INSTALL_REF=local or a public commit SHA")
    def test_gh_installs_by_name_for_each_agent(self):
        # gh records even project installs in a lockfile under the user's home.
        github_config = os.environ.get("GH_CONFIG_DIR")
        if not github_config:
            config_home = os.environ.get("XDG_CONFIG_HOME")
            app_data = os.environ.get("APPDATA")
            if config_home:
                github_config = Path(config_home) / "gh"
            elif os.name == "nt" and app_data:
                github_config = Path(app_data) / "GitHub CLI"
            else:
                github_config = Path.home() / ".config" / "gh"
        home = self.project.parent / "home"
        home.mkdir()
        env = {
            **os.environ,
            "HOME": str(home),
            "USERPROFILE": str(home),
            "GH_CONFIG_DIR": str(Path(github_config).resolve()),
            "GH_HOST": "github.com",
            "GH_PROMPT_DISABLED": "1",
        }
        source = (
            (str(ROOT), SKILL, "--from-local")
            if INSTALL_REF == "local"
            else (REPOSITORY, SKILL, "--pin", INSTALL_REF)
        )
        for agent, directory in AGENT_DIRS.items():
            with self.subTest(agent=agent):
                self.run_command(
                    "gh", "skill", "install", *source, "--agent", agent, "--scope", "project",
                    env=env,
                )
                if INSTALL_REF != "local":
                    installed = json.loads(self.run_command(
                        "gh", "skill", "list", "--agent", agent, "--scope", "project",
                        "--json", "skillName,version,pinned", env=env,
                    ))
                    self.assertEqual(installed, [
                        {"skillName": SKILL, "version": INSTALL_REF, "pinned": True},
                    ])
                self.assert_usable_skill(self.project / directory / "skills" / SKILL)

    @unittest.skipUnless(INSTALL_REF, "set JIELV_INSTALL_REF=local or a public commit SHA")
    def test_skills_installs_by_name_for_each_agent(self):
        source = str(ROOT) if INSTALL_REF == "local" else f"{REPOSITORY}#{INSTALL_REF}"
        self.run_command(
            "npx", "--yes", "skills@1.10.0", "add", source, "--skill", SKILL,
            "--agent", *AGENT_DIRS, "--copy", "--yes",
            env={**os.environ, "DISABLE_TELEMETRY": "1", "GH_HOST": "github.com"},
        )
        for agent, directory in AGENT_DIRS.items():
            with self.subTest(agent=agent):
                self.assert_usable_skill(self.project / directory / "skills" / SKILL)
