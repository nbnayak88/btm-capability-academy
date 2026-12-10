#!/usr/bin/env python3
"""Build the BTMxx sectoral-case-studies hub from the HR02 hub shell (BTM_STREAM env)."""
import glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from btm_content import *
import build_btm_case as B
import btm_inspire as INS
e = html.escape
t = open(glob.glob(os.path.join(B.HR_ROOT, "sectoral-case-studies", "index.html"))[0], encoding="utf-8").read()
t = re.sub(r'<style id="sla-inspire">.*?</style>|<link[^>]*Noto\+Sans\+Devanagari[^>]*>|<script id="sla-verse-js">.*?</script>|<script id="sla-lq-js">.*?</script>', "", t, flags=re.S)
pre = t[: t.index('<main id="main">')]
post = t[t.index("<footer>"):]
prod = B.ST[4]; CODE = B.CODE
HQ = getattr(B.X, 'HUB_QUOTES', INS.HUB_QUOTES)
pre = pre.replace("</head>", B.FONT + INS.HEAD + "</head>", 1)
pre = re.sub(r'<p class="sla-hq">.*?</p>', '<p class="sla-hq">“' + e(HQ[0]) + '”</p>', pre, 1, flags=re.S)
pre = re.sub(r"<title>.*?</title>", f"<title>All sectoral case studies | {e(prod)} | SuccessLabs Academy</title>", pre, 1, flags=re.S)
pre = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="Hub of 11 World of Work sector case studies for {CODE}, {e(B.ST[3])}, on {e(prod)}.">', pre, 1)
pre = re.sub(r'<nav class="sla-hrnav" aria-label="HR navigation">.*?</nav>', '<nav class="sla-hrnav" aria-label="Transformation navigation"><a href="../../index.html">← Transformation Hub</a></nav>', pre, count=1, flags=re.S)
pre = re.sub(r'<div class="ev">HR02\w* · [^<]*</div>', f'<div class="ev">{CODE} · {B.ST[3]} · Ultimate Bootcamp</div>', pre, 1)
lvblock = t[t.index("<!--sla-levels-->"): t.index("<!--/sla-levels-->") + len("<!--/sla-levels-->")]
lvblock = lvblock.replace("the basic words of hiring and integration", "the basic words of business transformation and integration")
cards = ""
for n, (key, S) in enumerate(SECTORS.items(), 1):
    key = B.skey(key)
    d = glob.glob(os.path.join(B.BTM_ROOT, key, "05-Ultimate", "bootcamp", "*", "index.html"))[0]
    folder = os.path.dirname(d)
    rel = "../" + os.path.relpath(folder, B.BTM_ROOT).replace(os.sep, "/") + "/"
    pre_ = S["prefix"]
    co = re.search(r"<h1>(.*?)<br>", open(d, encoding="utf-8").read()).group(1)
    wb = f"{rel}{pre_}-delivery-workbook.xlsx"
    res = (f'<a class="lime" href="https://nbnayak88.github.io/learning-township/lime12/#{S["lime"]}" rel="noopener">LIME 12 sector</a>'
           f'<a href="{rel}#requirements">Requirements</a><a href="{rel}business-requirements.csv" download>Requirements CSV</a>'
           f'<a href="{rel}ai-codex/{pre_}-ai-prompt-library.md">AI prompts</a><a href="{rel}ai-skills/{pre_}-ai-skill-library.zip" download>AI skills</a>')
    cards += (f'<div class="card"><span class="k">{n:02d} · GICS{n:02d}</span><b>{co}</b><small>{e(S["sector"])}</small><div class="cardacts"><div class="acts">'
              f'<a class="btn b2" href="{rel}">Open case →</a> <a class="btn b1" href="{wb}" download>Workbook</a></div>'
              f'<details class="res"><summary>More resources</summary><div class="rl">{res}</div></details></div></div>')
hero = (f'<main id="main"><section class="hero"><h1>All sectoral case studies<br><em>{e(prod)}</em></h1>'
        '<div class="ctas"><a class="btn b2" href="https://nbnayak88.github.io/learning-township/lime12/" rel="noopener">Open the LIME 12 dashboard</a><a class="btn b1" href="https://nbnayak88.github.io/learning-township/lime12/#business-transformation" rel="noopener">Business Transformation domain</a><a class="btn b1" href="https://nbnayak88.github.io/learning-township/lime12/#application" rel="noopener">Application Architecture stream</a></div>'
        f'<details class="fold about"><summary>About this case pack</summary><p>Eleven World of Work sectors and eleven fictional enterprise cases, the same enterprises as the HR series. Every case carries the same standard pack: 34 personas (including stream-specific and AI-driven roles), 500 business requirements, 500 user stories, 506 test scripts, 12 AI agentic use cases, 60 AI prompts, an AI skill library and a delivery workbook with an SAP Activate plan. The deck, solution document and talent architecture are planned and not yet published. Requirements are generated from SAP standard behaviour and sector equivalents and are Illustrative.</p>'
        '<div class="tags"><span>11 sectors</span><span>11 cases</span><span>Stream-specific and AI-driven personas</span><span>Mapped to LIME 12</span><span>Proposed, not tenant-tested</span></div></details></section>'
        + lvblock + f'<div class="grid">{cards}</div></main>')
lv = ""
foot = re.sub(r"<footer>.*?</footer>", lambda m: '<footer>' + INS.verse(1) + INS.soft(*getattr(B.X, 'HUB_RITUAL', INS.HUB_RITUAL)) + '<p class="sla-fine">All enterprises are fictional. Illustrative learning architecture, not a live SAP product. © SuccessLabs Academy.</p></footer>', post, 1, flags=re.S)
foot = re.sub(r'"s": \[.*?\], "t": \[.*?\]', lambda m: '"s": ' + json.dumps(HQ) + ', "t": ' + json.dumps(INS.HUB_TAILS), foot, 1, flags=re.S)
foot = foot.replace('"” — SuccessLabs Academy"', '"” — ' + INS.FN + '"').replace('</body>', INS.JS + '</body>', 1)
foot = re.sub(r'"l": "[^"]*"', '"l": "Business Transformation · Case studies"', foot, 1)
out = os.path.join(B.BTM_ROOT, "sectoral-case-studies")
os.makedirs(out, exist_ok=True)
page = pre + hero + lv + foot
low = page.lower()
for bad in ["smartrecruiters", "hiring", "hire fairly", "candidate", "hr02", "talent acquisition"]:
    assert bad not in low, bad
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(page)
print("hub built", len(page))
