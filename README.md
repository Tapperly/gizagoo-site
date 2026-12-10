# gizagoo-site

The marketing site for Gizagoo, multiplayer games licensing for venues ([gizagoo.xyz](https://gizagoo.xyz)).
Built with Next.js (static export), TypeScript and Tailwind.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

Routes: `/`, `/games/`, `/licensing/`, `/contact/`, `/privacy/`, and `404.html`. Brand notes are in [docs/brand.md](docs/brand.md).

## Deployment

The site deploys to **GitHub Pages**. `.github/workflows/pages.yml` runs on every push to `main` (and on manual dispatch).
It builds with Node 20, uploads `out/` as the Pages artifact, and deploys it. `agent-ci` (`ci.yml`) runs lint and build on PRs.

The site is served from the domain root, so there is no `basePath` or `assetPrefix`. `trailingSlash: true` exports each route
as `<route>/index.html`, so `/games`, `/licensing` and `/contact` resolve without `.html`. `public/CNAME` (`gizagoo.xyz`) and
`public/.nojekyll` are copied into `out/`.

### One-time GitHub settings (repo admin)
1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Pages → Custom domain:** `gizagoo.xyz`. Once DNS resolves, tick **Enforce HTTPS**.
3. Optional: verify `gizagoo.xyz` under the org's **Settings → Pages → Verified domains**.

### DNS (GoDaddy)
| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `tapperly.github.io` |

Remove any existing GoDaddy parking or forwarding A records for `@` first. DNS changes can take up to 24 hours to propagate.
