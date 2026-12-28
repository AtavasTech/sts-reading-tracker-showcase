# Security and privacy approach

The following are documented project design safeguards, not a formal compliance certification or a claim that all risks have been eliminated.

| Objective | Approach observed in source and project records |
| --- | --- |
| Protect minor-related records | No public student profiles; authenticated, role-scoped access |
| Enforce least privilege | Database row-level security, explicit grants, and limited pilot routes |
| Verify identity | Server-validated adult identity, active profiles and database-backed roles |
| Prevent unauthorized site access | Membership and active staff/site/student enrollment checks |
| Preserve reading record integrity | Input constraints, append-only workflow, unique request identifier |
| Protect report exports | Server derives scope, validates filters, regenerates export and limits columns; formula-leading cells are neutralized |
| Maintain controlled change | Migration history, regression tests, isolated validation and release checkpoints |

## Boundaries
The restricted pilot did not include student, parent or supporter sign-in. The release documentation retains security and dependency review items, accepted limitations and verification gaps. Detailed findings, environment identifiers, configurations, account data and recovery procedures are intentionally not published.

No FERPA, COPPA, CMMC or other certification or legal compliance determination is asserted. A deployment-specific privacy review and ongoing security maintenance are required.
