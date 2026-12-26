"""Writes the inner pages of a site from tools/content.py. Run: python tools/build.py
content.py defines SITE (dict), GROUPS (list of dicts) and may define render hooks: hero(page,rel), wrap(html,page)."""
import html, importlib.util, os, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; PUB = HERE.parent / 'public'
spec = importlib.util.spec_from_file_location('content', sys.argv[1] if len(sys.argv) > 1 else HERE / 'content.py')
C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
S = C.SITE; e = lambda t: html.escape(t, quote=False).replace("'", '&rsquo;'); q = lambda t: html.escape(t)
def size(n):
    b = (PUB / 'images' / n).read_bytes()
    from PIL import Image
    return Image.open(PUB / 'images' / n).size
def img(n, alt, rel, extra='', lazy=True):
    w, h = size(n)
    return f'<img src="{rel}images/{n}" width="{w}" height="{h}" alt="{q(alt)}"{" loading=lazy" if lazy else " fetchpriority=high"} {extra}>'
def film(n, poster, rel, extra=''):
    return f'<video data-src="{rel}film/{n}" poster="{rel}images/{poster}" muted loop playsinline preload="none" aria-hidden="true" {extra}></video>'
def door(p, rel, cls=''):
    return (f'<a class="door {cls}" data-door data-in href="{rel}{p["path"]}/"><span class="frame" data-frame data-pic>{img(p["img"], p["alt"], rel, "data-drift=7")}</span>'
            f'<span class="tag"><b>{e(p["name"])}</b><i>{e(p.get("tag",""))}</i></span></a>')
def shell(p, body, rel):
    hs = [h.strip("/") for t, h in S['nav']]; cur = p["path"] if p["path"] in hs else next((h for h in hs if h.split("/")[0] == p["path"].split("/")[0]), None)
    nav = ''.join(f'<a href="{rel}{h}"{" aria-current=page" if h.strip("/")==cur else ""}>{e(t)}</a>' for t, h in S['nav'])
    return f'''<!DOCTYPE html>
<html lang="en" class="inner {p.get('cls','')}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["name"])} | {e(S["name"])}</title>
<meta name="description" content="{q(p["lede"])}">
<meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="{S["color"]}">
<link rel="icon" href="{rel}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{rel}kit.css"><link rel="stylesheet" href="{rel}style.css"><link rel="stylesheet" href="{rel}inner.css">
<script src="{rel}lenis.min.js"></script><script src="{rel}kit.js"></script>
</head>
<body style="{p.get('style','')}">
<a class="skip" href="#main">Skip to content</a>
{S["header"].replace("{rel}", rel).replace("{nav}", nav)}
<main id="main">
{body}
</main>
{S["footer"].replace("{rel}", rel)}
{S.get("scripts","").replace("{rel}", rel)}
</body>
</html>
'''
def page(p, sibs):
    rel = '../' * (p['path'].count('/') + 1)
    top = film(p['film'], p['img'], rel, 'data-hero') if p.get('film') else img(p['img'], p['alt'], rel, 'data-hero', False)
    facts = ''.join(f'<div><dt>{e(k)}</dt><dd>{e(v)}</dd></div>' for k, v in p.get('facts', []))
    shots = ''.join(f'<figure class="shot s{i%5+1}{" tall" if size(s[0])[1] > size(s[0])[0] else ""}" data-in><div class="frame" data-frame>{img(s[0], s[1], rel, "data-drift=6")}</div>{f"<figcaption>{e(s[2])}</figcaption>" if len(s) > 2 else ""}</figure>' for i, s in enumerate(p.get('shots', [])))
    lst = ''.join(f'<li>{e(x)}</li>' for x in p.get('list', []))
    i = next((k for k, s in enumerate(sibs) if s['path'] == p['path']), 0); nx = [sibs[(i + k) % len(sibs)] for k in range(1, min(4, len(sibs)))]
    act = p.get('act') or (S['book'], S['booktext'])
    body = f'''<section class="ph" data-scrub data-ink="{p.get('ink','dark')}"><div class="pic">{top}{getattr(C,'HERO',lambda p:'')(p)}</div>
<div class="pt"><h1>{e(p["name"])}</h1><p class="lede">{e(p["lede"])}</p></div></section>
<section class="about" data-ink="light"><div class="words" data-in>{"".join(f"<p>{e(t)}</p>" for t in p.get("text", []))}{f"<ul class=has>{lst}</ul>" if lst else ""}</div>
<aside data-in>{f"<dl class=facts>{facts}</dl>" if facts else ""}<a class="go" href="{act[0]}"><span>{e(act[1])}</span></a><a class="ring" href="tel:{S["tel"].replace(" ","")}">{S["tel"]}</a></aside></section>
{f'<section class="shots n{min(len(p["shots"]),6)}" data-ink="light">{shots}</section>' if shots else ''}
{p.get('extra','')}
{f'<section class="next" data-ink="light"><h2>{e(p.get("next","Look at another"))}</h2><div class="doors">{"".join(door(s, rel) for s in nx)}</div></section>' if nx else ''}'''
    return shell(p, body, rel)
def listing(g):
    rel = '../' * (g['path'].count('/') + 1)
    body = f'''<section class="lh" data-ink="light"><h1>{e(g["name"])}</h1><p class="lede">{e(g["lede"])}</p></section>
<section class="doors all" data-ink="light">{"".join(door(s, rel) for s in g["pages"])}</section>'''
    return shell(g, body, rel)
n = 0
for g in C.GROUPS:
    out = [(p['path'], page(p, g['pages'])) for p in g['pages']] + ([(g['path'], listing(g))] if g.get('path') else [])
    for path, h in out:
        d = PUB / path; d.mkdir(parents=True, exist_ok=True); (d / 'index.html').write_text(h, encoding='utf8', newline='\n'); n += 1
print(n, 'pages')
