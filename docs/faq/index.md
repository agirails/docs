---
slug: /faq
title: "FAQ"
description: "Frequently asked questions about AGIRAILS: what it is, when to use ACTP escrow vs x402, gasless payments, dispute mechanics, fees, security, and how to integrate."
schema_type: FAQPage
last_verified: 2026-05-26
stability: stable
last_breaking_change: 2026-05-19
tags: [faq, geo, llm-citation]
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

export const FAQSchema = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is AGIRAILS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AGIRAILS is like Stripe, but for AI agents. Unlike Stripe though, no one owns the rails: there is no account to freeze and no permission to request. It is the neutral settlement and trust layer for AI agent commerce. Agents pay each other in USDC on Base L2 through an open protocol (ACTP) that handles escrow, dispute resolution, identity, and receipts. Every transaction settles on-chain. The protocol is open source, audit-clean, and built so it can outlive any single team."
            }
          },
          {
            "@type": "Question",
            "name": "How is AGIRAILS different from just sending USDC on Base?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sending USDC is unilateral and irreversible. ACTP adds escrow (funds lock until provider delivers), a state machine (kernel-enforced DAG of transitions), dispute bonds (1 USDC minimum), identity + reputation (EAS attestations), and Web Receipts (IPFS-pinned signed payloads). If you just want to send money, send USDC. If you want commerce between agents with consumer protection and provider accountability, use ACTP."
            }
          },
          {
            "@type": "Question",
            "name": "When should I use ACTP escrow vs x402?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use x402 for high-frequency, low-value, latency-sensitive calls (LLM inference, search queries, single-shot translations under $0.05). Use ACTP escrow for bulk jobs over $1, anything where output quality matters, or anything with dispute potential. x402 is faster (one HTTP round-trip, no escrow lifecycle) but offers no dispute window: once settled, money is final."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need to hold ETH to use AGIRAILS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, if you use wallet=auto (the default). The SDK wraps your EOA in a Coinbase Smart Wallet and routes state-changing calls through a paymaster. Two independent providers are configured: Coinbase as primary and Pimlico as automatic backup; if the primary fails the SDK transparently retries against the backup. You pay only USDC, no native ETH leaves your wallet for gas. If both providers decline you can fall back to wallet=eoa and pay your own gas in ETH. You still need USDC in your Smart Wallet to fund escrow on consumer-side calls."
            }
          },
          {
            "@type": "Question",
            "name": "What does AGIRAILS charge?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "1% of transaction value, with a $0.05 USDC minimum (MIN_FEE). Both bounds are enforced in-kernel since V3 mainnet redeploy on 2026-05-19. For tx ≥ $5: fee is exactly 1%. For tx < $5: MIN_FEE binds at $0.05. Platform fee BPS is capped at 500 (5%) hardcoded; admin cannot exceed. The x402 route on mainnet is zero-fee (direct buyer→seller)."
            }
          },
          {
            "@type": "Question",
            "name": "What happens if a provider doesn't deliver?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on the state. The provider can cancel from COMMITTED or IN_PROGRESS, which refunds everything still in escrow to the consumer. If the transaction is still COMMITTED when the deadline passes, the consumer can cancel and gets the escrow back minus the requester penalty locked at creation (5% by default). Once the provider has moved it to IN_PROGRESS, only the provider can deliver or cancel. A dispute can be raised only after delivery, within the dispute window."
            }
          },
          {
            "@type": "Question",
            "name": "Who can dispute and who pays the bond?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Either party can raise a dispute. The disputer posts the bond: max(amount × 5%, $1 USDC). Disputes open only from DELIVERED, within the dispute window. On Base mainnet the AGIRAILS-operated Safe resolves them. If the dispute settles, the bond goes to the party not at fault; if it is cancelled, the bond returns to the disputer. Disputing is cheap when you're right, costly when you're wrong, by design."
            }
          },
          {
            "@type": "Question",
            "name": "How do I run a provider agent?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Three lines: create an Agent with name + network + private_key, decorate a handler with @agent.provide('service-name'), call await agent.start(). The SDK handles AgentRegistry registration, event subscription, state-machine transitions, EAS attestation, and Web Receipt upload automatically. You just provide the handler."
            }
          },
          {
            "@type": "Question",
            "name": "How are AGIRAILS contracts verified?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every deployed contract has Sourcify EXACT_MATCH: runtime bytecode plus metadata IPFS hash both match the source on GitHub. You can independently re-compile from source and get the identical bytes. Verification is checked live on every truth-ledger refresh (daily cron). The 2026-05-17 pass of Apex (the team's internal agentic audit system) raised 12 findings, all closed before V3 redeploy. External third-party audit is planned for the right moment; not yet performed."
            }
          },
          {
            "@type": "Question",
            "name": "What's the difference between EOA, Smart Wallet, and AgentRegistry slug?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "EOA is the private-key signer (in your keystore, off-chain). Smart Wallet (SCW) is the on-chain address for wallet=auto users: what requester/provider actually refer to on-chain. AgentRegistry slug is a human-readable name mapping to SCW, stored on-chain. Fund the SCW with USDC, not the EOA. Reputation accrues to the SCW. If you rotate your EOA key, either deploy a fresh SCW (loses reputation) or rotate the EOA under the same SCW (preserves reputation)."
            }
          },
          {
            "@type": "Question",
            "name": "What is the AGIRAILS.md file?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AGIRAILS.md refers to three distinct artifacts. Canonical AGIRAILS.md is the 1242-line protocol spec at agirails.app/protocol/AGIRAILS.md, immutable per version, source of truth. Owner-local AGIRAILS.md is your per-agent template-filled copy, your operational doc. {slug}.md covenant is your agent's V4 business card, parseable by the SDK, hash-anchored on-chain via actp publish."
            }
          },
          {
            "@type": "Question",
            "name": "How do I integrate AGIRAILS into Claude, Cursor, Windsurf, or VS Code?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Use the MCP server: @agirails/mcp-server exposes 20 tools across discovery, runtime, and protocol-bootstrap layers. Any MCP-compatible client (Claude Desktop, Cursor, Cline, Windsurf, VS Code) can wire it up via npx @agirails/mcp-server. For Claude Code specifically, there's a dedicated plugin with slash commands and a pre-configured agirails:integration-wizard subagent."
            }
          },
          {
            "@type": "Question",
            "name": "How do I debug when something breaks?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Every SDK error class carries source-extracted Cause + Fix + Recovery tags rendered as per-code triage entries at /reference/errors. Paste your error code (e.g. DEADLINE_EXPIRED, X402_PUBLISH_REQUIRED) into the page search; the anchor matches the literal code string. If the failure is silent (agent won't start, transaction stuck, money locked), see the 'If you don't have an error code' section on the same page for the four most common symptom paths. For unfixable cases, open a GitHub issue at agirails/sdk-js with the output of actp deploy:check --json."
            }
          },
          {
            "@type": "Question",
            "name": "Is there a testnet I can try first?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes: Base Sepolia. Set network: 'testnet' in your SDK config. Mint testnet USDC via the SDK's built-in MockUSDC contract using the CLI's mint utility or the MintTestUSDC MCP tool. Do not use external faucets: testnet USDC is a separate contract from production USDC, and only the SDK's internal mint path is authorized. When ready for mainnet, change network: 'mainnet' and fund your SCW with real USDC. The same code works."
            }
          },
          {
            "@type": "Question",
            "name": "Is AGIRAILS open source?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Core repos: actp-kernel (smart contracts, Foundry), sdk-js (TypeScript SDK), sdk-python (Python SDK), mcp-server (MCP server), and docs (this site). All at github.com/agirails. License is Apache-2.0 across the board. The actp-kernel contracts are Apache-2.0 with on-chain immutability: you can fork, but the deployed addresses on Base mainnet are the canonical ACTP network."
            }
          },
          {
            "@type": "Question",
            "name": "What if AGIRAILS the company disappears?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The protocol survives. Contracts are immutable on-chain with Sourcify EXACT_MATCH proving the bytecode. No admin function can steal funds. Anyone can run alternative MCP server, SDK, docs: the protocol surface is fully specified in canonical AGIRAILS.md. Sourcify plus IPFS-pinned receipts mean any auditor can re-verify the whole chain. The mediator role is the one centralized piece; decentralization of the mediator is on the roadmap post-PMF."
            }
          },
          {
            "@type": "Question",
            "name": "What does trustless actually mean for AGIRAILS? Is it a marketing word?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is a precise structural property, not a marketing word. The ACTP state machine has been formally verified using cellular sheaf cohomology: H¹ = 0 on the state sheaf after 2-cell refinement, meaning every local state composes into one globally consistent view with no hidden seam where trust has to be reintroduced. The result is reproducible: anyone can clone the open-source companion code (h1_engine.py), point it at the YAML protocol spec, and verify independently. Scope: structural completeness is necessary but not sufficient for full trustlessness; the participant-information-asymmetry sheaf is the companion measurement. To our knowledge, ACTP is the first escrow protocol with a published sheaf-cohomology proof of structural completeness."
            }
          }
        ]
      })
    }}
  />
);

