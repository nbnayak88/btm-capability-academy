# OmniDaily AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-ODG-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (ODG-A01). Suggests an estimate for missing data, marked as estimate.

### PR-ODG-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniDaily. Use case: Data Gap Estimator (AIU-ODG-01). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-ODG-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniDaily. Use case: Data Gap Estimator (AIU-ODG-01). Using only the approved inputs below, draft the output for quality, recall and food safety for water use in plants. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-ODG-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniDaily. Use case: Data Gap Estimator (AIU-ODG-01). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-ODG-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniDaily. Use case: Data Gap Estimator (AIU-ODG-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-ODG-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniDaily. Use case: Data Gap Estimator (AIU-ODG-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-ODG-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (ODG-R06). Finds unusual values in loaded data.

### PR-ODG-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniDaily. Use case: Outlier Finder (AIU-ODG-02). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-ODG-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniDaily. Use case: Outlier Finder (AIU-ODG-02). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for packaging recyclability. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-ODG-008 Check

```
Role: you assist the Sustainability Data Architect at OmniDaily. Use case: Outlier Finder (AIU-ODG-02). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-ODG-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniDaily. Use case: Outlier Finder (AIU-ODG-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-ODG-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniDaily. Use case: Outlier Finder (AIU-ODG-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-ODG-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (ODG-R05). Finds calculations using outdated factors.

### PR-ODG-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniDaily. Use case: Emission Factor Checker (AIU-ODG-03). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-ODG-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniDaily. Use case: Emission Factor Checker (AIU-ODG-03). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for agricultural sourcing emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-ODG-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniDaily. Use case: Emission Factor Checker (AIU-ODG-03). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-ODG-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniDaily. Use case: Emission Factor Checker (AIU-ODG-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-ODG-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniDaily. Use case: Emission Factor Checker (AIU-ODG-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-ODG-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (ODG-R03). Finds new reporting rules that affect disclosures.

### PR-ODG-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Rule Change Watcher (AIU-ODG-04). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Rule Change Watcher (AIU-ODG-04). Using only the approved inputs below, draft the output for quality, recall and food safety for water use in plants. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Rule Change Watcher (AIU-ODG-04). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Rule Change Watcher (AIU-ODG-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Rule Change Watcher (AIU-ODG-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-ODG-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (ODG-A02). Suggests reduction actions with estimated impact.

### PR-ODG-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniDaily. Use case: Action Suggester (AIU-ODG-05). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-ODG-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniDaily. Use case: Action Suggester (AIU-ODG-05). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for packaging recyclability. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-ODG-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniDaily. Use case: Action Suggester (AIU-ODG-05). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-ODG-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniDaily. Use case: Action Suggester (AIU-ODG-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-ODG-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniDaily. Use case: Action Suggester (AIU-ODG-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-ODG-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (ODG-R02). Explains in plain words the gap between pathway and target.

### PR-ODG-026 Explain

```
Role: you assist the Topic Owner at OmniDaily. Use case: Pathway Gap Explainer (AIU-ODG-06). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-ODG-027 Draft

```
Role: you assist the Topic Owner at OmniDaily. Use case: Pathway Gap Explainer (AIU-ODG-06). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for agricultural sourcing emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-ODG-028 Check

```
Role: you assist the Topic Owner at OmniDaily. Use case: Pathway Gap Explainer (AIU-ODG-06). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-ODG-029 Explain a result

```
Role: you assist the Topic Owner at OmniDaily. Use case: Pathway Gap Explainer (AIU-ODG-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-ODG-030 Escalate

```
Role: you assist the Topic Owner at OmniDaily. Use case: Pathway Gap Explainer (AIU-ODG-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-ODG-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (ODG-R08). Drafts requests to suppliers for missing data.

### PR-ODG-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniDaily. Use case: Supplier Data Chaser (AIU-ODG-07). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-ODG-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniDaily. Use case: Supplier Data Chaser (AIU-ODG-07). Using only the approved inputs below, draft the output for quality, recall and food safety for water use in plants. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-ODG-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniDaily. Use case: Supplier Data Chaser (AIU-ODG-07). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-ODG-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniDaily. Use case: Supplier Data Chaser (AIU-ODG-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-ODG-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniDaily. Use case: Supplier Data Chaser (AIU-ODG-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-ODG-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (ODG-A03). Drafts disclosure text from approved metrics.

### PR-ODG-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniDaily. Use case: Disclosure Drafter (AIU-ODG-08). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-ODG-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniDaily. Use case: Disclosure Drafter (AIU-ODG-08). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for packaging recyclability. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-ODG-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniDaily. Use case: Disclosure Drafter (AIU-ODG-08). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-ODG-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniDaily. Use case: Disclosure Drafter (AIU-ODG-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-ODG-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniDaily. Use case: Disclosure Drafter (AIU-ODG-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-ODG-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (ODG-R03). Finds claims in drafts with no matching data.

### PR-ODG-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Unsupported Claim Finder (AIU-ODG-09). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Unsupported Claim Finder (AIU-ODG-09). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for agricultural sourcing emissions. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Unsupported Claim Finder (AIU-ODG-09). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Unsupported Claim Finder (AIU-ODG-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-ODG-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniDaily. Use case: Unsupported Claim Finder (AIU-ODG-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-ODG-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (ODG-R10). Gathers evidence for an assurance request.

### PR-ODG-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniDaily. Use case: Evidence Collector (AIU-ODG-10). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-ODG-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniDaily. Use case: Evidence Collector (AIU-ODG-10). Using only the approved inputs below, draft the output for quality, recall and food safety for water use in plants. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-ODG-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniDaily. Use case: Evidence Collector (AIU-ODG-10). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-ODG-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniDaily. Use case: Evidence Collector (AIU-ODG-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-ODG-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniDaily. Use case: Evidence Collector (AIU-ODG-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-ODG-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (ODG-R09). Finds people who entered and approved the same data.

### PR-ODG-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-ODG-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for packaging recyclability. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-ODG-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-ODG-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-ODG-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-ODG-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (ODG-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-ODG-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Supplier Scoring Fairness Auditor (AIU-ODG-12). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Supplier Scoring Fairness Auditor (AIU-ODG-12). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for agricultural sourcing emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Supplier Scoring Fairness Auditor (AIU-ODG-12). Check the draft below against deforestation rules, packaging rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Supplier Scoring Fairness Auditor (AIU-ODG-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Supplier Scoring Fairness Auditor (AIU-ODG-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
