# @sitedock/brand

The Meowpany look for SiteDock's three frontends (portal, developer console, admin): the same
colours, type, motion, footer and logos as meowpany-web.

- `kit/` is a copy of `meowpany-web/brand`. Do not edit it here: change the kit in meowpany-web and
  copy it again with `node <meowpany-web>/brand/sync.mjs packages/brand/kit`. `kit/VERSION` says
  which commit it came from.
- `src/` holds the React pieces: `MeowpanyFooter` and the `MeowpanyMark` / `MeowpanyWordmark` logos.
  Regenerate `src/logos.ts` after a sync if the logos changed.

Each app loads `@sitedock/brand/kit/meowpany.css` in `app/layout.tsx` before its own
`globals.css`, renders `<SiteFooter />` there, and lists the package in `transpilePackages`.
