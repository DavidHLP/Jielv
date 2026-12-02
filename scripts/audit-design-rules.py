"""Run the packaged audit from the original repository path."""

from pathlib import Path
from runpy import run_path


if __name__ == "__main__":
    package = Path(__file__).resolve().parents[1] / "skills" / "b-end-design-system"
    run_path(str(package / "scripts" / "audit-design-rules.py"), run_name="__main__")
