# OmniWorks AI prompt library (BTM01)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Process Model Drafter (Draft)

Owner: AI Process Modelling Assistant Owner (OW-A01). Drafts a BPMN model from a text description of the process.

### PR-OW-001 Explain

```
Role: you assist the AI Process Modelling Assistant Owner at OmniWorks. Use case: Process Model Drafter (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Process Modelling Assistant Owner at OmniWorks. Use case: Process Model Drafter (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for the field service process. Mark anything you are unsure of.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Process Modelling Assistant Owner at OmniWorks. Use case: Process Model Drafter (AIU-OW-01). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Process Modelling Assistant Owner at OmniWorks. Use case: Process Model Drafter (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Process Modelling Assistant Owner at OmniWorks. Use case: Process Model Drafter (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a model. The analyst reviews and corrects.

Human check: AI Process Modelling Assistant Owner reviews the output before any use.

## AIU-OW-02 Interview Note Summariser (Draft)

Owner: Process Analyst (OW-R04). Turns discovery notes into a list of steps, roles and pain points.

### PR-OW-006 Explain

```
Role: you assist the Process Analyst at OmniWorks. Use case: Interview Note Summariser (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the Process Analyst at OmniWorks. Use case: Interview Note Summariser (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the long-lead purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the Process Analyst at OmniWorks. Use case: Interview Note Summariser (AIU-OW-02). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the Process Analyst at OmniWorks. Use case: Interview Note Summariser (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the Process Analyst at OmniWorks. Use case: Interview Note Summariser (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a model. The analyst validates with users.

Human check: Process Analyst reviews the output before any use.

## AIU-OW-03 Variant Explainer (Recommend)

Owner: Process Mining Analyst (OW-R05). Explains why the main process variants differ.

### PR-OW-011 Explain

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Variant Explainer (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Variant Explainer (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Variant Explainer (AIU-OW-03). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Variant Explainer (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Variant Explainer (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OW-04 Opportunity Ranker (Recommend)

Owner: AI Insight Reviewer (OW-A02). Ranks improvement ideas by value, effort and risk.

### PR-OW-016 Explain

```
Role: you assist the AI Insight Reviewer at OmniWorks. Use case: Opportunity Ranker (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the AI Insight Reviewer at OmniWorks. Use case: Opportunity Ranker (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for the field service process. Mark anything you are unsure of.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the AI Insight Reviewer at OmniWorks. Use case: Opportunity Ranker (AIU-OW-04). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the AI Insight Reviewer at OmniWorks. Use case: Opportunity Ranker (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the AI Insight Reviewer at OmniWorks. Use case: Opportunity Ranker (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a project. The owner decides.

Human check: AI Insight Reviewer reviews the output before any use.

## AIU-OW-05 Standard Process Matcher (Recommend)

Owner: Solution Architect (OW-R06). Matches a target design to the closest standard process.

### PR-OW-021 Explain

```
Role: you assist the Solution Architect at OmniWorks. Use case: Standard Process Matcher (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the Solution Architect at OmniWorks. Use case: Standard Process Matcher (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the long-lead purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the Solution Architect at OmniWorks. Use case: Standard Process Matcher (AIU-OW-05). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the Solution Architect at OmniWorks. Use case: Standard Process Matcher (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the Solution Architect at OmniWorks. Use case: Standard Process Matcher (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: accept a gap. The design authority decides.

Human check: Solution Architect reviews the output before any use.

## AIU-OW-06 Gap Justification Checker (Monitor)

Owner: Design Authority Chair (OW-R07). Finds gaps with no business reason recorded.

### PR-OW-026 Explain

```
Role: you assist the Design Authority Chair at OmniWorks. Use case: Gap Justification Checker (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the Design Authority Chair at OmniWorks. Use case: Gap Justification Checker (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order redesign. Mark anything you are unsure of.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the Design Authority Chair at OmniWorks. Use case: Gap Justification Checker (AIU-OW-06). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the Design Authority Chair at OmniWorks. Use case: Gap Justification Checker (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the Design Authority Chair at OmniWorks. Use case: Gap Justification Checker (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reject a gap. Reports only.

Human check: Design Authority Chair reviews the output before any use.

## AIU-OW-07 Stale Process Watcher (Monitor)

Owner: Process Owner (OW-R03). Finds processes not reviewed in the last year.

### PR-OW-031 Explain

```
Role: you assist the Process Owner at OmniWorks. Use case: Stale Process Watcher (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Process Owner at OmniWorks. Use case: Stale Process Watcher (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for the field service process. Mark anything you are unsure of.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Process Owner at OmniWorks. Use case: Stale Process Watcher (AIU-OW-07). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Process Owner at OmniWorks. Use case: Stale Process Watcher (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Process Owner at OmniWorks. Use case: Stale Process Watcher (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a process. Alerts only.

Human check: Process Owner reviews the output before any use.

## AIU-OW-08 User Question Assistant (Draft)

Owner: Change Manager (OW-R08). Answers user questions about a process from the approved model.

### PR-OW-036 Explain

```
Role: you assist the Change Manager at OmniWorks. Use case: User Question Assistant (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the Change Manager at OmniWorks. Use case: User Question Assistant (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the long-lead purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the Change Manager at OmniWorks. Use case: User Question Assistant (AIU-OW-08). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the Change Manager at OmniWorks. Use case: User Question Assistant (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the Change Manager at OmniWorks. Use case: User Question Assistant (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. Uses approved content only.

Human check: Change Manager reviews the output before any use.

## AIU-OW-09 Change Impact Finder (Recommend)

Owner: Change Manager (OW-R08). Lists roles, systems, controls and training affected by a change.

### PR-OW-041 Explain

```
Role: you assist the Change Manager at OmniWorks. Use case: Change Impact Finder (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Change Manager at OmniWorks. Use case: Change Impact Finder (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order redesign. Mark anything you are unsure of.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Change Manager at OmniWorks. Use case: Change Impact Finder (AIU-OW-09). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Change Manager at OmniWorks. Use case: Change Impact Finder (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Change Manager at OmniWorks. Use case: Change Impact Finder (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a change. The owner decides.

Human check: Change Manager reviews the output before any use.

## AIU-OW-10 Transformation Story Narrator (Draft)

Owner: AI Process Narrative Steward (OW-A03). Explains progress and value to sponsors in plain words.

### PR-OW-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Transformation Story Narrator (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Transformation Story Narrator (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for the field service process. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Transformation Story Narrator (AIU-OW-10). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Transformation Story Narrator (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Transformation Story Narrator (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OW-11 Control Coverage Checker (Monitor)

Owner: Process Controls Analyst (OW-R09). Finds key steps with no control mapped.

### PR-OW-051 Explain

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Coverage Checker (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Coverage Checker (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the long-lead purchasing process. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Coverage Checker (AIU-OW-11). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Coverage Checker (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Coverage Checker (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OW-12 Redesign Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether redesign advice moves work unfairly onto one team or region.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Redesign Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Redesign Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order redesign. Mark anything you are unsure of.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Redesign Fairness Auditor (AIU-OW-12). Check the draft below against export control checks, product safety sign-off and the design authority charter. List each problem with the line it affects.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Redesign Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Redesign Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a design. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
