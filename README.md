# NYMO Medical Cannabis website

Marketing site for `cannabis.nymoclinic.co.uk`, built on the shared NYMO design system
(see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
core/            shared component library, premium layer, behaviour and icons
sites/cannabis/  theme, content, product screens and the page builder
```

## Build and preview

No dependencies: Node 18+ only.

```
npm run build      # writes sites/cannabis/dist/
npm run preview    # serves it at http://localhost:8731 (needs Python)
```

## Deploying on Vercel

`vercel.json` sets everything: build command `node sites/cannabis/build.mjs`, output directory
`sites/cannabis/dist`, no install step. Import the repository in Vercel and keep the defaults.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` so the staging site is not indexed;
the real domain is unaffected.
