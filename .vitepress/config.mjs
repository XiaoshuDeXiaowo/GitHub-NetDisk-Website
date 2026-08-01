import { defineConfig } from 'vitepress'

const repository = 'https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk'

const commonTheme = {
  logo: '/icon.png',
  i18nRouting: true,
  socialLinks: [{ icon: 'github', link: repository }],
  externalLinkIcon: true,
}

const zhSearchTranslations = {
  button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
  modal: {
    displayDetails: '显示详细列表',
    resetButtonTitle: '重置搜索',
    backButtonTitle: '关闭搜索',
    noResultsText: '没有找到相关结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车',
      navigateText: '切换结果',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '关闭',
      closeKeyAriaLabel: '退出',
    },
  },
}

const zhHkSearchTranslations = {
  button: { buttonText: '搜尋', buttonAriaLabel: '搜尋文件' },
  modal: {
    displayDetails: '顯示詳細清單',
    resetButtonTitle: '重設搜尋',
    backButtonTitle: '關閉搜尋',
    noResultsText: '找不到相關結果',
    footer: {
      selectText: '選擇',
      selectKeyAriaLabel: 'Enter',
      navigateText: '切換結果',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '關閉',
      closeKeyAriaLabel: '退出',
    },
  },
}

export default defineConfig({
  srcDir: 'docs',
  title: 'GitHub NetDisk',
  description: 'A Fluent desktop cloud-drive client backed by GitHub Releases.',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: { translations: zhSearchTranslations },
          'zh-hk': { translations: zhHkSearchTranslations },
        },
      },
    },
  },
  head: [
    ['meta', { name: 'theme-color', content: '#0067c0' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: '/icon.png' }],
  ],
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'GitHub NetDisk',
      description: 'A Fluent desktop cloud-drive client backed by GitHub Releases.',
      head: [['meta', { property: 'og:site_name', content: 'GitHub NetDisk' }]],
      themeConfig: {
        ...commonTheme,
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Overview', link: '/overview' },
          { text: 'Download & Install', link: '/download' },
          { text: 'Quick start', link: '/quick-start' },
          { text: 'Feedback & Support', link: '/support' },
        ],
        sidebar: [
          {
            text: 'Getting started',
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Download & Install', link: '/download' },
              { text: 'Quick start', link: '/quick-start' },
            ],
          },
          {
            text: 'Project',
            items: [
              { text: 'Feedback & Support', link: '/support' },
              { text: 'Acknowledgements', link: '/acknowledgements' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
        ],
        editLink: {
          pattern: 'https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk-Website/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        lastUpdated: { text: 'Last updated' },
        footer: {
          message: 'Not an official GitHub website or affiliated with GitHub. Open source under the GPL-3.0 license.',
          copyright: '© 2026 XiaoshuDeXiaowo',
        },
        outline: { level: 'deep', label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        langMenuLabel: 'Change language',
        skipToContentLabel: 'Skip to content',
        notFound: {
          title: 'PAGE NOT FOUND',
          quote: 'The page you requested does not exist or has moved.',
          linkLabel: 'go to home',
          linkText: 'Take me home',
        },
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'GitHub 网盘',
      description: '一款以 GitHub Release 为存储后端、采用 Fluent Design 的桌面网盘客户端。',
      head: [['meta', { property: 'og:site_name', content: 'GitHub 网盘' }]],
      themeConfig: {
        ...commonTheme,
        nav: [
          { text: '主页', link: '/zh/' },
          { text: '概览', link: '/zh/overview' },
          { text: '下载与安装', link: '/zh/download' },
          { text: '快速上手', link: '/zh/quick-start' },
          { text: '反馈与支持', link: '/zh/support' },
        ],
        sidebar: [
          {
            text: '开始使用',
            items: [
              { text: '概览', link: '/zh/overview' },
              { text: '下载与安装', link: '/zh/download' },
              { text: '快速上手', link: '/zh/quick-start' },
            ],
          },
          {
            text: '项目',
            items: [
              { text: '反馈与支持', link: '/zh/support' },
              { text: '鸣谢', link: '/zh/acknowledgements' },
              { text: '更新日志', link: '/zh/changelog' },
            ],
          },
        ],
        editLink: {
          pattern: 'https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk-Website/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页',
        },
        lastUpdated: { text: '最后更新' },
        footer: {
          message: '不是 GitHub 官方网站，与 GitHub 无任何从属或隶属关系。基于 GPL-3.0 许可证开源。',
          copyright: '© 2026 XiaoshuDeXiaowo',
        },
        outline: { level: 'deep', label: '本页目录' },
        docFooter: { prev: '上一页', next: '下一页' },
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色主题',
        darkModeSwitchTitle: '切换到深色主题',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        skipToContentLabel: '跳到正文',
        notFound: {
          title: '页面未找到',
          quote: '页面不存在，或已经移动到其他位置。',
          link: '/zh/',
          linkLabel: '返回主页',
          linkText: '返回主页',
        },
      },
    },
    'zh-hk': {
      label: '繁體中文',
      lang: 'zh-HK',
      link: '/zh-hk/',
      title: 'GitHub 網盤',
      description: '一款以 GitHub Release 為儲存後端、採用 Fluent Design 的桌面網盤客戶端。',
      head: [['meta', { property: 'og:site_name', content: 'GitHub 網盤' }]],
      themeConfig: {
        ...commonTheme,
        nav: [
          { text: '主頁', link: '/zh-hk/' },
          { text: '概覽', link: '/zh-hk/overview' },
          { text: '下載與安裝', link: '/zh-hk/download' },
          { text: '快速上手', link: '/zh-hk/quick-start' },
          { text: '意見回饋與支援', link: '/zh-hk/support' },
        ],
        sidebar: [
          {
            text: '開始使用',
            items: [
              { text: '概覽', link: '/zh-hk/overview' },
              { text: '下載與安裝', link: '/zh-hk/download' },
              { text: '快速上手', link: '/zh-hk/quick-start' },
            ],
          },
          {
            text: '專案',
            items: [
              { text: '意見回饋與支援', link: '/zh-hk/support' },
              { text: '鳴謝', link: '/zh-hk/acknowledgements' },
              { text: '更新記錄', link: '/zh-hk/changelog' },
            ],
          },
        ],
        editLink: {
          pattern: 'https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk-Website/edit/main/docs/:path',
          text: '在 GitHub 上編輯此頁',
        },
        lastUpdated: { text: '最後更新' },
        footer: {
          message: '不是 GitHub 官方網站，與 GitHub 沒有任何從屬或隸屬關係。基於 GPL-3.0 授權條款開源。',
          copyright: '© 2026 XiaoshuDeXiaowo',
        },
        outline: { level: 'deep', label: '本頁目錄' },
        docFooter: { prev: '上一頁', next: '下一頁' },
        langMenuLabel: '切換語言',
        darkModeSwitchLabel: '外觀',
        lightModeSwitchTitle: '切換至淺色主題',
        darkModeSwitchTitle: '切換至深色主題',
        sidebarMenuLabel: '選單',
        returnToTopLabel: '返回頂部',
        skipToContentLabel: '跳至正文',
        notFound: {
          title: '找不到頁面',
          quote: '頁面不存在，或已經移動至其他位置。',
          link: '/zh-hk/',
          linkLabel: '返回主頁',
          linkText: '返回主頁',
        },
      },
    },
  },
  sitemap: { hostname: 'https://github-netdisk.top/' },
})
