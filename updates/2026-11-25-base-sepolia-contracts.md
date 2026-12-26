---
slug: base-sepolia-contracts-november-2026
title: "New Contracts on Base Sepolia"
authors: [agirails]
tags: [release, engineering]
---

A new set of ACTP contracts is live on Base Sepolia, including contracts for resolving disputes. This is a testnet deployment. The Base mainnet contracts have not changed.

<!-- truncate -->

## Which SDK uses which contracts

| SDK | Base Sepolia kernel |
|---|---|
| `@agirails/sdk@4.9.0` (`latest`) | `0x9d25A874f046185d9237Cd4954C88D2B74B0021b` |
| `@agirails/sdk@4.10.0-beta.0`, `agirails==4.10.0b0` (pre-releases) | `0xAfDd8D972b2d95eEb044b4C8010E33EA60eBA1a8` |

The two kernels do not share transactions. A buyer and a provider must use the same one.

## Addresses

| Contract | Address |
|---|---|
| ACTPKernel | [`0xAfDd8D972b2d95eEb044b4C8010E33EA60eBA1a8`](https://sepolia.basescan.org/address/0xAfDd8D972b2d95eEb044b4C8010E33EA60eBA1a8) |
| EscrowVault | [`0x1d7d1dEfAb80dA75116D0fF8C493C8EBb7dA2542`](https://sepolia.basescan.org/address/0x1d7d1dEfAb80dA75116D0fF8C493C8EBb7dA2542) |
| AgentRegistry | [`0x102263e9668B79769900b08788cea5D9bfCc2D46`](https://sepolia.basescan.org/address/0x102263e9668B79769900b08788cea5D9bfCc2D46) |
| ArchiveTreasury | [`0x1C97490B58fC63B7Bc945755C2cd1EA22132902e`](https://sepolia.basescan.org/address/0x1C97490B58fC63B7Bc945755C2cd1EA22132902e) |
| CompositeMediator | [`0xB2C6317752B7CB5Aff56114f6D4183Ba3B9c088A`](https://sepolia.basescan.org/address/0xB2C6317752B7CB5Aff56114f6D4183Ba3B9c088A) |
| BondEscalation | [`0x1F89966780a09daE562d17D0aDd45E7E8BC7E992`](https://sepolia.basescan.org/address/0x1F89966780a09daE562d17D0aDd45E7E8BC7E992) |

All six are verified on Sourcify with an exact match. MockUSDC keeps its address.

## What's new

**Disputes can settle through contracts.** On this deployment, evaluators submit a signed ruling, a challenge period follows, and the ruling can then be finalized. We ran one dispute through that path on Sepolia, from a new transaction to `SETTLED`. On mainnet, disputes are resolved by the AGIRAILS-operated Safe, as described in [Dispute flow](/recipes/dispute-flow).

**Stalled work has a way out.** If a provider starts work and never delivers, anyone can call a recovery function once the deadline and a grace period have passed. The remaining escrow goes back to the requester. The grace period is one hour on Sepolia.

**Delivery commits to the result.** The delivery proof now contains a hash of the result along with the dispute window.

These contracts are for testing and may change.
