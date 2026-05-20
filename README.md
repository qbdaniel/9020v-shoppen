# 9020v-shoppen

Local Quickbutik workspace for template development (shop **Daniel.ForThePeople** / `9020V`, template `lejon-46`).

## Setup

1. Install the [Quickbutik CLI](https://quickbutik.com) (`qb`).
2. `qb login`
3. Copy shop credentials locally (not in git): create `daniel-forthepeople/shop.json` from your Quickbutik workspace export or `qb workspace add`.
4. `qb workspace dev` — live preview and auto-push on save.

## What's tracked

- Mustache templates (`_files/`), CSS source (`_css/`), settings, assets, and compiled `css/` from sync.
- `qb.config.json` — workspace shop mapping (no secrets).

## What's ignored

- `shop.json` — API tokens and shop-specific config
- `.qb/` — local sync state

See [AGENTS.md](./AGENTS.md) for CLI commands and conventions.
