# Manual QA project portfolio

This index connects my testing work with the project source. I use a short brief, expected behavior, observed results and evidence where available. A planned check is not a test result.

## Start with the executed report

- **[WordPress Form Testing](https://sam-portfolio.com/wordpress-qa.html)** — 12 checks, 5 passed and 7 failed. The report records the test setup, comparisons and fix priorities. It reports what the UI displayed, not unverified database behavior.
- **[Download the three-page QA portfolio PDF](https://sam-portfolio.com/api/uploads/a61fc8f1-d6d7-4718-b6dd-ff37827fa9af.pdf)** — executive summary, project briefs and source index.
- **[Live portfolio projects](https://sam-portfolio.com/#projects)**

## Self-directed briefs

| Project | Review focus | Evidence and boundaries |
| --- | --- | --- |
| [Surftmove](https://github.com/pelumis285/Moving) | Mobile and desktop booking flow, required inputs, email validation | [Email-validation change](https://github.com/pelumis285/Moving/commit/d640d5daa01c960c675d16c357b50850affc0821). Use staging and fictional inputs. No live booking. |
| [SkillArena](https://github.com/pelumis285/skillarena) | Ludo turn order, shared board and reconnect | Local match only. No deposits, wagers or real transactions. Manual results are not published. |
| [Christ-Chapel](https://github.com/pelumis285/Christ-Chapel) | Public navigation, mobile menu and keyboard focus | Home, About and Contact source pages; no messages or personal data. |
| [Sam Portfolio](https://github.com/pelumis285/sam-portfolio) | Homepage rendering, project links, responsiveness, keyboard navigation | [Earlier regression documentation and build retest](https://github.com/pelumis285/sam-portfolio/pull/2). A successful build alone is not a live retest. |
| [Surftmarket](https://github.com/pelumis285/surftmarket) | Marketplace navigation and product browsing | Prototype with sample data. Existing test files are not a recorded manual result. No checkout. |
| [DriveSmart](https://github.com/pelumis285/drivesmart) | Mobile screens, sample route rankings and empty states | Use sample data in a local emulator. No personal location history. |

## What a follow-up report records

For each new run, record the build or commit, device and browser, test data and preconditions, reproduction steps, expected and actual behavior, outcome, evidence, and retest status. If a check was not run, label it that way rather than reporting a pass.
