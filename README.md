# Business Transformation Capability Academy · Transformation Saturday

SuccessLabs Academy business transformation series: 12 streams (BTM01–BTM12) × 11 World of Work sectors, on the same fictional enterprises as the HR, CX, Finance, Procurement and Supply Chain series.

Site: https://nbnayak88.github.io/btm-capability-academy/

## Layout

- `index.html`: landing page with 12 challenge tiles. Streams without a hub show as "Coming soon".
- `BTMxx-*/sectoral-case-studies/`: the stream hub with 11 sector cards.
- `BTMxx-*/NN-BTMxx-SEC-sector/05-Ultimate/bootcamp/<company>-<slug>/`: one Ultimate case pack. Each pack has:
  - the page
  - business-requirements.csv
  - the delivery workbook
  - ai-codex (prompts)
  - ai-skills (zip)
  - case.spec.json
- Products per stream follow the Notion "Business Transformation Management : 132 Capstone Challenge" catalogue (Business Transformation Capability Matrix).

Each sector pack contains 34 personas, 500 requirements, 500 user stories, 506 test scripts, 12 AI use cases, 60 prompts and 16 skills. All content is Illustrative and not tenant-tested.

## Rebuild

The generator reads the HR02 case pages from a learning-township checkout. It uses them for:
- company context
- the 16 case-study personas
- the page shell

```
export HR_REPO=/path/to/learning-township BTM_STREAM=BTM01
python3 scripts/btm/build_btm_case.py      # 11 sector packs
python3 scripts/btm/build_btm_hub.py       # stream hub
python3 scripts/btm/build_btm_landing.py   # landing (all streams)
python3 <sla-bootcamp>/scripts/case_standard.py . --site https://nbnayak88.github.io/btm-capability-academy/ <case pages>
```

Where the content lives:
- `scripts/btm/btm_content.py`: streams, sector vocabulary and prompt kinds.
- `scripts/btm/btmNN_content.py`: stream-specific content (stages, roles, AI use cases, fit-gap and narrative).

Pages publish via `.github/workflows/pages.yml`, so set Settings → Pages → Source to GitHub Actions.
