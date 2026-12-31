# Planning audit, 31 December 2026

Checked: the six source documents (outlines, and in full the sections that govern the public website), the ADRs, the trackers, CI and all application code.
Not checked: provider prices and API rules recorded in October. Check them again before relying on them.

## Verdict

The architecture and scope are sound for the full platform. The order was the main problem: it delayed the public website until everything else was finished. ADR-0008 corrects that.

## Findings

| # | Severity | Finding | Action |
|---|---|---|---|
| 1 | High | 30 dependency advisories (4 critical, 9 high). CI's audit step would fail | Fixed (ADR-0009) |
| 2 | High | Nothing could launch before P13 | Fixed (ADR-0008) |
| 3 | High | The worker built but did not stay running | Fixed on `feat/p00-foundation` (`b51ffab`, `15cc658`) |
| 4 | High | G0 requires proof that CI blocks a deliberate failure (IMP-AT-002). No such record exists | Open: needed before G0 sign-off |
| 5 | Medium | `TEST_MATRIX.md` uses `IMP-AT` numbers with different meanings from `IMPLEMENTATION_PLAN.md` §20.2. For example, IMP-AT-004 is "suspended staff" in the plan and "cross-client isolation" in the matrix | Open: renumber the matrix, since the plan has priority |
| 6 | Medium | FORM-01 and FORM-02 need stored enquiries, but storage only arrives in P04 | Interim route set in ADR-0008 |
| 7 | Medium | The web app never calls `validateServerEnv`; only the worker does | Open: add it in P02, when the web app first needs server secrets |
| 8 | Medium | `test:e2e`, `security:scan` and `db:index:verify` are required by AGENTS.md §12.1 but missing | `test:e2e` added with the website. The other two are open |
| 9 | Medium | No G0 report in `docs/RELEASES/`, and no `docs/RUNBOOKS/` | Open: G0 report due at sign-off |
| 10 | Low | Tracker links point to a Windows drive (`file:///f:/...`) and fail everywhere else | Fixed |
| 11 | Low | The README is only a title | Fixed |
| 12 | Medium | `APP_CONFIG` left out SAR, although DEC-012 requires SAR, BDT and USD | Fixed |

## Order of work

1. Public website (public part of P01 and P03): in progress.
2. Owner launch conditions in ADR-0008.
3. P02 sign-in and permissions, which needs a Firebase project from the Owner.
4. Rest of P03, then P04 to P14 as planned.
