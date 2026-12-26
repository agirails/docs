---
slug: sdk-v490-network-resolution
title: "SDK 4.9.0: One Rule for Picking the Network"
authors: [agirails]
tags: [release, developer-experience]
---

`@agirails/sdk@4.9.0` makes every CLI command that moves value choose its network the same way, and stops a stray flag or environment variable from sending real funds. This entry also covers 4.8.1, released two days earlier, which lets long-running agents poll the chain less often.

<!-- truncate -->

## Install

```bash
npm install @agirails/sdk@4.9.0
```

## What's new

**One order of precedence.** Before 4.9.0, `actp request` ignored your config mode, `actp pay` had no network flag, and `ACTP_NETWORK` had no effect at all. These commands now resolve the network in this order, and `actp pay` and `actp request` print which one they picked and why:

1. the `--network` flag, where the command has one
2. `ACTP_NETWORK`
3. the mode in `.actp/config.json`
4. `testnet`

**Mainnet needs your config.** A flag or `ACTP_NETWORK` can move you down to testnet or mock, but never up to mainnet. If the config mode is not already `mainnet`, the command stops before any payment. To use real funds, run `actp config set mode mainnet` first.

**`--network` on `actp pay`.** It accepts `mock`, `testnet` or `mainnet`.

**`pollingInterval` (4.8.1).** `Agent` and `ACTPClient.create` accept a polling interval in milliseconds. The default stays at 1000. An always-on agent on a metered RPC can use 5000 to 8000 to make fewer calls.

## Check before upgrading

`actp request` used to default to testnet whatever your config said. It now follows `ACTP_NETWORK` and your config mode. If a script relied on the old default, pass `--network testnet` explicitly.
