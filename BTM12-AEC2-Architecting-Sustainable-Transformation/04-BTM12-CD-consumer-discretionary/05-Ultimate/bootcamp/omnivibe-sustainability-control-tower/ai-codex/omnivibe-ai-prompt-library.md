# OmniVibe AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVC-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OVC-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OVC-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniVibe. Use case: Data Gap Estimator (AIU-OVC-01). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OVC-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniVibe. Use case: Data Gap Estimator (AIU-OVC-01). Using only the approved inputs below, draft the output for store operations and returns for supplier factory emissions. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OVC-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniVibe. Use case: Data Gap Estimator (AIU-OVC-01). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OVC-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniVibe. Use case: Data Gap Estimator (AIU-OVC-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OVC-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniVibe. Use case: Data Gap Estimator (AIU-OVC-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OVC-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OVC-R06). Finds unusual values in loaded data.

### PR-OVC-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniVibe. Use case: Outlier Finder (AIU-OVC-02). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OVC-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniVibe. Use case: Outlier Finder (AIU-OVC-02). Using only the approved inputs below, draft the output for omnichannel order-to-cash for product returns impact. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OVC-008 Check

```
Role: you assist the Sustainability Data Architect at OmniVibe. Use case: Outlier Finder (AIU-OVC-02). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OVC-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniVibe. Use case: Outlier Finder (AIU-OVC-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OVC-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniVibe. Use case: Outlier Finder (AIU-OVC-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OVC-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OVC-R05). Finds calculations using outdated factors.

### PR-OVC-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniVibe. Use case: Emission Factor Checker (AIU-OVC-03). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OVC-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniVibe. Use case: Emission Factor Checker (AIU-OVC-03). Using only the approved inputs below, draft the output for merchandise planning and buying for packaging waste. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OVC-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniVibe. Use case: Emission Factor Checker (AIU-OVC-03). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OVC-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniVibe. Use case: Emission Factor Checker (AIU-OVC-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OVC-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniVibe. Use case: Emission Factor Checker (AIU-OVC-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OVC-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OVC-R03). Finds new reporting rules that affect disclosures.

### PR-OVC-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Rule Change Watcher (AIU-OVC-04). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Rule Change Watcher (AIU-OVC-04). Using only the approved inputs below, draft the output for store operations and returns for supplier factory emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Rule Change Watcher (AIU-OVC-04). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Rule Change Watcher (AIU-OVC-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Rule Change Watcher (AIU-OVC-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OVC-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OVC-A02). Suggests reduction actions with estimated impact.

### PR-OVC-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniVibe. Use case: Action Suggester (AIU-OVC-05). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OVC-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniVibe. Use case: Action Suggester (AIU-OVC-05). Using only the approved inputs below, draft the output for omnichannel order-to-cash for product returns impact. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OVC-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniVibe. Use case: Action Suggester (AIU-OVC-05). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OVC-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniVibe. Use case: Action Suggester (AIU-OVC-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OVC-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniVibe. Use case: Action Suggester (AIU-OVC-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OVC-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OVC-R02). Explains in plain words the gap between pathway and target.

### PR-OVC-026 Explain

```
Role: you assist the Topic Owner at OmniVibe. Use case: Pathway Gap Explainer (AIU-OVC-06). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OVC-027 Draft

```
Role: you assist the Topic Owner at OmniVibe. Use case: Pathway Gap Explainer (AIU-OVC-06). Using only the approved inputs below, draft the output for merchandise planning and buying for packaging waste. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OVC-028 Check

```
Role: you assist the Topic Owner at OmniVibe. Use case: Pathway Gap Explainer (AIU-OVC-06). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OVC-029 Explain a result

```
Role: you assist the Topic Owner at OmniVibe. Use case: Pathway Gap Explainer (AIU-OVC-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OVC-030 Escalate

```
Role: you assist the Topic Owner at OmniVibe. Use case: Pathway Gap Explainer (AIU-OVC-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OVC-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OVC-R08). Drafts requests to suppliers for missing data.

### PR-OVC-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniVibe. Use case: Supplier Data Chaser (AIU-OVC-07). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OVC-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniVibe. Use case: Supplier Data Chaser (AIU-OVC-07). Using only the approved inputs below, draft the output for store operations and returns for supplier factory emissions. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OVC-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniVibe. Use case: Supplier Data Chaser (AIU-OVC-07). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OVC-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniVibe. Use case: Supplier Data Chaser (AIU-OVC-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OVC-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniVibe. Use case: Supplier Data Chaser (AIU-OVC-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OVC-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OVC-A03). Drafts disclosure text from approved metrics.

### PR-OVC-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniVibe. Use case: Disclosure Drafter (AIU-OVC-08). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OVC-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniVibe. Use case: Disclosure Drafter (AIU-OVC-08). Using only the approved inputs below, draft the output for omnichannel order-to-cash for product returns impact. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OVC-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniVibe. Use case: Disclosure Drafter (AIU-OVC-08). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OVC-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniVibe. Use case: Disclosure Drafter (AIU-OVC-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OVC-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniVibe. Use case: Disclosure Drafter (AIU-OVC-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OVC-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OVC-R03). Finds claims in drafts with no matching data.

### PR-OVC-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Unsupported Claim Finder (AIU-OVC-09). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Unsupported Claim Finder (AIU-OVC-09). Using only the approved inputs below, draft the output for merchandise planning and buying for packaging waste. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Unsupported Claim Finder (AIU-OVC-09). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Unsupported Claim Finder (AIU-OVC-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OVC-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniVibe. Use case: Unsupported Claim Finder (AIU-OVC-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OVC-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OVC-R10). Gathers evidence for an assurance request.

### PR-OVC-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniVibe. Use case: Evidence Collector (AIU-OVC-10). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OVC-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniVibe. Use case: Evidence Collector (AIU-OVC-10). Using only the approved inputs below, draft the output for store operations and returns for supplier factory emissions. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OVC-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniVibe. Use case: Evidence Collector (AIU-OVC-10). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OVC-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniVibe. Use case: Evidence Collector (AIU-OVC-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OVC-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniVibe. Use case: Evidence Collector (AIU-OVC-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OVC-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OVC-R09). Finds people who entered and approved the same data.

### PR-OVC-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OVC-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Using only the approved inputs below, draft the output for omnichannel order-to-cash for product returns impact. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OVC-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OVC-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OVC-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OVC-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVC-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OVC-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Supplier Scoring Fairness Auditor (AIU-OVC-12). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Supplier Scoring Fairness Auditor (AIU-OVC-12). Using only the approved inputs below, draft the output for merchandise planning and buying for packaging waste. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Supplier Scoring Fairness Auditor (AIU-OVC-12). Check the draft below against packaging rules, consumer claims rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Supplier Scoring Fairness Auditor (AIU-OVC-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Supplier Scoring Fairness Auditor (AIU-OVC-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
