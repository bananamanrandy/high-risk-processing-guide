---
title: "Merchant account rolling reserves: types, math, and release"
description: "How rolling, capped, fixed, and upfront merchant reserves work, why processors hold funds 90 to 180 days, and how reviews and releases work."
category: contracts-fees
published: 2026-12-25
lastVerified: 2026-12-25
draft: false
affiliate: false
sources:
  - title: "Rolling reserves 101: What they are and why they matter"
    url: "https://stripe.com/resources/more/rolling-reserves-101-what-they-are-why-they-matter"
    publisher: "Stripe"
  - title: "Set reserves on your connected accounts"
    url: "https://docs.stripe.com/connect/connected-account-reserves"
    publisher: "Stripe Documentation"
  - title: "How disputes work"
    url: "https://docs.stripe.com/disputes/how-disputes-work"
    publisher: "Stripe Documentation"
  - title: "PayPal Account Reserves"
    url: "https://www.paypal.com/us/brc/article/account-reserves"
    publisher: "PayPal"
  - title: "Manage payment reserves with Square"
    url: "https://squareup.com/help/us/en/article/6832-reserves-faq"
    publisher: "Square"
faq:
  - question: "Do I lose the money held in a rolling reserve?"
    answer: "No. As Square and Stripe explain, reserved funds still belong to the merchant and are only used to cover refunds, disputes, or unpaid chargebacks. If no uncovered losses occur, you receive the full withheld amount on the release schedule."
  - question: "How much does a typical rolling reserve hold and for how long?"
    answer: "Stripe reports that rolling reserves usually withhold 5% to 15% of each transaction. Low-risk businesses may see 30 to 90 days, while higher-risk industries commonly face 180 days (six months) or longer."
  - question: "Why do processors hold reserves for 180 days?"
    answer: "Cardholders usually have up to 120 days from payment (or from the delivery or event date for future services) to file a dispute, and issuer review typically adds another 60 to 75 days. A 180-day window covers that exposure."
  - question: "When will a processor review and lower or remove a reserve?"
    answer: "Review schedules vary by contract. PayPal states it reviews minimum reserves within every 180 days, and Square proactively reviews accounts with reserves after a minimum of six months."
---

A **merchant account reserve** is a portion of your card processing funds that your payment processor or acquiring bank holds back in a separate balance to cover potential refunds, chargebacks, or fraud. It is not a fee — the money still belongs to your business — but it locks up working capital for months at a time.

Reserves are standard on [high-risk merchant accounts](/guides/high-risk-merchant-accounts-explained/) and also appear on aggregators like Stripe, PayPal, and Square when an account looks risky. Understanding the exact reserve type in your agreement matters just as much as the processing rate, and reserve clauses are one of the main [merchant account contract red flags](/guides/merchant-account-contract-red-flags/) to check before signing.

## The four types of merchant reserves

Processors use four main reserve structures, and some (including PayPal) combine more than one on the same account:

| Reserve type | How funds are withheld | How funds release | Cash-flow impact |
| --- | --- | --- | --- |
| **Rolling reserve** | A set percentage (usually **5%–15%**, per Stripe) is held from every daily batch or transaction. | Each day's hold releases on a rolling schedule after the hold window (for example, Day 1 releases on Day 91 or Day 181). | Ongoing percentage drag until the first release cycle catches up; grows automatically when sales spike. |
| **Capped (or minimum) reserve** | A percentage of daily volume is held until a fixed dollar ceiling is reached (for example, 10% up to $5,000, or 5% up to $5,000). | Withholding stops once the cap is full; the balance stays held until the processor's review or contract end. | Predictable maximum hold, though reaching the cap quickly can squeeze early cash flow. |
| **Fixed / static reserve** | A predetermined dollar amount is held up front or every transaction's hold is tied to one fixed calendar date (common for an upcoming event). | Releases on a specified date or once agreed milestones (processing history or transaction count) are met. | Does not scale up with higher sales volume, unlike a rolling percentage. |
| **Up-front (or jumpstart) reserve** | A lump sum is funded before processing begins or swept immediately from an existing available balance (for example, moving $10,000 of a $20,000 balance straight into reserve). | Held until the risk period ends or an account review lowers the requirement. | Steepest day-one liquidity hit, but leaves ongoing daily payouts intact once funded. |

## How rolling reserve math actually works

A rolling reserve feels heavier at the start than it does once it matures.

Take a **10% / 180-day rolling reserve** on a business processing **$50,000 per month** in card sales:

