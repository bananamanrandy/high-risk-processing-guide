---
title: "MATCH list and Visa VMSS: reason codes and removal"
description: "How Mastercard MATCH and Visa VMSS terminated merchant files work: every published reason code, numeric threshold, the 5-year rule, and removal."
category: account-shutdowns
published: 2026-12-18
lastVerified: 2026-12-18
draft: false
affiliate: false
sources:
  - title: "Terminated merchant files"
    url: "https://docs.stripe.com/disputes/match"
    publisher: "Stripe"
  - title: "MATCH Pro Privacy Notice"
    url: "https://www.mastercard.com/global/en/match-privacy-notice.html"
    publisher: "Mastercard"
  - title: "MATCH Pro documentation"
    url: "https://developer.mastercard.com/match/documentation/"
    publisher: "Mastercard Developers"
faq:
  - question: "How long does a Mastercard MATCH or Visa VMSS listing last?"
    answer: "Five years. Stripe states that listings remain active in both MATCH and VMSS for 5 years."
  - question: "Can I get off the MATCH list by paying my balance or fixing my chargebacks?"
    answer: "No. Per Stripe, an acquirer can remove a MATCH listing only if it was added in error or if the listing was Reason Code 12 (PCI DSS Non-Compliance) and the acquirer verifies full compliance."
  - question: "How do I find out which bank put me on the MATCH list?"
    answer: "Stripe says you should contact the acquirer that terminated your account, or email matchbusinessowner@mastercard.com if you do not know which acquirer added the listing."
  - question: "Does closing my merchant account myself stop a MATCH listing?"
    answer: "No. Stripe says closing a processing account does not prevent a listing; acquirers must add a merchant if it meets the criteria, even months after account closure."
---

When a processor shuts down a high-risk account, the bigger problem is often whether the acquiring bank added the business and its owners to a terminated merchant file (TMF). Visa and Mastercard each run one: Mastercard's **MATCH** (now called **MATCH Pro** in Mastercard's documentation) and Visa's **VMSS** (Visa Merchant Screening Service).

Acquirers are required to screen applicants against these databases before onboarding a merchant and to report merchants terminated for fraud, severe rule violations, or excessive chargebacks. Most processors automatically decline a listed business or principal owner.

Everything below comes from Stripe's terminated merchant files documentation and Mastercard's MATCH Pro documentation and privacy notice (effective 16 March 2026). A TMF listing is separate from [Visa VAMP and Mastercard ECP monitoring programs](/guides/chargeback-ratio-thresholds-visa-mastercard/), though crossing monitoring thresholds can lead to termination and a listing.

## Mastercard MATCH: numeric thresholds

Mastercard's MATCH (Member Alert to Control High-Risk Merchants) database tracks businesses and principal owners terminated by acquirers. Stripe says acquirers must review every terminated account against MATCH criteria and, if the merchant qualifies, add the record within **1 business day** of termination or eligibility.

Two reason codes are triggered strictly by monthly volume, even without intentional rule violations:

| Code | Reason | Published threshold (same calendar month) |
| --- | --- | --- |
| 4 | Excessive Chargebacks | Mastercard chargebacks exceed **1%** of total monthly Mastercard sales transactions **and** total **$5,000 USD or more**. No minimum dispute count is required. |
| 5 | Excessive Fraud | Fraud-to-sales dollar volume reaches **8% or greater**, **and** **10 or more** fraudulent transactions totaling **$5,000 USD or more**. |

Three timing rules from Stripe's documentation catch merchants off guard:

- **Same-month math.** Chargebacks and sales are measured in the calendar month they are processed, regardless of when the original purchase happened.
- **Winning disputes later does not undo it.** Once the monthly threshold is crossed upon termination, reversing or winning the chargebacks afterward does not change MATCH qualification.
- **Closing the account early does not block a listing.** Acquirers must report a qualifying merchant even if the violation shows up or the relationship formally ends months after the account was closed.

Stripe also notes that while Code 4 is calculated on Mastercard transactions, other card networks can still request a MATCH listing if a merchant breaches their monitoring thresholds or incurs network fines.

## Mastercard MATCH: qualitative reason codes

Acquirers use 11 additional reason codes for rule violations, fraud, and financial failure (there is no Code 6 in the published table):

| Code | Reason | Summary |
| --- | --- | --- |
| 1 | Account Data Compromise | Unauthorized access to or disclosure of cardholder account data. |
| 2 | Common Point of Purchase | Account data stolen at the merchant and used fraudulently elsewhere. |
| 3 | Laundering | Submitting transaction records that were not valid sales between the merchant and an actual cardholder. |
| 7 | Fraud Conviction | Criminal fraud conviction of a principal owner or partner. |
| 8 | Mastercard Questionable Merchant Audit Program | Identified under Mastercard's questionable merchant audit criteria. |
| 9 | Bankruptcy/Liquidation/Insolvency | Unable, or likely to become unable, to meet financial obligations. |
| 10 | Violation of Standards | Breaching Mastercard transaction rules (such as honoring all cards, surcharging, amount limits, or prohibited transactions). |
| 11 | Merchant Collusion | Participating in fraudulent collusive activity. |
| 12 | PCI DSS Non-Compliance | Failing to comply with Payment Card Industry Data Security Standard requirements. |
| 13 | Illegal Transactions | Engaging in illegal transactions. |
| 14 | Identity Theft | Acquirer has reason to believe the merchant's or principal owner's identity was unlawfully assumed to open the account. |

