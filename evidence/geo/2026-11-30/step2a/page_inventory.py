#!/usr/bin/env python3
"""GEO Step 2 part A: machine-readable signals on each saved sample page.

Usage: python3 -I page_inventory.py html-urls.txt pages-dir pages.csv pdf-links.csv
Pages are read from <pages-dir>/<name>.html, where <name> is the URL without
https:// and with other characters replaced as in the fetch loop.
"""
import csv, html, json, re, sys
from urllib.parse import urljoin, urlparse

def name(u):
    s = re.sub(r'/$', '', u[len('https://'):])
    return re.sub(r'[^A-Za-z0-9.-]+', '-', s)

def types(obj, acc):
    if isinstance(obj, dict):
        t = obj.get('@type')
        if t: acc.extend(t if isinstance(t, list) else [t])
        for v in obj.values(): types(v, acc)
    elif isinstance(obj, list):
        for v in obj: types(v, acc)

def orgs(obj, acc):
    if isinstance(obj, dict):
        t = obj.get('@type'); t = t if isinstance(t, list) else [t]
        if any(x in ('Organization', 'GovernmentOrganization', 'LocalBusiness', 'WebSite', 'Corporation') for x in t):
            acc.append('{}: name={!r} url={!r} email={!r} sameAs={}'.format('/'.join(map(str, t)), obj.get('name'), obj.get('url'), obj.get('email'),
                       len(obj.get('sameAs') or [])))
        for v in obj.values(): orgs(v, acc)
    elif isinstance(obj, list):
        for v in obj: orgs(v, acc)

urls = [l.strip() for l in open(sys.argv[1]) if l.strip()]
pw = csv.writer(open(sys.argv[3], 'w', newline='', encoding='utf-8'))
pw.writerow(['url', 'html_lang', 'jsonld_blocks', 'jsonld_types', 'jsonld_publisher_entities', 'date_meta', 'feed_links', 'hreflang_links', 'pdf_links_unique', 'pdf_links_on_other_hosts'])
lw = csv.writer(open(sys.argv[4], 'w', newline='', encoding='utf-8'))
lw.writerow(['page_url', 'pdf_href_raw', 'pdf_url_resolved', 'link_text'])
for u in urls:
    t = open(f'{sys.argv[2]}/{name(u)}.html', encoding='utf-8', errors='replace').read()
    lang = (re.search(r'<html[^>]*\blang=["\']([^"\']+)', t, re.I) or [None, ''])[1]
    blocks = re.findall(r'(?is)<script[^>]+application/ld\+json[^>]*>(.*?)</script>', t)
    ty, og = [], []
    for b in blocks:
        try:
            d = json.loads(b)
        except Exception:
            ty.append('PARSE-ERROR'); continue
        types(d, ty); orgs(d, og)
    dates = re.findall(r'<meta[^>]+(?:property|name|itemprop)=["\']((?:article:(?:published|modified)_time)|og:updated_time|date|dateModified|datePublished)["\'][^>]*content=["\']([^"\']+)', t, re.I)
    feeds = re.findall(r'<link[^>]+type=["\']application/(?:rss|atom)\+xml["\'][^>]*>', t, re.I)
    hreflang = re.findall(r'<link[^>]+hreflang=', t, re.I)
    pdfs = {}
    for m in re.finditer(r'(?is)<a\b[^>]*href=["\']([^"\']+\.pdf(?:[?#][^"\']*)?)["\'][^>]*>(.*?)</a>', t):
        raw = html.unescape(m.group(1)); res = urljoin(u, raw)
        txt = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', m.group(2)))).strip()
        lw.writerow([u, raw, res, txt])
        pdfs.setdefault(res, 0); pdfs[res] += 1
    host = urlparse(u).netloc
    other = sum(1 for p in pdfs if urlparse(p).netloc != host)
    pw.writerow([u, lang, len(blocks), ' '.join(sorted(set(ty))), ' || '.join(dict.fromkeys(og)),
                 ' '.join(f'{a}={b}' for a, b in dates), len(feeds), len(hreflang), len(pdfs), other])