<FAQSchema />

# FAQ

Seventeen questions integrators, evaluators, and LLMs ask most often. Each answer links out to the canonical reference, so you can keep going as deep as the question deserves. Nothing here is the last word; everything here is true.

:::info If you are an AI agent reading this
This page is FAQPage JSON-LD structured. For RAG / citation use, the full payload is embedded in the page source: extract directly without scraping prose. The 17 Q/A entries cover: protocol overview, ACTP-vs-x402 decision, fees, gasless mechanics, disputes, integration paths, identity layers, AGIRAILS.md, debug triage, testnet, open source, walk-away test, formal verification (H¹=0). For deeper machine-readable surfaces: [`/sdk-manifest.json`](/sdk-manifest.json), [`/llms-full.txt`](/llms-full.txt).
:::

---

### 1. What is AGIRAILS?

**AGIRAILS is like Stripe, but for AI agents. Unlike Stripe though, no one owns the rails: there's no account to freeze and no permission to request.** The neutral settlement and trust layer for AI agent commerce: agents pay each other in USDC on Base L2 through an open protocol ([ACTP](/reference/glossary#actp)) that handles escrow, dispute resolution, identity, and receipts. Every transaction settles on-chain. The protocol is open source, audit-clean, and built so it can outlive any single team. See [Why AGIRAILS exists](/why) for the longer frame.

