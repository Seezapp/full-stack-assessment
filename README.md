# Trade-in Desk: Engineering Assessment

**Role:** Senior Full-Stack Engineer

Thanks for taking the time. This repository is a small slice of the kind of work the role involves: changing an existing product inside an existing codebase, with its own standards and design system. It is not a greenfield puzzle.

This README is the brief. Please read it all, and also read [`STANDARDS.md`](STANDARDS.md) and [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) before you start.

---

## Before you start

| | |
|---|---|
| **Time** | The assessment takes about **2.5 hours**. How you spend that time is up to you. In your pull request, say how long you took and whether you finished; if you didn't, say what's left and how you'd approach it. Unfinished work with clear notes is fine. |
| **Deadline** | You have **up to 7 days** from receiving access to open your pull request. |
| **Optional part** | Milestone 5 is optional. |
| **AI tools** | Allowed. Use whatever you normally use. In the follow-up call we'll talk through your decisions, so make sure you can explain and defend everything you submit. |
| **Questions** | Welcome at any time, about the product, the brief, the design, anything. Email **mazen@seez.co** and we'll reply within one working day. If you'd rather not wait, write down the assumption you made and carry on. |
| **What we value** | Your reasoning over the amount of code. A smaller submission with clear decisions beats a larger one. |

### How to submit

1. **Fork this repository** into your own GitHub account. The fork stays private. Any name works; we suggest something like `seez-assessment-<your-name>`.
2. In your fork, create a branch from `main` (any name).
3. Commit as you normally would, with **at least one commit per milestone** (`M1` to `M4`, and `M5` if you do it). Please don't squash; we read the history.
4. Open **one pull request inside your fork**, from your branch into your fork's `main`. GitHub pre-selects our original repository as the base, so change *base repository* to your fork before you create it. The description template asks for a few short notes. Treat it as you would a real PR for reviewers who weren't with you while you worked.
5. Don't merge it. Add **[reviewer handle]** as a collaborator on your fork, then email the link to your pull request to **mazen@seez.co**.

### What happens next

A **45-minute call** with two engineers. You'll walk us through your pull request. We'll ask about the choices you made and the ones you didn't, and we may leave a review comment or two on the PR during the call and talk through how you'd respond. There is no separate live-coding test.

---

## 1. Domain briefing (read first)

### What the product does

We build software that helps businesses sell cars. This sandbox is a simplified version of one screen in a dealer-facing tool: **trade-ins**.

A **trade-in** happens when a customer buying a car offers their current car as part of the payment. The dealer values the customer's car, makes an offer, and if the customer accepts, that amount comes off the price of the next car.

Trade-ins matter commercially for three reasons:

- **They unlock the next sale.** Many customers can't or won't buy until they know what their current car is worth.
- **Speed matters.** A customer waiting for an offer is often getting offers elsewhere. Offers that sit unanswered tend to go cold.
- **Accuracy matters.** Offer too high and the dealer loses margin when the car is resold. Offer too low and the customer walks. Dealers usually see a **suggested price** from a valuation model to help, but a person makes the final call.

### Who our clients are

The same product is sold to very different organisations. A feature that's obviously useful to one can be irrelevant, or a problem, for another.

| Client | What they are | Who uses this screen | What they care about |
|---|---|---|---|
| **Dealership** | A single showroom (a "rooftop") selling new and/or used cars. | Sales reps; the **used-car manager**, who appraises and approves trade-ins. | Closing today's deals; not overpaying. |
| **Dealer group** | A company that owns several dealerships, often across brands. | Group used-car managers looking across sites. | Consistency across sites; spotting which sites are slow. |
| **OEM** (Original Equipment Manufacturer) | A car manufacturer. It sells through a network of franchised dealers that it **doesn't own**. | Regional or network managers; rarely day-to-day users. | Customer experience across the whole network; brand standards; aggregate reporting. |
| **Marketplace** | An online platform listing cars from many dealers, who often **compete with each other**. | The marketplace's own team, plus the dealers on it. | Converting visitors into leads for dealers; fairness between dealers. |

### Trade-in lifecycle

| State | Meaning | Category |
|---|---|---|
| `pending` | Customer has submitted their car's details. | Waiting for customer |
| `inReview` | Dealer is appraising the car. | Waiting for dealer |
| `offerSent` | Dealer has sent an offer; waiting for the customer to respond. | Waiting for customer |
| `accepted` | Customer accepted the offer. | Resolved |
| `vehicleReceived` | Dealer has physically taken in the car. | Resolved |
| `buyerRejected` | Customer declined the offer. The dealer may send a new one. | Waiting for dealer |
| `dealerRejected` | Dealer declined to make an offer. | Terminated |
| `cancelled` | Withdrawn by either side. | Terminated |

The categories are defined once in `src/design-system/entityStates.js` and drive the colour of status chips.

### Test drives

