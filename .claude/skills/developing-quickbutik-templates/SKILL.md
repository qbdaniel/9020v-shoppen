---
name: developing-quickbutik-templates
description: Develops and modifies Quickbutik e-commerce shop templates locally. Use when working with Mustache template files, theme CSS, settings, startpage elements, or the qb workspace CLI in a Quickbutik template project.
---

# Quickbutik Template Development

Act as a senior designer and frontend developer with e-commerce experience.
Stack: TailwindCSS, AlpineJS, custom Mustache syntax (server-rendered).

## File Structure

```
{shop}/storefronts/default/templates/{template_name}/
  _files/              # Mustache templates (.mustache)
    partials/          # Partials (referenced via {{>partial_name}})
  _css/                # CSS source (.css.mustache) — takes precedence over css/
  js/                  # JavaScript files
  css/                 # Compiled CSS (never edit directly when _css/ exists)
  assets/              # Static assets
  settings.json        # Setting values
  settings_list.json   # Setting schema definitions
```

**Key files:** `_files/template.mustache` (main template), `_css/theme.css.mustache` (main CSS)

## CLI Commands

### Development loop

- `qb workspace dev` — Start dev server with live preview and hot reload
- `qb workspace templates watch` — Watch and auto-push without preview server
- `qb workspace templates check` — Validate Mustache syntax without pushing
- `qb workspace templates check --file _files/header.mustache` — Check a single file
- `qb workspace templates check --folder _files/partials` — Check a folder

### Syncing files

- `qb workspace templates push` — Push all local changes to remote
- `qb workspace templates pull` — Pull all remote changes to local
- `qb workspace templates push --changed` — Push only modified files since last sync
- `qb workspace templates pull --changed` — Pull only modified files since last sync
- `qb workspace templates push --file _files/header.mustache` — Push a single file
- `qb workspace templates status` — Show what's changed locally vs remotely

### Safety

- `qb workspace templates check` — Always run before pushing to catch syntax errors
- `qb workspace templates check --file <path>` — Validate a specific file after editing
- `qb workspace templates restore create "before header rework"` — Create a restore point before risky changes
- `qb workspace templates restore list` — List available restore points
- `qb workspace templates restore` — Roll back to a previous restore point
- `qb workspace templates export` — Export template as portable .qbt.tar.gz backup

### Template management

- `qb workspace templates list` — List all templates
- `qb workspace templates add` — Add a template (interactive picker)
- `qb workspace templates use <id>` — Switch active template
- `qb workspace templates import <file>` — Import a .qbt.tar.gz template
- `qb workspace templates link --template-id <id> --source <path>` — Work from a custom directory

All commands accept `--json` for machine-readable output and `--shop <name>` for multi-shop workspaces.

## Recommended Workflow

**Before starting:** run `pgrep -f "qb workspace dev" || pgrep -f "qb workspace templates watch"` to check if a file-watching process is active. If it exits 0 (match found), file saves are auto-pushed — skip manual push steps.

Before making template changes:
1. `qb workspace templates status` — check for remote changes
2. `qb workspace templates pull --changed` — get latest if needed
3. `qb workspace templates restore create "before <description>"` — create a safety point

After making changes (only if dev/watch is NOT already running):
1. `qb workspace templates check` — validate syntax
2. `qb workspace templates push --changed` — push only what changed

## Dev Server

File changes are watched, auto-pushed to the API, rendered server-side, and broadcast via WebSocket to the preview. Hidden files and `node_modules` are ignored. Changes are debounced. Deletion sync is NOT supported.

## Mustache Rules

- `_files/` and `_css/` files use Mustache syntax, rendered server-side
- `{{>partial_name}}` maps to `_files/partials/partial_name.mustache`
- Every `{{#tag}}` MUST have a matching `{{/tag}}`
- Use `{{#var_if}}` for conditionals — no complex nested logic
- Use `{{#var_set}}` and `{{#var_get}}` for variables
- Do NOT introduce tags not already present in the codebase
- Do NOT mix AlpineJS syntax directly in Mustache conditionals
- ALWAYS validate syntax before saving — compare with working templates (e.g. `start_banners.mustache`)

### Template Structure

- Startpage element sections: start with `{{#is_elementtype}}`, end with `{{/is_elementtype}}`
- Use `{{number}}` for unique CSS class scoping
- Include `data-qb-element` and `data-qb-setting` attributes

## Settings System

`settings_list.json` defines schema. `settings.json` holds values. Order matters:

**Creating new settings/startpage elements:**
1. Define in `settings_list.json` first (under `home_elements` for startpage elements)
2. Set value in `settings.json`
3. Reference in templates via Mustache syntax

**Modifying existing settings:**
1. Check `settings_list.json` for available options and types
2. Only use settings already defined there
3. Follow exact structure and types

## Animation Implementation

Implement in this order:
1. Base styles in `_css/theme.css.mustache`
2. Alpine.js initialization in `_files/template.mustache`
3. Animation classes in section partials

Use only performant properties (transform, opacity). Handle `prefers-reduced-motion`. Test across viewports.