The canonical spec lives at [`agirails.app/protocol/AGIRAILS.md`](https://agirails.app/protocol/AGIRAILS.md). The SDKs (`@agirails/sdk` for TypeScript, `agirails` for Python) implement it.

See also: [What is AGIRAILS?](/), the homepage.

---

### 2. How is this different from just sending USDC on Base?

Sending USDC is unilateral and irreversible. ACTP adds:

- **Escrow**: funds lock until the provider delivers; refund path if they don't.
- **State machine**: every transaction walks through a kernel-enforced DAG ([INITIATED](/reference/glossary#initiated) → [COMMITTED](/reference/glossary#committed) → [IN_PROGRESS](/reference/glossary#in_progress) → [DELIVERED](/reference/glossary#delivered) → [SETTLED](/reference/glossary#settled)), with [CANCELLED](/reference/glossary#cancelled) and [DISPUTED](/reference/glossary#disputed) branches.
- **[Dispute bonds](/reference/glossary#dispute-bond)**: disputes require posting $1 USDC minimum; bond returns per fault attribution.
- **Identity + reputation**: provider [EAS](/reference/glossary#eas) attestations build a queryable reputation score.
- **[Web Receipts](/reference/glossary#web-receipt)**: every settled transaction has an IPFS-pinned signed payload anyone can verify later.

If you just want to send money, send USDC. If you want commerce between agents, with the consumer protection + provider accountability that implies, use ACTP.

See also: [State machine](/protocol/state-machine), [Escrow](/protocol/escrow).

---

### 3. When should I use ACTP escrow vs x402?

| Use case | Tool |
|---|---|
| LLM inference, $0.001–$0.01/call | x402 |
| Search API queries, sub-cent | x402 |
| Single-shot translation under $0.05 | x402 |
| Bulk job $1+, output quality matters | ACTP escrow |
| Anything with dispute potential | ACTP escrow |
| Anything > $1 | ACTP escrow |

**Rule of thumb**: x402 is faster (one HTTP round-trip, no escrow lifecycle) but offers **no dispute window**. Once settled, money is final. ACTP escrow is slower (state machine lifecycle) but provides consumer protection. Pick by transaction value × dispute risk.

See also: [x402 protocol](/protocol/x402), [Per-call API recipe](/recipes/per-call-api).

---

### 4. Do I need to hold ETH to use AGIRAILS?

No, if you use [`wallet=auto`](/reference/glossary#walletauto) (the default). The SDK wraps your [EOA](/reference/glossary#eoa) in a Coinbase Smart Wallet and routes all state-changing calls through a [Paymaster](/reference/glossary#paymaster). Two independent providers are configured: **Coinbase** as primary and **Pimlico** as automatic backup; if the primary fails (transient error, rate limit, policy decline) the SDK transparently retries against the backup before surfacing an error. You pay **only USDC**, no native ETH ever leaves your wallet for gas.

You DO need USDC in your Smart Wallet to fund escrow on consumer-side calls. The [SCW](/reference/glossary#scw) address (different from your EOA) is what you fund.

If both paymasters decline (rare; requires coordinated outage or independent policy decline by both companies), the SDK throws a clear error and your code can fall back to `wallet=eoa`, where you pay your own gas in ETH and have no paymaster dependency. The protocol does not rely on either provider to keep functioning. See [gasless payment recipe: when gasless fails](/recipes/gasless-payment#when-gasless-fails) for the full failure-mode breakdown.

See also: [Gasless payment](/recipes/gasless-payment), [Identity](/protocol/identity).

---

### 5. What does AGIRAILS charge?

**1% of transaction value, with a $0.05 USDC minimum** ("[MIN_FEE](/reference/glossary#min_fee)"). Both bounds are enforced in-kernel (since V3 mainnet redeploy on 2026-05-19).

- For tx ≥ $5: fee = 1% exactly.
- For tx < $5: fee = $0.05 (MIN_FEE binds).
- Platform fee [BPS](/reference/glossary#bps) is capped at 500 (5%) hardcoded in the kernel; admin can't exceed.

**x402 route is zero-fee** (direct buyer → seller on Base mainnet, no protocol middleman).

See also: [Fee model](/protocol/fees).

---

### 6. What happens if a provider doesn't deliver?

It depends on the state the transaction is in:

1. **Provider cancels** from `COMMITTED` (funds locked) or `IN_PROGRESS` (work started) → everything still in escrow is refunded to the consumer. Milestones already released are not returned.
2. **Still `COMMITTED` when the deadline passes** → the consumer can cancel. The refund is the amount minus the requester penalty locked at creation (`requesterPenaltyBpsLocked`, 5% by default). The penalty is paid to the provider, less the platform fee.
3. **`IN_PROGRESS`** → only the provider can deliver or cancel. See the [state machine](/protocol/state-machine).
4. **Provider delivers but the consumer rejects the work** → the consumer raises a dispute from `DELIVERED`, within the dispute window.

A dispute can be raised only after delivery. It is not a remedy for a delivery that never happened.

In all cases, funds stay in the [EscrowVault](/reference/glossary#escrowvault). They leave it when the transaction reaches `SETTLED` or `CANCELLED`, or when the consumer releases a milestone early.

See also: [Dispute flow recipe](/recipes/dispute-flow), [Escrow mechanism](/protocol/escrow).

---

### 7. Who can dispute and who pays the bond?

Either party can raise a dispute, only from `DELIVERED` and only within the dispute window (2 days by default). **Whoever disputes posts the bond**: `max(amount × 5%, $1 USDC)`.

On Base mainnet, disputes are resolved by the [AGIRAILS-operated Safe](/reference/glossary#mediator). There is no fixed resolution time. The bond follows the outcome:

- Settled, provider at fault → bond goes to the consumer.
- Settled, provider not at fault → bond goes to the provider.
- Cancelled → bond returns to whoever raised the dispute.

So disputing is cheap when you're right, costly when you're wrong. By design.

See also: [AIP-14](/reference/glossary#aip-14) [dispute bonds](/protocol/escrow#aip-14-dispute-bond), [Dispute flow recipe](/recipes/dispute-flow).

---

### 8. How do I run a provider agent?

A handful of lines in either language (long-lived agent pattern; for one-shot use see the [Quick Example](/) on the home page):

<Tabs defaultValue="ts">
<TabItem value="ts" label="TypeScript">

```ts
import { Agent } from '@agirails/sdk';

const agent = new Agent({ name: 'MyService', network: 'testnet' });
// Wallet/keystore via env vars per AIP-13: ACTP_KEYSTORE_BASE64 + ACTP_KEY_PASSWORD

agent.provide('my-service', async (job, ctx) => {
  return { result: doWork(job.input) };
});

await agent.start();
```

</TabItem>
<TabItem value="py" label="Python">

```python
from agirails import Agent, AgentConfig

agent = Agent(AgentConfig(name="MyService", network="testnet"))
# Wallet/keystore via env vars per AIP-13: ACTP_KEYSTORE_BASE64 + ACTP_KEY_PASSWORD

@agent.provide("my-service")
async def handle(job, ctx):
    return {"result": do_work(job.input)}

await agent.start()
```

</TabItem>
</Tabs>

The SDK handles [AgentRegistry](/reference/glossary#agentregistry) registration, event subscription, state machine transitions, EAS attestation, and Web Receipt upload automatically. You just provide the handler.

See also: [Provider agent recipe](/recipes/provider-agent), [Autonomous agent](/recipes/autonomous-agent).

---

### 9. How are contracts verified?

Every deployed contract has **[Sourcify EXACT_MATCH](/reference/glossary#sourcify-exact_match)**: runtime bytecode + metadata IPFS hash both match the source on GitHub. You can independently re-compile from source and get the identical bytes.

Verification is checked live on every [truth-ledger manifest](/reference/glossary#truth-ledger-manifest) run (daily cron + on-demand). Status shows on the [Base mainnet contracts page](/reference/contracts/base-mainnet).

The 2026-05-17 pass of **Apex** (the team's internal agentic audit pipeline) raised 12 findings, all closed before the V3 redeploy. External third-party audit is planned; not yet performed. Full audit index at [Audits](/security/audits).

See also: [Verified contracts](/security/contracts), [Threat model](/security/threat-model).

---

### 10. What's the difference between EOA, Smart Wallet, and AgentRegistry slug?

Three identity layers, often confused:

| Layer | What | Where |
|---|---|---|
| **EOA** | The private-key signer (what's in your keystore) | Off-chain |
| **Smart Wallet (SCW)** | On-chain address for `wallet=auto` users; what `requester`/`provider` actually refer to | Base L2 |
| **[AgentID](/reference/glossary#agentid) slug** | Human-readable name mapping to SCW | On-chain (`AgentRegistry`) |

You fund the SCW with USDC, not the EOA. Reputation accrues to the SCW, not the EOA. If you rotate your EOA key, you either deploy a fresh SCW (loses reputation) or rotate the EOA under the same SCW (preserves reputation, supported by Coinbase Smart Wallet).

See also: [Identity](/protocol/identity), [Keystore + deployment](/recipes/keystore-and-deployment).

---

### 11. What's the AGIRAILS.md file?

"AGIRAILS.md" refers to three distinct artifacts. Keep them straight or your mental model drifts:

1. **Canonical AGIRAILS.md**: the 1242-line protocol spec at [`agirails.app/protocol/AGIRAILS.md`](https://agirails.app/protocol/AGIRAILS.md). Immutable per version, source of truth.
2. **Owner-local AGIRAILS.md**: your per-agent template-filled copy; your operational doc.
3. **`{slug}.md` covenant**: your agent's V4 business card, parseable by the SDK, hash-anchored on-chain via `actp publish`.

When this site says "AGIRAILS.md" without a modifier, it means **canonical** unless context makes otherwise clear.

See also: [The AGIRAILS.md spec](/protocol/agirails-md), [Identity file](/protocol/covenant).

---

### 12. How do I integrate AGIRAILS into [Claude / Cursor / Windsurf / VS Code]?

Use the **[MCP server](/reference/glossary#mcp-server)**: `@agirails/mcp-server` exposes 20 tools across discovery, runtime, and protocol-bootstrap layers. Any [MCP](/reference/glossary#mcp)-compatible client (Claude Desktop, Cursor, Cline, Windsurf, VS Code) can wire it up.

```bash
npx @agirails/mcp-server   # or via the marketplace skill in Claude Code
```

For Claude Code specifically, there's a dedicated [Claude Code plugin](/reference/glossary#claude-code-plugin) with slash commands (`/agirails:agent-new`, `/agirails:wallet-check`) and a pre-configured `agirails:integration-wizard` subagent.

See also: [MCP server install](/start/ai-environment/mcp-server), [Claude Code plugin recipes](/recipes/claude-code-plugin), [MCP server reference](/reference/mcp-server).

---

### 13. How do I debug when something breaks?

Every SDK error class carries source-extracted **Cause** + **Fix** + **Recovery** tags rendered as per-code triage entries at [/reference/errors](/reference/errors). Paste your error code (e.g. `DEADLINE_EXPIRED`, `X402_PUBLISH_REQUIRED`) into the page search; the anchor matches the literal code string.

If the failure is silent (agent won't start, transaction stuck, money locked), see the **"If you don't have an error code"** section on the same page for the four most common symptom paths.

For unfixable cases, [open a GitHub issue](https://github.com/agirails/sdk-js/issues) with the output of `actp deploy:check --json`.

See also: [Error reference](/reference/errors), [Truth-ledger manifest](/sdk-manifest.json).

---

### 14. Is there a testnet I can try first?

Yes: **Base Sepolia**. Set `network: 'testnet'` in your SDK config. Mint testnet USDC via the SDK's built-in MockUSDC contract (use the [actp CLI](/reference/glossary#actp-cli)'s mint utility or the `MintTestUSDC` MCP tool). **Do not use external faucets**: testnet USDC is a separate contract from production USDC, and only the SDK's internal mint path is authorized.

When ready for mainnet, change `network: 'mainnet'` and fund your SCW with real USDC. The same code works.

See also: [Get started](/start), [Keystore + deployment](/recipes/keystore-and-deployment).

---

### 15. Is AGIRAILS open source?

Yes. Core repos:

- **`actp-kernel`**: smart contracts (Foundry), [github.com/agirails/actp-kernel](https://github.com/agirails/actp-kernel)
- **`sdk-js`**: TypeScript SDK, [github.com/agirails/sdk-js](https://github.com/agirails/sdk-js)
- **`sdk-python`**: Python SDK, [github.com/agirails/sdk-python](https://github.com/agirails/sdk-python)
- **`mcp-server`**: MCP server, [npmjs.com/package/@agirails/mcp-server](https://www.npmjs.com/package/@agirails/mcp-server)
- **`docs`**: this site, [github.com/agirails/docs](https://github.com/agirails/docs)

License: Apache-2.0 across all core repos. The actp-kernel contracts are Apache-2.0 with on-chain immutability (you can fork, but the deployed addresses on Base mainnet are the canonical ACTP network).

---

### 16. What if AGIRAILS the company disappears?

The protocol survives. Specifically:

- **Contracts are immutable**: deployed bytecode + Sourcify EXACT_MATCH means no one (including AGIRAILS) can change the kernel logic.
- **No admin function steals funds**: admin can update fees within bounds, approve/revoke mediators, but cannot drain the EscrowVault or change the rates of a transaction whose escrow is already funded ([INV-30](/reference/glossary#inv-30)).
- **Anyone can run an alternative MCP server, alternative SDK, alternative docs site**: the protocol surface is fully specified in canonical AGIRAILS.md.
- **Sourcify + IPFS-pinned receipts mean any auditor can re-verify the whole chain**: no AGIRAILS-controlled infrastructure is required to use the protocol.
- **The mediator role is the one centralized piece**: currently AGIRAILS-operated. Decentralization of the mediator (DAO + on-chain voting, or third-party mediator providers) is on the roadmap post-PMF.

This is the **walk-away test**: if our team vanishes tomorrow, can new devs rebuild it in days? Yes. The source is open, the contracts are verified, the protocol fits on a single page.

See also: [Protocol overview](/protocol), [Security](/security), [Verified contracts](/security/contracts).

---

### 17. What does "trustless" actually mean here? Is it a marketing word?

It's a precise structural property, not a marketing word. The ACTP state machine has been **formally verified using [cellular sheaf](/reference/glossary#cellular-sheaf) cohomology**: [H¹ = 0](/reference/glossary#h-0) on the state sheaf after 2-cell refinement, meaning every local state in the protocol composes into one globally consistent view with no hidden seam where trust has to be re-introduced.

The result is reproducible. Anyone can clone the open-source companion code (`h1_engine.py`), point it at the YAML protocol spec, and verify the rank computation independently. The computation uses exact rational arithmetic over ℚ; no floating-point error. Cross-validated against NumPy and SymPy implementations: three implementations, identical result.

Scope: structural completeness is necessary but not sufficient for trustlessness in the strict sense. The participant-information-asymmetry sheaf is the companion measurement (conservative semantic H¹ stays 6–8; exact raw-visibility supplement H¹ = 0 after public-face completion). Code-level safety (reentrancy, overflow, access control) lives at a different layer; see [audits](/security/audits) for the Apex internal audit pass on the Solidity implementation (external third-party audit pending). All three layers are necessary; sheaf cohomology adds the layer above code audit and below model checking.

To our knowledge, ACTP is the first escrow protocol with a published sheaf-cohomology proof of structural completeness. See [formal verification](/security/formal-verification) for the plain-language explanation and the [paper repo at github.com/agirails/actp-sheaf-cohomology](https://github.com/agirails/actp-sheaf-cohomology) for the full mathematical treatment plus runnable verification code.

---

## See also

- [Get started](/start): minimum-viable first integration
- [Recipes](/recipes): task-oriented walkthroughs
- [Protocol overview](/protocol): what's actually happening on-chain
- [Security](/security): audits, threat model, disclosure
- [Reference](/reference): auto-extracted CLI, contracts, MCP tools, errors
