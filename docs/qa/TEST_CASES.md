# Sam Portfolio Test Cases

| ID | Area | Test | Expected result | Status |
| --- | --- | --- | --- | --- |
| PORT-001 | Smoke | Open the homepage | The page renders meaningful portfolio content and is not blank | Blocked by live retest |
| PORT-002 | Navigation | Use each public navigation link | Each link reaches the correct existing section without a broken route | Planned |
| PORT-003 | Projects | View project cards | Current project titles, descriptions, tags, and links render without changing the existing UI design | Planned |
| PORT-004 | Projects | Open the WordPress QA case study | `/wordpress-qa.html` loads and its filter controls work | Planned |
| PORT-005 | Content | Confirm latest portfolio project entries | Sam Portfolio, Surftmove, RCCG Barrie, Portfolio Email Studio, and DriveSmart are present where approved | Planned |
| PORT-006 | Visual regression | Compare homepage layout before and after content release | Existing visual identity, layout, colors, and navigation remain unchanged | Planned |
| PORT-007 | SEO | Request `/robots.txt` | Crawler directives are returned successfully | Planned |
| PORT-008 | SEO | Request `/sitemap.xml` | Sitemap is valid XML and contains public portfolio URLs | Planned |
| PORT-009 | Responsive | Review mobile-width homepage | Content remains readable, reachable, and free of horizontal overflow | Planned |
| PORT-010 | Accessibility | Keyboard through links and buttons | Visible focus and usable keyboard navigation are present | Planned |
| PORT-011 | Security | Request legacy `/admin` client route | Legacy browser-only admin is not exposed in the public build | Source mitigation applied; deployment retest required |
| PORT-012 | Uploads | Add and retain an allowed project attachment | Upload persists and is retrievable after refresh | Re-test required after secure admin restoration |
| PORT-013 | Uploads | Attempt a ZIP upload within the configured limit | Accepted/rejected behavior is clear and the user receives an accurate message | Re-test required after secure admin restoration |
| BUILD-001 | Build | Run `npm ci` and `npm run build` | Build completes without errors and produces `dist/index.html` | Passed locally on 2026-12-15; CI pending |

## Execution note

“Planned,” “Blocked,” and “Re-test required” are intentional. They prevent this portfolio case study from claiming that a feature passed without evidence.
