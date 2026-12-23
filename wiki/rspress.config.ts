import { defineConfig } from "@rspress/core"

export default defineConfig({
  root: "src/pages",
  outDir: "build/mini-apps/xray-cardano-assets",
  base: "/mini-apps/xray-cardano-assets/",
  siteOrigin: "https://wiki.xraynetwork.io",
  icon: "/xray-x.svg",
  themeDir: "src/theme",
  title: "Cardano Assets",
  // The XRAY wordmark in each theme's text color (black on light, white on dark) with its orange ray; the product
  // name follows it inside the logo box (src/theme/NavTitle.tsx), so the logo and the name are one unit.
  logo: { light: "/xray-logo-light.svg", dark: "/xray-logo-dark.svg" },
  logoText: "Cardano Assets",
  description: "Explore your Cardano assets inside XRAY App.",
  // The share image is the brand's card (1200 x 630); the home-screen icon is the orange X on black.
  head: [
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:image", content: "https://wiki.xraynetwork.io/mini-apps/xray-cardano-assets/og.png" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: "https://wiki.xraynetwork.io/mini-apps/xray-cardano-assets/og.png" }],
    ["link", { rel: "apple-touch-icon", href: "/mini-apps/xray-cardano-assets/xray-icon-180.png" }],
  ],
  route: { cleanUrls: true },
  themeConfig: {
    fallbackHeadingTitle: false,
    darkMode: "dark",
    enableAppearanceAnimation: false,
    sidebar: {
      "/": [
        {
          text: "Get started",
          collapsible: true,
          collapsed: false,
          items: [
            { text: "Overview", link: "/" },
          ],
        },
      ],
    },
  }
})
