"""Checks the skills' links and builds explorables.plugin, a zip of what users need (no evals or examples).

Run from anywhere: python scripts/package.py
"""
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
files = [ROOT / ".claude-plugin/plugin.json", ROOT / "README.md", ROOT / "LICENSE"]
files += [f for f in sorted((ROOT / "skills").rglob("*")) if f.is_file() and "evals" not in f.parts]

broken = []
for md in (f for f in files if f.suffix == ".md" and "skills" in f.parts):
    for link in re.findall(r"\]\(([^)#]+)\)", md.read_text(encoding="utf8")):
        if not link.startswith("http") and not (md.parent / link).exists():
            broken.append(f"{md.relative_to(ROOT)}: {link}")
if broken:
    sys.exit("Broken links:\n" + "\n".join(broken))

out = ROOT / "explorables.plugin"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(f, f.relative_to(ROOT).as_posix())
print(f"{out.name}: {len(files)} files, {out.stat().st_size:,} bytes")
