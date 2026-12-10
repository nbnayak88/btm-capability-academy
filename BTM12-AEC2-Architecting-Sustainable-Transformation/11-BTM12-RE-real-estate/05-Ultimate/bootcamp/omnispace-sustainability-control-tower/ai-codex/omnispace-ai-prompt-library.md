# OmniSpace AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OSP-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OSP-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OSP-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniSpace. Use case: Data Gap Estimator (AIU-OSP-01). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OSP-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniSpace. Use case: Data Gap Estimator (AIU-OSP-01). Using only the approved inputs below, draft the output for facilities and service management for tenant energy data. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OSP-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniSpace. Use case: Data Gap Estimator (AIU-OSP-01). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OSP-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniSpace. Use case: Data Gap Estimator (AIU-OSP-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OSP-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniSpace. Use case: Data Gap Estimator (AIU-OSP-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OSP-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OSP-R06). Finds unusual values in loaded data.

### PR-OSP-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniSpace. Use case: Outlier Finder (AIU-OSP-02). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OSP-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniSpace. Use case: Outlier Finder (AIU-OSP-02). Using only the approved inputs below, draft the output for development and construction delivery for embodied carbon in projects. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OSP-008 Check

```
Role: you assist the Sustainability Data Architect at OmniSpace. Use case: Outlier Finder (AIU-OSP-02). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OSP-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniSpace. Use case: Outlier Finder (AIU-OSP-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OSP-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniSpace. Use case: Outlier Finder (AIU-OSP-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OSP-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OSP-R05). Finds calculations using outdated factors.

### PR-OSP-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniSpace. Use case: Emission Factor Checker (AIU-OSP-03). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OSP-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniSpace. Use case: Emission Factor Checker (AIU-OSP-03). Using only the approved inputs below, draft the output for lease-to-cash for building energy intensity. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OSP-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniSpace. Use case: Emission Factor Checker (AIU-OSP-03). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OSP-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniSpace. Use case: Emission Factor Checker (AIU-OSP-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OSP-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniSpace. Use case: Emission Factor Checker (AIU-OSP-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OSP-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OSP-R03). Finds new reporting rules that affect disclosures.

### PR-OSP-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Rule Change Watcher (AIU-OSP-04). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Rule Change Watcher (AIU-OSP-04). Using only the approved inputs below, draft the output for facilities and service management for tenant energy data. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Rule Change Watcher (AIU-OSP-04). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Rule Change Watcher (AIU-OSP-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Rule Change Watcher (AIU-OSP-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OSP-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OSP-A02). Suggests reduction actions with estimated impact.

### PR-OSP-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniSpace. Use case: Action Suggester (AIU-OSP-05). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OSP-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniSpace. Use case: Action Suggester (AIU-OSP-05). Using only the approved inputs below, draft the output for development and construction delivery for embodied carbon in projects. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OSP-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniSpace. Use case: Action Suggester (AIU-OSP-05). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OSP-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniSpace. Use case: Action Suggester (AIU-OSP-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OSP-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniSpace. Use case: Action Suggester (AIU-OSP-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OSP-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OSP-R02). Explains in plain words the gap between pathway and target.

### PR-OSP-026 Explain

```
Role: you assist the Topic Owner at OmniSpace. Use case: Pathway Gap Explainer (AIU-OSP-06). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OSP-027 Draft

```
Role: you assist the Topic Owner at OmniSpace. Use case: Pathway Gap Explainer (AIU-OSP-06). Using only the approved inputs below, draft the output for lease-to-cash for building energy intensity. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OSP-028 Check

```
Role: you assist the Topic Owner at OmniSpace. Use case: Pathway Gap Explainer (AIU-OSP-06). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OSP-029 Explain a result

```
Role: you assist the Topic Owner at OmniSpace. Use case: Pathway Gap Explainer (AIU-OSP-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OSP-030 Escalate

```
Role: you assist the Topic Owner at OmniSpace. Use case: Pathway Gap Explainer (AIU-OSP-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OSP-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OSP-R08). Drafts requests to suppliers for missing data.

### PR-OSP-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniSpace. Use case: Supplier Data Chaser (AIU-OSP-07). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OSP-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniSpace. Use case: Supplier Data Chaser (AIU-OSP-07). Using only the approved inputs below, draft the output for facilities and service management for tenant energy data. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OSP-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniSpace. Use case: Supplier Data Chaser (AIU-OSP-07). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OSP-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniSpace. Use case: Supplier Data Chaser (AIU-OSP-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OSP-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniSpace. Use case: Supplier Data Chaser (AIU-OSP-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OSP-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OSP-A03). Drafts disclosure text from approved metrics.

### PR-OSP-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniSpace. Use case: Disclosure Drafter (AIU-OSP-08). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OSP-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniSpace. Use case: Disclosure Drafter (AIU-OSP-08). Using only the approved inputs below, draft the output for development and construction delivery for embodied carbon in projects. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OSP-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniSpace. Use case: Disclosure Drafter (AIU-OSP-08). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OSP-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniSpace. Use case: Disclosure Drafter (AIU-OSP-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OSP-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniSpace. Use case: Disclosure Drafter (AIU-OSP-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OSP-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OSP-R03). Finds claims in drafts with no matching data.

### PR-OSP-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Unsupported Claim Finder (AIU-OSP-09). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Unsupported Claim Finder (AIU-OSP-09). Using only the approved inputs below, draft the output for lease-to-cash for building energy intensity. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Unsupported Claim Finder (AIU-OSP-09). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Unsupported Claim Finder (AIU-OSP-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OSP-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniSpace. Use case: Unsupported Claim Finder (AIU-OSP-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OSP-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OSP-R10). Gathers evidence for an assurance request.

### PR-OSP-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniSpace. Use case: Evidence Collector (AIU-OSP-10). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OSP-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniSpace. Use case: Evidence Collector (AIU-OSP-10). Using only the approved inputs below, draft the output for facilities and service management for tenant energy data. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OSP-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniSpace. Use case: Evidence Collector (AIU-OSP-10). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OSP-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniSpace. Use case: Evidence Collector (AIU-OSP-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OSP-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniSpace. Use case: Evidence Collector (AIU-OSP-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OSP-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OSP-R09). Finds people who entered and approved the same data.

### PR-OSP-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniSpace. Use case: Duty Conflict Checker (AIU-OSP-11). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OSP-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniSpace. Use case: Duty Conflict Checker (AIU-OSP-11). Using only the approved inputs below, draft the output for development and construction delivery for embodied carbon in projects. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OSP-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniSpace. Use case: Duty Conflict Checker (AIU-OSP-11). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OSP-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniSpace. Use case: Duty Conflict Checker (AIU-OSP-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OSP-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniSpace. Use case: Duty Conflict Checker (AIU-OSP-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OSP-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OSP-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OSP-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Supplier Scoring Fairness Auditor (AIU-OSP-12). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Supplier Scoring Fairness Auditor (AIU-OSP-12). Using only the approved inputs below, draft the output for lease-to-cash for building energy intensity. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Supplier Scoring Fairness Auditor (AIU-OSP-12). Check the draft below against building energy rules, tenant data protection and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Supplier Scoring Fairness Auditor (AIU-OSP-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Supplier Scoring Fairness Auditor (AIU-OSP-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
