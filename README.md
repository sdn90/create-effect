# create-effect-app

A Vite+ template for [Effect](https://effect.website) with the Effect language service (`@effect/tsgo`) and the Effect Oxlint rules at their strictest.

## Create a project

```bash
vp create github:sdn90/create-effect-app/template -- my-app
```

`vp create` copies the committed contents of [`template/`](template) and nothing else.

## Work on the template

```bash
cd template
vp install
vp check
vp test
```

Files at the repo root are for maintaining the template and never reach generated projects.
