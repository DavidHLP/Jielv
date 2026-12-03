import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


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
)
TEMPLATES = ("dashboard", "detail", "form", "list")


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
            {"SKILL.md", "LICENSE", "components.manifest.json", "references", "scripts", "templates"},
        )
        for entry in installed.rglob("*"):
            self.assertFalse(entry.is_symlink(), entry)
        skill_text = (installed / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn(f"name: {SKILL}", skill_text)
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
                self.assert_nonempty_file(installed / "templates" / relative_path)
        manifest = json.loads((installed / "components.manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest["name"], SKILL)
        self.assertTrue(manifest["components"])
        self.assertEqual((installed / "LICENSE").read_bytes(), (ROOT / "LICENSE").read_bytes())
        clean = self.project / "clean.tsx"
        clean.write_text("<main />", encoding="utf-8")
        violation = self.project / "violation.tsx"
        violation.write_text('<div className="border-black" />', encoding="utf-8")
        audit = installed / "scripts/audit-design-rules.py"
        self.run_command(sys.executable, "-B", str(audit), str(clean))
        output = self.run_command(sys.executable, "-B", str(audit), str(violation), expected_exit=1)
        self.assertIn("DS-001", output)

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
