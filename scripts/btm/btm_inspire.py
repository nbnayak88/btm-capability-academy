"""Field Book style inspiration for every Business Transformation page.

Top of page: an inspiring English quote with its author line.
Footer, in this order: Sanskrit verse (Devanagari, plain English, source), then the four reflections
(Intention, Affirmation, Visualization, Gratitude), then the usual footer line.
Each page gets a different verse on the same day: index = (day + page offset) % len(SHLOKAS).
Have a Sanskrit scholar proofread before print.
"""
import html, json

E = lambda s: html.escape(str(s), quote=True)
FN = "Dr. Niladri Bihari Nayak, Founder and Enterprise Architect, SuccessLabs Academy"

# Transformation-domain verses: (Sanskrit, source, plain English). Not shared with the HR, CX, Finance, Procurement or Supply Chain landings.
SHLOKAS = [
    ("परस्परं भावयन्तः श्रेयः परमवाप्स्यथ।", "Bhagavad Gita 3.11", "By caring for one another, you both reach the highest good."),
    ("वसुधैव कुटुम्बकम्।", "Maha Upanishad 6.71", "The whole world is one family."),
    ("सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै।", "Katha Upanishad, peace invocation", "May we be protected together, may we share together, may we work with strength together."),
    ("संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्।", "Rigveda 10.191.2", "Move together, speak together, let your minds be in harmony."),
    ("आ नो भद्राः क्रतवो यन्तु विश्वतः।", "Rigveda 1.89.1", "Let good ideas come to us from every side."),
    ("सत्यमेव जयते।", "Mundaka Upanishad 3.1.6", "Truth alone wins."),
    ("योगः कर्मसु कौशलम्।", "Bhagavad Gita 2.50", "Excellence is skill in action."),
    ("यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः।", "Bhagavad Gita 3.21", "Whatever a leader does, others follow."),
    ("युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु।", "Bhagavad Gita 6.17", "Be balanced in what you take and measured in what you do."),
    ("तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥", "Isha Upanishad 1", "Use what is given with restraint, and do not covet what belongs to another."),
    ("मातृवत् परदारेषु परद्रव्येषु लोष्ठवत्।", "Chanakya Niti", "Treat what belongs to others as you would a lump of clay: not yours to take."),
    ("प्रजासुखे सुखं राज्ञः प्रजानां च हिते हितम्।", "Arthashastra 1.19.34", "The ruler's happiness lies in the happiness of the people, and their welfare is his welfare."),
    ("श्रद्धया देयम्। अश्रद्धया अदेयम्।", "Taittiriya Upanishad 1.11.3", "Give with good faith; do not give without it."),
    ("न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।", "Bhagavad Gita 4.38", "Nothing in this world purifies like knowledge."),
    ("सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।", "Traditional peace prayer", "May all be happy. May all be free from harm."),
    ("आत्मवत् सर्वभूतेषु यः पश्यति स पण्डितः।", "Subhashita", "The wise one sees others as oneself."),
    ("मनसा चिन्तितं कार्यं वचसा न प्रकाशयेत्।", "Chanakya Niti 2.7", "Keep a plan in mind and do not announce it before its time."),
    ("अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च।", "Bhagavad Gita 12.13", "Free of ill will towards anyone, friendly and kind."),
    ("उद्धरेदात्मनात्मानम्।", "Bhagavad Gita 6.5", "Lift yourself by your own effort."),
    ("विद्याधनं सर्वधनप्रधानम्।", "Subhashita", "Knowledge is the greatest of all wealth."),
    ("शनैः कन्था शनैः पन्थाः शनैः पर्वतमस्तकम्।", "Subhashita", "Step by step the road is walked and the summit is reached."),
    ("धर्मो रक्षति रक्षितः।", "Manusmriti 8.15", "Right conduct protects those who protect it."),
]

# English quotes for the top of the landing page. Named people's quotes carry their name; the rest carry FN.
LANDING_QUOTES = [
    ("Change the process, prove the value, keep the people with you.", FN),
    ("It is not the strongest of the species that survives, but the one most responsive to change.", "Leon C. Megginson (paraphrasing Darwin)"),
    ("If you can't describe what you are doing as a process, you don't know what you're doing.", "W. Edwards Deming"),
    ("Culture eats strategy for breakfast.", "Attributed to Peter Drucker"),
    ("A go-live is a milestone; value is the destination.", FN),
    ("Map it, measure it, then change it.", FN),
    ("Transformation is a team sport played one decision at a time.", FN),
]
HUB_QUOTES = [
    "Eleven sectors, one standard: see the process, govern the change, prove the value.",
    "Context changes by industry; integrity does not.",
    "Learn from every sector and copy none blindly.",
    "A good transformation design travels well and adapts wisely.",
    "Compare cases to sharpen your own judgement.",
    "Every sector changes; the best ones can explain why and prove what it gave.",
    "Standards give freedom when they are clearly explained.",
]
HUB_TAILS = ["Read the story before the solution.", "Compare two cases and note the difference.", "Practise the decision, not only the screen.",
             "Evidence turns learning into confidence.", "One case a day builds an architect."]

