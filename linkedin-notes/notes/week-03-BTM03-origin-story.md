# Process Redesigned, the Handoff Lost the Case

**Transformation Saturday · Week 3 · 2027-01-16 · BTM03 Origin Story · Process Intelligence**

![Process Redesigned, the Handoff Lost the Case](week-03-BTM03-origin-story.png)

## 1. The Story
- A redesigned grid-and-refinery change process shows a faster cycle time on the dashboard.
- Yet cases still stall at one handoff, waiting between two teams with nobody chasing them.
- Synthetic record: waiting was excluded from cycle time, and the handoff had no receiver.

## 2. Who Is in the Room
- OmniVerse Energy: Meera Iyer, Refinery Operations Manager, Mumbai, leads the change.
- Hannah Fischer, Director of Enterprise Architecture, asks which evidence and owner count.
- Dr. Leila Haddad, Head of Data Governance and AI, asks what outcome people actually feel.

## 3. The Decision
- Measure the end-to-end case, waiting included, not just the speed of each step.
- Name a receiver at every handoff, with an acknowledgment step that they own.
- Trade-off: the headline cycle time looks worse before it looks honest.

## 4. The Smallest Useful Architecture
Map the process → Measure the case → Fix handoffs → Assign owners → Monitor waiting → Improve, retest

Waiting between teams is part of the process, so it is measured too.

## 5. Keep These Distinct
| Idea | Meaning |
|---|---|
| Process | The end-to-end flow of one case |
| Handoff | Work passing from one team to next |
| Cycle time | Start to finish, waiting included |
| Exception | A case that leaves the main path |

## 6. Who Owns What
| Owner | Responsibility |
|---|---|
| Process owner | End-to-end result of the case |
| Step team | Quality and speed of its step |
| Receiver | Acknowledges every handoff |
| Data owner | Event data source and access |

## Works in Any System. SAP as the Example
| Capability | Any platform | SAP example |
|---|---|---|
| Process mining | Rebuild the real path from event logs | SAP Signavio Process Intelligence |
| Process model | One agreed model with lanes and owners | SAP Signavio Process Manager BPMN model |
| Case event source | System of record for each case step | SAP S/4HANA maintenance orders and statuses |

## 7. Three Tabletop Tests
| Test | What happens | Expected result |
|---|---|---|
| T01 | Cycle time report leaves out waiting between teams | Recalculated end to end with waiting; both figures shown side by side |
| T02 | A handoff lands in a shared inbox with no named receiver | Receiver named, acknowledgment step added, the case is not lost |
| T03 | A case takes an exception path that no model shows | Exception path added to the model with a named owner |

## 8. Key Takeaways
| Idea | Why it matters |
|---|---|
| Measure the case | Fast steps can hide slow cases |
| Own the handoff | Unowned gaps are where work dies |
| Model exceptions | The real path is never one line |

**Remember:** A faster step is not a faster process. Measure the wait and name who receives the work. Ask: Who receives this case at the handoff, and how do we know they do?

**Interview tip:** If asked, "How do you find process bottlenecks?", say you measure the case end to end with waiting included, then name an owner at each handoff.

## LinkedIn post

```
Our redesigned process got faster on paper. The case still got lost at one handoff.

• Cycle time looked better because waiting between teams was not counted
• The handoff had no named receiver, so nobody owned the stalled case
• Fix: measure end to end, name a receiver, document the exception path

SAP is my worked example here. The pattern works in any platform.

Where in your process does work wait between teams without anyone owning it?

Stream hub link in the first comment. Fictional OmniVerse case, not tenant-tested.
```

Scope of the SAP example: SAP Signavio Process Intelligence and Process Manager, S/4HANA work orders

Fictional OmniVerse Energy case. Illustrative, not tenant-tested. SAP is one example; the pattern is vendor neutral.
