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

## What's included

- **AGENTS.md**: Effect's official instructions, which point at the guide and source shipped with the installed `effect` version, plus the Vite+ instructions, which refresh on each `vp install`.
- **The strictest lint**: every `@effect/tsgo` rule set (strict, effect-native, style, correctness and antipattern), which bans globals like `console`, `Date`, `fetch` and `process.env` in favor of Effect services.
- **A pre-commit hook**: runs `vp check --fix` on staged files.
- **The Effect language service** in the type checker, through a patched tsrs.

## Unstable APIs

`unstable-api-usage` is off, so `http`, `sql`, `cli` and `FileSystem` are allowed.

`experimental-api-usage` stays on. Turn it off in `vite.config.ts` to use Effect UI, the MCP client, GraphQL or Protobuf.

## Stack

Effect 4, Vite+ (Oxlint, Oxfmt, Vitest, tsdown), tsrs and pnpm.
