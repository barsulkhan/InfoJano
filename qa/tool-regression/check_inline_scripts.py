#!/usr/bin/env python3
"""Parse inline JavaScript blocks from every root HTML page and syntax-check them with Node."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
JS_TYPES = {"", "text/javascript", "application/javascript", "module"}
NON_JS_TYPES = {"application/ld+json", "application/json", "importmap"}

class InlineScriptParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.scripts = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        if tag.lower() != "script":
            return
        attrs = dict(attrs)
        if attrs.get("src"):
            self.current = None
            return
        kind = (attrs.get("type") or "").strip().lower()
        if kind in NON_JS_TYPES or kind not in JS_TYPES:
            self.current = None
            return
        self.current = {"kind": kind, "parts": []}
        self.scripts.append(self.current)

    def handle_data(self, data):
        if self.current is not None:
            self.current["parts"].append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "script":
            self.current = None

def main():
    failures = []
    checked = 0
    pages = sorted(ROOT.rglob("*.html"))
    for page in pages:
        parser = InlineScriptParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for index, script in enumerate(parser.scripts, start=1):
            source = "".join(script["parts"]).strip()
            if not source:
                continue
            checked += 1
            suffix = ".mjs" if script["kind"] == "module" else ".js"
            with tempfile.NamedTemporaryFile("w", suffix=suffix, encoding="utf-8") as temp:
                temp.write(source)
                temp.flush()
                result = subprocess.run(
                    ["node", "--check", temp.name],
                    capture_output=True,
                    text=True,
                )
            if result.returncode:
                detail = (result.stderr or result.stdout).strip()
                failures.append(f"{page.relative_to(ROOT)} inline script #{index}: {detail}")
    print(f"Checked {checked} inline JavaScript blocks across {len(pages)} HTML pages.")
    if failures:
        print("\n".join(failures))
        raise SystemExit(1)
    print("All inline JavaScript blocks passed syntax validation.")

if __name__ == "__main__":
    main()
