# Sam Portfolio QA Test Plan

**Project:** Sam Portfolio  
**Test cycle:** December 2026 regression cycle  
**Issue:** #1  
**Objective:** Verify that `sam-portfolio.com` delivers a reliable public portfolio while preserving the existing visual design.

## Scope

- Public homepage and page load
- Navigation, section anchors, and project presentation
- Project content updates and external links
- WordPress QA case-study page
- Static SEO files: `robots.txt` and `sitemap.xml`
- Responsive and basic accessibility checks
- Production deployment smoke test
- Build regression test through GitHub Actions

## Explicitly out of scope

- A UI redesign, color changes, layout changes, or changing the established portfolio look
- Re-enabling the legacy browser-only admin login
- Live file upload testing until secure server-side administration is restored

## Test approach

- **Smoke testing:** homepage, navigation, project cards, and key static pages
- **Functional testing:** links, project filtering, project content, and QA case-study controls
- **Regression testing:** confirm content changes do not make the homepage blank or break the existing design
- **SEO checks:** crawler directives and sitemap availability
- **Build validation:** install dependencies and create a production build
- **Manual deployment checks:** run only after a deploy is available at the live domain

## Entry criteria

- Source code available in GitHub
- Dependencies install successfully
- Production build succeeds
- A deployable static build is available

## Exit criteria

- All critical smoke tests pass
- No unresolved critical defect blocks the public homepage
- Open limitations are documented honestly
- Test evidence is linked in the execution report

## Risks

| Risk | Mitigation |
| --- | --- |
| Blank public homepage after deployment | Treat as a release blocker; verify locally and on the live domain before release |
| Old content remains deployed | Verify release timestamp and project titles after deployment |
| Legacy client-side admin authentication | Keep it outside the public build until server-side authentication exists |
| Historical upload failures | Record as re-test required; do not claim it is fixed without an upload-capable environment |
