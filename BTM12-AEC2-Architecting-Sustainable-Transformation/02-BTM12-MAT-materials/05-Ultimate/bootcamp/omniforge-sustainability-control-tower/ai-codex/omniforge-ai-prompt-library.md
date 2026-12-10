# OmniForge AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OMF-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OMF-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OMF-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniForge. Use case: Data Gap Estimator (AIU-OMF-01). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OMF-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniForge. Use case: Data Gap Estimator (AIU-OMF-01). Using only the approved inputs below, draft the output for plant maintenance and energy use for recycled content. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OMF-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniForge. Use case: Data Gap Estimator (AIU-OMF-01). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OMF-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniForge. Use case: Data Gap Estimator (AIU-OMF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OMF-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniForge. Use case: Data Gap Estimator (AIU-OMF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OMF-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OMF-R06). Finds unusual values in loaded data.

### PR-OMF-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniForge. Use case: Outlier Finder (AIU-OMF-02). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OMF-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniForge. Use case: Outlier Finder (AIU-OMF-02). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for water use. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OMF-008 Check

```
Role: you assist the Sustainability Data Architect at OmniForge. Use case: Outlier Finder (AIU-OMF-02). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OMF-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniForge. Use case: Outlier Finder (AIU-OMF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OMF-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniForge. Use case: Outlier Finder (AIU-OMF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OMF-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OMF-R05). Finds calculations using outdated factors.

### PR-OMF-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniForge. Use case: Emission Factor Checker (AIU-OMF-03). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OMF-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniForge. Use case: Emission Factor Checker (AIU-OMF-03). Using only the approved inputs below, draft the output for quarry-to-kiln production for process emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OMF-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniForge. Use case: Emission Factor Checker (AIU-OMF-03). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OMF-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniForge. Use case: Emission Factor Checker (AIU-OMF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OMF-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniForge. Use case: Emission Factor Checker (AIU-OMF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OMF-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OMF-R03). Finds new reporting rules that affect disclosures.

### PR-OMF-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Rule Change Watcher (AIU-OMF-04). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Rule Change Watcher (AIU-OMF-04). Using only the approved inputs below, draft the output for plant maintenance and energy use for recycled content. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Rule Change Watcher (AIU-OMF-04). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Rule Change Watcher (AIU-OMF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Rule Change Watcher (AIU-OMF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OMF-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OMF-A02). Suggests reduction actions with estimated impact.

### PR-OMF-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniForge. Use case: Action Suggester (AIU-OMF-05). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OMF-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniForge. Use case: Action Suggester (AIU-OMF-05). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for water use. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OMF-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniForge. Use case: Action Suggester (AIU-OMF-05). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OMF-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniForge. Use case: Action Suggester (AIU-OMF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OMF-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniForge. Use case: Action Suggester (AIU-OMF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OMF-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OMF-R02). Explains in plain words the gap between pathway and target.

### PR-OMF-026 Explain

```
Role: you assist the Topic Owner at OmniForge. Use case: Pathway Gap Explainer (AIU-OMF-06). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OMF-027 Draft

```
Role: you assist the Topic Owner at OmniForge. Use case: Pathway Gap Explainer (AIU-OMF-06). Using only the approved inputs below, draft the output for quarry-to-kiln production for process emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OMF-028 Check

```
Role: you assist the Topic Owner at OmniForge. Use case: Pathway Gap Explainer (AIU-OMF-06). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OMF-029 Explain a result

```
Role: you assist the Topic Owner at OmniForge. Use case: Pathway Gap Explainer (AIU-OMF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OMF-030 Escalate

```
Role: you assist the Topic Owner at OmniForge. Use case: Pathway Gap Explainer (AIU-OMF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OMF-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OMF-R08). Drafts requests to suppliers for missing data.

### PR-OMF-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniForge. Use case: Supplier Data Chaser (AIU-OMF-07). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OMF-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniForge. Use case: Supplier Data Chaser (AIU-OMF-07). Using only the approved inputs below, draft the output for plant maintenance and energy use for recycled content. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OMF-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniForge. Use case: Supplier Data Chaser (AIU-OMF-07). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OMF-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniForge. Use case: Supplier Data Chaser (AIU-OMF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OMF-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniForge. Use case: Supplier Data Chaser (AIU-OMF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OMF-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OMF-A03). Drafts disclosure text from approved metrics.

### PR-OMF-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniForge. Use case: Disclosure Drafter (AIU-OMF-08). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OMF-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniForge. Use case: Disclosure Drafter (AIU-OMF-08). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for water use. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OMF-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniForge. Use case: Disclosure Drafter (AIU-OMF-08). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OMF-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniForge. Use case: Disclosure Drafter (AIU-OMF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OMF-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniForge. Use case: Disclosure Drafter (AIU-OMF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OMF-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OMF-R03). Finds claims in drafts with no matching data.

### PR-OMF-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-09). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-09). Using only the approved inputs below, draft the output for quarry-to-kiln production for process emissions. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-09). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OMF-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OMF-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OMF-R10). Gathers evidence for an assurance request.

### PR-OMF-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniForge. Use case: Evidence Collector (AIU-OMF-10). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OMF-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniForge. Use case: Evidence Collector (AIU-OMF-10). Using only the approved inputs below, draft the output for plant maintenance and energy use for recycled content. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OMF-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniForge. Use case: Evidence Collector (AIU-OMF-10). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OMF-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniForge. Use case: Evidence Collector (AIU-OMF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OMF-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniForge. Use case: Evidence Collector (AIU-OMF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OMF-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OMF-R09). Finds people who entered and approved the same data.

### PR-OMF-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OMF-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for water use. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OMF-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OMF-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OMF-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OMF-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OMF-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OMF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Supplier Scoring Fairness Auditor (AIU-OMF-12). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Supplier Scoring Fairness Auditor (AIU-OMF-12). Using only the approved inputs below, draft the output for quarry-to-kiln production for process emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Supplier Scoring Fairness Auditor (AIU-OMF-12). Check the draft below against environmental permits, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Supplier Scoring Fairness Auditor (AIU-OMF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Supplier Scoring Fairness Auditor (AIU-OMF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
