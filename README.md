<p align="center">
  <img src="./.github/assets/gh.png" alt="framecn banner" />
</p>

<h1 align="center">framecn</h1>

<p align="center">
  Free, open-source video components for React. Customize them, make them yours, and install with <a href="https://ui.shadcn.com/">shadcn/ui</a>.<br/>
  Built on <a href="https://editframe.com">Editframe</a>. Want more? Explore additional components with <a href="https://framecn.dev/pricing">framecn Pro</a>, available separately.
</p>

<p align="center">
  <a href="https://github.com/shadcn-labs/framecn"><img src="https://www.shieldcn.dev/github/stars/shadcn-labs/framecn.svg?variant=secondary&size=xs&theme=zinc" alt="GitHub Stars" /></a>
  <a href="https://github.com/shadcn-labs/framecn/actions"><img src="https://www.shieldcn.dev/github/ci/shadcn-labs/framecn.svg?variant=secondary&size=xs&theme=zinc" alt="CI" /></a>
  <a href="https://discord.com/invite/N6G36KhYK4"><img src="https://www.shieldcn.dev/discord/online-members/N6G36KhYK4.svg?variant=secondary&size=xs&theme=zinc" alt="Discord Members" /></a>
  <a href="https://x.com/shadcnlabs"><img src="https://www.shieldcn.dev/x/follow/shadcnlabs.svg?variant=branded&size=xs&theme=zinc" alt="X Follow" /></a>
</p>

<p align="center">
  <a href="https://framecn.dev/docs">Get Started</a> ·
  <a href="https://framecn.dev/docs/installation">Installation</a> ·
  <a href="https://framecn.dev/components">Components</a> ·
  <a href="https://framecn.dev/pricing">Pricing</a>
</p>

## Features

- 🎬 **Editframe integration** — Build video compositions with HTML, React, and CSS
- 📹 **Cloud rendering** — Export to MP4 via Editframe's render infrastructure
- 📦 **shadcn/ui compatible** — Uses the same registry format and CLI
- 🧩 **Composable** — Build complex videos with simple, declarative components
- ⏱️ **Timeline control** — Precise timing and sequencing of video elements
- 🎬 **Multi-layer composition** — Stack videos, images, text, and effects
- 🤖 **AI-ready** — Perfect for generating videos programmatically

The sidebar shows only the active section's flat, headed list: documentation
pages on Docs routes and alphabetical component names on Components routes.
Rows use text-only hover and active states, without category rows, Pro badges,
or nested guide lines.
The desktop sidebar is 12rem wide, with an icon-only search beside the sidebar
toggle. Settings sit at the bottom left, with social links on the right. The main
footer shows the copyright year followed by a linked Shadcn Labs credit.

## Pro runtime choices

All Pro components support **Editframe** (the default), **Remotion**, and
**HyperFrames** as built-in runtime choices. Choose a runtime in the component
panel to view its source and install command. The component source is shared:
only the runtime adapter installed alongside it changes.

For example, these install the same Pro component for each runtime:

```sh
npx shadcn@latest add @framecn-pro/bar-chart
npx shadcn@latest add @framecn-pro/bar-chart-remotion
npx shadcn@latest add @framecn-pro/bar-chart-hyperframes
```

The `-remotion` and `-hyperframes` suffixes apply to every Pro component;
unsuffixed names install the Editframe version. Pro authentication and access
requirements apply to all three. Gallery and component previews intentionally
continue to use Editframe, regardless of the selected install runtime.

### Syncing Pro components locally

Pro sync requires access to the private `shadcn-labs/framecn-pro` repository's
`main` branch, including its shared component sources, all three
`registry/runtimes/` trees, and generated runtime-specific registry items.
Keep these artifacts available together when updating the upstream branch;
the runtime variants use the same shared component source, not separate bases.

