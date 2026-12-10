"""Builds the Business Transformation Capability Academy root landing page (index.html) as a single no-scroll screen,
matching the HR and CX hubs. Styling and shlokas are read from learning-township scripts/build_hr_landing.py
(HR_REPO env, default /home/claude/learning-township). Run from repo root: python3 scripts/btm/build_btm_landing.py
Streams without a published hub show as "Coming soon" tiles."""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__)))
import btm_inspire as INS
import ast, glob, html, json, os, re

ROOT = "."
HR_REPO = os.environ.get("HR_REPO", "/home/claude/learning-township")
LOGO = re.search(r'<img src="(data:[^"]+)"', open(sorted(glob.glob("BTM*-*/sectoral-case-studies/index.html"))[0]).read()).group(1)
HR = {n.targets[0].id: n.value for n in ast.parse(open(os.path.join(HR_REPO, "scripts/build_hr_landing.py"), encoding="utf-8").read()).body
      if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name)}
CSS, WEBINAR = (ast.literal_eval(HR[k]) for k in ("CSS", "WEBINAR"))
CSS += "main .soon{opacity:.55;cursor:default;pointer-events:none}main .soon small::after{content:' · Coming soon'}"
# stream code (folder only, never shown), plain-language title, what it means, SAP product
S = [
("BTM01","Process Transformation","See and redesign how work flows","Signavio Process Transformation Suite"),
("BTM02","Enterprise Architecture","Know every system and why it exists","LeanIX Enterprise Architecture"),
("BTM03","Process Intelligence","Find where processes break","Signavio Process Intelligence & Process Manager"),
("BTM04","Change & Delivery","Deliver change people adopt","Cloud ALM & Change Management"),
("BTM05","Value Realisation","Prove the value, not just the go-live","Value Lifecycle Manager & Analytics Cloud"),
("BTM06","Trusted Master Data","One version of the truth","Master Data Governance"),
("BTM07","Extend Cleanly","Build new without breaking the core","Business Technology Platform"),
("BTM08","Connected Enterprise","Make every system talk","Integration Suite"),
("BTM09","Risk & Controls","Change fast, stay compliant","Governance, Risk & Compliance"),
("BTM10","Transformation Insights","Decide with data","Analytics Cloud & Databricks"),
("BTM11","AI-Led Transformation","Put Joule to work","Business AI, Joule & AI Agents"),
("BTM12","Sustainable Transformation","Grow while cutting carbon","Sustainability Control Tower"),
]
# free Unsplash photos for business transformation: id, alt text (reused from the Finance and HR landings)
PHOTOS = [
("photo-1765020553552-6286dde23660","A woman leading a discussion across the table with two colleagues"),
("photo-1758691736975-9f7f643d178e","Four professionals standing together in an office"),
("photo-1664575599730-0814817939de","Two women working together on a laptop"),
]
PHOTO_CREDIT = "Wafiq Raza, Vitaly Gariev, Microsoft 365"
SHLOKAS = INS.SHLOKAS
LQ = INS.LANDING_QUOTES
e = html.escape
tiles = []
for code, title, benefit, product in S:
    found = glob.glob(f"{ROOT}/{code}-*/sectoral-case-studies/index.html")
    if found:
        folder = os.path.basename(os.path.dirname(os.path.dirname(found[0])))
        tiles.append(f'<a href="{e(folder)}/sectoral-case-studies/"><b>{e(title)}</b><span>{e(benefit)}</span><small>{e(product)}</small></a>')
    else:
        tiles.append(f'<a class="soon" aria-disabled="true"><b>{e(title)}</b><span>{e(benefit)}</span><small>{e(product)}</small></a>')
img = "".join(f'<img src="https://images.unsplash.com/{i}?auto=format&amp;fit=crop&amp;crop=faces&amp;w=800&amp;q=75" alt="{e(alt)}">' for i, alt in PHOTOS)
JS = "(()=>{const q=" + json.dumps(LQ, ensure_ascii=False) + ";const x=q[Math.floor((Date.now()+19800000)/864e5)%q.length];const p=document.getElementById('lq');p.querySelector('span').textContent='\u201c'+x[0]+'\u201d';p.querySelector('b').textContent='\u2014 '+x[1]})();"
LCSS = (".lq{margin:0;padding:6px 12px;border-left:4px solid #78B62E;background:#F9FCF2;border-radius:8px;color:#14361f;font-size:clamp(12px,min(1.25vw,2vh),16px);line-height:1.4}"
        ".lq span{font-style:italic}.lq b{display:block;font-size:.72em;font-weight:700;color:#4f7a35;margin-top:2px}"
        "footer{flex-wrap:wrap;align-items:stretch}footer .sla-verse{margin:0;padding:2px 0;background:none;text-align:left;flex:1 1 300px}"
        "footer .sla-soft4{margin:0;flex:2 1 520px;font-size:10.5px;line-height:1.3;padding:5px 8px;gap:2px 12px}"
        "@media(max-width:760px){.lq{font-size:11px;padding:4px 8px}.lq b{font-size:9px}footer .sla-verse{text-align:center;flex:none}footer .sla-soft4{flex:none;font-size:9px;gap:1px 8px;padding:4px 6px}}")
first = SHLOKAS[0]
fq = LQ[0]
page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Business Transformation Capability Academy · Skilled In India. Skilled For The World. | SuccessLabs Academy</title><meta name="description" content="Transform With Purpose: practise business transformation with SAP across 12 challenges and 11 industry sectors."><meta property="og:title" content="Transform With Purpose."><meta property="og:description" content="Bringing Nalanda To The Heart Of Your Enterprise."><meta property="og:image" content="https://images.unsplash.com/{PHOTOS[0][0]}?auto=format&amp;fit=crop&amp;w=1200&amp;h=630&amp;q=75"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://images.unsplash.com"><link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&family=Noto+Sans+Devanagari:wght@600&display=swap" rel="stylesheet"><style>{CSS}</style>{INS.HEAD}<style>{LCSS}</style><style id="sla-cover">{INS.COVER_CSS}</style></head><body><div class="screen"><header class="hero"><div class="brand"><img src="{LOGO}" alt="SuccessLabs Academy logo"><span>SuccessLabs Academy<br>Business Transformation Capability Academy · Transformation Saturday</span></div><p class="lq" id="lq"><span>&ldquo;{e(fq[0])}&rdquo;</span><b>&mdash; {e(fq[1])}</b></p><p class="motto">Skilled In India. Skilled For The World.</p><h1>Transform With <em>Purpose.</em></h1><p class="lead"><strong>Bringing Nalanda To The Heart Of Your Enterprise.</strong> <span>Pick a challenge and practise solving it with SAP.</span></p><div class="act"><a class="cta" href="{e(WEBINAR)}" target="_blank" rel="noopener">Join the Global Talent Pool →</a><span class="proof">12 challenges · 11 industry sectors</span></div><div class="photos">{img}</div></header><main aria-label="Choose a challenge">{"".join(tiles)}</main><footer>{INS.verse(0)}{INS.soft(*INS.LANDING_RITUAL)}<p class="credit">Photos: {PHOTO_CREDIT} / <a href="https://unsplash.com/" target="_blank" rel="noopener">Unsplash</a><br>All enterprises are fictional. © SuccessLabs Academy</p></footer></div><script>{JS}</script>{INS.JS}</body></html>"""
open("index.html", "w", encoding="utf-8").write(page)
print(len(page), "tiles", len(tiles))