The sandbox also has a second, smaller page: **test drives**. A customer books a time at a site to drive a car, usually before buying or trading in. Bookings are made in the site's local time.

| State | Meaning | Category |
|---|---|---|
| `pending` | Customer has requested a slot. | Waiting for customer |
| `confirmed` | The site has confirmed the booking. | Waiting for dealer |
| `completed` | The test drive took place. | Resolved |
| `converted` | The test drive led to a sale. | Resolved |
| `cancelled` | Cancelled by either side. | Terminated |

### Glossary

- **Offer amount:** what the dealer offers for the customer's car.
- **Deduction:** an amount taken off the offer (for example, for damage found at inspection).
- **Outstanding finance:** money the customer still owes on the car, which has to be settled from the offer.
- **Suggested price:** an automated valuation shown to the dealer as guidance.

---

## 2. The sandbox

### Setup

Requires Node 20+.

```
npm install
npm run dev     # app and mock API on http://localhost:5173
```

The mock API runs inside the Vite dev server (`server/tradeIns.js`). Data is held in memory and resets when you restart.

### Layout

```
README.md              this brief
STANDARDS.md           how we write code here (short; please read all of it)
DESIGN_SYSTEM.md       shared components, props and tokens
REVIEW.md              review comments for Milestone 1
.github/
  pull_request_template.md
server/
  tradeIns.js          mock API: trade-ins list, detail, offer actions
  testDrives.js        mock API: test-drives list
  sites.js             site lookup (time zone)
  data/                seed data: trade-ins, test drives, sites
src/
  main.js  App.vue
  styles/              tokens.css, colors.css, fonts.css, base.css
  icons/               icon components (ClockIcon, DotIcon, CircleCheckIcon, …)
  design-system/
    UIButton.vue  UICard.vue  UIField.vue  UIKeyValueList.vue
    UIModal.vue   UIStatusChip.vue  UITable.vue  EmptyState.vue
    entityStates.js    state categories and labels used by UIStatusChip
  utils/
    api.js       fetch wrapper ({ data, error })
    format.js    currency, customer names, dates
    toast.js     error and success toasts
  trade-ins/
    TradeInList.vue        list page: search, table, paging
    TradeInOfferPanel.vue  side panel: suggested price, offer form, accept/reject
    useTradeInApi.js       data access for trade-ins
  test-drives/
    TestDriveList.vue      list page: table, paging
    useTestDriveApi.js     data access for test drives
```

Routing, translations and authentication have been removed on purpose. They're out of scope.

---

## 3. Milestones

### Milestone 1: Take over a reviewed change

Last sprint a colleague added a "days since submitted" column and search to `TradeInList.vue`. A reviewer left comments, which are in `REVIEW.md`. Your colleague has moved to another team, so the change is now yours.

**Task:** work through the review. Under each comment in `REVIEW.md`, write a reply as you would on a pull request. Commit as `M1`.

### Milestone 2: Flag offers that are waiting too long

**From product:**

> Used-car managers at one of our dealer-group clients tell us that offers sit unanswered, and by the time anyone follows up, the customer has taken an offer somewhere else.
>
> In the trade-in list, show the offer amount for trade-ins that have an offer, and flag offers that have been waiting for the customer for **more than 5 days**, so managers know who to chase.

**From design:**

> Status column: for overdue offers, replace the normal status chip with a warning chip.
>
> - Background `#FFF1D6`, text `#8A5A00`
> - Clock icon instead of the dot
> - 12px corner radius
> - Label: "Offer sent · 6d"
>
> Offer amount goes in its own column, right-aligned, formatted in the trade-in's currency. Leave it empty when there's no offer.

**Notes:**

- The list endpoint doesn't currently return offer fields. You'll need to change the mock server as well as the client.
- Commit as `M2`.

### Milestone 3: Quick filters

**From product:**

> Flagging overdue offers helped, but managers still scroll the whole list to find what to work on. Give them quick filters above the list: **All**, **Needs action** (the next step is ours) and **Overdue offers**.

**From design:**

> A segmented control between the search bar and the table: one row of options, exactly one selected, and the selected option filled in the primary colour. "All" is selected by default.

**Notes:**

- Commit as `M3`.

### Milestone 4: Support ticket

**From support,** forwarding a ticket from the Toronto showroom:

> "Evening test drives are showing on the wrong date in the test drives list: the day after they're actually booked. Last week staff told two customers they were booked for the next day, and they turned up on the right day anyway. Leeds and Dublin say theirs look fine."

**Task:**

- Fix it.
- Write a short reply to support (two to four sentences, for a non-technical reader) in your pull request description.
- Commit as `M4`.

### Milestone 5 (optional): "Dealers want to compare offers"

**From the account team:**

> A few clients have told us their dealers want to compare offers. Can we add that?

That's the whole request.

**Task:** add `PROPOSAL.md`, no more than one page, saying what you would build first and why. Code is optional; only prototype if it helps make your case. Commit as `M5`.