- **Months 1 through 6:** The processor holds **$5,000 per month** and releases **$0**. By the end of Month 6, **$30,000** is sitting in reserve.
- **Month 7:** The processor holds **$5,000** from Month 7 sales and releases the **$5,000** held from Month 1. Net cash flow returns to normal, while **$30,000** remains parked as a rolling buffer.
- **If monthly volume doubles to $100,000:** The processor starts holding **$10,000 per month**, while older releases are still only **$5,000 per month** for the next six months. Fast growth temporarily widens the cash gap.

PayPal describes the same mechanic at the transaction level: on a 10% / 90-day rolling reserve, a payment received and held at 9:00 a.m. on Day 1 releases at 9:00 a.m. on Day 91.

## Why processors hold reserves for 90 to 180 days

Hold windows are tied directly to card-network dispute timelines, not arbitrary numbers:

- **Dispute filing window:** Per Stripe's disputes documentation, cardholders usually have up to **120 days** from the payment date to file a dispute. For future-delivered goods or events (such as reservations, tickets, or preorders), that clock generally starts on the **service or event date**, not the checkout date, and network rules can allow even more time.
- **Issuer review time:** Once a dispute opens, merchants typically have **7–21 days** to submit evidence, and the card issuer usually takes **60–75 days** to review it — meaning an initial decision often takes **2–3 months** after the dispute is filed.

That is why Stripe notes that low-risk sectors often see **30–90 day** holds while higher-risk industries commonly face **180 days or more** (and Stripe's own platform reserve plans cap individual holds at **180 days**).

## What triggers a reserve

Across PayPal, Square, and Stripe's published reserve policies, five risk factors drive almost every reserve decision:

- **Prepayment and long fulfillment times:** Taking payment weeks or months before delivery (preorders, custom work, home contracting, travel, event tickets) extends the dispute window.
- **Industry chargeback risk:** Verticals with historically elevated disputes or subjective buyer expectations face reserves even with a clean personal record.
- **Elevated disputes or refunds:** Crossing or approaching network limits — see [Visa VAMP and Mastercard ECP chargeback thresholds](/guides/chargeback-ratio-thresholds-visa-mastercard/) — is the fastest way to trigger a mid-contract reserve or a shutdown.
- **Thin or erratic processing history:** New merchants, sudden volume spikes, or inconsistent ticket sizes create uncertainty about whether your bank account can cover reversals.
- **Credit and financial profile:** PayPal explicitly factors business and personal credit history into reserve terms; traditional high-risk acquirers weigh bank balances and financial statements the same way.

## Refunds, chargebacks, and payment methods inside a reserve

Three operational details catch merchants off guard once a reserve is active:

- **Refunds draw from the reserve first on some processors.** Stripe states that refunds or disputed amounts from a transaction are automatically pulled first from the reserved funds tied to that transaction. Square similarly releases the reserved portion of a payment when you issue a refund for it (returning it to reserve if the refund cannot be processed).
- **Reserves generally apply to cards, not ACH.** Square explicitly notes that its reserves apply only to card payments, not ACH bank transfers — meaning high-ticket B2B or service invoices paid by ACH can avoid locking up card reserve cash where your processor supports ACH.
- **Closing the account does not force an immediate release.** If you terminate or get shut down — see [what to do when Stripe or Square closes your account](/guides/stripe-or-square-closed-my-account/) — the processor audits the account to settle open chargebacks and liabilities first, then releases remaining funds as the holding periods expire, earliest-withheld funds first.

## How to negotiate, lower, or remove a reserve

You rarely have to accept the first reserve term permanently, especially on a dedicated high-risk merchant account:

1. **Ask for a cap or step-down schedule before signing.** On a traditional acquiring-bank contract, negotiate a **capped reserve** (a fixed dollar ceiling) or a written 6-month review clause that steps a 10% hold down to 5% or 0% if chargebacks stay below target.
2. **Know the built-in review cycle.** PayPal states it reviews minimum reserves within every **180 days**, and Square proactively reviews accounts with reserves after a **minimum of six months** without requiring a request. On a dedicated merchant account, calendar a formal review request at month 6 with your latest processing statements.
3. **Shrink the risk signals underwriters check.** PayPal and Square highlight the same levers: ship promptly with valid tracking, shorten the gap between billing and delivery, communicate delays proactively, issue fast refunds instead of letting complaints turn into disputes, keep buyer complaint rates below **1%** of sales, and keep clear sale documentation and steady monthly volume.
