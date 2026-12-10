# OmniHealth AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OHS-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OHS-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniHealth. Use case: Data Gap Estimator (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniHealth. Use case: Data Gap Estimator (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for anaesthetic gas emissions. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniHealth. Use case: Data Gap Estimator (AIU-OHS-01). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniHealth. Use case: Data Gap Estimator (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniHealth. Use case: Data Gap Estimator (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OHS-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OHS-R06). Finds unusual values in loaded data.

### PR-OHS-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniHealth. Use case: Outlier Finder (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniHealth. Use case: Outlier Finder (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for medical waste. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the Sustainability Data Architect at OmniHealth. Use case: Outlier Finder (AIU-OHS-02). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniHealth. Use case: Outlier Finder (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniHealth. Use case: Outlier Finder (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OHS-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OHS-R05). Finds calculations using outdated factors.

### PR-OHS-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniHealth. Use case: Emission Factor Checker (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniHealth. Use case: Emission Factor Checker (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for building energy use. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniHealth. Use case: Emission Factor Checker (AIU-OHS-03). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniHealth. Use case: Emission Factor Checker (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniHealth. Use case: Emission Factor Checker (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OHS-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OHS-R03). Finds new reporting rules that affect disclosures.

### PR-OHS-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for anaesthetic gas emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-04). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OHS-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OHS-A02). Suggests reduction actions with estimated impact.

### PR-OHS-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniHealth. Use case: Action Suggester (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniHealth. Use case: Action Suggester (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for medical waste. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniHealth. Use case: Action Suggester (AIU-OHS-05). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniHealth. Use case: Action Suggester (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniHealth. Use case: Action Suggester (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OHS-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OHS-R02). Explains in plain words the gap between pathway and target.

### PR-OHS-026 Explain

```
Role: you assist the Topic Owner at OmniHealth. Use case: Pathway Gap Explainer (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Topic Owner at OmniHealth. Use case: Pathway Gap Explainer (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for building energy use. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Topic Owner at OmniHealth. Use case: Pathway Gap Explainer (AIU-OHS-06). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Topic Owner at OmniHealth. Use case: Pathway Gap Explainer (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Topic Owner at OmniHealth. Use case: Pathway Gap Explainer (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OHS-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OHS-R08). Drafts requests to suppliers for missing data.

### PR-OHS-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniHealth. Use case: Supplier Data Chaser (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniHealth. Use case: Supplier Data Chaser (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for anaesthetic gas emissions. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniHealth. Use case: Supplier Data Chaser (AIU-OHS-07). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniHealth. Use case: Supplier Data Chaser (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniHealth. Use case: Supplier Data Chaser (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OHS-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OHS-A03). Drafts disclosure text from approved metrics.

### PR-OHS-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniHealth. Use case: Disclosure Drafter (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniHealth. Use case: Disclosure Drafter (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for medical waste. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniHealth. Use case: Disclosure Drafter (AIU-OHS-08). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniHealth. Use case: Disclosure Drafter (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniHealth. Use case: Disclosure Drafter (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OHS-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OHS-R03). Finds claims in drafts with no matching data.

### PR-OHS-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Unsupported Claim Finder (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Unsupported Claim Finder (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for building energy use. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Unsupported Claim Finder (AIU-OHS-09). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Unsupported Claim Finder (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniHealth. Use case: Unsupported Claim Finder (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OHS-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OHS-R10). Gathers evidence for an assurance request.

### PR-OHS-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniHealth. Use case: Evidence Collector (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniHealth. Use case: Evidence Collector (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for anaesthetic gas emissions. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniHealth. Use case: Evidence Collector (AIU-OHS-10). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniHealth. Use case: Evidence Collector (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniHealth. Use case: Evidence Collector (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OHS-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OHS-R09). Finds people who entered and approved the same data.

### PR-OHS-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for medical waste. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OHS-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Supplier Scoring Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Supplier Scoring Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for building energy use. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Supplier Scoring Fairness Auditor (AIU-OHS-12). Check the draft below against clinical waste rules, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Supplier Scoring Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Supplier Scoring Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
