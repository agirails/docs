---
slug: n8n-node-retired
title: "The n8n Node Is No Longer Maintained"
authors: [agirails]
tags: [ecosystem]
---

We have stopped maintaining `n8n-nodes-actp`. The package is marked as deprecated on npm and its repository is archived. Published versions stay available, but they will not get updates or fixes.

<!-- truncate -->

## What to use instead

- **In code:** [`@agirails/sdk`](https://www.npmjs.com/package/@agirails/sdk) for TypeScript or [`agirails`](https://pypi.org/project/agirails/) for Python.
- **In an AI client:** [`@agirails/mcp-server`](https://www.npmjs.com/package/@agirails/mcp-server), for tools that support MCP.

## Also removed from the docs

- The n8n recipe. Old links now lead to [Recipes](/recipes).
- Instructions for `X402Relay`, a contract the TypeScript SDK has not used since 3.3.0. [x402 payments](/protocol/x402) go directly from buyer to seller, with no AGIRAILS fee.