# Four reflections, Field Book order: Intention, Affirmation, Visualization, Gratitude.
LANDING_RITUAL = ("Today I will choose one transformation challenge and practise it end to end.",
                  "I lead change that people understand and trust.",
                  "I see clear processes, clean data and value that is measured, not assumed.",
                  "I am grateful for the process owners, users and sponsors who make change real.")
HUB_RITUAL = ("Today I will compare two sectors and note one difference in how they transform.",
              "I change processes with honesty and care.",
              "I see every change backed by evidence, in every sector.",
              "I am grateful for teams who tell the truth about how work really happens.")

CSS = (".sla-verse{margin:14px 0 0;padding:10px 12px;border-radius:10px;background:rgba(11,11,11,.62);color:#f1fbdc;line-height:1.45;text-align:center}"
       ".sla-verse b{display:block;font-family:'Noto Sans Devanagari',Comfortaa,sans-serif;font-size:17px;font-weight:600;color:#d9f5a8;margin-bottom:2px}"
       ".sla-verse span{font-size:13px}"
       ".sla-soft4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px 14px;margin:10px 0 0;padding:8px 10px;border-radius:10px;background:rgba(11,11,11,.62);font-size:12px;line-height:1.4;color:#eaf8cf;text-align:left}"
       ".sla-soft4 b{display:block;font-weight:700;color:#C6EE74;letter-spacing:.03em}"
       ".sla-fine{margin:8px 0 0;color:#1d3a10;font-size:12px}"
       "@media(max-width:760px){.sla-soft4{grid-template-columns:1fr 1fr;font-size:10.5px}.sla-verse b{font-size:14px}.sla-verse span{font-size:11px}}"
       "@media print{.sla-verse,.sla-verse b,.sla-soft4,.sla-soft4 b{color:#000;background:none}}")
FONT_DEV = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@600&display=swap">'
HEAD = FONT_DEV + "<style id=\"sla-inspire\">" + CSS + "</style>"


def verse(off):
    s = SHLOKAS[off % len(SHLOKAS)]
    return (f'<p class="sla-verse" data-off="{off}" aria-label="Sanskrit verse of the day"><b lang="sa">{s[0]}</b>'
            f'<span>{E(s[2])} ({E(s[1])})</span></p>')


def soft(intent, aff, vis, grat):
    return ('<div class="sla-soft4">'
            f'<div><b>Intention</b>{E(intent)}</div><div><b>Affirmation</b>{E(aff)}</div>'
            f'<div><b>Visualization</b>{E(vis)}</div><div><b>Gratitude</b>{E(grat)}</div></div>')


# One script per page: rotates every .sla-verse daily (IST), each page shifted by its offset.
JS = ("<script id=\"sla-verse-js\">(function(){var S=" + json.dumps([[a, c, b] for a, b, c in SHLOKAS], ensure_ascii=False)
      + ";var d=Math.floor((Date.now()+19800000)/864e5);document.querySelectorAll('.sla-verse').forEach(function(p){"
      "var x=S[(d+(+p.dataset.off||0))%S.length];p.querySelector('b').textContent=x[0];p.querySelector('span').textContent=x[1]+' ('+x[2]+')'})})();</script>")

COVER_CSS = '.screen{background:#3f7d1a linear-gradient(160deg,#0B0B0B 0%,#17300a 22%,#3f7d1a 55%,#78B62E 80%,#C6EE74 100%)}.screen>.hero,.screen>main{background:transparent}.hero .brand,.hero .brand span{color:#d9f5a8}.hero h1{color:#fff}.hero h1 em{color:#C6EE74}.hero .lead{color:#f1fbdc}.hero .lead strong{color:#fff}.hero .proof{color:#eaf8cf}.motto{background:#C6EE74;color:#0B0B0B}.cta{background:#92D337;color:#0B0B0B;box-shadow:0 6px 16px rgba(0,0,0,.3)}.cta:hover{background:#a6e54d}.lq{border-left-color:#92D337;background:#F9FCF2;color:#14361f}.lq b{color:#3f7d1a}main a{border-left-color:#78B62E;box-shadow:0 3px 12px rgba(0,0,0,.18)}main small{color:#2E5A12}.photos img{background:#2E5A12}footer{background:linear-gradient(90deg,#0B0B0B,#17300a 55%,#2E5A12);color:#f1fbdc;border-top:1px solid rgba(198,238,116,.25)}footer .sla-verse,footer .sla-verse span{color:#f1fbdc}footer .sla-verse b{color:#d9f5a8}footer .sla-soft4{background:rgba(255,255,255,.08);color:#eaf8cf;box-shadow:none}footer .sla-soft4 b{color:#C6EE74}footer .credit,footer .credit a{color:#eaf8cf}:focus-visible{outline-color:#C6EE74}'
