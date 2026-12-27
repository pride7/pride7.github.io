import type {
  LicenseConfig,
  NavBarConfig,
  ProfileConfig,
  SiteConfig,
} from './types/config'
import { LinkPreset } from './types/config'

export const siteConfig: SiteConfig = {
  title: 'pride7',
  subtitle: '分享有意思的东西',
  lang: 'zh_CN',         // 'en', 'zh_CN', 'zh_TW', 'ja', 'ko'
  themeColor: {
    hue: 250,         // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
    fixed: true,     // Hide the theme color picker for visitors
  },
  banner: {
    enable: true,
    src: 'assets/images/banner.jpg',   // Relative to the /src directory. Relative to the /public directory if it starts with '/'
    position: 'center', // Equivalent to object-position, defaults center
    credit: {
      enable: false,         // Display the credit text of the banner image
      text: '',              // Credit text to be displayed
      url: ''                // (Optional) URL link to the original artwork or artist's page
    }
  },
  toc: {
    enable: true,           // Display the table of contents on the right side of the post
    depth: 2                // Maximum heading depth to show in the table, from 1 to 3
  },
  favicon: [    // Leave this array empty to use the default favicon
    {
      src: '/favicon/favicon.svg',    // Path of the favicon, relative to the /public directory
      sizes: 'any',
    },
    {
      src: '/favicon/favicon.png',    // Fallback for browsers without SVG favicon support
      sizes: '192x192',
    },
  ],
  ogImage: '/og-image.jpg',    // Preview image when a link is shared (1200x630), relative to the /public directory
}

export const navBarConfig: NavBarConfig = {
  links: [
    LinkPreset.Home,
    { name: '作品', url: '/projects/' },
    LinkPreset.Archive,
    LinkPreset.About,
    {
      name: 'GitHub',
      icon: 'fa6-brands:github',
      url: 'https://github.com/pride7',     // Internal links should not include the base path, as it is automatically added
      external: true,                               // Show an external link icon and will open in a new tab
    },
  ],
}

export const profileConfig: ProfileConfig = {
  avatar: 'assets/images/megumi.jpg',  // Relative to the /src directory. Relative to the /public directory if it starts with '/'
  name: 'pride7',
  bio: '软件、游戏，还有有趣的小玩意',
  links: [
    // {
    //   name: 'Twitter',
    //   icon: 'fa6-brands:twitter',       // Visit https://icones.js.org/ for icon codes
    //                                     // You will need to install the corresponding icon set if it's not already included
    //                                     // `pnpm add @iconify-json/<icon-set-name>`
    //   url: 'https://twitter.com',
    // },
    // {
    //   name: 'Steam',
    //   icon: 'fa6-brands:steam',
    //   url: 'https://store.steampowered.com',
    // },
    {
      name: 'GitHub',
      icon: 'fa6-brands:github',
      url: 'https://github.com/pride7',
    },
    {
      name: 'bilibili',
      icon: 'fa6-brands:bilibili',
      url: 'https://space.bilibili.com/44717864?spm_id_from=333.1007.0.0',
    },
    {
      name: 'Email',
      icon: 'fa6-solid:envelope',
      url: 'mailto:1085855172@qq.com',
    }
  ],
}

export const licenseConfig: LicenseConfig = {
  enable: true,
  name: 'CC BY-NC-SA 4.0',
  url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
}

export const comment = {
  enable: true,
  type: "giscus", 
  giscusConfig: {
    "data-repo": "pride7/pride7.github.io",
    "data-repo-id": "R_kgDOMn9H4Q",
    "data-category": "Announcements",
    "data-category-id": "DIC_kwDOMn9H4c4CiHl8",
    "data-mapping": "title",
    "data-strict": "0",
    "data-reactions-enabled": "1",
    "data-emit-metadata": "0",
    "data-input-position": "top",
    "data-lang": "zh-CN",
    "data-loading": "lazy",
    crossorigin: "anonymous",
  },
  // giscus themes used for the site's light and dark mode
  giscusTheme: {
    light: "light",
    dark: "transparent_dark",
  },
};

