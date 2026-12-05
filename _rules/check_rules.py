#!/usr/bin/env python3
"""Checks the site against _rules/PORTFOLIO_RULES.md. Run from the repo root."""
import re, sys, pathlib
root = pathlib.Path('.')
pages = [p for p in root.rglob('*.html') if 'vendor' not in p.parts and '_rules' not in p.parts]
NO_LISTEN = {'404.html', 'stats.html', 'community.html', 'blog/index.html'}
BANNED = [r'ws10', r'S/4HANA', r'\bDNA\b', r'tidal', r'\bSAP\b']
bad = []
for p in pages:
    t = p.read_text(encoding='utf-8'); n = p.as_posix()
    body = re.sub(r'<script[^>]*type="application/ld\+json"[^>]*>.*?</script>', '', t, flags=re.S)
    if p.name.startswith('_'): continue  # templates are checked for banned words only
    if re.search(r'<script(?![^>]*\bsrc=)[^>]*>', body): bad.append(f'{n}: inline script')
    if re.search(r'\son(click|load|error|change|submit)=', t): bad.append(f'{n}: inline event handler')
    if len(re.findall(r'<h1[\s>]', t)) != 1: bad.append(f'{n}: needs exactly one h1')
    if 'lang="en"' not in t[:200]: bad.append(f'{n}: missing lang')
    if '<title>' not in t: bad.append(f'{n}: missing title')
    for m in re.finditer(r'<pre(?![^>]*data-lang)', t): bad.append(f'{n}: <pre> without data-lang')
    for m in re.finditer(r'<img(?![^>]*\balt=)', t): bad.append(f'{n}: <img> without alt')
    if n not in NO_LISTEN and 'listen.js' not in t: bad.append(f'{n}: no read-aloud (listen.js)')
    if '<textarea' in t and 'code-head' not in t: bad.append(f'{n}: editable code box without .code-head')
for p in list(pages) + [x for x in root.rglob('*.js') if 'vendor' not in x.parts] + [root / 'feed.xml']:
    t = p.read_text(encoding='utf-8', errors='ignore')
    for pat in BANNED:
        if re.search(pat, t, re.I if pat in (r'tidal', r'ws10') else 0): bad.append(f'{p.as_posix()}: banned word {pat}')
demo = (root / 'assets/demo.js').read_text()
if re.search(r'\brun\(\);\s*\n\s*\}\)\.catch', demo): bad.append('assets/demo.js: demo runs on load (rule 5)')
if bad:
    print('\n'.join(sorted(set(bad)))); sys.exit(1)
print('All rules passed')
