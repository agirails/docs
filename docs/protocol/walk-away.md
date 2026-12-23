---
slug: /protocol/walk-away
title: "Walk-away runbook"
description: "How to keep ACTP running if the AGIRAILS team disappears tomorrow. The public-facing operational dependencies, where the source of truth lives, and how to verify everything yourself."
schema_type: TechArticle
last_verified: 2026-05-29
stability: stable
last_breaking_change: 2026-05-19
tags: [protocol, walk-away, bus-factor, operate]
sidebar_position: 12
---

# Walk-away runbook

The premise of this page is a question we ask ourselves often: **if the AGIRAILS team disappears tomorrow (hit by a bus, retired to a farm, lost interest), what survives, what breaks gracefully, and how does the protocol keep serving the people who came to depend on it?**

This is the public answer. The private operational details (signer slot ownership, deploy keys, domain transfers) stay in the team's internal docs by design. What you'll find here is everything an outsider needs to **independently verify** that ACTP keeps working without us, because a protocol that requires its makers to keep showing up isn't really a protocol. It's a service in a costume.

## The Vitalik test

Vitalik Buterin's framing: *"An ideal protocol fits onto a single page."* The corollary: if you can't explain the whole thing in a single diagram, the protocol is too complex to walk away from.

ACTP passes this test:

<img src="/img/diagrams/state-machine.svg" alt="ACTP state machine: 8 states with terminal SETTLED + CANCELLED, dispute branch from DELIVERED" style={{maxWidth: '100%', height: 'auto', margin: '1.5rem 0'}} />

Everything else (fees, dispute bonds, identity, receipts) is layered on top of those 8 states. Anyone who understands this diagram and reads the source can rebuild the protocol.

## What survives without AGIRAILS

