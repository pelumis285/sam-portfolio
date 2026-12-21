# Sam Portfolio Defect Log

| ID | Title | Severity | Status | Evidence / next action |
| --- | --- | --- | --- | --- |
| PORT-BUG-001 | Public preview/homepage reported blank | Critical | Open - retest required | A blank preview was reported during the December deployment work. Restore or deploy a known-good build, then verify the live homepage on desktop and mobile. |
| PORT-BUG-002 | Portfolio content may be outdated on production | High | Open - deployment verification required | New project data exists in source, but the live site must be checked after deployment to confirm it is serving the latest build. |
| PORT-BUG-003 | Legacy client-side admin login was unsafe | High | Mitigated in source | The old route/link was removed from the public build. Do not restore it until there is server-side authentication and password hashing. |
| PORT-BUG-004 | File upload persistence previously failed | High | Historical - re-test required | This requires the prior secure server-side upload workflow or a replacement admin service. Do not mark fixed without an end-to-end upload test. |
| PORT-BUG-005 | ZIP upload behavior previously failed | Medium | Historical - re-test required | Verify file-type rules, server size limits, and folder permissions after the admin upload feature is restored. |
| PORT-BUG-006 | Primary profile image may not match the latest approved image | Medium | Open - content verification required | Confirm the GitHub profile image / approved headshot is deployed and shown on the public site. |
| PORT-BUG-007 | SEO pages and media assets from the previous server may not be restored | Medium | Open - recovery verification required | Confirm public SEO pages, photos, icons, and sitemaps are deployed before stating the migration is complete. |

## Defect lifecycle

A defect becomes **Closed** only after:
1. A fix is deployed.
2. The relevant test case is re-run.
3. Evidence is recorded in the execution report.
