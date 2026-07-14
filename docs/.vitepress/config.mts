import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'RBPH',
  description: 'Puzzle Hunts for Rabbits',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/introduction', activeMatch: '/guide' },
      { text: 'Reference', link: '/reference/site-config', activeMatch: '/reference' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Quick Start', link: '/guide/quick-start' },
          ],
        },
        {
          text: 'Puzzle Editing',
          items: [{ text: 'Puzzle Backend', link: '/guide/puzzle-backend' }],
        },
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [{ text: 'Backend Config', link: '/reference/backend-config' }],
        },
        {
          text: 'Puzzle Backend',
          items: [
            { text: 'API Reference', link: '/reference/puzzle-backend-api' },
            { text: 'KV Storage', link: '/reference/puzzle-backend-kv' },
            { text: 'Store', link: '/reference/puzzle-backend-store' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/RabbiTown/rbph-website-backend' }],
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',

      themeConfig: {
        nav: [
          { text: '指南', link: '/zh/guide/introduction', activeMatch: '/zh/guide' },
          { text: '参考', link: '/zh/reference/backend-config', activeMatch: '/zh/reference' },
        ],
        sidebar: {
          '/zh/guide/': [
            {
              text: '开始',
              items: [
                { text: '介绍', link: '/zh/guide/introduction' },
                { text: '快速上手', link: '/zh/guide/quick-start' },
              ],
            },
            {
              text: '谜题编辑',
              items: [{ text: '谜题后端', link: '/zh/guide/puzzle-backend' }],
            },
          ],
          '/zh/reference/': [
            {
              text: '参考',
              items: [{ text: '后端配置', link: '/zh/reference/backend-config' }],
            },
            {
              text: '谜题后端',
              items: [
                { text: 'API 参考', link: '/zh/reference/puzzle-backend-api' },
                { text: 'KV 存储', link: '/zh/reference/puzzle-backend-kv' },
                { text: 'Store 存储', link: '/zh/reference/puzzle-backend-store' },
              ],
            },
          ],
        },
      },
    },
  },
});
