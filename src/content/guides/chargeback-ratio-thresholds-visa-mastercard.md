---
title: "Chargeback ratio limits: Visa VAMP and Mastercard ECP"
description: "The dispute and chargeback thresholds Visa and Mastercard use to put a merchant into monitoring, how the ratio is counted, and the published fines."
category: account-shutdowns
published: 2026-12-11
lastVerified: 2026-12-11
draft: false
affiliate: false
sources:
  - title: "Dispute and fraud card monitoring programs"
    url: "https://docs.stripe.com/disputes/monitoring-programs"
    publisher: "Stripe"
  - title: "Measuring disputes"
    url: "https://docs.stripe.com/disputes/measuring"
    publisher: "Stripe"
  - title: "Excessive Chargeback Program"
    url: "https://developer.paypal.com/braintree/articles/risk-and-security/card-brand-monitoring-programs/mastercard-programs/excessive-chargeback-program"
    publisher: "PayPal Braintree"
faq:
  - question: "Does winning a chargeback take it out of my ratio?"
    answer: "No. Stripe says monitoring programs don't consider dispute outcomes, and that Mastercard counts a chargeback whether it was won, lost, or hidden by a refund."
  - question: "What chargeback ratio gets me into Mastercard's program?"
    answer: "Per Stripe and Braintree, at least 100 chargebacks and a 1.5% chargeback rate in the same month. Both numbers have to be met."
  - question: "What ratio does Visa call excessive?"
    answer: "Stripe lists a VAMP ratio of 1.5% and a VAMP count of 1,500 as the excessive threshold in the US, Canada, EU, Asia Pacific and Latin America. The non-compliant threshold is a 0.5% ratio and a count of 5."
---

Most high-risk accounts that get closed for "excessive disputes" were measured against card network rules, not a rule the processor made up. Visa and Mastercard each run a monitoring program with published thresholds. This page lays out those numbers as Stripe and PayPal Braintree publish them, and how the ratio is counted. If a fee is not on the cited pages, this page says it is not published.

Stripe calls its page a general guide, not a full reference, and points to the networks' own documentation for complete terms. Your processor's notice and your agreement control your account.

## What counts as a dispute

Stripe says that for monitoring programs, a dispute or chargeback happens when funds move out of an account because a payment was disputed, for any reason. Visa says "dispute," Mastercard says "chargeback." They mean the same thing here.

Three points from Stripe's page that surprise most merchants:

- **Refunds don't erase a dispute.** If the customer disputes after you refunded, it can still count.
- **Winning doesn't help the ratio.** The programs don't look at outcomes. Stripe says they care more about how well you prevent disputes than whether you win them.
- **Visa also counts fraud warnings.** Early fraud warnings (EFWs) from Visa's TC40 reports go into the VAMP count even though they aren't disputes. A payment that shows up as both a dispute and a fraud report is counted twice.

## How the ratio is counted

The two networks divide by different months:

- **Visa:** disputes and fraud reported in a month divided by captured payments in that same month.
- **Mastercard:** chargebacks raised in a month divided by captured payments in the previous month. Braintree's example is June chargebacks divided by May sales.

Both assign a dispute to the month the network received it, not the month of the original sale. That is why a slow sales month after a busy one can push the Mastercard ratio up fast.

Stripe's Dashboard shows two numbers. "Dispute activity" counts disputes by the date they arrived, and Stripe says that is the calculation the networks use. "Dispute rate" counts them by the date of the original charge. Stripe also says the industry treats dispute activity above 0.75% as excessive, and that a sudden spike can get an account into a program before it reaches 0.75%.

## Visa: VAMP thresholds

The Visa Acquirer Monitoring Program (VAMP) checks the prior month's disputes plus fraud reports. Stripe lists these thresholds:

| Measure | Non-compliant | Excessive |
| --- | --- | --- |
| VAMP count | 5 | 1,500 (150 in CEMEA) |
| VAMP ratio | 0.5% | 1.5% (2.2% in CEMEA) |
| VAMP volume | none | none outside CEMEA (75,000 USD in CEMEA) |

The "elsewhere" column on Stripe's page covers Asia Pacific, Canada, the EU, the US and Latin America. Stripe says Visa assesses fees on merchants over the excessive threshold and may assess fees on merchants over the non-compliant one. The fee amounts are not published on Stripe's page.

Visa leaves some items out of the count. Disputes resolved through pre-dispute products, such as Stripe's dispute prevention, are excluded. So is fraud that qualified for Compelling Evidence 3.0.

VAMP also watches card testing. Stripe says an account goes into excessive enumeration monitoring at 300,000 enumerated transactions and a 20% enumeration ratio, and that Visa doesn't fine for this part.

Visa identifies an account by the fixed part of its statement descriptor and its acquiring bank. On Stripe, one business with several descriptors can look like several accounts to Visa.

## Mastercard: Excessive Chargeback Program

Mastercard's program has two levels. An account must meet **both** the count and the rate in a month to be identified:

| Level | Chargeback count | Chargeback rate |
| --- | --- | --- |
| Excessive Chargeback Merchant (ECM) | 100 to 299 | 1.5% to 2.99% |
| High Excessive Chargeback Merchant (HECM) | 300 or more | 3% or more |

Fines, as Stripe and Braintree both list them, in USD:

| Month in program | ECM | HECM |
| --- | --- | --- |
| 1 | 0 | 0 |
| 2 | 1,000 | 1,000 |
| 3 | 1,000 | 2,000 |
| 4 to 6 | 5,000 | 10,000 |
| 7 to 11 | 25,000 | 50,000 |
| 12 to 18 | 50,000 | 100,000 |
| 19 and up | 100,000 | 200,000 |

On top of these, an issuer recovery assessment of 5 USD per chargeback over 300 can apply from month 4. Braintree lists it under HECM. Stripe lists it for both levels. Check your processor's notice for which applies to you.

To get out, Stripe and Braintree both say chargebacks must stay below the ECM thresholds for 3 consecutive months. An HECM account that drops below 300 and 3% but still meets ECM moves down to ECM. Braintree says Mastercard may ask for a remediation plan and offers a 6-month extension that pauses fines. Fines still accrue during the extension, and they are charged at the end if the account is still over the thresholds.

Mastercard also runs a separate Excessive Fraud Merchant program. If an account trips both in the same month, Braintree and Stripe say only the fraud program applies for that month.

## What to do with these numbers

- Track your own ratio each month the way the network counts it, not the way your dashboard's default view shows it.
- Watch the month after a slow sales month, since Mastercard divides by the prior month's sales.
- Refund early when an early fraud warning comes in. Stripe says this can stop it from becoming a fraud dispute, though on Visa the warning itself still counts.
- Read your processor's notice closely. Fines from the networks are often passed through under your agreement. See [merchant account contract red flags](/guides/merchant-account-contract-red-flags/).

If an account has already been closed, see [Stripe or Square closed my account](/guides/stripe-or-square-closed-my-account/). For how reserves and high-risk accounts work in general, see [high-risk merchant accounts explained](/guides/high-risk-merchant-accounts-explained/).

*Not legal or financial advice. Network rules change. Confirm current thresholds with your processor.*
