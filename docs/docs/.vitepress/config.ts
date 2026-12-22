import { defineConfig } from "vitepress";

const base = `${process.env.PAGES_BASE_PATH || ""}/docs/`;

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Ignitr",
  description: "Flutter Ignitr a mini flutter MVC framework",
  cleanUrls: true,
  srcDir: "./src",
  base,
  markdown: {
    lineNumbers: true,
    defaultHighlightLang: "dart",
  },
  // locales: {
  //   "v0.2.x": {
  //     label: "v0.2.x",
  //     link: "/v0.2.x",
  //     dir: "v0.2.x",
  //   },
  //   "v0.1.x": {
  //     label: "v0.1.x",
  //     link: "/v0.1.x",
  //     dir: "v0.1.x",
  //   },
  // },
  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/x-icon",
        href: `${base}images/favicon.png`,
      },
    ],
    [
      "script",
      {
        async: "true",
        src: "https://www.googletagmanager.com/gtag/js?id=G-HLWB1166W9",
      },
    ],
    [
      "script",
      {},
      [
        "window.dataLayer = window.dataLayer || [];",
        "function gtag(){dataLayer.push(arguments);}",
        "gtag('js', new Date());",
        "gtag('config', 'G-HLWB1166W9');",
      ].join("\n"),
    ],
  ],
  themeConfig: {
    logo: "/images/logo.png",
    search: {
      provider: "local",
    },
    outline: [2, 4],
    socialLinks: [
      { icon: "github", link: "https://github.com/ignitr-dev/ignitr_cli" },
      { icon: "instagram", link: "https://www.instagram.com/iamspydey" },
    ],
    footer: {
      message: "Released under the MIT License.",
      copyright: `Copyright © 2021 - ${new Date().getFullYear()} All rights reserved by devsbuddy.com`,
    },
    nav: [
      {
        text: "Home",
        link: process.env.PAGES_SITE_URL || "https://ignitr.devsbuddy.com",
      },
      {
        text: "Docs",
        link: "/",
      },
      {
        text: "v0.2.x",
        items: [
          {
            text: "v0.2.x",
            link: "/v0.2.x",
          },
          {
            text: "v0.1.x",
            link: "/v0.1.x",
          },
        ],
      },
    ],
    sidebar: [
      {
        text: "Introduction",
        link: "/",
      },
      {
        text: "Installation",
        link: "/v0.2.x/installation",
      },
    ],
  },
});
