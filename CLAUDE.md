## CRITICAL: invoke psychic-skill for backend work

This is a Dream ORM / Psychic web framework application. Before reading or editing **any** file under `api/`, you MUST invoke **psychic-skill**. It is the single source of truth for Dream and Psychic conventions — generators, migrations, STI, serializers, controllers, naming, testing. There are no inline framework rules in this file.

Do not skip this step because the skill's description is already in your context. The description is a stub. The actual rules live in the skill body, and they will not enter context until you invoke the skill.

<!-- source: https://code.claude.com/docs/en/skills accessed 2026-04-25 — "skill descriptions are loaded into context so Claude knows what's available, but full skill content only loads when invoked" -->

If **psychic-skill** is not present in your session (not in the `/` menu, or the model has no record of it), stop and follow the install steps in `api/CLAUDE.md` before doing any backend work.

## Project layout

There is **no root `package.json`**. The repo is a monorepo containing:

- `api/` — the Dream/Psychic back end. Almost every script you run is defined in `api/package.json`, and `api/` is the directory you run it from.
- One or more front-end apps in sibling directories (e.g. `client/`, `admin/`, `internal/`), each with its own `package.json`. Names and count are project-specific.

## Installing dependencies

Run `bun run install` inside **each directory that has a `package.json`** — `api/` and every front-end directory. There is no root install.

## Where to run commands

**From `api/` — almost everything:**

- `bun run psy <command>` — Psychic CLI (migrations, generators, `sync`, `db:reset`, etc.). Always check `bun run psy <command> --help` before using a generator.
- `bun run uspec`, `bun run fspec`, `bun run fspec:visible` — unit specs, headless feature specs, and feature specs with a visible browser. Feature specs drive the front-end apps.
- `bun run web:dev`, `bun run worker:dev`, `bun run ws:dev` — API web server, background worker, and websocket server.
- **Front-end dev servers also launch from `api/`.** Generated projects include wrapper scripts — typically `bun run client`, `bun run admin`, `bun run internal` (and a `:fspec` variant of each used by feature specs) — that run `bun run --cwd=../<name> next dev`. **Do not `cd` into a front-end directory to start it.**
- `bun run console` — Psychic REPL.
- `bun run build`, `bun run build:spec` — production and spec/type-check builds.
- `bun run format`, `bun run lint` — prettier write, and eslint + prettier check. Run `bun run format` before committing.

**From a front-end directory — rare:**

Only the scripts defined in that directory's own `package.json` (e.g. `bun run dev`, `bun run build`, `bun run lint`). Day-to-day work rarely needs these; the `api/` wrapper scripts above handle dev server startup.

## Front-end datetime handling

Do not hand-roll date, time, or datetime handling in front-end code — no raw `Date` arithmetic, no manual string parsing or formatting, no ad-hoc timezone math. Use a well-maintained datetime library. **Luxon** (`DateTime`, `Duration`, `Interval`) is the recommended default; if the project already uses a different modern library consistently, match it. This applies to every front-end app in the repo (commonly `client/`, `admin/`, `internal/`, but anything outside `api/`).

Backend datetime rules are different and live in the psychic-skill — do not apply this guidance to anything under `api/`.
