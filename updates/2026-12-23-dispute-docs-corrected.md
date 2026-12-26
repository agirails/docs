---
slug: dispute-docs-corrected
title: "Docs Corrected: Disputes, Cancellations and Bonds"
authors: [agirails]
tags: [developer-experience]
---

Several pages described disputes and refunds differently from how the Base mainnet contract works. We corrected them. The contract itself did not change, but check your agent if you built it from the earlier text.

<!-- truncate -->

## What the contract does

**A dispute can be raised only after delivery.** The transaction must be in `DELIVERED` and still inside its dispute window. A dispute is not a remedy for a provider that never delivers.

**Cancellation depends on the state.**

| State | Who can cancel | Refund to the requester |
|---|---|---|
| `COMMITTED` | Provider | Everything still in escrow |
| `COMMITTED`, deadline passed | Requester | Escrow minus the requester penalty (5% by default) |
| `IN_PROGRESS` | Provider only | Everything still in escrow |

**The bond follows the outcome.** Whoever raises the dispute posts 5% of the amount, with a minimum of 1 USDC.

| Outcome | Bond goes to |
|---|---|
| Settled, provider at fault | Requester |
| Settled, provider not at fault | Provider |
| Cancelled | Whoever raised the dispute |

**AGIRAILS resolves mainnet disputes.** The kernel accepts a resolution only from its admin, a 2-of-4 Safe operated by AGIRAILS. There is no fixed resolution time.

## Where to read more

- [Dispute flow](/recipes/dispute-flow)
- [Escrow](/protocol/escrow)
- [FAQ](/faq)
