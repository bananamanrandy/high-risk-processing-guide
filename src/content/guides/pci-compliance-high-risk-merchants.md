---
title: "PCI compliance for high-risk merchants: levels and SAQs"
description: "How PCI DSS validation works for small high-risk merchants: Mastercard merchant levels, who checks your SAQ, the 2025 SAQ A changes, and processor PCI fees."
category: basics
published: 2027-01-01
lastVerified: 2027-01-01
draft: false
affiliate: false
sources:
  - title: "Site Data Protection (SDP) Program and PCI"
    url: "https://www.mastercard.us/en-us/business/overview/safety-and-security/security-recommendations/site-data-protection-PCI/merchants-need-to-know.html"
    publisher: "Mastercard"
  - title: "Account Information Security (AIS) Program and PCI"
    url: "https://usa.visa.com/support/small-business/security-compliance.html"
    publisher: "Visa"
  - title: "Important Updates Announced for Merchants Validating to Self-Assessment Questionnaire A"
    url: "https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a"
    publisher: "PCI Security Standards Council"
  - title: "FAQ Clarifies New SAQ A Eligibility Criteria for E-Commerce Merchants"
    url: "https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants"
    publisher: "PCI Security Standards Council"
  - title: "Data Security Essentials for Small Merchants: Guide to Safe Payments (v3.0, April 2024)"
    url: "https://www.pcisecuritystandards.org/pdfs/Small_Merchant_Guide_to_Safe_Payments.pdf"
    publisher: "PCI Security Standards Council"
faq:
  - question: "Who decides which SAQ I have to fill out?"
    answer: "Not the PCI Security Standards Council. The Council says it does not set compliance validation requirements; card brands, acquirers and payment facilitators do. Ask your acquirer or processor which SAQ fits your setup."
  - question: "I'm a small merchant. Do I have to be PCI compliant?"
    answer: "Yes. Visa says PCI DSS applies to every entity that stores, processes or transmits its cardholder data, and Mastercard says Level 4 merchants must comply even though they usually don't have to validate directly to Mastercard."
  - question: "Is a monthly PCI non-compliance fee charged by Visa or Mastercard?"
    answer: "Visa's rules say any Visa non-compliance assessment is charged to the acquirer or issuer, and the acquirer must not claim Visa imposed it on the merchant. A PCI fee on your statement comes from your processor agreement, so check the contract."
  - question: "Does SAQ A still apply if my checkout uses an embedded payment form?"
    answer: "It can. Since the January 2025 update, merchants using an embedded (iframe) payment form must confirm their site isn't open to script attacks, either with their own protections or with written confirmation from their PCI-compliant payment provider."
---

PCI DSS is the card industry's security standard. If you take cards, it applies to you, whether you sell CBD, supplements, vapes or firearms. Visa says PCI DSS compliance is required of every entity that stores, processes or transmits Visa cardholder data, including merchants.

For [high-risk merchants](/guides/high-risk-merchant-accounts-explained/), PCI paperwork tends to come up at the worst times: during underwriting, right after approval, or when a processor starts adding fees to your statement. This guide covers who checks your compliance, which level you are, what an SAQ is, and what changed in 2025.

*This is general information, not legal or security advice. Your acquirer's requirements win.*

## Who actually checks your PCI compliance

Three groups are involved, and they're easy to mix up:

- **The PCI Security Standards Council (PCI SSC)** writes the standard and the forms. It says plainly that it "does not define compliance requirements for any organization or set compliance validation responsibilities."
- **The card brands (Visa, Mastercard and others)** set the validation rules. Visa says the Council owns the standard, "however, Visa manages all data security compliance enforcement and validation initiatives."
- **Your acquirer (merchant bank) or processor** is the one you deal with. Mastercard says merchants "are required to submit their PCI validation documents to their acquiring bank," which oversees compliance and reports to Mastercard when required. Visa likewise makes issuers and acquirers responsible for their merchants' compliance.

In practice, your processor or acquirer tells you which form to fill out, when it's due and where to upload it.

## Merchant levels (Mastercard)

Your level depends on how many card transactions you run per year. Mastercard publishes its levels and counts volume over the most recent 52 weeks:

| Level | Who it covers (Mastercard) | What Mastercard requires |
| --- | --- | --- |
| 1 | More than 6 million combined Mastercard and Maestro transactions a year, any merchant that meets Visa's Level 1 criteria, or any merchant Mastercard decides should be Level 1 | Annual assessment ending in a Report on Compliance (ROC) |
| 2 | More than 1 million and up to 6 million transactions a year, or meets Visa's Level 2 criteria | Annual Self-Assessment Questionnaire (SAQ) |
| 3 | More than 20,000 Mastercard and Maestro **e-commerce** transactions a year, up to 1 million, or meets Visa's Level 3 criteria | Annual SAQ |
| 4 | All other merchants | Annual SAQ |

Some fine print from Mastercard's page matters for small shops:

