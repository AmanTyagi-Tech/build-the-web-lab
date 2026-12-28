#!/usr/bin/env python3
"""BuildLab v0.2 content, link, module-import, and safety validator (zero deps)."""

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ERRORS = []


def fail(msg):
    ERRORS.append(msg)


def load_json(rel):
    p = ROOT / rel
    if not p.exists():
        fail(f"Missing required JSON file: {rel}")
        return None
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception as exc:
        fail(f"Invalid JSON in {rel}: {exc}")
        return None


def main():
    # 1. Load verified Odin URLs from docs/ODIN-PROJECT-MAPPING.md
    mapping_md = (ROOT / "docs/ODIN-PROJECT-MAPPING.md").read_text(encoding="utf-8")
    verified_odin = set(re.findall(r"https://www\.theodinproject\.com/[a-zA-Z0-9/_-]+", mapping_md))
    verified_odin.add("https://www.theodinproject.com/")

    # 2. Validate core data files
    manifest = load_json("data/manifest.json")
    odin_cat = load_json("data/odin-catalog.json")
    projects = load_json("data/projects.json")
    extended = load_json("data/extended.json")
    outlines = load_json("data/stages/outlines.json")

    if not all([manifest, odin_cat, projects, extended, outlines]):
        report()
        return

    stage_ids = {s["id"] for s in manifest["stages"]}
    if len(stage_ids) != 14:
        fail(f"Expected 14 stages in manifest, found {len(stage_ids)}")

    # Check prereq resolution
    for s in manifest["stages"]:
        for pid in s.get("prereqs", []):
            if pid not in stage_ids:
                fail(f"Stage {s['id']} references unknown prereq {pid}")

    # Validate authored stage files S01–S06
    seen_lesson_ids = set()
    authored_count = 0
    for s in manifest["stages"]:
        if s.get("ready"):
            data = load_json(f"data/{s['file']}")
            if not data:
                continue
            for key in ("learningObjectives", "essentialConcepts", "whatCanBePostponed", "lessons"):
                if not data.get(key):
                    fail(f"{s['id']} missing non-empty {key}")
            for lesson in data.get("lessons", []):
                lid = lesson.get("id")
                if lid in seen_lesson_ids:
                    fail(f"Duplicate lesson ID: {lid}")
                seen_lesson_ids.add(lid)
                authored_count += 1
                for step in ("understand", "experiment", "build", "verify", "reflect"):
                    if step not in lesson:
                        fail(f"Lesson {lid} missing 5-step section: {step}")
                for ref_group in (
                    lesson.get("externalResources", []),
                    lesson.get("build", {}).get("odinProjects", []),
                ):
                    for r in ref_group:
                        url = r.get("url", "")
                        if not url.startswith("https://"):
                            fail(f"Non-HTTPS URL in {lid}: {url}")
                        if "theodinproject.com" in url and url not in verified_odin:
                            fail(f"Unverified Odin URL in {lid}: {url}")

    # Validate odin-catalog.json unique IDs & verified URLs
    seen_odin_ids = set()
    for item in odin_cat.get("items", []):
        oid = item.get("id")
        if oid in seen_odin_ids:
            fail(f"Duplicate Odin catalog ID: {oid}")
        seen_odin_ids.add(oid)
        url = item.get("url", "")
        if url not in verified_odin:
            fail(f"Unverified Odin URL in odin-catalog.json: {oid} -> {url}")

    # Validate projects.json
    seen_prj_ids = set()
    for p in projects.get("projects", []):
        pid = p.get("id")
        if pid in seen_prj_ids:
            fail(f"Duplicate project ID: {pid}")
        seen_prj_ids.add(pid)
        if p.get("url") not in verified_odin:
            fail(f"Unverified Odin URL in projects.json: {pid} -> {p.get('url')}")
    for c in projects.get("optionalCourses", []):
        if c.get("url") not in verified_odin:
            fail(f"Unverified optional course URL: {c.get('url')}")
        for p in c.get("projects", []):
            if p.get("url") not in verified_odin:
                fail(f"Unverified optional project URL: {p.get('url')}")

    # Validate extended.json
    ext_ids = [t.get("id") for t in extended.get("tracks", [])]
    if len(ext_ids) != 7 or len(set(ext_ids)) != 7:
        fail(f"Expected 7 unique extended tracks, got {ext_ids}")
    for t in extended.get("tracks", []):
        for r in t.get("resources", []):
            if r.get("url") not in verified_odin:
                fail(f"Unverified Odin URL in extended.json ({t.get('id')}): {r.get('url')}")

    # 3. Verify all ES module relative imports resolve cleanly on disk
    js_files = list((ROOT / "js").rglob("*.js"))
    for js_file in js_files:
        src = js_file.read_text(encoding="utf-8")
        # Check relative imports
        for m in re.finditer(r"""(?:import|export)\s+[^'"]*?from\s+['"]([^'"]+)['"]""", src):
            spec = m.group(1)
            if not spec.startswith((".", "/")):
                fail(f"Unexpected bare import in {js_file.relative_to(ROOT)}: {spec}")
                continue
            target = (js_file.parent / spec).resolve()
            if not target.exists():
                fail(f"Broken module import in {js_file.relative_to(ROOT)}: {spec}")
        # Check dangerous DOM/JS sinks
        for sink in ("innerHTML", "outerHTML", "document.write", "eval(", "new Function", "allow-same-origin"):
            # Ignore comments-only lines
            for lineno, line in enumerate(src.splitlines(), 1):
                stripped = line.strip()
                if stripped.startswith("//") or stripped.startswith("*"):
                    continue
                if sink in line:
                    fail(f"Dangerous sink '{sink}' in {js_file.relative_to(ROOT)}:{lineno}")

    # 4. Verify index.html relative asset paths & no root-absolute paths
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    for m in re.finditer(r"""(?:href|src)="([^"]+)" """, index_html + " "):
        pass
    for m in re.finditer(r"""(?:href|src)="([^"]+)\"""", index_html):
        ref = m.group(1)
        if ref.startswith(("https://", "http://", "#")):
            continue
        if ref.startswith("/"):
            fail(f"Root-absolute path in index.html (breaks GitHub Pages subpath): {ref}")
        elif not (ROOT / ref.lstrip("./")).exists():
            fail(f"Missing asset referenced in index.html: {ref}")

    # 5. Verify outlines cover S07–S14
    outline_ids = {o["id"] for o in outlines.get("stages", [])}
    expected_outlines = {f"S{i:02d}" for i in range(7, 15)}
    if outline_ids != expected_outlines:
        fail(f"Outlines mismatch: expected {sorted(expected_outlines)}, got {sorted(outline_ids)}")

    # 6. Validate v0.3 data/examples.json and downloadable starter files
    examples = load_json("data/examples.json")
    sandbox_count = 0
    download_count = 0
    if examples:
        by_lesson = examples.get("byLesson", {})
        for lid, cfg in by_lesson.items():
            if lid not in seen_lesson_ids:
                fail(f"examples.json references unknown lesson ID: {lid}")
            if cfg.get("sandbox"):
                sandbox_count += 1
                sb = cfg["sandbox"]
                for req_key in ("id", "title", "html", "css", "js"):
                    if req_key not in sb:
                        fail(f"Sandbox config for {lid} missing key: {req_key}")
            for dl in cfg.get("downloads", []):
                download_count += 1
                href = dl.get("href", "")
                if not href.startswith("./assets/downloads/"):
                    fail(f"Starter download path must use ./assets/downloads/: {href}")
                elif not (ROOT / href.lstrip("./")).exists():
                    fail(f"Missing starter download file: {href}")
        # Verify S05-L01 console-only lesson does not link to Playcode
        if "playcode" in by_lesson.get("S05-L01", {}).get("playgroundIds", []):
            fail("S05-L01 console-only lesson must not recommend Playcode")

    print(f"Checked: 14 stages, {authored_count} authored lessons (S01–S06), "
          f"{sandbox_count} sandboxes, {download_count} starter downloads, "
          f"{len(seen_odin_ids)} Odin catalog items, {len(seen_prj_ids)} projects, "
          f"{len(ext_ids)} extended tracks, {len(js_files)} JS modules.")
    report()


def report():
    if ERRORS:
        print(f"\nFAILED with {len(ERRORS)} error(s):")
        for e in ERRORS:
            print(f"  - {e}")
        sys.exit(1)
    print("PASS: All content, URL, import, relative-path, and security sink checks passed.")


if __name__ == "__main__":
    main()
