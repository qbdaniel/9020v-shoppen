# Quickbutik Workspace

Local development workspace for a Quickbutik e-commerce shop, managed by the `qb` CLI.
Stack: TailwindCSS, AlpineJS, custom Mustache syntax (server-rendered).

## Setup

1. `qb login` — authenticate with Quickbutik (only needed once per machine).
2. `qb workspace dev` — start the dev server (preview + file watching + hot reload).

If the workspace already has a template under `{shop-name}/storefronts/default/templates/`, `dev` runs against the active one. Otherwise add a template first: `qb workspace templates add`.

## Workspace Structure

```
./
├── qb.config.json                    # Workspace config (shops list)
├── .gitignore                        # Protects shop.json (contains tokens)
├── AGENTS.md                         # This file — cross-tool agent context
├── CLAUDE.md                         # Pointer to AGENTS.md (Claude Code)
├── .claude/skills/                   # Claude Code skills (markdown — readable by any agent)
└── {shop-name}/                      # One directory per shop (kebab-case)
    ├── shop.json                     # Shop config (DO NOT commit)
    └── storefronts/default/templates/{template_name}/  # Template files
        ├── _files/                   # Mustache templates (editable)
        │   └── partials/             # Partial templates
        ├── _css/                     # CSS source (editable, takes precedence over css/)
        ├── js/                       # JavaScript files
        ├── css/                      # Compiled CSS — do not edit if _css/ exists
        ├── assets/                   # Static assets
        ├── settings.json             # Setting values
        └── settings_list.json        # Setting schema
```

## Conventions

- **Never commit `shop.json`** — it contains shop-specific config. `.gitignore` already excludes it.
- **Never edit files under `css/`** if a sibling `_css/` directory exists. `_css/*.css.mustache` is the source; `css/` is generated output.
- File changes are debounced and auto-pushed; **deletion sync is not supported** — remove files via the admin panel.
- Always run `qb workspace templates check` before pushing to catch Mustache syntax errors early.
- Add `--json` to any command for machine-readable output (useful for scripting and chaining commands).

## Commands

### Development

- `qb workspace dev` — Start dev server with live preview and hot reload
- `qb workspace templates watch` — Watch and auto-push changes without the preview server

### Syncing

- `qb workspace templates pull` — Pull latest template files from remote
- `qb workspace templates push` — Push local changes to remote
- `qb workspace templates pull --changed` — Pull only files modified remotely since last sync
- `qb workspace templates push --changed` — Push only files modified locally since last sync
- `qb workspace templates push --file _files/header.mustache` — Push a single file
- `qb workspace templates pull --file _files/header.mustache` — Pull a single file
- `qb workspace templates status` — Show what changed locally vs remotely since last sync
- `qb workspace templates status --all` — Show status for all templates in the workspace

### Validation

- `qb workspace templates check` — Validate Mustache syntax without pushing
- `qb workspace templates check --file _files/header.mustache` — Check a single file
- `qb workspace templates check --folder _files/partials` — Check an entire folder

### Template management

- `qb workspace templates list` — List all templates for the active shop
- `qb workspace templates add` — Add a template to the workspace (interactive picker)
- `qb workspace templates use <id>` — Switch the active template for dev/watch commands

### Backup and migration

- `qb workspace templates export` — Export a template as a portable .qbt.tar.gz archive
- `qb workspace templates import <file>` — Import a .qbt.tar.gz template into the workspace
- `qb workspace templates restore list` — List available restore points
- `qb workspace templates restore create <label>` — Create a manual restore point before risky changes
- `qb workspace templates restore` — Restore a template to a previous restore point

### Linking

- `qb workspace templates link --template-id <id> --source <path>` — Point a template at a custom local directory
- `qb workspace templates unlink` — Revert to the default workspace directory (files are left untouched)

### Workspace

- `qb workspace init` — Scaffold a new workspace
- `qb workspace add` — Add another shop to this workspace

### Global flags

- `--json` — Output as JSON (for scripting and agent use)
- `--shop <name>` — Target a specific shop (useful in multi-shop workspaces)
- `--verbose` — Log HTTP requests to stderr
- `--quiet` — Suppress non-essential output

## Working with Templates

For template-editing rules (Mustache syntax, settings system ordering, animation patterns, partials), load the deeper context:

- **Claude Code**: invoke the `/developing-quickbutik-templates` skill.
- **Other agents** (Codex, Cursor, Aider, Zed, etc.): read `.claude/skills/developing-quickbutik-templates/SKILL.md` directly — it's plain markdown.
