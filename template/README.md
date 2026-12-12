# effect-app

An [Effect](https://effect.website) project on Vite+, with the Effect language service (`@effect/tsgo`) and the Effect Oxlint rules.

## Development

```bash
vp install   # also runs prepare, which patches oxlint and tsrs with the Effect rules
vp check     # format, lint (Effect rules included) and type check
vp test
vp pack
```

## Versions

`@effect/tsgo` patches only the tsrs and Oxlint versions it supports, so versions are pinned exactly. Upgrade `@effect/tsgo`, `tsrs` and `vite-plus` together, and keep `tsrs` at a version listed in the [@effect/tsgo README](https://github.com/Effect-TS/tsgo#supported-package-versions). `pnpm-workspace.yaml` overrides the `tsrs` that `vite-plus` bundles to the same version, so every copy can be patched.
