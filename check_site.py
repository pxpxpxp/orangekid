"""Validate the published guide and links to it. No network access required."""
from html.parser import HTMLParser
from pathlib import Path
from zlib import crc32
from urllib.parse import unquote, urlsplit
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / "docs"
HTML = (DOCS / "index.html").read_text(encoding="utf-8")
VOID = set("area base br col embed hr img input link meta param source track wbr".split())


class Guide(HTMLParser):
    def __init__(self):
        super().__init__()
        self.nodes = []
        self.stack = []

    def handle_starttag(self, tag, attrs):
        parent = self.stack[-1] if self.stack else None
        node = dict(tag=tag, attrs=dict(attrs), parent=parent, text="")
        if tag not in VOID:
            self.stack.append(len(self.nodes))
        self.nodes.append(node)

    def handle_endtag(self, tag):
        current = self.nodes[self.stack.pop()]["tag"]
        assert current == tag, (current, tag)

    def handle_data(self, data):
        if self.stack:
            self.nodes[self.stack[-1]]["text"] += data


parser = Guide()
parser.feed(HTML)
parser.close()
assert not parser.stack
if sys.argv[1:] == ["--dom"]:
    print(json.dumps(parser.nodes))
    sys.exit()

from PIL import Image

ids, chapters, nav, refs, images, targets = set(), [], [], [], set(), set()
for node in parser.nodes:
    attr = node["attrs"]
    if "id" in attr:
        assert attr["id"] not in ids, attr["id"]
        ids.add(attr["id"])
    if "chapter" in attr.get("class", "").split():
        assert ("hidden" in attr) == bool(chapters), attr
        chapters.append(attr["id"])
    if "data-page" in attr:
        nav.append(attr["data-page"])
        assert attr["href"] == "#" + attr["data-page"], attr
    for key in ("for", "aria-labelledby", "aria-describedby", "aria-controls"):
        targets.update(attr.get(key, "").split())
    for key in ("href", "src", "poster"):
        if key in attr:
            refs.append(attr[key])
    if node["tag"] == "img":
        assert attr.get("alt", "").strip(), attr
        images.add(attr["src"])
    if "poster" in attr:
        images.add(attr["poster"])

assert len(chapters) == 10 and nav == chapters, (chapters, nav)
assert not targets - ids, targets - ids
assert "<title>Zelda 64: Orange Kid" in HTML
assert "gamma" not in ids and "brightness comparison" not in HTML.lower()

files, fragments = set(), set()


def check_link(url, base):
    link = urlsplit(url)
    path = unquote(link.path)
    if link.hostname == "orangekid.monster":
        base = DOCS
    elif link.hostname == "github.com" and path.startswith("/pxpxpxp/orangekid/blob/main/"):
        base, path = ROOT, path.split("/main/", 1)[1]
    elif link.scheme or link.netloc:
        return
    file = (base / path.lstrip("/")).resolve() if path.strip("/") else DOCS / "index.html"
    assert file.is_relative_to(ROOT) and file.is_file() and file.stat().st_size, url
    files.add(file)
    key = unquote(link.fragment)
    if key and file == DOCS / "index.html":
        assert key in ids, url
        fragments.add(key)
    if key and file.suffix == ".md":
        headings = re.findall(r"^#+ (.+)$", file.read_text(encoding="utf-8"), re.M)
        assert key in [h.lower().replace(" ", "-") for h in headings], url


for ref in refs:
    check_link(ref, DOCS)
for url in re.findall(r"""url\(['"]?([^)'"]+)""", (DOCS / "style.css").read_text()):
    check_link(url, DOCS)
for file in (ROOT / "README.md", DOCS / "downloads/README.md", ROOT / "optional/hud-free/README.md"):
    for url in re.findall(r"\]\(([^)]+)\)", file.read_text(encoding="utf-8")):
        check_link(url, file.parent)
for name in images:
    with Image.open(DOCS / unquote(urlsplit(name).path)) as image:
        image.verify()

downloads = DOCS / "downloads"
notes = (downloads / "Orange_Kid_v1.2_Release_Notes.txt").read_text(encoding="utf-8")
for url in re.findall(r"https://orangekid\.monster/\S+", notes):
    check_link(url, DOCS)
hashes = dict(re.findall(r"(\S+\.bps)\s+BPS SHA-256\s+([0-9a-f]{64})", notes))
for row in (downloads / "Orange_Kid_480i_HUD_Free_SHA256.txt").read_text().splitlines():
    digest, name = row.split()
    if name.endswith(".bps"):
        hashes[name] = digest
patches = [p for p in refs if p.endswith(".bps")]
assert len(patches) == 5 and set(patches) == {"downloads/" + name for name in hashes}
assert [p for p in patches if "Fat_Orange_Kid" in p] == [
    "downloads/Fat_Orange_Kid_480i_16x9_HUD_Free_R9B.bps",
    "downloads/Fat_Orange_Kid_480i_16x9_HUD_Free_R9.bps",
]
for file in files:
    if file.suffix == ".bps":
        patch = file.read_bytes()
        assert patch.startswith(b"BPS1"), file
        assert int.from_bytes(patch[-12:-8], "little") == 0xCD16C529, file  # US 1.0
        assert int.from_bytes(patch[-4:], "little") == crc32(patch[:-4]), file
for name, digest in hashes.items():
    assert hashlib.sha256((downloads / name).read_bytes()).hexdigest() == digest, name
print(f"PASS  {len(chapters)} chapters, {len(fragments)} fragment targets, {len(files)} local files, "
      f"{len(images)} images and posters, {len(patches)} patch checksums")
