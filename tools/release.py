#!/usr/bin/env python3
"""Make one release: bump the version, commit with a clear name, optionally push.

    python tools/release.py patch "চাকরি: বিষয় তিন কলামে"
    python tools/release.py minor "নতুন ফিচারের নাম" --push

What it does
  1. Reads APP_VERSION from js/config.js and bumps it (patch, minor or major).
  2. Writes the new version into js/config.js (the profile page shows it).
  3. Puts the same version in every ?v= of index.html and sw.js and in the service-worker
     cache name, so phones fetch the new files. It edits the committed (HEAD) copy of those
     two files and stages that, so unrelated unfinished edits in your working copy stay out.
  4. Commits what is already staged, plus the version files, as "v<version> · <title>".
  5. With --push, pushes the branch.

Stage your own files first (git add ...), then run this. Nothing else is staged for you.
"""
import re
import subprocess
import sys

CONFIG = "js/config.js"
TRAILER = "\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n"


def git(*args, data=None):
    out = subprocess.run(["git", *args], capture_output=True, input=data, check=True)
    return out.stdout.decode("utf-8")


def bump(version, level):
    major, minor, patch = (int(x) for x in version.split("."))
    if level == "major":
        return f"{major + 1}.0.0"
    if level == "minor":
        return f"{major}.{minor + 1}.0"
    return f"{major}.{minor}.{patch + 1}"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    push = "--push" in sys.argv
    if len(args) != 2 or args[0] not in ("patch", "minor", "major"):
        sys.exit(__doc__)
    level, title = args

    config = open(CONFIG, encoding="utf-8", newline="").read()
    found = re.search(r'const APP_VERSION = "(\d+\.\d+\.\d+)";', config)
    if not found:
        sys.exit("APP_VERSION not found in js/config.js")
    version = bump(found.group(1), level)

    open(CONFIG, "w", encoding="utf-8", newline="").write(
        config.replace(found.group(0), f'const APP_VERSION = "{version}";'))
    git("add", CONFIG)

    for path in ("index.html", "sw.js"):
        text = git("show", f"HEAD:{path}")
        text = re.sub(r"\?v=[A-Za-z0-9_.\-]+", f"?v={version}", text)
        text = re.sub(r"(CACHE_NAME = ')[^']+(')", rf"\g<1>conceptmcq-v{version}\g<2>", text)
        blob = git("hash-object", "-w", "--stdin", data=text.encode("utf-8")).strip()
        git("update-index", "--cacheinfo", f"100644,{blob},{path}")

    git("commit", "-m", f"v{version} · {title}{TRAILER}")
    print(f"v{version} · {title}")
    if push:
        print(git("push", "origin", "HEAD").strip() or "pushed")


if __name__ == "__main__":
    main()
