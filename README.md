# Fiscaily

**One finance skill a day.** A student-built workbook for people starting out in finance.

[Try today's challenge](https://fiscaily.pages.dev/#skills) · [Explore the skill tree](https://fiscaily.pages.dev/#tree) · [View the roadmap](docs/roadmap.md)

A student club pays $240 to print 30 shirts but expects to sell only 20. What price covers the bill? At $8 a shirt, the club recovers just $160. The break-even price is **$12** because the 20 shirts it sells have to cover the entire order.

That decision is the basis of the first lesson. Each daily challenge starts with a short explanation, gives students a scenario to solve, and offers a hint and a worked solution.

![Mobile workbook showing the home page, contribution per sale lesson and branching skill tree](docs/workbook.webp)

## Learning design

- **Daily practice.** Seven core topics rotate through scenarios with changing inputs. Everyone sees the same daily prompt at the same time, with a new one at midnight Eastern.
- **Independent study.** A shared introductory skill opens six branches with four skills each. Students can work on accounting and finance math in parallel.
- **Review.** Bookmarks, an activity calendar and a knowledge radar help students decide what to revisit. Guests can practice locally and optionally bring their progress into an account.

## Check the math

With Node.js 22 or later, run the tests and calculators from the repository root. Neither requires installing dependencies.

~~~sh
npm test
npm run finance -- breakEven 240 20
~~~

The standalone calculators provide an independent check on the first seven lesson answers. The workbook itself runs in the browser.

| Command after npm run finance -- | Inputs in order | Result |
| --- | --- | --- |
| `breakEven 240 20` | Total cost, expected units sold | $12.00 |
| `margin 300 225` | Revenue, expenses | 25.00% |
| `unitPrice 21 12` | Total cost, units | $1.75 |
| `change 40 52` | Starting value, ending value | 30.00% |
| `contribution 18 7 1` | Sale price, unit cost, packaging cost | $10.00 |
| `runway 1200 100 340` | Cash, monthly inflow, monthly outflow | 5.00 months |
| `weightedPrice 20 9 10 15` | Quantity A, price A, quantity B, price B | $11.00 |

Use a consistent currency and time period. Break-even pricing rounds up to a cent. Runway assumes constant monthly flows. The formulas use JavaScript numbers for classroom examples.

## Run the workbook locally

1. Clone this repository and open its root directory.
2. Run `npm run dev`. The first run downloads Cloudflare Wrangler 4 through npx.
3. Open the local address printed by Wrangler. The development server provides a local D1 binding named `DB`. The worker creates its tables on first API use.
4. Optional — To test the founder dashboard, set `ADMIN_SECRET` in a local `.dev.vars` file to a unique development password of at least 32 characters. Restart the server and open `/admin`. Keep production credentials out of local testing.

This repository is maintained separately from the live Cloudflare Pages deployment. Pushing a commit here does not publish it.

## Code guide

| Location | Responsibility |
| --- | --- |
| [data.js](public/data.js) and [activities.js](public/activities.js) | Lesson library, calendar, scenario generation |
| [course.js](public/course.js) | Prerequisites, glossary and progress views |
| [practice.js](public/practice.js) | Interactive exercises and result cards |
| [account.js](public/account.js) and [worker](public/_worker.js) | Guest progress, account sync, legacy key conversion and D1 storage |
| [metrics.js](public/metrics.js) and [admin.js](public/admin.js) | Activity collection and aggregate founder reports |
| [Finance tools](tools/finance.js) and [tests](test/workbook.test.js) | Calculator functions, answer checks and progression tests |

## Measurement and limitations

The dashboard counts distinct browsers, which can differ from the number of students. A visitor can opt out through **Privacy** in the footer. The report separates saved account progress from activity recorded since tracking began. Self-reported challenge results are useful for product feedback and are unsuitable for grading.

Email password recovery is not implemented. The tests check prompt completeness for the first 365 scheduled days, with independent numeric checks for the first seven. More coverage is planned in the [roadmap](docs/roadmap.md).

Built by [cja7](https://github.com/cja7) with AI-assisted development. The bundled Inter font includes its [SIL Open Font License](public/assets/Inter-LICENSE.txt).
