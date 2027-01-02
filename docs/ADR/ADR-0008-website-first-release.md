# Architecture Decision Record (ADR-0008)

```yaml
id: ADR-0008
title: Website-First Public Release
status: approved
owner_decision: approved
decision_date: "2026-12-31"
approver: "Owner"
reason: "The plan only reaches a public launch at P13, after every internal module. The company needs its public website first."
source_sections:
  - "docs/IMPLEMENTATION_PLAN.md: §1.1, §4 (P01), §6 (P03), §16 (P13)"
  - "docs/PRD.md: §0.6 (launch policy), §5"
  - "docs/APP_FLOW.md: §2.2, §3.4 (FORM-01, FORM-02), J-001"
requirement_ids: [PTC-PUB-001, PTC-PUB-002, PTC-PUB-003, PTC-PUB-005, PTC-PUB-007, PTC-PUB-008, PTC-PUB-009, PTC-NFR-001, PTC-NFR-002]
affected_routes_apis_models: ["/", "/about", "/services", "/services/[slug]", "/products", "/contact", "/get-quote", "/privacy", "/terms"]
options_and_tradeoffs:
  - "A (chosen): release the public website first, with content in code and enquiries sent by the visitor through WhatsApp."
  - "B: keep the original order. Nothing is public until P13."
security_privacy_finance_impact: "No accounts, database or stored personal data in this release."
provider_cost_or_approval_impact: "Web hosting only. No worker, database or email provider. Hosting and domain still need Owner approval."
migration_and_rollback: "No data. Roll back by redeploying the previous build."
updated_acceptance_tests: [IMP-AT-001]
```

## Decision

The Owner approved the website-first order on 31 December 2026 and then instructed: "Audit our planning, and then build the project end to end."

1. Build the public part of P01 and the parts of P03 that need no sign-in, before P02.
2. Release the website on its own once the launch conditions below are met.
3. Continue afterwards with P02 and the remaining phases in their original order.

## What this release defers

| Requirement | In this release | Completed by |
|---|---|---|
| PTC-CMS-001 to 006 | Content lives in code and is reviewed through Git | P03, after P02 |
| PTC-PUB-004 (case studies) | No page or link, because there is no approved client work to show | P03 |
| PTC-PUB-006 (blog) | No page or link | P03 |
| PTC-PUB-007 (stored enquiries) | The form writes a WhatsApp or email message, which the visitor sends. Nothing is stored and no reference number is shown | P04 |

These requirements stay P0/M for the full platform. None of them is marked complete by this release.

## Launch conditions (Owner)

- [ ] G0 sign-off and merge to `main`
- [ ] Colours, type and wordmark approved
- [ ] Page text, product descriptions and contact details approved
- [ ] Privacy and terms text reviewed
- [ ] Domain and hosting chosen and paid for by the Owner

This record does not approve any of those items.
