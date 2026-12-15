#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the ID registry and traceability data of the PRD-MKP set.

Reads drafts/PRD-MKP-01..07.html and the prototype source under
app/(vinclub)/vinclub-home, writes traceability.json to the output folder.

Usage (from docs/prd-marketplace):
    python3 tools/build_traceability.py <drafts-folder> <repo-root> <out-folder>
"""
import html
import json
import os
import re
import sys

PROTO = "app/(vinclub)/vinclub-home"
PRDS = {
    "01": ("UF_MHUB", "App VinClub", "3332704320"),
    "02": ("UF_MEVT", "App VinClub", "3333194506"),
    "03": ("UF_MOFR", "App VinClub", "3333260497"),
    "04": ("UF_MBDS", "App VinClub", "3332573505"),
    "05": ("UF_MCAR", "App VinClub", "3332115093"),
    "06": ("UF_MOPS", "Admin Portal", "3332639071"),
    "07": ("UF_MMER", "Merchant Portal", "3332606439"),
}
# Short file names the PRDs use, resolved to repo paths.
ALIASES = {
    "events.tsx": f"{PROTO}/events.tsx",
    "tickets.tsx": f"{PROTO}/experience/tickets.tsx",
    "detail.tsx": f"{PROTO}/experience/detail.tsx",
    "list.tsx": f"{PROTO}/experience/list.tsx",
    "hub.tsx": f"{PROTO}/experience/hub.tsx",
    "ui.tsx": f"{PROTO}/experience/ui.tsx",
    "vouchers.tsx": f"{PROTO}/experience/vouchers.tsx",
    "venue.ts": f"{PROTO}/experience/venue.ts",
    "shows.ts": f"{PROTO}/experience/shows.ts",
    "offers.ts": f"{PROTO}/experience/offers.ts",
}


def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def resolve(name, root):
    name = name.strip("()., ")
    cands = [f"{PROTO}/{name}", f"{PROTO}/experience/{name}", ALIASES.get(os.path.basename(name), "")]
    for c in cands:
        if c and os.path.isfile(os.path.join(root, c)):
            return c
    return None


def kit_components(path, root, cache={}):
    if path not in cache:
        try:
            src = open(os.path.join(root, path), encoding="utf-8").read()
        except OSError:
            src = ""
        cache[path] = sorted(set(re.findall(r'@vinclub/components/ui/([a-z0-9-]+)', src)))
    return cache[path]


def main(drafts, root, out):
    stories, epics = [], {}
    for nn, (uf, channel, page) in PRDS.items():
        src = open(os.path.join(drafts, f"PRD-MKP-{nn}.html"), encoding="utf-8").read()
        mvp_part = src.split("<h3>5.2")[0]
        # epic names: "Mã Epic: UF.EP" preceded by an h4 heading
        for m in re.finditer(r"<h4>([^<]*Epic[^<]*)</h4>(.*?)<code>(UF_[A-Z]{4}\.EP_[A-Z]{4})</code>", src, re.S):
            name = re.sub(r"^[\d.]+\s*Epic \d+\s*-\s*", "", strip(m.group(1)))
            epics.setdefault(m.group(3), {"id": m.group(3), "name": name, "prd": f"PRD-MKP-{nn}",
                                          "phase": "MVP" if m.start() < len(mvp_part) else "Post-MVP"})
        listed = {}
        for m in re.finditer(r"<td><p><code>(EP_[A-Z]{4}\.US\d{2})</code></p></td><td><p>(.*?)</p></td>"
                             r"<td><p>(.*?)</p></td><td><p>(.*?)</p></td>", src):
            listed[m.group(1)] = (strip(m.group(3)), strip(m.group(4)))
        for block in re.split(r"<h5>", src)[1:]:
            head = strip(block.split("</h5>")[0])
            m = re.match(r"(EP_[A-Z]{4})\.(US\d{2}) - (.+)", head)
            if not m:
                continue
            us_id = f"{m.group(1)}.{m.group(2)}"
            table = block.split("</table>")[0]
            pos = src.find("<h5>" + block[:40])
            acs = []
            for a in re.finditer(r"<strong>AC (\d{2}):</strong>\s*(.*?)(?=<br>|</p>)", table, re.S):
                text = strip(a.group(2))
                label = re.match(r"\(([^)]{2,60})\)", text)
                acs.append({"id": f"{us_id}.AC{a.group(1)}", "label": label.group(1) if label else None})
            dm = re.search(r"<strong>Design/Mockup</strong></p></td><td>(.*?)</td></tr>", table, re.S)
            design = strip(dm.group(1)) if dm else ""
            files = []
            for f in re.findall(r"[A-Za-z0-9_./()-]+\.(?:tsx|ts)\b", design):
                r = resolve(f, root)
                if r and r not in files:
                    files.append(r)
            comps = sorted({c for f in files for c in kit_components(f, root)})
            actors = sorted(set(re.findall(r"RL_[A-Z]+", table)))
            if "Chưa có trên prototype" in design or "cần thiết kế mới" in design or "cần wireframe" in design:
                status = "new-design-needed" if not files else "partial-on-prototype"
            elif files:
                status = "on-prototype"
            else:
                status = "reference-only"
            prio, effort = listed.get(us_id, (None, None))
            stories.append({
                "id": us_id, "name": m.group(3), "epic": f"{uf}.{m.group(1)}", "journey": uf,
                "prd": f"PRD-MKP-{nn}", "channel": channel, "confluencePageId": page,
                "phase": "MVP" if pos < len(mvp_part) else "Post-MVP",
                "priority": prio, "effort": effort, "roles": actors,
                "acceptanceCriteria": acs, "designReference": design, "designStatus": status,
                "prototypeFiles": files, "kitComponents": comps,
            })
    by_comp, by_file = {}, {}
    for s in stories:
        for c in s["kitComponents"]:
            by_comp.setdefault(c, []).append(s["id"])
        for f in s["prototypeFiles"]:
            by_file.setdefault(f, []).append(s["id"])
    data = {
        "schema": "prd-mkp-traceability/1",
        "set": "PRD-MKP (VCL-WS3-Marketplace)",
        "source": {"drafts": "prd/PRD-MKP-0N.html", "prototype": PROTO,
                   "kitCatalog": "vsp-design-kit/ui/catalog.json",
                   "componentImportPrefix": "@vinclub/components/ui/"},
        "counts": {"userStories": len(stories), "acceptanceCriteria": sum(len(s["acceptanceCriteria"]) for s in stories),
                   "epics": len(epics)},
        "epics": sorted(epics.values(), key=lambda e: (e["prd"], e["id"])),
        "userStories": stories,
        "byKitComponent": {k: by_comp[k] for k in sorted(by_comp)},
        "byPrototypeFile": {k: by_file[k] for k in sorted(by_file)},
    }
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "traceability.json"), "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    st = {}
    for s in stories:
        st[s["designStatus"]] = st.get(s["designStatus"], 0) + 1
    print(data["counts"], st, "components:", len(by_comp), "files:", len(by_file))


if __name__ == "__main__":
    main(*sys.argv[1:4])
