#!/usr/bin/env python3
"""Stamp partials/header.html and partials/footer.html into every public page.

Idempotent: replaces the content between the marker comments
  <!-- site-header:start --> ... <!-- site-header:end -->
  <!-- site-footer:start --> ... <!-- site-footer:end -->
On first run (no markers yet) it wraps the existing <nav>...</nav> / <footer>...</footer>.
The site does not depend on client-side includes: the stamped HTML is what is served.
About page exception: the footer of about/index.html is derived from partials/footer.html
with only the AI disclosure sentence removed (the page carries its own version).
The following Editorial standards link and the rest of the footer stay unchanged.
Usage: python3 scripts/stamp-partials.py [--check]   (--check exits 1 if anything is out of date)
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {"brand/logo.html", "signature.html", "google82cc1934099676d7.html"}
PARTS = {
    "header": ("site-header", ROOT / "partials/header.html", r"<nav\b[^>]*>.*?</nav>"),
    "footer": ("site-footer", ROOT / "partials/footer.html", r"<footer\b[^>]*>.*?</footer>"),
}

FOOTER_AI_LINE = "Devid Egli reads every page of every Casa Scripta book and directs every fix. AI tools help with the writing and the design, and nothing is published until he approves it. "
FOOTER_WITHOUT_AI_LINE = {"about/index.html"}

def pages():
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT).as_posix()
        if rel in SKIP or rel.startswith(("partials/", "templates/", "brand/")):
            continue
        yield rel, p

def stamp(text, name, rel=None):
    marker, path, legacy = PARTS[name]
    body = path.read_text(encoding="utf-8").strip("\n")
    if name == "footer" and rel in FOOTER_WITHOUT_AI_LINE:
        if body.count(FOOTER_AI_LINE) != 1:
            raise SystemExit(f"{rel}: expected the AI disclosure sentence exactly once in {path}")
        body = body.replace(FOOTER_AI_LINE, "", 1)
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
            s, n = stamp(s, name, rel)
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
