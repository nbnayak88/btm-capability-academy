# Benefit Reported, but the Baseline Had Moved

**Transformation Saturday · Week 5 · 2027-01-30 · BTM05 Origin Story · Value Realisation**

![Benefit Reported, but the Baseline Had Moved](week-05-BTM05-origin-story.png)

## 1. The Story
- A grid-and-refinery change reports its benefit as delivered at the year-end review.
- The sponsor then asks to count the same benefit again next year.
- Synthetic record: the baseline was restated mid-year, and two programmes claim one benefit.

## 2. Who Is in the Room
- OmniVerse Energy: Michael Reed, Group CFO, leads the benefit review.
- Dr. Leila Haddad, Head of Data Governance and AI, asks which evidence backs the claim.
- Hannah Fischer, Director of Enterprise Architecture, asks what outcome people really gain.

## 3. The Decision
- Fix one comparable baseline before any benefit is claimed as realised.
- Count each benefit once, with one owner, and have finance review the evidence.
- Trade-off: reported value drops, but every number can now be defended.

## 4. The Smallest Useful Architecture
Define benefit → Fix baseline → Deliver change → Measure outcome → Reconcile finance → Report once

Finance reconciles before anything is reported, so claims stay true.

## 5. Keep These Distinct
| Idea | Meaning |
|---|---|
| Benefit | The outcome the change should create |
| Baseline | The fixed starting point to compare |
| Forecast | Expected value, not yet evidenced |
| Realised claim | Measured, reviewed and counted once |

## 6. Who Owns What
| Owner | Responsibility |
|---|---|
| Sponsor | The benefit and its target |
| Finance | Value review and reconciling |
| Programme owner | Delivery of the change |
| Data owner | Baseline data and its versions |

## Works in Any System. SAP as the Example
| Capability | Any platform | SAP example |
|---|---|---|
| Benefit register | One record per benefit, owner and status | SAP Value Lifecycle Manager: benefit, owner |
| Baseline version | A locked version kept beside the actuals | SAP Analytics Cloud locked baseline version |
| Finance actuals | Ledger actuals used to verify the claim | SAP S/4HANA Finance actuals in the ledger |

## 7. Three Tabletop Tests
| Test | What happens | Expected result |
|---|---|---|
| T01 | The baseline is restated mid-year after targets were set | Benefit restated on a comparable baseline before any claim is made |
| T02 | Two programmes report the same saving as their benefit | Counted once, one owner named, the other claim withdrawn |
| T03 | A forecast benefit appears in the report as realised | Labelled forecast until finance-reviewed evidence exists |

## 8. Key Takeaways
| Idea | Why it matters |
|---|---|
| Fix the baseline | A moving start hides the result |
| Count once | Double claims inflate the story |
| Label forecasts | Expected value is not banked |

**Remember:** A benefit is realised only when the baseline is comparable, it is counted once and finance agrees. Ask: Which baseline is this benefit measured against, and who fixed it?

**Interview tip:** If asked, "How do you prove transformation value?", say you fix a comparable baseline, name one owner per benefit and have finance review the evidence.

## LinkedIn post

```
The benefit was reported as delivered. Then we noticed the baseline had moved.

• The baseline was restated mid-year, so the gain was not comparable
• Two programmes claimed the same benefit, so it was counted twice
• Fix: lock the baseline, count once, label forecasts until finance agrees

SAP is my worked example here. The pattern works in any platform.

Who in your programme is allowed to restate a benefit baseline?

Stream hub link in the first comment. Fictional OmniVerse case, not tenant-tested.
```

Scope of the SAP example: SAP Value Lifecycle Manager, SAP Analytics Cloud, SAP S/4HANA Finance

Fictional OmniVerse Energy case. Illustrative, not tenant-tested. SAP is one example; the pattern is vendor neutral.
