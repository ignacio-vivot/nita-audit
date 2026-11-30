"""Build the Step 2 part A URL lists for the accessibility review (2026-11-30).

sample-nita.txt / sample-mtb.txt: the agreed page sample (24 NITA, 4 My Transit Benefit).
sweep-nita.txt: the 75 NITA pages in the 2026-11-19 baseline that are not blog posts,
press releases, paginated listings, or tag/category archives, plus a stratified sample of
blog posts and press releases (one per year per type, earliest and latest URL alternating,
max 10 each), minus pages already in the sample.
"""
import csv, re, sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
INV = ROOT / 'evidence/crawls/screaming-frog/nita-illinois-gov/2026-11-19/url-inventory.csv'
HERE = Path(__file__).resolve().parent

SAMPLE_NITA = """https://nita.illinois.gov/
https://nita.illinois.gov/riders
https://nita.illinois.gov/riders/how-to-ride
https://nita.illinois.gov/riders/paying-for-your-ride
https://nita.illinois.gov/riders/free-and-reduced-fare-programs
https://nita.illinois.gov/riders/access
https://nita.illinois.gov/riders/accessible-transit
https://nita.illinois.gov/communities
https://nita.illinois.gov/communities/community-planning
https://nita.illinois.gov/communities/access-to-transit-program
https://nita.illinois.gov/transit-funding/2027-regional-transit-budget
https://nita.illinois.gov/region/how-system-working
https://nita.illinois.gov/blog
https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide
https://nita.illinois.gov/blog/tags/cta
https://nita.illinois.gov/about-rta/press-releases/northern-illinois-transit-authoritys-first-regional-budget-proposal-expands-service-creates-jobs-and-improves-safety-across-six-counties
https://nita.illinois.gov/about-nita
https://nita.illinois.gov/about-nita/transparency
https://nita.illinois.gov/safety/app
https://nita.illinois.gov/transit-funding/improving-the-system
https://nita.illinois.gov/contact
https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials
https://nita.illinois.gov/about-nita/boards-and-committees/board-of-directors
https://nita.illinois.gov/about-nita/boards-and-committees/pension-committee""".split()
SAMPLE_MTB = """https://www.mytransitbenefit.com/
https://www.mytransitbenefit.com/behind-the-benefits
https://www.mytransitbenefit.com/employees
https://www.mytransitbenefit.com/employers""".split()

def kind(path):
    if re.search(r'/p\d+$', path): return 'pagination'
    if path.startswith(('/blog/tags', '/blog/categor')): return 'archive'
    if re.match(r'/blog/\d{4}/', path): return 'post'
    if '/press-releases/' in path: return 'press'
    return 'core'

rows = [r for r in csv.DictReader(open(INV)) if r['sf_status_code'] == '200']
core, by_year = [], defaultdict(lambda: defaultdict(list))
for r in rows:
    u = r['url']; p = u.split('nita.illinois.gov', 1)[1] or '/'
    k = kind(p)
    if k == 'core': core.append(u)
    elif k in ('post', 'press'):
        m = re.match(r'/blog/(\d{4})/', p)
        year = m.group(1) if m else 'unknown'
        by_year[k][year].append(u)

def stratified(groups, n):
    out = []
    years = sorted(y for y in groups if y != 'unknown' and y >= '2000')  # excludes the 1970 placeholder post (SEO-NITA-015)
    if len(years) > n:  # spread evenly across the year range
        step = (len(years) - 1) / (n - 1); years = [years[round(i * step)] for i in range(n)]
    for i, y in enumerate(years):
        urls = sorted(groups[y]); out.append(urls[0] if i % 2 == 0 else urls[-1])
    return out[:n]

posts = stratified(by_year['post'], 10)
# press-release URLs carry no date; take 10 spread evenly through the sorted list
press_all = sorted(sum(by_year['press'].values(), []))
press = [press_all[round(i * (len(press_all) - 1) / 9)] for i in range(10)]

sample_set = set(SAMPLE_NITA)
sweep = [u for u in sorted(core) if u not in sample_set and u.rstrip('/') not in sample_set] + posts + press
(HERE / 'sample-nita.txt').write_text('\n'.join(SAMPLE_NITA) + '\n')
(HERE / 'sample-mtb.txt').write_text('\n'.join(SAMPLE_MTB) + '\n')
(HERE / 'sweep-nita.txt').write_text('\n'.join(sweep) + '\n')
print(f'core={len(core)} core_not_in_sample={len(sweep)-len(posts)-len(press)} posts={len(posts)} press={len(press)} sweep_total={len(sweep)}')
