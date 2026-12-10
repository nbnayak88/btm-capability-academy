# OmniCapital AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OCF-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OCF-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniCapital. Use case: Data Gap Estimator (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniCapital. Use case: Data Gap Estimator (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for green finance volumes. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniCapital. Use case: Data Gap Estimator (AIU-OCF-01). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniCapital. Use case: Data Gap Estimator (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniCapital. Use case: Data Gap Estimator (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OCF-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OCF-R06). Finds unusual values in loaded data.

### PR-OCF-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniCapital. Use case: Outlier Finder (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniCapital. Use case: Outlier Finder (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for own operations emissions. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the Sustainability Data Architect at OmniCapital. Use case: Outlier Finder (AIU-OCF-02). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniCapital. Use case: Outlier Finder (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniCapital. Use case: Outlier Finder (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OCF-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OCF-R05). Finds calculations using outdated factors.

### PR-OCF-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniCapital. Use case: Emission Factor Checker (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniCapital. Use case: Emission Factor Checker (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for financed emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniCapital. Use case: Emission Factor Checker (AIU-OCF-03). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniCapital. Use case: Emission Factor Checker (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniCapital. Use case: Emission Factor Checker (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OCF-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OCF-R03). Finds new reporting rules that affect disclosures.

### PR-OCF-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Rule Change Watcher (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Rule Change Watcher (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for green finance volumes. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Rule Change Watcher (AIU-OCF-04). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Rule Change Watcher (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Rule Change Watcher (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OCF-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OCF-A02). Suggests reduction actions with estimated impact.

### PR-OCF-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniCapital. Use case: Action Suggester (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniCapital. Use case: Action Suggester (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for own operations emissions. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniCapital. Use case: Action Suggester (AIU-OCF-05). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniCapital. Use case: Action Suggester (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniCapital. Use case: Action Suggester (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OCF-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OCF-R02). Explains in plain words the gap between pathway and target.

### PR-OCF-026 Explain

```
Role: you assist the Topic Owner at OmniCapital. Use case: Pathway Gap Explainer (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the Topic Owner at OmniCapital. Use case: Pathway Gap Explainer (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for financed emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the Topic Owner at OmniCapital. Use case: Pathway Gap Explainer (AIU-OCF-06). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the Topic Owner at OmniCapital. Use case: Pathway Gap Explainer (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the Topic Owner at OmniCapital. Use case: Pathway Gap Explainer (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OCF-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OCF-R08). Drafts requests to suppliers for missing data.

### PR-OCF-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniCapital. Use case: Supplier Data Chaser (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniCapital. Use case: Supplier Data Chaser (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for green finance volumes. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniCapital. Use case: Supplier Data Chaser (AIU-OCF-07). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniCapital. Use case: Supplier Data Chaser (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniCapital. Use case: Supplier Data Chaser (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OCF-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OCF-A03). Drafts disclosure text from approved metrics.

### PR-OCF-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniCapital. Use case: Disclosure Drafter (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniCapital. Use case: Disclosure Drafter (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for own operations emissions. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniCapital. Use case: Disclosure Drafter (AIU-OCF-08). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniCapital. Use case: Disclosure Drafter (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniCapital. Use case: Disclosure Drafter (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OCF-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OCF-R03). Finds claims in drafts with no matching data.

### PR-OCF-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for financed emissions. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-09). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OCF-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OCF-R10). Gathers evidence for an assurance request.

### PR-OCF-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniCapital. Use case: Evidence Collector (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniCapital. Use case: Evidence Collector (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for green finance volumes. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniCapital. Use case: Evidence Collector (AIU-OCF-10). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniCapital. Use case: Evidence Collector (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniCapital. Use case: Evidence Collector (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OCF-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OCF-R09). Finds people who entered and approved the same data.

### PR-OCF-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for own operations emissions. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OCF-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Supplier Scoring Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Supplier Scoring Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for financed emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Supplier Scoring Fairness Auditor (AIU-OCF-12). Check the draft below against climate risk regulation, green finance rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Supplier Scoring Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Supplier Scoring Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