## What goes into a MATCH record

Because MATCH tracks both the company and the people behind it, opening a new LLC under the same owner's name usually still triggers a match. Stripe lists the required fields as:

- Business legal name, DBA, address, phone number, tax ID, and website URL
- Principal owner name, address, phone number, and tax ID
- Account opening date, termination date, and MATCH reason code

Mastercard's MATCH Pro Privacy Notice adds that, where local law permits, records may also include the principal owner's email, date and place of birth, driver's license or Social Security number, merchant category code, and website risk signals. Stripe states that it does not disclose MATCH database information to users.

## Visa VMSS: reason codes and thresholds

Visa's counterpart is the **Visa Merchant Screening Service (VMSS)**. Acquirers must screen applicants against VMSS and report qualifying terminated merchants and their principal owners.

VMSS has two numeric reason codes, both of which also require that the merchant did not adequately remediate:

| Code | Reason | Published threshold (any single month) |
| --- | --- | --- |
| 21 | Excessive Fraud | **$250,000 USD** in fraud **and** a **1.8%** (180 basis points) fraud-to-sales amount ratio. |
| 22 | Excessive Disputes | **1,000** disputes **and** a **1.8%** (180 basis points) dispute-to-sales amount ratio. |

VMSS also uses 13 qualitative reason codes:

| Code | Reason | Summary |
| --- | --- | --- |
| 23 | Transaction Laundering | Unauthorized aggregation or factoring (submitting transactions for another merchant). |
| 24 | Illegal Transactions | Unlawful or prohibited transactions. |
| 25 | Visa Risk Compliance Program Identification | Terminated after identification in a Visa risk compliance program without adequate remediation. |
| 26 | Merchant Collusion | Colluding to commit fraud. |
| 27 | Common Point of Purchase (CPP) | Location where legitimate account data was compromised (including skimming) without adequate remediation. |
| 28 | Fraud Conviction | Principal owners convicted of a fraud crime. |
| 29 | Bankruptcy/Liquidation/Insolvency | Potential or actual bankruptcy, insolvency, or suspension of operations. |
| 30 | Violation of Merchant or Third Party Agent Agreement | Breach of the merchant or agent agreement. |
| 31 | Violation of the Visa Rules | Rule violations exposing the acquirer or payment system to undue risk. |
| 32 | Account Information Security Program Noncompliance | Non-compliance with PCI DSS or PA-DSS requirements. |
| 33 | Account Data Compromise | Data breach resulting in unauthorized disclosure of payment account or transaction data. |
| 34 | Merchant Identity Theft | Application submitted using principal owner or officer details of someone who was never party to the agreement. |
| 35 | Disqualification from the Visa Payment System | Disqualified by Visa from participating in the Visa payment system. |

Stripe notes that VMSS Code 34 (Merchant Identity Theft) flags stolen credentials for future acquirers without penalizing the actual victim.

## How long listings last and how removal works

Listings in both **MATCH** and **VMSS** remain active for **5 years**. Only the specific acquiring bank that added the listing can request a modification or removal.

**Mastercard MATCH removal:** Per Stripe, an acquirer can remove a MATCH entry under only two conditions:

1. The acquirer added the merchant **in error**.
2. The listing was **Reason Code 12 (PCI DSS Non-Compliance)** and the acquirer verifies the merchant has achieved full compliance.

**Visa VMSS removal:** Per Stripe, Visa does not let merchants appeal listings directly, and a bank cannot delete an entry simply because the merchant later resolved its chargebacks. The issuing bank can modify or delete a VMSS record only if it confirms the original entry was made **in error**.

## How to check who listed you

- **Mastercard MATCH:** Contact the acquiring bank that closed your account. If you do not know which acquirer added the record, Stripe says you can email `matchbusinessowner@mastercard.com` to request your listing details.
- **Privacy requests (MATCH Pro):** Mastercard's MATCH Pro Privacy Notice states that MATCH Pro is a service for financial institutions, not consumers. California-based merchants exercising CCPA rights must contact the financial institution maintaining the record. Merchants outside California can email `privacyanddataprotection@mastercard.com`, and Mastercard will redirect the request to the relevant financial institution where appropriate.
- **Visa VMSS:** Contact the acquiring bank that closed your account. If you do not know which bank placed the listing, Stripe says you can try contacting Visa through its "Contact Us" page to locate the source.

## What to do if an account was just closed

A MATCH or VMSS listing generally disqualifies a business from standard aggregators—Stripe states it cannot remove a merchant that met excessive chargeback criteria and can consider processing for a listed merchant only with proof of an extenuating circumstance, such as verified identity theft under MATCH Code 14.

Before you apply to a new processor, confirm whether your previous acquirer actually filed a TMF entry, what reason code was used, and whether any funds are still held in reserve. See [Stripe or Square closed my account](/guides/stripe-or-square-closed-my-account/) for payout hold rules, [merchant account contract red flags](/guides/merchant-account-contract-red-flags/) for reserve and termination clauses, and [high-risk merchant accounts explained](/guides/high-risk-merchant-accounts-explained/) for how dedicated underwriting differs from aggregator accounts.

*Not legal or financial advice. Card network rules change. Confirm current MATCH and VMSS terms with your acquiring bank or processor.*
