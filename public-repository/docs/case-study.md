# Case study | Multi-site literacy tracking

## Challenge
A youth-serving nonprofit needs a consistent process for recording reading activity and preparing monthly reports across program locations. Staff need scoped student rosters, and administrators need oversight without exposing student information publicly.

## Approach
Atavas developed the solution with a staged delivery process: initial responsive role-based prototype, relational data foundation, authentication and security hardening, staff access and site assignment, enrollment, reading sessions, reporting, validation and a restricted pilot release.

## Implemented project capabilities
- Administrator workflows for sites, students, enrollment, staff assignments and reading logs.
- Staff roster and reading-session workflows scoped to assigned locations and eligible students.
- Validated reading date and minutes, optional title and notes, and protection against duplicate recording requests.
- Monthly reporting with organization and site scope, pagination, aggregation by student and site, and CSV download.
- Adult account and active-role validation, protected routes, and controlled invitation/activation workflow.
- Database migrations and automated checks covering authorization, data integrity, aggregation, input validation and release regressions.

## Outcome and status
The repository documents publication of a restricted pilot release on December 22, 2026. It records 287 passing application tests, successful build/typecheck, and signed-out and administrator smoke checks. The release did not establish production adoption, measured literacy improvement, or full staff acceptance. Pilot configuration and approved follow-up verification were still required. Parent, supporter and student sign-in functionality remained outside the released pilot.

## Demonstration
The separate [reporting example](../demo/) recreates the business concept with synthetic records and newly authored code. It does not connect to or duplicate the production application.
