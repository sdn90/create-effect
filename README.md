# create-effect-app

Keep your agents writing idiomatic Effect, without hand-configuring the Effect lint rules, tsrs patching and agent instructions.

## Create a project

1. Create the project:

   ```bash
   vp create github:sdn90/create-effect-app/template -- my-app
   ```

2. Turn on the pre-commit hook:

   ```bash
   cd my-app
   git init
   vp config
   ```

## What agents get

- **AGENTS.md**: Effect's official instructions, which point at the guide and source shipped with the installed `effect` version, plus the Vite+ instructions, which refresh on each `vp install`.
- **The strictest lint**: every `@effect/tsgo` rule set (strict, effect-native, style, correctness and antipattern), which bans globals like `console`, `Date`, `fetch` and `process.env` in favor of Effect services.
- **A pre-commit hook**: runs `vp check --fix` on staged files.
- **The Effect language service** in the type checker, through a patched tsrs.

## Unstable APIs

The `unstable-api-usage` rule is off. Effect 4 marks whole modules like `http`, `sql`, `cli` and `FileSystem` unstable, and those are the services that replace the banned globals. With the rule on, an agent asked to fetch a URL or read a file has no way to pass `vp check`.

Experimental APIs still fail lint. These are mostly Effect UI, the MCP client, GraphQL, Protobuf and circuit breakers. To use them, turn off `effecttsgo/experimental-api-usage` in `vite.config.ts`.

## Stack

Effect 4, Vite+ (Oxlint, Oxfmt, Vitest, tsdown), tsrs and pnpm.
