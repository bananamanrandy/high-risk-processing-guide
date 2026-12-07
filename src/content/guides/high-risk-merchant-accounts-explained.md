---
title: "High-risk merchant accounts explained"
description: "Visa's VAMP thresholds, Mastercard program names, and the reserve and fee terms Stripe, Square, and PayPal publish."
category: basics
published: 2026-12-07
lastVerified: 2026-12-07
affiliate: true
sources:
  - title: "Visa Acquirer Monitoring Program fact sheet (2025)"
    url: "https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf"
    publisher: "Visa"
  - title: "Rules and customer compliance programs"
    url: "https://www.mastercard.com/global/en/business/support/rules.html"
    publisher: "Mastercard"
  - title: "Pricing"
    url: "https://stripe.com/pricing"
    publisher: "Stripe"
  - title: "Services Agreement — Service Terms, section 3.3 Reserve"
    url: "https://stripe.com/legal/ssa-service-terms"
    publisher: "Stripe"
  - title: "Pricing"
    url: "https://squareup.com/us/en/pricing"
    publisher: "Square"
  - title: "Payment Terms, section 14 Reserve"
    url: "https://squareup.com/us/en/legal/general/payment"
    publisher: "Square"
  - title: "User Agreement, reserves on business accounts (updated November 4, 2026)"
    url: "https://www.paypal.com/us/legalhub/paypal/useragreement-full"
    publisher: "PayPal"
  - title: "High-risk merchant accounts"
    url: "https://www.easypaydirect.com/merchant-accounts/high-risk-credit-card-processing/"
    publisher: "Easy Pay Direct"
---

"High-risk merchant account" is a label processors use. Visa's public [VAMP fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) does not define a product by that name. It describes a monitoring program for fraud, disputes, and enumeration. [Easy Pay Direct](partner:easy-pay-direct) describes a high-risk merchant account as an account underwritten for industries and business models most processors will not take.

Industry pages: [CBD and hemp](/guides/cbd-hemp-card-processing/), [vape](/guides/vape-shop-card-processing/), [firearms](/guides/firearms-ffl-card-processing/), and [supplements](/guides/supplements-nutraceuticals-card-processing/). Contract clauses are on [merchant account contract red flags](/guides/merchant-account-contract-red-flags/).

## Why a lawful business gets the label

Easy Pay Direct's high-risk page says banks look at the industry, chargeback ratio, refund ratio, average transaction size, monthly volume, international cards, and the owner's credit and processing history. The same page says any business processing more than about $50,000 a month is typically reviewed as higher-risk regardless of industry. That sentence is their description, not a Visa or Mastercard rule.

A card rate for that volume is not published on the page.

## Visa chargeback and fraud thresholds

Visa's fact sheet says VAMP replaced the separate Visa Fraud Monitoring Program and Visa Dispute Monitoring Program. Threshold updates on the sheet are effective 1 June 2025. The advisory period ended 30 September 2025. Programs for Brazil, Chile, and India are marked as still to be announced.

The ratio is the count of fraud reports (TC40) plus disputes (TC15), divided by the count of settled transactions (TC05). It covers card-not-present VisaNet transactions, domestic and cross-border. Disputes resolved through pre-dispute solutions, and TC40 fraud qualified for Compelling Evidence 3.0, are excluded, depending on when Visa extracts the data.

The sheet prints basis points. 100 basis points is 1 percent.

An acquirer's portfolio is Above Standard at a VAMP ratio of at least 50 basis points (0.50 percent) and Excessive at at least 70 basis points (0.70 percent). Both levels use the same minimum monthly count of fraud and disputes. Footnote 4 sets that count at 1,500 or more in Asia Pacific, Canada, the EU, and the US, and at 150 or more plus at least 75,000 US dollars in CEMEA.

If the acquirer is not Above Standard or Excessive, the sheet's excessive-merchant table is:

