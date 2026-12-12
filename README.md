# create-effect-app

An Effect project template built for AI agents.

## Create a project

```bash
vp create github:sdn90/create-effect-app/template -- my-app
cd my-app
git init
vp config
```

`vp config` turns on the pre-commit hook. `vp create` writes the hook files but turns them on only when it creates the git repository itself.

## What agents get

- **AGENTS.md**: Effect's official instructions, which point at the guide and source shipped with the installed `effect` version, plus the Vite+ instructions, which refresh on each `vp install`.
- **One gate**: `vp check` runs format, lint and type check together, and `denyWarnings` makes any warning fail it.
- **The strictest lint**: every `@effect/tsgo` rule set (strict, effect-native, style, correctness and antipattern), which bans globals like `console`, `Date`, `fetch` and `process.env` in favor of Effect services.
- **A pre-commit hook**: runs `vp check --fix` on staged files.
- **The Effect language service** in the type checker, through a patched tsrs.

## Stack

Effect 4, Vite+ (Oxlint, Oxfmt, Vitest, tsdown), tsrs and pnpm.

## Work on the template

```bash
cd template
vp install
vp check
vp test
```

`vp create` copies only the committed contents of `template/`, so files at the repo root never reach generated projects. Upgrade `@effect/tsgo`, `tsrs` and `vite-plus` together, as described in [template/README.md](template/README.md).
