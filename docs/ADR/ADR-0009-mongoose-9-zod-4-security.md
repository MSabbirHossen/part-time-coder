# Architecture Decision Record (ADR-0009)

```yaml
id: ADR-0009
title: Mongoose 9 and Zod 4 Security Upgrade
status: approved
owner_decision: approved
decision_date: "2026-12-31"
approver: "Owner"
reason: "The audit of 31 December 2026 found 30 advisories (4 critical, 9 high). Two of the fixes exist only in new major versions."
source_sections: ["AGENTS.md: §4.3, §11.3", "docs/TRD.md: §2.5"]
requirement_ids: [PTC-SEC-001, PTC-NFR-011]
affected_routes_apis_models: ["packages/database", "packages/config", "packages/core"]
options_and_tradeoffs:
  - "A (chosen): Mongoose 9.13 and Zod 4.6."
  - "B (rejected): stay on Mongoose 8, which pins MongoDB driver 6.20, and Zod 3, which has no patched release."
security_privacy_finance_impact: "Clears every known advisory at the time of the upgrade."
provider_cost_or_approval_impact: "None."
migration_and_rollback: "No stored data exists. Revert the commit to roll back."
updated_acceptance_tests: [IMP-AT-001]
```

## Approval

The Owner approved starting the security updates on 31 December 2026, after being told that Zod needed a major upgrade and that Mongoose might.

## Consequences

- Zod 4 applies a default after a transform, so `SESSION_COOKIE_SECURE` now defaults to the boolean `false`. Its behaviour is unchanged.
- Mongoose is pinned to `~9.13.6`. Version 9.14.2 was less than a day old, and pnpm's release-age rule rejected it. The rule was kept.
