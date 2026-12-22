# Plandalf for VitePress

Add a Buy button, display a Checkout on the page or show a Deadline timer in VitePress. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

The browser loads Plandalf’s script at `https://<host>/js/plandalf-sdk.js` asynchronously once on pages with an element. Set `loadOnEveryPage` to true to load it on every page. The default is false. The SDK can request blocks.js and Checkout or timer data from Plandalf. The build makes no Plandalf requests and needs no API key.

## Install

Use VitePress 1, or the version 2 alpha (tested up to alpha.21). Remove any separate Plandalf script tag. Install version 1.0.0 from the GitHub release.

```sh
npm install https://github.com/plandalf/vitepress-plugin-plandalf/releases/latest/download/vitepress-plugin-plandalf-1.0.0.tgz
```

In .vitepress/config.mjs, include the plugin in Vite's SSR bundle so the default theme button and its styles compile together.

```js
export default {
  vite: { ssr: { noExternal: ['vitepress-plugin-plandalf'] } }
}
```

Register the components in .vitepress/theme/index.js.

```js
import DefaultTheme from 'vitepress/theme'
import install from 'vitepress-plugin-plandalf'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    install(app, {
      host: 'your-shop.plandalf.dev',
      mode: 'test',
      loadOnEveryPage: false
    })
  }
}
```

The browser adds the script after hydration. It stays loaded during client navigation.

## Use

Put each element on its own line with blank lines around it. Replace the sample slugs with your own.

```md
<BuyButton slug="course" label="Buy the course" frame="modal" timer="spring" />

<Checkout slug="course" />

<DeadlineTimer slug="spring" frame="inline" />
```

- The Buy button opens a Checkout. Set label (default Buy now), frame (modal, slideout, bottom or fullscreen), size (compact, standard, wide or fullscreen), align (left, centre or right) and timer (the Deadline timer slug to apply). Change `className` to match your theme. The default is the theme’s VPButton (medium brand). A custom className switches to a plain button.
- Inline Checkout displays the form in the page. For either Checkout use a slug or paste a full Checkout link. Only the final path segment is used. Override mode with live or test on either element.
- Deadline timer shows a countdown. Use the timer slug and choose inline, bar or banner. **Deadline timers need your shop’s own host.** Replace your-shop.plandalf.dev with the hostname from the Checkout share script. The default is admin.plandalf.dev. Use a subdomain of plandalf.dev without a scheme, path or port.

## Test and go live

The default mode is live. For test mode, add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

Set mode to test and rebuild. Check for the yellow Test mode strip before a test purchase. For launch, set mode to live, remove test overrides, rebuild and check the price as a signed-out buyer. See the [content security policy list](https://plandalf.com/docs/help/troubleshooting#csp).

## Removal and development

Remove the components, theme registration, import and noExternal entry, then run npm uninstall vitepress-plugin-plandalf. Rebuild before deploying.

Run npm install, npm test and npm run lint. [MIT licence](LICENSE).
