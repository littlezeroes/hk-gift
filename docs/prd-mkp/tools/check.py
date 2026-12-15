#!/usr/bin/env python3
"""Validate a PRD-MKP HTML draft against the kit. Usage: python3 check.py drafts/PRD-MKP-0X.html"""
import re
import sys
from html.parser import HTMLParser

MAX_CHARS = 105000
ALLOWED = {"h2", "h3", "h4", "h5", "p", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td",
           "strong", "em", "code", "br", "a", "span", "time", "div", "input"}
VOID = {"br", "input"}
ROWS = ["Mã US", "Tên US", "Mục tiêu của User", "Pre-condition", "Post-condition", "User Flow (Steps)",
        "Design/Mockup", "Acceptance Criteria", "Logic xử lý", "Data requirement", "Corner Cases"]
SECTIONS = ["0. Document Setting", "1. Executive Summary", "2. The Customer Problem", "3. Target Customers",
            "4. Solution Overview", "5. User Stories & Requirements", "6. Success Metrics",
            "7. Risks & Assumptions", "8. Timeline & Milestones", "9. Stakeholders & Team",
            "10. PRD Quality Checklist", "A. Competitive Analysis & UX Benchmark", "B. Evidences & Ref"]


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors, self.headings, self.cur, self.text = [], [], [], None, []

    def handle_starttag(self, tag, attrs):
        if tag not in ALLOWED:
            self.errors.append(f"line {self.getpos()[0]}: tag <{tag}> not allowed")
        a = dict(attrs)
        if "style" in a or "class" in a:
            self.errors.append(f"line {self.getpos()[0]}: style/class attribute not allowed on <{tag}>")
        if tag in ("td", "th", "li") and self.stack and self.stack[-1] == "p":
            self.errors.append(f"line {self.getpos()[0]}: <{tag}> opened inside <p>")
        if tag == "table" and "table" in self.stack:
            self.errors.append(f"line {self.getpos()[0]}: nested table")
        if tag in VOID:
            return
        self.stack.append(tag)
        if tag in ("h2", "h3", "h4", "h5"):
            self.cur = (tag, self.getpos()[0])
            self.text = []

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack or self.stack[-1] != tag:
            self.errors.append(f"line {self.getpos()[0]}: </{tag}> does not match open <{self.stack[-1] if self.stack else None}>")
            if tag in self.stack:
                while self.stack and self.stack[-1] != tag:
                    self.stack.pop()
                self.stack.pop()
            return
        self.stack.pop()
        if self.cur and tag == self.cur[0]:
            self.headings.append((tag, "".join(self.text).strip(), self.cur[1]))
            self.cur = None

    def handle_data(self, data):
        if self.cur:
            self.text.append(data)

    def handle_comment(self, data):
        self.errors.append(f"line {self.getpos()[0]}: HTML comment must be removed")


def main(path):
    src = open(path, encoding="utf-8").read()
    p = P()
    p.feed(src)
    p.close()
    errs = list(p.errors)
    if p.stack:
        errs.append(f"unclosed tags at end: {p.stack}")
    if len(src) > MAX_CHARS:
        errs.append(f"file is {len(src)} chars, over the {MAX_CHARS} limit")
    if re.search(r"<(html|body|head)\b", src):
        errs.append("must be a body fragment (no html/head/body)")
    if "{" in re.sub(r"data-parameters='[^']*'", "", src) and re.search(r"\{[^}]{0,80}\}", re.sub(r"data-parameters='[^']*'", "", src)):
        m = re.search(r"\{[^}]{0,80}\}", re.sub(r"data-parameters='[^']*'", "", src))
        errs.append(f"template placeholder left in file: {m.group(0)[:60]}")
    h2 = [t for tag, t, _ in p.headings if tag == "h2"]
    for s in SECTIONS:
        if s not in h2:
            errs.append(f"missing section heading <h2>{s}</h2>")
    for s_ in SECTIONS:
        if h2.count(s_) > 1:
            errs.append(f"duplicate section heading: {s_}")
    us_heads = [(t, ln) for tag, t, ln in p.headings if tag == "h5"]
    ids = []
    for t, ln in us_heads:
        m = re.match(r"(EP_[A-Z]{4}\.US\d{2}) - .+", t)
        if not m:
            errs.append(f"line {ln}: US heading must be 'EP_XXXX.USnn - Tên' (got '{t[:60]}')")
        else:
            ids.append(m.group(1))
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        errs.append(f"duplicate US ids: {sorted(dup)}")
    # each US detail table has all rows and at least 2 ACs
    blocks = re.split(r"<h5>", src)[1:]
    for b in blocks:
        head = re.sub(r"<[^>]+>", "", b.split("</h5>")[0])
        table = b.split("</table>")[0]
        for r in ROWS:
            if f"<strong>{r}</strong>" not in table:
                errs.append(f"{head[:14]}: missing row '{r}'")
        n_ac = len(re.findall(r"<strong>AC \d{2}:</strong>", table))
        if n_ac < 2:
            errs.append(f"{head[:14]}: only {n_ac} AC")
    listed = re.findall(r"<td><p><code>(EP_[A-Z]{4}\.US\d{2})</code></p></td><td><p><strong>Là", src)
    for i in ids:
        if i not in listed:
            errs.append(f"{i}: has detail but is not in a US List table")
    for i in listed:
        if i not in ids:
            errs.append(f"{i}: in US List but has no US Detail")
    epics = sorted(set(re.findall(r"<code>(UF_[A-Z]{4}\.EP_[A-Z]{4})</code>", src)))
    acs = len(re.findall(r"<strong>AC \d{2}:</strong>", src))
    print(f"{path}: {len(src)} chars · {len(ids)} US · {acs} AC · epics: {', '.join(epics)}")
    print(f"TBU: {src.count('[TBU')} · Giả định: {src.count('[Giả định]')}")
    if errs:
        print(f"FAIL ({len(errs)}):")
        for e in errs[:60]:
            print("  -", e)
        sys.exit(1)
    print("OK")


if __name__ == "__main__":
    main(sys.argv[1])