Set `FRAMECN_PRO_GITHUB_TOKEN` in `.env.local`, then run
`node scripts/sync-pro.mjs` (also run automatically by development and production
build scripts). Each authenticated sync refreshes metadata for every upstream
Pro component, the preview index, shared sources, and full adapter trees in
`registry/pro/runtimes/{editframe,remotion,hyperframes}/` (including
`runtime.tsx` and `canvas.tsx`). No separate
`--catalog` step is needed for new components to appear. Shared frame helpers
reuse the public preview's context so the gallery keeps a single clock.

Everything under `registry/pro/` is gitignored and must never be committed.
Only public catalog metadata is generated in `lib/pro-catalog.ts`. Without a
token, sync writes an empty preview index and Pro cards remain locked.

## Sponsors

<!-- sponsors:start -->
<!-- Keep tier order and placed logos in sync with lib/sponsors.ts. -->
<table>
  <tbody>
    <tr>
      <td colspan="3"><strong>Diamond Sponsors</strong></td>
    </tr>
    <tr>
      <td align="center"><a href="https://framecn.dev/sponsor#plans">Your logo here</a></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td colspan="3"><strong>Gold Sponsors</strong></td>
    </tr>
    <tr>
      <td align="center"><a href="https://framecn.dev/sponsor#plans">Your logo here</a></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td colspan="3"><strong>Silver Sponsors</strong></td>
    </tr>
    <tr>
      <td align="center"><a href="https://framecn.dev/sponsor#plans">Your logo here</a></td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>
<!-- sponsors:end -->

> Found framecn useful? [Become a sponsor](https://framecn.dev/sponsor#plans) to support maintenance and get your logo here and on the site, with placement based on your tier.

## Community

The framecn community lives on [GitHub](https://github.com/shadcn-labs/framecn), where you can ask questions, share ideas, and show what you've built.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) to get the repo running locally and land a change, and use [issues](https://github.com/shadcn-labs/framecn/issues) and [discussions](https://github.com/shadcn-labs/framecn/discussions) to collaborate. By participating, you agree to the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Security

Please do not open public issues for security vulnerabilities. Follow [SECURITY.md](./SECURITY.md) and report them privately through GitHub Security Advisories.

## License

- [MIT](LICENSE) for all original code.
- Free captions in `registry/bases/editframe/components/` are adapted from [HyperFrames](https://github.com/heygen-com/hyperframes) — Apache-2.0, © 2026 HeyGen, Inc. Each file keeps an attribution header.

## Star History

<a href="https://www.star-history.com/?repos=shadcn-labs%2Fframecn&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=shadcn-labs/framecn&type=date&theme=dark&legend=top-left&sealed_token=Y57mSprjn7uT0MjlKlSNyToEuYvZHvGxID6vUI9K_VxHA5vfhAINmbTs6nc_cVFLlt0P6GwGz8OJkwYLgsVqmPh2wBoP7wr2lLtQTaRXwdnm6n5eTclAfnbNtdNBGPmtOM1d0p_Dwp9sLRUxK489V0p-zb3lALJLEqde2MhcXciEPUsY8J-VKi28VfFq" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=shadcn-labs/framecn&type=date&legend=top-left&sealed_token=Y57mSprjn7uT0MjlKlSNyToEuYvZHvGxID6vUI9K_VxHA5vfhAINmbTs6nc_cVFLlt0P6GwGz8OJkwYLgsVqmPh2wBoP7wr2lLtQTaRXwdnm6n5eTclAfnbNtdNBGPmtOM1d0p_Dwp9sLRUxK489V0p-zb3lALJLEqde2MhcXciEPUsY8J-VKi28VfFq" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=shadcn-labs/framecn&type=date&legend=top-left&sealed_token=Y57mSprjn7uT0MjlKlSNyToEuYvZHvGxID6vUI9K_VxHA5vfhAINmbTs6nc_cVFLlt0P6GwGz8OJkwYLgsVqmPh2wBoP7wr2lLtQTaRXwdnm6n5eTclAfnbNtdNBGPmtOM1d0p_Dwp9sLRUxK489V0p-zb3lALJLEqde2MhcXciEPUsY8J-VKi28VfFq" />
 </picture>
</a>
