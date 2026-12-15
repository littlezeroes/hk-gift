#!/usr/bin/env python3
"""Render a PRD HTML draft as compact plain text for review. Usage: python3 totext.py file.html"""
import re, sys, html
s = open(sys.argv[1], encoding="utf-8").read()
s = re.sub(r"<div data-type=\"extension\"[^>]*></div>", "[TOC]", s)
s = re.sub(r"<h([2-5])>", lambda m: "\n\n" + "#" * int(m.group(1)) + " ", s)
s = re.sub(r"</h[2-5]>", "\n", s)
s = re.sub(r"</tr>", "\n", s)
s = re.sub(r"</t[dh]>\s*<t[dh]>", " | ", s)
s = re.sub(r"<li[^>]*>", "\n  - ", s)
s = re.sub(r"<br>", "\n    ", s)
s = re.sub(r"</p>\s*<p>", "\n", s)
s = re.sub(r"</(table|ul|ol)>", "\n", s)
s = re.sub(r"<[^>]+>", "", s)
s = html.unescape(s)
s = re.sub(r"\n[ \t]*\n+", "\n", s)
print(s)
