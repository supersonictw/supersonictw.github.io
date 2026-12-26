export interface ProjectLink {
  title: string
  href: string
  primary?: boolean
}

export interface ProjectItem {
  id: string
  title: string
  description: {
    en: string
    'zh-TW': string
  }
  category: 'protocol' | 'runtime' | 'web'
  tags: string[]
  links: ProjectLink[]
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'xia',
    title: 'XIA',
    description: {
      en: 'LINE Compatible Web Client built around protocol interoperability.',
      'zh-TW': '相容 LINE 通訊協定的輕量化網頁端客戶端實作。'
    },
    category: 'protocol',
    tags: ['Protocol', 'Thrift', 'Web'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/xia-demo', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/xia' }
    ]
  },
  {
    id: 'linux-on-browser',
    title: 'LinuxOnBrowser',
    description: {
      en: 'A client-side virtual machine running GNU/Linux directly inside the browser with a forked v86.js.',
      'zh-TW': '基於改寫版 v86.js，於瀏覽器前端直接運行 GNU/Linux 的虛擬機環境。'
    },
    category: 'runtime',
    tags: ['Virtualization', 'Linux', 'v86.js'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/lob', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/lob' }
    ]
  },
  {
    id: 'popcat-echo',
    title: 'popsenzawa/popcat-echo',
    description: {
      en: 'High-throughput server-side reproduction inspired by popcat.click, focused on speed and reliability.',
      'zh-TW': '仿照 popcat.click 互動架構的高效能、高可靠度伺服器端重現專案。'
    },
    category: 'protocol',
    tags: ['Go', 'Redis', 'High Concurrency'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/popsenzawa', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/popcat-echo' }
    ]
  },
  {
    id: 'line-bot-sdk-php-tiny',
    title: 'line-bot-sdk-php-tiny',
    description: {
      en: 'A minimal, dependency-light SDK for the LINE Messaging API written in PHP.',
      'zh-TW': '極簡輕量、低相依性的 PHP 版 LINE Messaging API 開發套件。'
    },
    category: 'protocol',
    tags: ['PHP', 'SDK', 'Messaging API'],
    links: [
      {
        title: 'Source Code',
        href: 'https://github.com/supersonictw/line-bot-sdk-php-tiny',
        primary: true
      }
    ]
  },
  {
    id: 'karafa',
    title: 'Karafa',
    description: {
      en: 'Turn any browser tab into a distraction-free, instant local notepad.',
      'zh-TW': '讓瀏覽器分頁化身為零干擾、即時紀錄的極簡純文字筆記本。'
    },
    category: 'web',
    tags: ['Web Standard', 'Minimalist', 'Utility'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/karafa', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/karafa' }
    ]
  },
  {
    id: 'touhou-yanmaden',
    title: '東方闇魔伝',
    description: {
      en: 'A Touhou-inspired danmaku game built with Vue.js without any external animation library.',
      'zh-TW': '以 Vue.js 打造、不依賴任何動畫函式庫的東方風格彈幕遊戲。'
    },
    category: 'web',
    tags: ['Vue.js', 'Game', 'Canvas'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/edu2021', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/edu2021' }
    ]
  }
] as const