| Region on the fact sheet | Ratio printed in the table | Count printed in the table |
| --- | --- | --- |
| Asia Pacific, Canada, EU, U.S. | At least 220 basis points (2.20 percent). Footnote 5 says this excessive-merchant threshold is reduced to at least 150 basis points (1.50 percent) on 1 April 2026. | At least 1,500 fraud and dispute events |
| LAC | At least 150 basis points (1.50 percent) | At least 1,500 |
| CEMEA | At least 220 basis points (2.20 percent) | At least 150, and an amount of at least 75,000 US dollars |

The table cell and footnote 5 are both on the same Visa PDF. This page does not choose between them.

Enumeration is separate. The sheet tells acquirers to act when the enumeration ratio is at least 2,000 basis points (20 percent) and the enumerated authorization count is at least 300,000. The ratio is enumerated authorizations (approved and declined) divided by all authorizations (approved and declined).

A fine amount is not published on the fact sheet. The sheet says to ask the acquirer, the processor, or Visa. A rolling-reserve percentage is not published on the fact sheet.

## Mastercard program names

Mastercard's [rules page](https://www.mastercard.com/global/en/business/support/rules.html) names four compliance programs: Business Risk Assessment and Mitigation (BRAM), the Excessive Chargeback Program (ECP), the Excessive Fraud Merchant (EFM) Program, and the Questionable Merchant Audit Program (QMAP). The numeric thresholds are not printed on that page. Not published.

The MATCH list is described on [merchant account contract red flags](/guides/merchant-account-contract-red-flags/).

## Rolling reserves

A reserve is money the processor holds back. The percentage and the number of days, when they exist, are account terms. A network-wide rolling-reserve percentage is not published on the Visa fact sheet or on Mastercard's rules page.

PayPal's [user agreement](https://www.paypal.com/us/legalhub/paypal/useragreement-full), updated 4 November 2026, defines two reserves for business accounts. A rolling reserve holds a percentage of each day's receipts and releases it on a schedule. PayPal's own example is 10 percent held for a 90-day rolling period, and PayPal calls a rolling reserve the most common type. A minimum reserve is a set amount that must stay in the balance, either deposited up front or built from a percentage of sales. PayPal says it will notify you of the terms. The example is not a reserve that applies to every account.

Stripe's [service terms](https://stripe.com/legal/ssa-service-terms), section 3.3, say Stripe may set a reserve and will send the terms. Stripe controls the reserve and releases funds only when it is satisfied the risk has eased. Stripe may fund it from money you send, from transaction proceeds, or by debiting the bank account. A percentage and a hold period are not published in that section.

Square's [Payment Terms](https://squareup.com/us/en/legal/general/payment), updated 6 November 2026, section 14, say Square may delay payouts or require a reserve in an amount it reasonably sets to cover potential losses. Square may raise, lower, or remove it. A percentage is not published.

## Published standard fees

These are the standard schedules on the pricing pages. A separate high-risk rate card is not published on either page.

| Page | What it prints | High-risk schedule |
| --- | --- | --- |
| [Stripe pricing](https://stripe.com/pricing) | 2.9% + 30¢ per successful online domestic card transaction. Manually entered cards add 0.5%. International cards add 1.5% if currency conversion is required. The page says that pay-as-you-go pricing has no setup fees, monthly fees, or hidden fees. | Not published |
| [Square pricing](https://squareup.com/us/en/pricing) | Square Free is $0 a month per location: 2.6% + 15¢ for tap, dip, or swipe, and 3.3% + 30¢ online. Square Plus is $49 a month per location: 2.5% + 15¢ in person and 2.9% + 30¢ online. Square Premium is $149 a month per location: 2.4% + 15¢ in person and 2.9% + 30¢ online. The page says there are no locked-in contracts and that you can cancel or switch anytime. Above $250,000 a year, it says to ask about custom pricing. | Not published |

A PayPal card rate is not on the user-agreement section cited above. Not published. Easy Pay Direct's high-risk page does not print a rate card. Not published.
