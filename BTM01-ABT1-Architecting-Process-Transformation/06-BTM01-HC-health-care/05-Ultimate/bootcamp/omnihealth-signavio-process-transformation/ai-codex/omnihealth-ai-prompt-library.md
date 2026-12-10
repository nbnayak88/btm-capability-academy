# OmniHealth AI prompt library (BTM01)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Process Model Drafter (Draft)

Owner: AI Process Modelling Assistant Owner (OHS-A01). Drafts a BPMN model from a text description of the process.

### PR-OHS-001 Explain

```
Role: you assist the AI Process Modelling Assistant Owner at OmniHealth. Use case: Process Model Drafter (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Process Modelling Assistant Owner at OmniHealth. Use case: Process Model Drafter (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for the patient billing process. Mark anything you are unsure of.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Process Modelling Assistant Owner at OmniHealth. Use case: Process Model Drafter (AIU-OHS-01). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Process Modelling Assistant Owner at OmniHealth. Use case: Process Model Drafter (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Process Modelling Assistant Owner at OmniHealth. Use case: Process Model Drafter (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

## AIU-OHS-02 Interview Note Summariser (Draft)

Owner: Process Analyst (OHS-R04). Turns discovery notes into a list of steps, roles and pain points.

### PR-OHS-006 Explain

```
Role: you assist the Process Analyst at OmniHealth. Use case: Interview Note Summariser (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the Process Analyst at OmniHealth. Use case: Interview Note Summariser (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the clinical purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the Process Analyst at OmniHealth. Use case: Interview Note Summariser (AIU-OHS-02). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the Process Analyst at OmniHealth. Use case: Interview Note Summariser (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the Process Analyst at OmniHealth. Use case: Interview Note Summariser (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

## AIU-OHS-03 Variant Explainer (Recommend)

Owner: Process Mining Analyst (OHS-R05). Explains why the main process variants differ.

### PR-OHS-011 Explain

```
Role: you assist the Process Mining Analyst at OmniHealth. Use case: Variant Explainer (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the Process Mining Analyst at OmniHealth. Use case: Variant Explainer (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre supply redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the Process Mining Analyst at OmniHealth. Use case: Variant Explainer (AIU-OHS-03). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the Process Mining Analyst at OmniHealth. Use case: Variant Explainer (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the Process Mining Analyst at OmniHealth. Use case: Variant Explainer (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OHS-04 Opportunity Ranker (Recommend)

Owner: AI Insight Reviewer (OHS-A02). Ranks improvement ideas by value, effort and risk.

### PR-OHS-016 Explain

```
Role: you assist the AI Insight Reviewer at OmniHealth. Use case: Opportunity Ranker (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the AI Insight Reviewer at OmniHealth. Use case: Opportunity Ranker (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for the patient billing process. Mark anything you are unsure of.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the AI Insight Reviewer at OmniHealth. Use case: Opportunity Ranker (AIU-OHS-04). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the AI Insight Reviewer at OmniHealth. Use case: Opportunity Ranker (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the AI Insight Reviewer at OmniHealth. Use case: Opportunity Ranker (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

## AIU-OHS-05 Standard Process Matcher (Recommend)

Owner: Solution Architect (OHS-R06). Matches a target design to the closest standard process.

### PR-OHS-021 Explain

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standard Process Matcher (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standard Process Matcher (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the clinical purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standard Process Matcher (AIU-OHS-05). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standard Process Matcher (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the Solution Architect at OmniHealth. Use case: Standard Process Matcher (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

## AIU-OHS-06 Gap Justification Checker (Monitor)

Owner: Design Authority Chair (OHS-R07). Finds gaps with no business reason recorded.

### PR-OHS-026 Explain

```
Role: you assist the Design Authority Chair at OmniHealth. Use case: Gap Justification Checker (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Design Authority Chair at OmniHealth. Use case: Gap Justification Checker (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre supply redesign. Mark anything you are unsure of.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Design Authority Chair at OmniHealth. Use case: Gap Justification Checker (AIU-OHS-06). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Design Authority Chair at OmniHealth. Use case: Gap Justification Checker (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Design Authority Chair at OmniHealth. Use case: Gap Justification Checker (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

## AIU-OHS-07 Stale Process Watcher (Monitor)

Owner: Process Owner (OHS-R03). Finds processes not reviewed in the last year.

### PR-OHS-031 Explain

```
Role: you assist the Process Owner at OmniHealth. Use case: Stale Process Watcher (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Process Owner at OmniHealth. Use case: Stale Process Watcher (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for the patient billing process. Mark anything you are unsure of.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Process Owner at OmniHealth. Use case: Stale Process Watcher (AIU-OHS-07). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Process Owner at OmniHealth. Use case: Stale Process Watcher (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Process Owner at OmniHealth. Use case: Stale Process Watcher (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

## AIU-OHS-08 User Question Assistant (Draft)

Owner: Change Manager (OHS-R08). Answers user questions about a process from the approved model.

### PR-OHS-036 Explain

```
Role: you assist the Change Manager at OmniHealth. Use case: User Question Assistant (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Change Manager at OmniHealth. Use case: User Question Assistant (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the clinical purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Change Manager at OmniHealth. Use case: User Question Assistant (AIU-OHS-08). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Change Manager at OmniHealth. Use case: User Question Assistant (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Change Manager at OmniHealth. Use case: User Question Assistant (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

## AIU-OHS-09 Change Impact Finder (Recommend)

Owner: Change Manager (OHS-R08). Lists roles, systems, controls and training affected by a change.

### PR-OHS-041 Explain

```
Role: you assist the Change Manager at OmniHealth. Use case: Change Impact Finder (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Change Manager at OmniHealth. Use case: Change Impact Finder (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre supply redesign. Mark anything you are unsure of.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Change Manager at OmniHealth. Use case: Change Impact Finder (AIU-OHS-09). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Change Manager at OmniHealth. Use case: Change Impact Finder (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Change Manager at OmniHealth. Use case: Change Impact Finder (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

## AIU-OHS-10 Transformation Story Narrator (Draft)

Owner: AI Process Narrative Steward (OHS-A03). Explains progress and value to sponsors in plain words.

### PR-OHS-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniHealth. Use case: Transformation Story Narrator (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniHealth. Use case: Transformation Story Narrator (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for the patient billing process. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniHealth. Use case: Transformation Story Narrator (AIU-OHS-10). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniHealth. Use case: Transformation Story Narrator (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniHealth. Use case: Transformation Story Narrator (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OHS-11 Control Coverage Checker (Monitor)

Owner: Process Controls Analyst (OHS-R09). Finds key steps with no control mapped.

### PR-OHS-051 Explain

```
Role: you assist the Process Controls Analyst at OmniHealth. Use case: Control Coverage Checker (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Process Controls Analyst at OmniHealth. Use case: Control Coverage Checker (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the clinical purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Process Controls Analyst at OmniHealth. Use case: Control Coverage Checker (AIU-OHS-11). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniHealth. Use case: Control Coverage Checker (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniHealth. Use case: Control Coverage Checker (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OHS-12 Redesign Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether redesign advice moves work unfairly onto one team or region.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Redesign Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Redesign Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre supply redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Redesign Fairness Auditor (AIU-OHS-12). Check the draft below against patient safety rules, clinical sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Redesign Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Redesign Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
