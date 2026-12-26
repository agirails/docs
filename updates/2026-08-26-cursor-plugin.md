---
slug: cursor-plugin
title: "AGIRAILS Plugin for Cursor"
authors: [agirails]
tags: [ecosystem, developer-experience]
---

[`agirails/cursor-plugin`](https://github.com/agirails/cursor-plugin) adds an `/agirails` skill to Cursor. It helps you integrate the SDK, choose between ACTP escrow and x402, and build requester and provider agents.

<!-- truncate -->

## Install

The plugin is not in the Cursor marketplace. Clone it into the local plugin directory and restart Cursor:

```bash
mkdir -p ~/.cursor/plugins/local
git clone https://github.com/agirails/cursor-plugin.git ~/.cursor/plugins/local/agirails
```

Then call it in Agent:

```text
/agirails Help me add an x402 payment to this API.
```

## How it works

**It reads the live spec.** The plugin carries no copy of the protocol docs. It tells the agent to fetch the canonical [`AGIRAILS.md`](https://www.agirails.app/protocol/AGIRAILS.md) at the start of each task.

**It asks before transacting.** The skill instructs the agent to show the network, recipient, amount, payment mode and expected fee, and to get your approval before any on-chain transaction. These are instructions to the model, so review what it proposes.