| Asset | How it survives | What it needs |
|---|---|---|
| **`actp-kernel` contracts** on Base mainnet | Immutable on-chain; admin changes are bounded by hardcoded caps | Base L2 continues operating |
| **[EscrowVault](/reference/glossary#escrowvault)** USDC custody | Solvency invariant enforced by contract; no admin drain function | Base L2 + USDC contract |
| **[Sourcify EXACT_MATCH](/reference/glossary#sourcify-exact_match)** of all contracts | Sourcify is a public service; metadata pinned to IPFS | Sourcify + IPFS |
| **Open-source SDKs** (`@agirails/sdk`, `agirails`) | npm + PyPI + GitHub | npm/PyPI registries continue serving |
| **AGIRAILS.md canonical spec** | Forkable; can be re-hosted anywhere | Any public host (GitHub, IPFS, archive.org) |
| **[Web Receipts](/reference/glossary#web-receipt)** of past transactions | Pinned to IPFS via Filebase/Pinata | Any IPFS gateway can resolve by [CID](/reference/glossary#cid) |
| **[EAS](/reference/glossary#eas) attestations** of reputation + deliveries | Live on EAS infrastructure; chain-native | EAS contract on Base |
| **Agent registrations** in [AgentRegistry](/reference/glossary#agentregistry) | On-chain mapping survives independently | Base L2 |

## What breaks (gracefully) without AGIRAILS

| Asset | Failure mode | Recovery path |
|---|---|---|
| **[Mediator](/reference/glossary#mediator) role** | Disputes pile up unresolved | Anyone running an alternative ACTP fork can stand up a community mediator, or migrate to a decentralized mediator implementation. A fork serves new transactions only. Existing disputes need the current admin Safe, or a new admin it has transferred the role to. |
| **docs.agirails.io site** | Vercel hosting could lapse | Source is open on `github.com/agirails/docs`; anyone can rebuild + deploy a Docusaurus site to any static host |
| **agirails.app web app** | Operational UI goes dark | Direct kernel interaction still works via SDK + raw RPC. The web app is a convenience, not a dependency. |
| **[MCP server](/reference/glossary#mcp-server)** | If AGIRAILS-published version isn't updated, gets stale | Anyone can fork + publish their own (npm + open source) |
| **`actp serve` policy daemon** ([AIP-2.1](/reference/glossary#aip-21)) | Counter-offer routing breaks | Counter-offers can still be exchanged manually via [EIP-712](/reference/glossary#eip-712) signing; daemon is for convenience |
| **Filebase/Pinata pinning** for new receipts | New receipts wouldn't auto-pin | Anyone can pin via any IPFS pinning service; the protocol doesn't depend on a specific pinner |
| **Daily [truth-ledger manifest](/reference/glossary#truth-ledger-manifest) refresh** in CI | Reference pages go stale | Manual refresh via `npm run truth-ledger`; or stale data, since contract addresses don't change |

## What an inheriting team needs to do

For someone (or some DAO) inheriting ACTP and wanting to keep it running:

1. **Fork the four repos**:
   - `actp-kernel` (contracts, do NOT redeploy unless absolutely needed; existing deployments are immutable + verified)
   - `sdk-js` (TypeScript SDK)
   - `sdk-python` (Python SDK)
   - `mcp-server` (MCP integration layer)
2. **Verify the existing deployments**:
   - Sourcify EXACT_MATCH on all 8 contracts (mainnet + sepolia)
   - Foundry test suite passes on a fresh clone
   - SDK CI green
3. **Set up dispute resolution**:
   - Only the kernel admin can resolve a dispute. On mainnet that is the AGIRAILS-operated Safe; on your own deployment, it is the admin you choose. Approving a mediator address only allows it to be paid a fee
   - Without an active admin, disputes never resolve (escrow stays locked). This is the most urgent operational continuity item.
   - Options: community DAO votes per-dispute, third-party mediator service, automated heuristics
4. **Publish updates via your own npm/PyPI scope**. Don't try to take over `@agirails/*` packages; just fork and rename if necessary.
5. **Rehost the docs**. Clone `agirails/docs`, deploy to any static host, update DNS or just publish a new URL.
6. **Operate the canonical AGIRAILS.md**. Fork it, version it, keep it updated as you ship changes. The spec doesn't need to live at `agirails.app`; it just needs to live somewhere stable.

Undisputed deliveries settle without the original AGIRAILS team while the contract is not paused and its vault is approved. The mainnet admin Safe controls both, and it resolves disputes, so those depend on it.

## Verifying without us

If you don't trust the assertions here and want to verify independently:

1. **Read the spec**: [`agirails.app/protocol/AGIRAILS.md`](https://agirails.app/protocol/AGIRAILS.md) (or mirror it to IPFS via `ipfs add`).
2. **Read the contracts**: pick any address from [Base mainnet contracts](/reference/contracts/base-mainnet), open Sourcify, view the source side-by-side with the deployed bytecode.
3. **Re-compile the contracts**: `git clone github.com/agirails/actp-kernel && forge build && diff <(forge inspect ACTPKernel deployedBytecode) <on-chain bytecode>`. They match.
4. **Run the SDK against the live kernel**: `pip install agirails && python -c "from agirails import Agent; ..."` against Base Sepolia. The SDK speaks directly to the kernel; no AGIRAILS-controlled middleman.
5. **Inspect a Web Receipt**: pick any IPFS CID from a settled transaction's receipt field; fetch via any public IPFS gateway; verify the signature against the on-chain attestation hash.

None of these steps require any AGIRAILS-controlled infrastructure. The trust is in the **chain + open source code + public IPFS**, not in us.

## What this section does NOT cover

- **Internal operational details**: Safe signer ownership, deploy keystore handling, internal CI/CD, domain ownership. Those are in the AGIRAILS team's private repo. Knowing them isn't necessary for protocol continuity; they're operational shortcuts for the current team, not requirements.
- **Future roadmap**: what AGIRAILS plans to build next is documented elsewhere; this runbook is about what survives if those plans never materialize.
- **Token economics / governance**: no governance token exists. Post-PMF, if/when one is introduced, governance mechanics will be documented separately.

## See also

- [Security](/security): the trust model this runbook builds on
- [Verified contracts](/security/contracts): the immutability claim verified live
- [Protocol overview](/protocol): the single-page protocol mental model
- [Truth-ledger manifest (raw JSON)](/sdk-manifest.json): machine-readable reference of everything deployed