- **Level 4 merchants still have to comply.** Mastercard says they don't have to validate compliance to Mastercard unless a law or regulation requires it. But Mastercard does require acquirers to run a risk program for their Level 3 and 4 merchants, so your acquirer can still ask for an SAQ. Most do.
- **Level 2 merchants who use SAQ A, SAQ A-EP or SAQ D** also have to use a PCI-approved Qualified Security Assessor (QSA) or a PCI-certified Internal Security Assessor (ISA).
- Visa decides your Visa level from your company's total Visa volume (credit, debit and prepaid) over 12 months, in one country or with one acquirer.

Most new high-risk merchants fall under Level 4.

## What an SAQ is

A Self-Assessment Questionnaire (SAQ) is the form smaller merchants use to confirm they meet the parts of PCI DSS that apply to them. There are several versions. Which one you use depends on how cards reach you: hosted checkout, a payment form on your site, a countertop terminal, a virtual terminal and so on. The less card data that touches your own systems, the shorter the form.

The PCI SSC says to check with your acquirer or the card brands to confirm which SAQ fits your setup. Don't guess. Filing the wrong form can get your attestation rejected.

## SAQ A and the 2025 change for online sellers

SAQ A is the shortest form, and it's the one many e-commerce and phone-order high-risk merchants aim for. According to the PCI SSC, SAQ A is for merchants whose card data functions are **completely outsourced** to PCI DSS validated and compliant third parties. These merchants keep only paper reports or receipts with card data, and they don't store, process or transmit card data electronically on their own systems or premises.

In January 2025 the Council changed SAQ A:

- It removed PCI DSS Requirements 6.4.3 and 11.6.1 (payment page script security) and 12.3.1 (the related targeted risk analysis) from SAQ A.
- It added an eligibility rule: the merchant must "confirm their site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)."
- The new SAQ A took effect on March 31, 2025, when the older October 2024 version was retired.

The Council notes this changes only how SAQ A merchants report. The underlying requirements are still part of PCI DSS.

A follow-up FAQ (FAQ 1588, February 2025) explains how to meet the script rule. You can either:

1. protect your payment page from malicious scripts yourself (or through a third party), using techniques like those in Requirements 6.4.3 and 11.6.1, **or**
2. get confirmation from your PCI-compliant payment provider that its embedded form protects your payment page from script attacks when you set it up following its instructions.

This rule only applies if your page **embeds** the provider's payment form, for example in an iframe. According to the Council, it does not apply if you redirect shoppers to the provider's payment page or fully outsource payments, such as by emailing a pay link.

**What to do:** if you use an embedded checkout, ask your gateway for written confirmation about script protection and keep it with your SAQ. PCI SSC FAQs get revised, so check the current SAQ A and FAQ on the Council's site before you sign.

## "PCI non-compliance fees" on your statement

Many merchant statements have a monthly PCI or non-compliance line item. Here's what Visa's own page says about brand-level penalties:

- If a merchant doesn't comply, Visa "may assess a non-compliance assessment to the issuer or acquirer."
- The issuer or acquirer pays it and "must not represent that Visa has imposed any assessment on the service provider or merchant."
- Assessments may be waived if a forensic investigation shows there was no non-compliance before and at the time of a data breach.

So a monthly PCI fee from your processor is set by **your processor agreement**, not billed to you directly by Visa. Before you sign, check whether the contract has a PCI program fee, a non-compliance fee, or both, and what stops it. See our [merchant account contract red flags](/guides/merchant-account-contract-red-flags/) for other clauses to look for.

## Security basics the PCI SSC recommends for small merchants

The Council's *Guide to Safe Payments* for small merchants lists basics that also make your SAQ easier:

- **Change default passwords** on terminals, routers and software, and ask vendors whether they've changed theirs.
- **Store only the card data you need.** The less you keep, the less you have to protect.
- **Lock down remote access.** Turn vendor remote access on only when needed and off when done. Require multi-factor authentication, and make sure each vendor uses login details unique to your business.
- **Install vendor patches** quickly.
- **Inspect card terminals** for tampering and skimmers.
- **Scan for vulnerabilities.** Ask your merchant bank whether it partners with a PCI Approved Scanning Vendor (ASV).
- **Make stolen data useless** with a PCI-listed point-to-point encryption (P2PE) solution for in-person payments.

Visa also runs a Technology Innovation Program (TIP). For eligible merchants, it removes the requirement to validate PCI DSS compliance when at least 75% of yearly transactions go through EMV chip terminals, a validated P2PE solution, or EMVCo-standard tokenization. Ask your acquirer whether you qualify.

## Quick checklist

1. Ask your processor which level you are, which SAQ to use, and the due date.
2. Map how card data reaches you (hosted page, embedded form, terminal, phone).
3. If you use an embedded checkout, get your gateway's script-protection confirmation in writing.
4. Complete the SAQ and attestation, and upload them where your acquirer tells you.
5. Put a reminder on your calendar. Mastercard's SAQ requirement is annual.
6. Read the PCI fee terms in your agreement, and keep your attestation in case of a dispute or [account review](/guides/stripe-or-square-closed-my-account/).
