import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  srcDir: 'docs',
  vite: {
    publicDir: fileURLToPath(new URL('../docs/public', import.meta.url))
  },
  ignoreDeadLinks: [
    /^\/files\/.*\.(uf2|zip)$/
  ],
  title: 'Switch 2 Guide',
  description: 'The complete guide to installing homebrew on your Nintendo Switch 2.',
  themeConfig: {
    branchSidebarAfter: 'Guide',
    nav: [
      { text: 'FAQ', link: '/faq/' },
      { text: 'GitHub', link: 'https://github.com/cfw-guide/switch2.cfw.guide/' }
    ],
    sidebar: {
      '/': [
        {
          text: 'Guide',
          items: [
            { text: 'Get Started', link: '/get-started/' },
            { text: 'Disconnecting from Internet', link: '/disconnecting-from-internet/' },
            { text: 'Checking Firmware Version', link: '/checking-firmware-version/' },
            { text: 'Updating to 23.0.1', link: '/updating-to-23.0.1/' },
            { text: 'Choosing Your Entrypoint', link: '/choosing-your-entrypoint/' },
          ]
        },
        {
          text: 'Support',
          items: [
            { text: 'FAQ', link: '/faq/' },
            { text: 'Restoring with Recovery Mode', link: '/restoring-with-recovery-mode/' }
          ]
        }
      ]
    }
  }
})
