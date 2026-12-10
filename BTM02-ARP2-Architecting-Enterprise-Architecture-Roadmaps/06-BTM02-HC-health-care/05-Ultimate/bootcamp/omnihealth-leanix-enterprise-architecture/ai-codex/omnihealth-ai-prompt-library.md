# OmniHealth AI prompt library (BTM02)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Inventory Gap Finder (Monitor)

Owner: AI Inventory Assistant Owner (OHS-A01). Finds applications with missing owner, cost or capability links.

### PR-OHS-001 Explain

```
Role: you assist the AI Inventory Assistant Owner at OmniHealth. Use case: Inventory Gap Finder (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: change a fact. Reports only.

Human check: AI Inventory Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Inventory Assistant Owner at OmniHealth. Use case: Inventory Gap Finder (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for the billing system retirement. Mark anything you are unsure of.
```

Guardrail: Never: change a fact. Reports only.

Human check: AI Inventory Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Inventory Assistant Owner at OmniHealth. Use case: Inventory Gap Finder (AIU-OHS-01). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change a fact. Reports only.

Human check: AI Inventory Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Inventory Assistant Owner at OmniHealth. Use case: Inventory Gap Finder (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a fact. Reports only.

Human check: AI Inventory Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Inventory Assistant Owner at OmniHealth. Use case: Inventory Gap Finder (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a fact. Reports only.

Human check: AI Inventory Assistant Owner reviews the output before any use.

## AIU-OHS-02 Application Description Drafter (Draft)

Owner: Application Owner (OHS-R03). Drafts an application description from documents and usage data.

### PR-OHS-006 Explain

```
Role: you assist the Application Owner at OmniHealth. Use case: Application Description Drafter (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: publish a fact. The owner confirms.

Human check: Application Owner reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the Application Owner at OmniHealth. Use case: Application Description Drafter (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the pharmacy system wave. Mark anything you are unsure of.
```

Guardrail: Never: publish a fact. The owner confirms.

Human check: Application Owner reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the Application Owner at OmniHealth. Use case: Application Description Drafter (AIU-OHS-02). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: publish a fact. The owner confirms.

Human check: Application Owner reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the Application Owner at OmniHealth. Use case: Application Description Drafter (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a fact. The owner confirms.

Human check: Application Owner reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the Application Owner at OmniHealth. Use case: Application Description Drafter (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a fact. The owner confirms.

Human check: Application Owner reviews the output before any use.

## AIU-OHS-03 Capability Mapper (Recommend)

Owner: Business Architect (OHS-R02). Suggests which capabilities an application supports.

### PR-OHS-011 Explain

```
Role: you assist the Business Architect at OmniHealth. Use case: Capability Mapper (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change the map. The architect decides.

Human check: Business Architect reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the Business Architect at OmniHealth. Use case: Capability Mapper (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical support system consolidation. Mark anything you are unsure of.
```

Guardrail: Never: change the map. The architect decides.

Human check: Business Architect reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the Business Architect at OmniHealth. Use case: Capability Mapper (AIU-OHS-03). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change the map. The architect decides.

Human check: Business Architect reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the Business Architect at OmniHealth. Use case: Capability Mapper (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change the map. The architect decides.

Human check: Business Architect reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the Business Architect at OmniHealth. Use case: Capability Mapper (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change the map. The architect decides.

Human check: Business Architect reviews the output before any use.

## AIU-OHS-04 End-of-Life Watcher (Monitor)

Owner: Technology Architect (OHS-R05). Finds technology reaching end of support.

### PR-OHS-016 Explain

```
Role: you assist the Technology Architect at OmniHealth. Use case: End-of-Life Watcher (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: change a plan. Alerts the owner.

Human check: Technology Architect reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Technology Architect at OmniHealth. Use case: End-of-Life Watcher (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for the billing system retirement. Mark anything you are unsure of.
```

Guardrail: Never: change a plan. Alerts the owner.

Human check: Technology Architect reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Technology Architect at OmniHealth. Use case: End-of-Life Watcher (AIU-OHS-04). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change a plan. Alerts the owner.

Human check: Technology Architect reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Technology Architect at OmniHealth. Use case: End-of-Life Watcher (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a plan. Alerts the owner.

Human check: Technology Architect reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Technology Architect at OmniHealth. Use case: End-of-Life Watcher (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a plan. Alerts the owner.

Human check: Technology Architect reviews the output before any use.

## AIU-OHS-05 Duplicate Application Finder (Recommend)

Owner: AI Rationalisation Reviewer (OHS-A02). Finds applications that serve the same capability.

### PR-OHS-021 Explain

```
Role: you assist the AI Rationalisation Reviewer at OmniHealth. Use case: Duplicate Application Finder (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: retire an application. The board decides.

Human check: AI Rationalisation Reviewer reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the AI Rationalisation Reviewer at OmniHealth. Use case: Duplicate Application Finder (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the pharmacy system wave. Mark anything you are unsure of.
```

Guardrail: Never: retire an application. The board decides.

Human check: AI Rationalisation Reviewer reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the AI Rationalisation Reviewer at OmniHealth. Use case: Duplicate Application Finder (AIU-OHS-05). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: retire an application. The board decides.

Human check: AI Rationalisation Reviewer reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the AI Rationalisation Reviewer at OmniHealth. Use case: Duplicate Application Finder (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire an application. The board decides.

Human check: AI Rationalisation Reviewer reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the AI Rationalisation Reviewer at OmniHealth. Use case: Duplicate Application Finder (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire an application. The board decides.

Human check: AI Rationalisation Reviewer reviews the output before any use.

## AIU-OHS-06 Retirement Impact Finder (Recommend)

Owner: Integration Architect (OHS-R07). Lists interfaces, data and users affected by a retirement.

### PR-OHS-026 Explain

```
Role: you assist the Integration Architect at OmniHealth. Use case: Retirement Impact Finder (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: approve a retirement. The owner decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Integration Architect at OmniHealth. Use case: Retirement Impact Finder (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical support system consolidation. Mark anything you are unsure of.
```

Guardrail: Never: approve a retirement. The owner decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Integration Architect at OmniHealth. Use case: Retirement Impact Finder (AIU-OHS-06). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: approve a retirement. The owner decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Integration Architect at OmniHealth. Use case: Retirement Impact Finder (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a retirement. The owner decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Integration Architect at OmniHealth. Use case: Retirement Impact Finder (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a retirement. The owner decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OHS-07 Standards Checker (Monitor)

Owner: Solution Architect (OHS-R04). Checks a proposal against technology standards.

### PR-OHS-031 Explain

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standards Checker (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: reject a proposal. Reports to the board.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standards Checker (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for the billing system retirement. Mark anything you are unsure of.
```

Guardrail: Never: reject a proposal. Reports to the board.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standards Checker (AIU-OHS-07). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: reject a proposal. Reports to the board.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standards Checker (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reject a proposal. Reports to the board.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standards Checker (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reject a proposal. Reports to the board.

Human check: Solution Architect reviews the output before any use.

## AIU-OHS-08 Decision Record Drafter (Draft)

Owner: Solution Architect (OHS-R04). Drafts an architecture decision record from meeting notes.

### PR-OHS-036 Explain

```
Role: you assist the Solution Architect at OmniHealth. Use case: Decision Record Drafter (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: approve a decision. The board approves.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Solution Architect at OmniHealth. Use case: Decision Record Drafter (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the pharmacy system wave. Mark anything you are unsure of.
```

Guardrail: Never: approve a decision. The board approves.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Solution Architect at OmniHealth. Use case: Decision Record Drafter (AIU-OHS-08). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: approve a decision. The board approves.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Solution Architect at OmniHealth. Use case: Decision Record Drafter (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a decision. The board approves.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Solution Architect at OmniHealth. Use case: Decision Record Drafter (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a decision. The board approves.

Human check: Solution Architect reviews the output before any use.

## AIU-OHS-09 Roadmap Dependency Checker (Monitor)

Owner: IT Portfolio Manager (OHS-R08). Finds roadmap items scheduled before their dependencies.

### PR-OHS-041 Explain

```
Role: you assist the IT Portfolio Manager at OmniHealth. Use case: Roadmap Dependency Checker (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: move an item. Alerts only.

Human check: IT Portfolio Manager reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the IT Portfolio Manager at OmniHealth. Use case: Roadmap Dependency Checker (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical support system consolidation. Mark anything you are unsure of.
```

Guardrail: Never: move an item. Alerts only.

Human check: IT Portfolio Manager reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the IT Portfolio Manager at OmniHealth. Use case: Roadmap Dependency Checker (AIU-OHS-09). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: move an item. Alerts only.

Human check: IT Portfolio Manager reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the IT Portfolio Manager at OmniHealth. Use case: Roadmap Dependency Checker (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: move an item. Alerts only.

Human check: IT Portfolio Manager reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the IT Portfolio Manager at OmniHealth. Use case: Roadmap Dependency Checker (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: move an item. Alerts only.

Human check: IT Portfolio Manager reviews the output before any use.

## AIU-OHS-10 Architecture Story Narrator (Draft)

Owner: AI Architecture Narrative Steward (OHS-A03). Explains the roadmap to leaders in plain words.

### PR-OHS-046 Explain

```
Role: you assist the AI Architecture Narrative Steward at OmniHealth. Use case: Architecture Story Narrator (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Architecture Narrative Steward reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the AI Architecture Narrative Steward at OmniHealth. Use case: Architecture Story Narrator (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for the billing system retirement. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Architecture Narrative Steward reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the AI Architecture Narrative Steward at OmniHealth. Use case: Architecture Story Narrator (AIU-OHS-10). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Architecture Narrative Steward reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the AI Architecture Narrative Steward at OmniHealth. Use case: Architecture Story Narrator (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Architecture Narrative Steward reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the AI Architecture Narrative Steward at OmniHealth. Use case: Architecture Story Narrator (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Architecture Narrative Steward reviews the output before any use.

## AIU-OHS-11 Sensitive Data Locator (Monitor)

Owner: Architecture Controls Analyst (OHS-R09). Finds applications holding regulated data without a control.

### PR-OHS-051 Explain

```
Role: you assist the Architecture Controls Analyst at OmniHealth. Use case: Sensitive Data Locator (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Architecture Controls Analyst reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Architecture Controls Analyst at OmniHealth. Use case: Sensitive Data Locator (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the pharmacy system wave. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Architecture Controls Analyst reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Architecture Controls Analyst at OmniHealth. Use case: Sensitive Data Locator (AIU-OHS-11). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Architecture Controls Analyst reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Architecture Controls Analyst at OmniHealth. Use case: Sensitive Data Locator (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Architecture Controls Analyst reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Architecture Controls Analyst at OmniHealth. Use case: Sensitive Data Locator (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Architecture Controls Analyst reviews the output before any use.

## AIU-OHS-12 Retirement Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether retirement advice cuts service to one region unfairly.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Retirement Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a decision. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Retirement Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical support system consolidation. Mark anything you are unsure of.
```

Guardrail: Never: change a decision. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Retirement Fairness Auditor (AIU-OHS-12). Check the draft below against patient data protection, clinical safety and the architecture principles. List each problem with the line it affects.
```

Guardrail: Never: change a decision. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Retirement Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a decision. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Retirement Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a decision. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
