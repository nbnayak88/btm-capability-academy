# OmniForge AI prompt library (BTM01)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OMF-01 Process Model Drafter (Draft)

Owner: AI Process Modelling Assistant Owner (OMF-A01). Drafts a BPMN model from a text description of the process.

### PR-OMF-001 Explain

```
Role: you assist the AI Process Modelling Assistant Owner at OmniForge. Use case: Process Model Drafter (AIU-OMF-01). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OMF-002 Draft

```
Role: you assist the AI Process Modelling Assistant Owner at OmniForge. Use case: Process Model Drafter (AIU-OMF-01). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dispatch and weighbridge process. Mark anything you are unsure of.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OMF-003 Check

```
Role: you assist the AI Process Modelling Assistant Owner at OmniForge. Use case: Process Model Drafter (AIU-OMF-01). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OMF-004 Explain a result

```
Role: you assist the AI Process Modelling Assistant Owner at OmniForge. Use case: Process Model Drafter (AIU-OMF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OMF-005 Escalate

```
Role: you assist the AI Process Modelling Assistant Owner at OmniForge. Use case: Process Model Drafter (AIU-OMF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

## AIU-OMF-02 Interview Note Summariser (Draft)

Owner: Process Analyst (OMF-R04). Turns discovery notes into a list of steps, roles and pain points.

### PR-OMF-006 Explain

```
Role: you assist the Process Analyst at OmniForge. Use case: Interview Note Summariser (AIU-OMF-02). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OMF-007 Draft

```
Role: you assist the Process Analyst at OmniForge. Use case: Interview Note Summariser (AIU-OMF-02). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the kiln maintenance process. Mark anything you are unsure of.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OMF-008 Check

```
Role: you assist the Process Analyst at OmniForge. Use case: Interview Note Summariser (AIU-OMF-02). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OMF-009 Explain a result

```
Role: you assist the Process Analyst at OmniForge. Use case: Interview Note Summariser (AIU-OMF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OMF-010 Escalate

```
Role: you assist the Process Analyst at OmniForge. Use case: Interview Note Summariser (AIU-OMF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

## AIU-OMF-03 Variant Explainer (Recommend)

Owner: Process Mining Analyst (OMF-R05). Explains why the main process variants differ.

### PR-OMF-011 Explain

```
Role: you assist the Process Mining Analyst at OmniForge. Use case: Variant Explainer (AIU-OMF-03). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OMF-012 Draft

```
Role: you assist the Process Mining Analyst at OmniForge. Use case: Variant Explainer (AIU-OMF-03). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order-to-cash redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OMF-013 Check

```
Role: you assist the Process Mining Analyst at OmniForge. Use case: Variant Explainer (AIU-OMF-03). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OMF-014 Explain a result

```
Role: you assist the Process Mining Analyst at OmniForge. Use case: Variant Explainer (AIU-OMF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OMF-015 Escalate

```
Role: you assist the Process Mining Analyst at OmniForge. Use case: Variant Explainer (AIU-OMF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OMF-04 Opportunity Ranker (Recommend)

Owner: AI Insight Reviewer (OMF-A02). Ranks improvement ideas by value, effort and risk.

### PR-OMF-016 Explain

```
Role: you assist the AI Insight Reviewer at OmniForge. Use case: Opportunity Ranker (AIU-OMF-04). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OMF-017 Draft

```
Role: you assist the AI Insight Reviewer at OmniForge. Use case: Opportunity Ranker (AIU-OMF-04). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dispatch and weighbridge process. Mark anything you are unsure of.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OMF-018 Check

```
Role: you assist the AI Insight Reviewer at OmniForge. Use case: Opportunity Ranker (AIU-OMF-04). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OMF-019 Explain a result

```
Role: you assist the AI Insight Reviewer at OmniForge. Use case: Opportunity Ranker (AIU-OMF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OMF-020 Escalate

```
Role: you assist the AI Insight Reviewer at OmniForge. Use case: Opportunity Ranker (AIU-OMF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

## AIU-OMF-05 Standard Process Matcher (Recommend)

Owner: Solution Architect (OMF-R06). Matches a target design to the closest standard process.

### PR-OMF-021 Explain

```
Role: you assist the Solution Architect at OmniForge. Use case: Standard Process Matcher (AIU-OMF-05). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OMF-022 Draft

```
Role: you assist the Solution Architect at OmniForge. Use case: Standard Process Matcher (AIU-OMF-05). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the kiln maintenance process. Mark anything you are unsure of.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OMF-023 Check

```
Role: you assist the Solution Architect at OmniForge. Use case: Standard Process Matcher (AIU-OMF-05). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OMF-024 Explain a result

```
Role: you assist the Solution Architect at OmniForge. Use case: Standard Process Matcher (AIU-OMF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OMF-025 Escalate

```
Role: you assist the Solution Architect at OmniForge. Use case: Standard Process Matcher (AIU-OMF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

## AIU-OMF-06 Gap Justification Checker (Monitor)

Owner: Design Authority Chair (OMF-R07). Finds gaps with no business reason recorded.

### PR-OMF-026 Explain

```
Role: you assist the Design Authority Chair at OmniForge. Use case: Gap Justification Checker (AIU-OMF-06). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OMF-027 Draft

```
Role: you assist the Design Authority Chair at OmniForge. Use case: Gap Justification Checker (AIU-OMF-06). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order-to-cash redesign. Mark anything you are unsure of.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OMF-028 Check

```
Role: you assist the Design Authority Chair at OmniForge. Use case: Gap Justification Checker (AIU-OMF-06). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OMF-029 Explain a result

```
Role: you assist the Design Authority Chair at OmniForge. Use case: Gap Justification Checker (AIU-OMF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OMF-030 Escalate

```
Role: you assist the Design Authority Chair at OmniForge. Use case: Gap Justification Checker (AIU-OMF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

## AIU-OMF-07 Stale Process Watcher (Monitor)

Owner: Process Owner (OMF-R03). Finds processes not reviewed in the last year.

### PR-OMF-031 Explain

```
Role: you assist the Process Owner at OmniForge. Use case: Stale Process Watcher (AIU-OMF-07). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OMF-032 Draft

```
Role: you assist the Process Owner at OmniForge. Use case: Stale Process Watcher (AIU-OMF-07). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dispatch and weighbridge process. Mark anything you are unsure of.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OMF-033 Check

```
Role: you assist the Process Owner at OmniForge. Use case: Stale Process Watcher (AIU-OMF-07). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OMF-034 Explain a result

```
Role: you assist the Process Owner at OmniForge. Use case: Stale Process Watcher (AIU-OMF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OMF-035 Escalate

```
Role: you assist the Process Owner at OmniForge. Use case: Stale Process Watcher (AIU-OMF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

## AIU-OMF-08 User Question Assistant (Draft)

Owner: Change Manager (OMF-R08). Answers user questions about a process from the approved model.

### PR-OMF-036 Explain

```
Role: you assist the Change Manager at OmniForge. Use case: User Question Assistant (AIU-OMF-08). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OMF-037 Draft

```
Role: you assist the Change Manager at OmniForge. Use case: User Question Assistant (AIU-OMF-08). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the kiln maintenance process. Mark anything you are unsure of.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OMF-038 Check

```
Role: you assist the Change Manager at OmniForge. Use case: User Question Assistant (AIU-OMF-08). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OMF-039 Explain a result

```
Role: you assist the Change Manager at OmniForge. Use case: User Question Assistant (AIU-OMF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OMF-040 Escalate

```
Role: you assist the Change Manager at OmniForge. Use case: User Question Assistant (AIU-OMF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

## AIU-OMF-09 Change Impact Finder (Recommend)

Owner: Change Manager (OMF-R08). Lists roles, systems, controls and training affected by a change.

### PR-OMF-041 Explain

```
Role: you assist the Change Manager at OmniForge. Use case: Change Impact Finder (AIU-OMF-09). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OMF-042 Draft

```
Role: you assist the Change Manager at OmniForge. Use case: Change Impact Finder (AIU-OMF-09). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order-to-cash redesign. Mark anything you are unsure of.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OMF-043 Check

```
Role: you assist the Change Manager at OmniForge. Use case: Change Impact Finder (AIU-OMF-09). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OMF-044 Explain a result

```
Role: you assist the Change Manager at OmniForge. Use case: Change Impact Finder (AIU-OMF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OMF-045 Escalate

```
Role: you assist the Change Manager at OmniForge. Use case: Change Impact Finder (AIU-OMF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

## AIU-OMF-10 Transformation Story Narrator (Draft)

Owner: AI Process Narrative Steward (OMF-A03). Explains progress and value to sponsors in plain words.

### PR-OMF-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniForge. Use case: Transformation Story Narrator (AIU-OMF-10). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OMF-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniForge. Use case: Transformation Story Narrator (AIU-OMF-10). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dispatch and weighbridge process. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OMF-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniForge. Use case: Transformation Story Narrator (AIU-OMF-10). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OMF-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniForge. Use case: Transformation Story Narrator (AIU-OMF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OMF-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniForge. Use case: Transformation Story Narrator (AIU-OMF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OMF-11 Control Coverage Checker (Monitor)

Owner: Process Controls Analyst (OMF-R09). Finds key steps with no control mapped.

### PR-OMF-051 Explain

```
Role: you assist the Process Controls Analyst at OmniForge. Use case: Control Coverage Checker (AIU-OMF-11). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OMF-052 Draft

```
Role: you assist the Process Controls Analyst at OmniForge. Use case: Control Coverage Checker (AIU-OMF-11). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the kiln maintenance process. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OMF-053 Check

```
Role: you assist the Process Controls Analyst at OmniForge. Use case: Control Coverage Checker (AIU-OMF-11). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OMF-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniForge. Use case: Control Coverage Checker (AIU-OMF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OMF-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniForge. Use case: Control Coverage Checker (AIU-OMF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OMF-12 Redesign Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OMF-A04). Checks whether redesign advice moves work unfairly onto one team or region.

### PR-OMF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Redesign Fairness Auditor (AIU-OMF-12). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Redesign Fairness Auditor (AIU-OMF-12). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order-to-cash redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Redesign Fairness Auditor (AIU-OMF-12). Check the draft below against plant safety rules, emissions reporting and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Redesign Fairness Auditor (AIU-OMF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Redesign Fairness Auditor (AIU-OMF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
