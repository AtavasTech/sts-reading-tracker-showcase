# STS Academy Reading & Literacy Tracker
### Project showcase | Atavas Technologies LLC

A multi-site reading activity application developed with Lovable to support a nonprofit youth-development program. The system is designed to help authorized staff record reading activity and administrators review monthly progress by site and student.

> This is a documentation and demonstration repository, not the production application. All demo records are fictional. Client source code, deployment configuration, account information and student records are excluded.

## Project deliverables

| Capability | Implementation represented |
| --- | --- |
| Multi-site administration | Site management, student enrollment and staff site assignments |
| Identity and access | Adult account authentication, active-profile and role checks; invitation and activation workflow |
| Reading sessions | Staff-recorded, validated reading activity with duplicate-request protection and an append-only history |
| Reporting | Month and site filters, student/site totals, distinct student counts and CSV export |
| Data protection | Organization-scoped row-level access, least-privilege database permissions and relational constraints |
| Release engineering | Versioned migrations, regression tests, isolated validation and staged release verification |

## Evidence of work

The project's release documentation records a restricted pilot release on December 22, 2026, with 287 passing application tests, successful production build and typecheck, and administrator smoke checks at desktop and mobile sizes. Those are recorded project results, not a new independent audit. Publication was for pilot configuration; staff production sign-in and nonempty production reporting still required controlled verification. Student, parent and supporter features were outside the restricted pilot.

## Explore the project

- [Project case study](docs/case-study.md)
- [System and data architecture](docs/architecture.md)
- [Security and privacy approach](docs/security.md)
- [Release evidence and limitations](docs/release-evidence.md)
- [Interactive fictional-data reporting example](demo/index.html) — open locally in a browser
- [Reporting logic demonstration and test instructions](demo/README.md)

## Technology

React, TypeScript, TanStack Start and Router, TanStack Query, Tailwind CSS, PostgreSQL and Supabase-compatible managed backend services, Drizzle migrations, Zod, Vite and Vitest. Developed with Lovable.

## Contact

Johnathan Craft · Co-founder, Atavas Technologies LLC

For further technical evaluation, contact Atavas through the accompanying proposal. Production implementation details and additional evidence are available only through an authorized, confidential review.
