#!/usr/bin/env python3
"""Stamp partials/header.html and partials/footer.html into every public page.

Idempotent: replaces the content between the marker comments
  <!-- site-header:start --> ... <!-- site-header:end -->
  <!-- site-footer:start --> ... <!-- site-footer:end -->
On first run (no markers yet) it wraps the existing <nav>...</nav> / <footer>...</footer>.
The site does not depend on client-side includes: the stamped HTML is what is served.
Usage: python3 scripts/stamp-partials.py [--check]   (--check exits 1 if anything is out of date)
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {"about/index.html", "brand/logo.html", "signature.html", "google82cc1934099676d7.html"}
PARTS = {
    "header": ("site-header", ROOT / "partials/header.html", r"<nav\b[^>]*>.*?</nav>"),
    "footer": ("site-footer", ROOT / "partials/footer.html", r"<footer\b[^>]*>.*?</footer>"),
}

def pages():
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT).as_posix()
        if rel in SKIP or rel.startswith(("partials/", "templates/", "brand/")):
            continue
        yield rel, p

def stamp(text, name):
    marker, path, legacy = PARTS[name]
    body = path.read_text(encoding="utf-8").strip("\n")
    block = f"<!-- {marker}:start -->\n{body}\n<!-- {marker}:end -->"
    pat = re.compile(rf"<!-- {marker}:start -->.*?<!-- {marker}:end -->", re.S)
    if pat.search(text):
        return pat.sub(lambda m: block, text, count=1), len(pat.findall(text))
    found = re.findall(legacy, text, re.S)
    if not found:
        return text, 0
    return re.sub(legacy, lambda m: block, text, count=1, flags=re.S), len(found)

def main():
    check = "--check" in sys.argv
    changed, problems = [], []
    for rel, p in pages():
        s = p.read_text(encoding="utf-8")
        o = s
        for name in PARTS:
            s, n = stamp(s, name)
            if n != 1:
                problems.append(f"{rel}: {name} matches={n}")
        if s != o:
            changed.append(rel)
            if not check:
                p.write_text(s, encoding="utf-8")
    print(("out of date: " if check else "stamped: ") + (", ".join(changed) or "none"))
    for x in problems:
        print("PROBLEM", x)
    return 1 if problems or (check and changed) else 0

if __name__ == "__main__":
    sys.exit(main())
