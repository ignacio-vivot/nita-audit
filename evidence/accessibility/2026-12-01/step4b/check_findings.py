#!/usr/bin/env python3
"""Check the accessibility site reports against the authoring guide's finding rules.

Usage: python3 -I check_findings.py <repo root>
Reads docs/audit/01-accessibility-ada/{nita-illinois-gov,mytransitbenefit-com}.md (and, once the
"Findings at a glance" tables have a Timing column, docs/audit/06-recommendations-and-roadmap.md) and
prints one line per check; problems are prefixed with "FAIL".
"""
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve()
REPORTS = {
    "NITA": ROOT / "docs/audit/01-accessibility-ada/nita-illinois-gov.md",
    "MTB": ROOT / "docs/audit/01-accessibility-ada/mytransitbenefit-com.md",
}
ROADMAP = ROOT / "docs/audit/06-recommendations-and-roadmap.md"
FIELDS = ["Finding ID", "Page or component", "Priority", "Evidence", "Impact",
          "Recommendation", "Implementation complexity", "Related standard"]
PRIORITIES = ["Critical", "High", "Medium", "Low"]
TIMINGS = ("Immediate", "Short-term", "Long-term")
LEVELS = ("Low", "Medium", "High")
# Wording the guide rules out (section 1): legal conclusions about compliance.
BANNED = [r"\bnon-?compliant\b", r"\bnoncompliance\b", r"\bis compliant\b", r"\bare compliant\b",
          r"\bviolat\w* (the )?ADA\b", r"\billegal\b", r"\bunlawful\b", r"\bin compliance\b"]


def slug(heading):
    """GitHub-style anchor for a Markdown heading."""
    s = heading.strip().lower()
    s = "".join(c for c in s if unicodedata.category(c)[0] in "LN" or c in " -_")
    return s.replace(" ", "-")


def all_section_ids():
    ids = set()
    for p in (ROOT / "docs/audit").rglob("*.md"):
        for m in re.finditer(r"^- \*\*Finding ID:\*\*\s*([A-Z0-9]+-[A-Z]+-\d{3})", p.read_text(), re.M):
            ids.add(m.group(1))
    return ids


def main():
    problems = 0
    known = all_section_ids()
    for site, path in REPORTS.items():
        text = path.read_text()
        print(f"== {path.relative_to(ROOT)}")
        body = text.split("\n## Findings\n", 1)[1].split("\n## ", 1)[0]  # up to the next section
        blocks = re.split(r"^### ", body, flags=re.M)[1:]
        findings = []
        for b in blocks:
            title = b.splitlines()[0].strip()
            fields = re.findall(r"^- \*\*([^*:]+):\*\*\s*(.*)$", b, re.M)
            d = dict(fields)
            fid = d.get("Finding ID", "?")
            issues = []
            if [k for k, _ in fields] != FIELDS:
                issues.append(f"fields {[k for k, _ in fields]}")
            if not re.fullmatch(rf"A11Y-{site}-\d{{3}}", fid):
                issues.append("bad ID")
            if d.get("Priority") not in PRIORITIES:
                issues.append(f"priority {d.get('Priority')!r}")
            cx = d.get("Implementation complexity", "")
            if not cx.startswith(LEVELS):
                issues.append(f"complexity {cx!r}")
            if "WCAG 2.1" not in d.get("Related standard", ""):
                issues.append("no WCAG 2.1 criterion")
            ev = b.split("- **Evidence:**", 1)[1].split("- **Impact:**", 1)[0] if "- **Evidence:**" in b else ""
            if not re.search(r"20\d\d-\d\d-\d\d", ev):
                issues.append("evidence has no date")
            if "](" not in ev and "](" not in d.get("Page or component", ""):
                issues.append("evidence has no link")
            rec = b.split("- **Recommendation:**", 1)[1].split("- **Implementation complexity:**", 1)[0] if "- **Recommendation:**" in b else ""
            first = next((ln.strip().lstrip("- ").strip() for ln in rec.splitlines() if ln.strip()), "")
            if not re.match(r"[A-Z]", first):
                issues.append("recommendation does not start with a capital")
            for pat in BANNED:
                if re.search(pat, b, re.I):
                    issues.append(f"banned wording {pat}")
            for ref in set(re.findall(r"\b(?:A11Y|SEO|AEO|GEO|UX)-(?:NITA|MTB)-\d{3}\b", b)):
                if ref not in known:
                    issues.append(f"unknown cross-reference {ref}")
            level = cx.split()[0].rstrip(".") if cx else ""
            findings.append((fid, title, d.get("Priority"), level))
            status = "FAIL " + "; ".join(issues) if issues else "ok"
            problems += bool(issues)
            print(f"  {fid}  {d.get('Priority',''):8} {level:6}  {status}")

        ids = [f[0] for f in findings]
        nums = sorted(int(i[-3:]) for i in ids)
        dup = {i for i in ids if ids.count(i) > 1}
        gaps = sorted(set(range(1, max(nums) + 1)) - set(nums))
        print(f"  {len(ids)} findings; duplicate IDs: {sorted(dup) or 'none'}; missing numbers: {gaps or 'none'}")
        problems += bool(dup) + bool(gaps)

        order = [PRIORITIES.index(f[2]) for f in findings if f[2] in PRIORITIES]
        sorted_ok = order == sorted(order)
        print(f"  findings ordered by priority: {'ok' if sorted_ok else 'FAIL'}")
        problems += not sorted_ok

        rows = re.findall(r"^\| \[`([^`]+)`\]\(#([^)]+)\) \| (.+?) \| (\w+) \| (\w+) \|", text, re.M)
        table_ok = len(rows) == len(findings)
        for (rid, anchor, rtitle, rprio, rcx), (fid, title, prio, cx) in zip(rows, findings):
            if (rid, rtitle, rprio, rcx) != (fid, title, prio, cx) or anchor != slug(title):
                table_ok = False
                print(f"  FAIL table row {rid}: {(rid, rtitle, rprio, rcx, anchor)} vs {(fid, title, prio, cx, slug(title))}")
        print(f"  'Findings at a glance' matches the findings (order, title, priority, complexity, anchor): {'ok' if table_ok else 'FAIL'}")
        problems += not table_ok

        # Timing column (added in Step 4 part D) must match the roadmap.
        timing = dict(re.findall(r"^\| \[`([^`]+)`\]\(#[^)]+\) \| .+? \| \w+ \| \w+ \| ([\w-]+) \|$", text, re.M))
        if timing:
            road = ROADMAP.read_text() if ROADMAP.exists() else ""
            planned = {m.group(1): m.groups()[1:] for m in re.finditer(
                r"\(`(A11Y-[A-Z]+-\d{3})`\) \| [^|]+ \| (\w+) \| (\w+) \| ([\w-]+) \|$", road, re.M)}
            timing_ok = len(timing) == len(findings)
            for fid, _, prio, cx in findings:
                want = (prio, cx, timing.get(fid))
                if timing.get(fid) not in TIMINGS or planned.get(fid) != want:
                    timing_ok = False
                    print(f"  FAIL timing {fid}: report {want}, roadmap {planned.get(fid)}")
            print(f"  Timing matches the roadmap (priority, complexity, timing): {'ok' if timing_ok else 'FAIL'}")
            problems += not timing_ok

        counts = {p: sum(1 for f in findings if f[2] == p) for p in PRIORITIES}
        print("  by priority: " + ", ".join(f"{p} {n}" for p, n in counts.items()))
    print(f"problems: {problems}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
