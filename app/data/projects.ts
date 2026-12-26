export interface ProjectLink {
  title: string
  href: string
  primary?: boolean
}

export type ProjectCategory = 'protocol' | 'runtime' | 'web' | 'community' | 'tools'

export type ProjectOrg =
  | 'upstream'
  | 'supersonictw'
  | 'EXALAB'
  | 'star-inc'
  | 'web-tech-tw'
  | 'studio-neptune'
  | 'yaeverse'
  | 'ai-tech-tw'
  | 'ai-twinkle'
  | 'meta-star'
  | 'anginger'
  | 'sa-kingdom'
  | 'zt-mate'

export interface ProjectItem {
  id: string
  title: string
  org: ProjectOrg
  stars?: number
  description: {
    en: string
    'zh-TW': string
  }
  category: ProjectCategory
  tags: string[]
  links: ProjectLink[]
}

export const PROJECT_ORGS: readonly ProjectOrg[] = [
  'upstream',
  'supersonictw',
  'EXALAB',
  'star-inc',
  'web-tech-tw',
  'studio-neptune',
  'yaeverse',
  'ai-tech-tw',
  'ai-twinkle',
  'meta-star',
  'anginger',
  'sa-kingdom',
  'zt-mate'
] as const

export const PROJECTS: readonly ProjectItem[] = [
  // === Upstream Contributions ===
  {
    id: 'gpt4all',
    title: 'GPT4All',
    org: 'upstream',
    stars: 77336,
    description: {
      en: 'Open-source local LLM ecosystem for running models directly on consumer devices (nomic-ai/gpt4all).',
      'zh-TW': '於終端設備離線執行本地端大型語言模型的知名開源生態系（nomic-ai/gpt4all，曾任核心維護者）。'
    },
    category: 'runtime',
    tags: ['C++', 'Local LLM', 'nomic-ai'],
    links: [
      { title: 'Go', href: 'https://nomic.ai/gpt4all', primary: true },
      { title: 'Source Code', href: 'https://github.com/nomic-ai/gpt4all' }
    ]
  },
  {
    id: 'nanoclaw',
    title: 'NanoClaw',
    org: 'upstream',
    stars: 31350,
    description: {
      en: 'Lightweight self-hosted container-isolated personal assistant across chat platforms (nanocoai/nanoclaw).',
      'zh-TW': '輕量自架、容器隔離的跨平台個人助理框架（nanocoai/nanoclaw）。'
    },
    category: 'community',
    tags: ['TypeScript', 'Containers', 'nanocoai'],
    links: [{ title: 'Source Code', href: 'https://github.com/nanocoai/nanoclaw', primary: true }]
  },

  // === EXALAB ===
  {
    id: 'anlinux-app',
    title: 'AnLinux-App',
    org: 'EXALAB',
    stars: 2384,
    description: {
      en: 'Run Linux distributions on Android without root access via Termux and PRoot.',
      'zh-TW': '無需 Root 權限，在 Android 裝置上透過 Termux 與 PRoot 執行 Linux 發行版。'
    },
    category: 'runtime',
    tags: ['Java', 'Android', 'Linux'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/AnLinux-App', primary: true }]
  },
  {
    id: 'anlinux-resources',
    title: 'Anlinux-Resources',
    org: 'EXALAB',
    stars: 1221,
    description: {
      en: 'Rootfs installation scripts and distribution assets powering AnLinux.',
      'zh-TW': '支援 AnLinux 運作的 Rootfs 安裝腳本與發行版資源庫。'
    },
    category: 'runtime',
    tags: ['Shell', 'Rootfs', 'Linux'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/Anlinux-Resources', primary: true }]
  },
  {
    id: 'anlinux-adfree',
    title: 'AnLinux-Adfree',
    org: 'EXALAB',
    stars: 639,
    description: {
      en: 'Ad-free edition of the AnLinux Android application.',
      'zh-TW': 'AnLinux 的無廣告版本 Android 應用程式。'
    },
    category: 'runtime',
    tags: ['Java', 'Android', 'Linux'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/AnLinux-Adfree', primary: true }]
  },
  {
    id: 'busybox-installer-no-root',
    title: 'Busybox-Installer-No-Root',
    org: 'EXALAB',
    stars: 221,
    description: {
      en: 'Install BusyBox utilities on Android devices without requiring root privileges.',
      'zh-TW': '免 Root 即可於 Android 裝置安裝 BusyBox 工具組。'
    },
    category: 'tools',
    tags: ['Java', 'Android', 'BusyBox'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/Busybox-Installer-No-Root', primary: true }]
  },
  {
    id: 'busybox-static',
    title: 'Busybox-static',
    org: 'EXALAB',
    stars: 89,
    description: {
      en: 'Statically compiled BusyBox binaries built specifically for Android devices.',
      'zh-TW': '專為 Android 裝置靜態編譯的 BusyBox 執行檔。'
    },
    category: 'runtime',
    tags: ['Android', 'BusyBox', 'Static Binary'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/Busybox-static', primary: true }]
  },
  {
    id: 'sqlite3-android',
    title: 'sqlite3-android',
    org: 'EXALAB',
    stars: 59,
    description: {
      en: 'Standalone SQLite3 binaries compiled for Android environments.',
      'zh-TW': '專為 Android 環境編譯的獨立 SQLite3 執行檔。'
    },
    category: 'tools',
    tags: ['Makefile', 'SQLite3', 'Android'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/sqlite3-android', primary: true }]
  },
  {
    id: 'git-static',
    title: 'git-static',
    org: 'EXALAB',
    stars: 51,
    description: {
      en: 'Statically linked Git binaries for portable and Android environments.',
      'zh-TW': '適用於可攜式與 Android 環境的靜態連結 Git 執行檔。'
    },
    category: 'tools',
    tags: ['Git', 'Perl', 'Static Binary'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/git-static', primary: true }]
  },
  {
    id: 'axgit',
    title: 'AxGit',
    org: 'EXALAB',
    stars: 31,
    description: {
      en: 'A practical Git CLI client packaged for Android devices.',
      'zh-TW': '專為 Android 裝置打造的 Git 指令列客戶端。'
    },
    category: 'tools',
    tags: ['Java', 'Android', 'Git'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/AxGit', primary: true }]
  },
  {
    id: 'anlinux-browser',
    title: 'AnLinux-Browser',
    org: 'EXALAB',
    stars: 14,
    description: {
      en: 'An internet browser companion solution for AnLinux environments.',
      'zh-TW': 'AnLinux 環境的網路瀏覽配套解決方案。'
    },
    category: 'web',
    tags: ['Python', 'AnLinux', 'Browser'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/AnLinux-Browser', primary: true }]
  },
  {
    id: 'linuxbox',
    title: 'LinuxBox',
    org: 'EXALAB',
    stars: 9,
    description: {
      en: 'Run Linux distributions on Android with a desktop experience and streamlined setup.',
      'zh-TW': '以簡易安裝流程在 Android 上運行完整桌面體驗的 Linux 系統。'
    },
    category: 'runtime',
    tags: ['Java', 'Android', 'Desktop'],
    links: [{ title: 'Source Code', href: 'https://github.com/EXALAB/LinuxBox', primary: true }]
  },

  // === supersonictw ===
  {
    id: 'popsenzawa-echo',
    title: 'popsenzawa-echo',
    org: 'supersonictw',
    stars: 73,
    description: {
      en: 'High-throughput server-side reproduction inspired by popcat.click, focused on speed and reliability.',
      'zh-TW': '仿照 popcat.click 互動架構的高效能、高可靠度伺服器端重現專案。'
    },
    category: 'protocol',
    tags: ['Go', 'Redis', 'High Concurrency'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/popsenzawa', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/popsenzawa-echo' }
    ]
  },
  {
    id: 'line-bot-sdk-php-tiny',
    title: 'line-bot-sdk-php-tiny',
    org: 'supersonictw',
    stars: 25,
    description: {
      en: 'A minimal, dependency-light SDK for the LINE Messaging API written in PHP.',
      'zh-TW': '極簡輕量、低相依性的 PHP 版 LINE Messaging API 開發套件。'
    },
    category: 'protocol',
    tags: ['PHP', 'SDK', 'Messaging API'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/line-bot-sdk-php-tiny', primary: true }]
  },
  {
    id: 'xia',
    title: 'XIA',
    org: 'supersonictw',
    stars: 12,
    description: {
      en: 'LINE Compatible Web Client built around protocol interoperability.',
      'zh-TW': '相容 LINE 通訊協定的輕量化網頁端客戶端實作。'
    },
    category: 'protocol',
    tags: ['Protocol', 'Thrift', 'JavaScript'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/xia-demo', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/xia' }
    ]
  },
  {
    id: 'popsenzawa',
    title: 'popsenzawa',
    org: 'supersonictw',
    stars: 10,
    description: {
      en: 'The Vue-based interactive web client paired with the popsenzawa-echo backend.',
      'zh-TW': '搭配 popsenzawa-echo 後端的 Vue 互動網頁客戶端。'
    },
    category: 'web',
    tags: ['Vue', 'Web Client', 'Interactive'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/popsenzawa', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/popsenzawa' }
    ]
  },
  {
    id: 'touhou-yanmaden',
    title: '東方闇魔伝',
    org: 'supersonictw',
    stars: 7,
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
  },
  {
    id: 'navicl',
    title: 'navicl',
    org: 'supersonictw',
    stars: 7,
    description: {
      en: 'AMD OpenCL runtime packaging and setup for Navi GPUs on Debian Linux.',
      'zh-TW': '針對 Debian Linux 環境的 AMD Navi 顯示卡 OpenCL 執行階段專案。'
    },
    category: 'runtime',
    tags: ['C++', 'OpenCL', 'Debian'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/navicl', primary: true }]
  },
  {
    id: 'purple-line',
    title: 'purple-line',
    org: 'supersonictw',
    stars: 6,
    description: {
      en: 'A libpurple (Pidgin, Finch) protocol plugin for LINE messaging interoperability.',
      'zh-TW': '適用於 libpurple（Pidgin、Finch）的 LINE 通訊協定外掛模組。'
    },
    category: 'protocol',
    tags: ['C++', 'libpurple', 'Protocol'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/purple-line', primary: true }]
  },
  {
    id: 'linux-on-browser',
    title: 'LinuxOnBrowser',
    org: 'supersonictw',
    stars: 4,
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
    id: 'illusion',
    title: 'illusion',
    org: 'supersonictw',
    stars: 3,
    description: {
      en: 'Reference container Compose stack bundling MariaDB, Redis, and phpMyAdmin.',
      'zh-TW': '整合 MariaDB、Redis 與 phpMyAdmin 的容器 Compose 範本配置。'
    },
    category: 'tools',
    tags: ['Docker', 'MariaDB', 'Redis'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/illusion', primary: true }]
  },
  {
    id: 'phantom',
    title: 'phantom',
    org: 'supersonictw',
    stars: 3,
    description: {
      en: 'Reference container Compose stack bundling PostgreSQL, Redis, and pgAdmin.',
      'zh-TW': '整合 PostgreSQL、Redis 與 pgAdmin 的容器 Compose 範本配置。'
    },
    category: 'tools',
    tags: ['Docker', 'PostgreSQL', 'Redis'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/phantom', primary: true }]
  },
  {
    id: 'smartctl-ai',
    title: 'smartctl-ai',
    org: 'supersonictw',
    stars: 1,
    description: {
      en: 'Automated SMART disk health monitoring tool that analyzes smartctl reports and emails alerts.',
      'zh-TW': '自動化 SMART 硬碟健康監控工具，分析 smartctl 報表並可透過電子郵件通知管理員。'
    },
    category: 'tools',
    tags: ['TypeScript', 'SMART', 'Monitoring'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/smartctl-ai', primary: true }]
  },
  {
    id: 'device-desk',
    title: 'device_desk',
    org: 'supersonictw',
    stars: 1,
    description: {
      en: 'A practical device inventory and management tool built for FAE and RD engineers.',
      'zh-TW': '專為 FAE 與 RD 工程師設計的裝置管理工具。'
    },
    category: 'tools',
    tags: ['Vue', 'Inventory', 'Tooling'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/device_desk', primary: true }]
  },
  {
    id: 'leadcorp',
    title: 'leadcorp',
    org: 'supersonictw',
    stars: 1,
    description: {
      en: 'Proof of concept combining Web Server, ACME, and DNS into a single provider chain.',
      'zh-TW': '將網頁伺服器、ACME 憑證與 DNS 整合為單一供應鏈的概念驗證專案。'
    },
    category: 'protocol',
    tags: ['ACME', 'DNS', 'Shell'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/leadcorp', primary: true }]
  },
  {
    id: 'sana',
    title: 'sana',
    org: 'supersonictw',
    stars: 1,
    description: {
      en: 'Source code for a minimal self-hosted Git service written in Go.',
      'zh-TW': '以 Go 實作的極簡自架 Git 服務原始碼。'
    },
    category: 'tools',
    tags: ['Go', 'Git', 'Self-hosted'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/sana', primary: true }]
  },
  {
    id: 'vktorch',
    title: 'vktorch',
    org: 'supersonictw',
    description: {
      en: 'PyTorch runtime packaging configured with the Vulkan compute backend enabled.',
      'zh-TW': '啟用 Vulkan 運算後端的 PyTorch 執行環境建置與設定專案。'
    },
    category: 'runtime',
    tags: ['Python', 'PyTorch', 'Vulkan'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/vktorch', primary: true }]
  },
  {
    id: 'menreiki',
    title: 'menreiki',
    org: 'supersonictw',
    description: {
      en: 'A lightweight Discord conversational agent written in Go.',
      'zh-TW': '使用 Go 撰寫的輕量 Discord 自動化機器人。'
    },
    category: 'tools',
    tags: ['Go', 'Discord', 'Agent'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/menreiki', primary: true }]
  },
  {
    id: 'karafa',
    title: 'Karafa',
    org: 'supersonictw',
    description: {
      en: 'Turn any browser tab into a distraction-free, instant local notepad.',
      'zh-TW': '讓瀏覽器分頁化身為零干擾、即時紀錄的極簡純文字筆記本。'
    },
    category: 'web',
    tags: ['Vue', 'Minimalist', 'Utility'],
    links: [
      { title: 'Go', href: 'https://shiranui.xyz/karafa', primary: true },
      { title: 'Source Code', href: 'https://github.com/supersonictw/karafa' }
    ]
  },
  {
    id: 'marusu',
    title: 'marusu',
    org: 'supersonictw',
    description: {
      en: 'A lightweight, clean content management system built with Node.js and Vue.',
      'zh-TW': '以 Node.js 與 Vue 打造的清爽輕量內容管理系統。'
    },
    category: 'web',
    tags: ['Vue', 'Node.js', 'CMS'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/marusu', primary: true }]
  },
  {
    id: 'navidkms',
    title: 'navidkms',
    org: 'supersonictw',
    description: {
      en: 'AMD ROCm DKMS kernel module packaging for Navi cards on Debian.',
      'zh-TW': '適用於 Debian 系統的 AMD Navi 顯示卡 ROCm DKMS 核心模組專案。'
    },
    category: 'runtime',
    tags: ['ROCm', 'DKMS', 'Debian'],
    links: [{ title: 'Source Code', href: 'https://github.com/supersonictw/navidkms', primary: true }]
  },

  // === star-inc ===
  {
    id: 'armi',
    title: 'Armi',
    org: 'star-inc',
    stars: 15,
    description: {
      en: 'High-performance document indexing, metadata extraction, and semantic search system in Go.',
      'zh-TW': '以 Go 打造的高效能文件索引、中繼資料萃取與語意搜尋系統。'
    },
    category: 'protocol',
    tags: ['Go', 'Search', 'Indexing'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/armi', primary: true }]
  },
  {
    id: 'lavateinn',
    title: 'Lævateinn',
    org: 'star-inc',
    stars: 12,
    description: {
      en: 'Tiny and flexible TypeScript microservice framework for fast development.',
      'zh-TW': '精巧且具彈性的 TypeScript 微服務框架。'
    },
    category: 'protocol',
    tags: ['TypeScript', 'Microservice', 'Framework'],
    links: [
      { title: 'Go', href: 'https://lavateinn.onrender.com', primary: true },
      { title: 'Source Code', href: 'https://github.com/star-inc/lavateinn' }
    ]
  },
  {
    id: 'asuna',
    title: 'Asuna',
    org: 'star-inc',
    stars: 9,
    description: {
      en: 'Progressive microservice framework built on Web Standard APIs and fast runtimes.',
      'zh-TW': '基於 Web 標準 API 與高速執行階段的漸進式微服務框架。'
    },
    category: 'protocol',
    tags: ['TypeScript', 'Bun', 'Microservice'],
    links: [
      { title: 'Go', href: 'https://asuna-blazing.onrender.com', primary: true },
      { title: 'Source Code', href: 'https://github.com/star-inc/asuna' }
    ]
  },
  {
    id: 'thape',
    title: 'Thape',
    org: 'star-inc',
    stars: 6,
    description: {
      en: 'Utility for casting container images into portable gzipped tarballs.',
      'zh-TW': '將容器映像檔轉換為 gzip 壓縮 tar 歸檔檔的工具。'
    },
    category: 'tools',
    tags: ['Go', 'Containers', 'Tarball'],
    links: [
      { title: 'Go', href: 'https://thape.onrender.com/', primary: true },
      { title: 'Source Code', href: 'https://github.com/star-inc/thape' }
    ]
  },
  {
    id: 'butterfly',
    title: 'Butterfly',
    org: 'star-inc',
    stars: 4,
    description: {
      en: 'World-Wide-Web crawler built in Go for indexing into Apache Solr.',
      'zh-TW': '以 Go 撰寫、串接 Apache Solr 索引的網頁爬蟲引擎。'
    },
    category: 'protocol',
    tags: ['Go', 'Crawler', 'Apache Solr'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/butterfly', primary: true }]
  },
  {
    id: 'yuri',
    title: 'Yuri',
    org: 'star-inc',
    stars: 2,
    description: {
      en: 'Lightweight TypeScript autonomous assistant project from Star Inc.',
      'zh-TW': '矽星科技的 TypeScript 自主助理工具專案。'
    },
    category: 'tools',
    tags: ['TypeScript', 'Assistant', 'Star Inc.'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/yuri', primary: true }]
  },
  {
    id: 'planter',
    title: 'Planter',
    org: 'star-inc',
    stars: 2,
    description: {
      en: 'Lightweight service status page powered by Cloudflare Workers and Vue.',
      'zh-TW': '建置於 Cloudflare Workers 與 Vue 的服務狀態頁。'
    },
    category: 'web',
    tags: ['Vue', 'Cloudflare Workers', 'Status'],
    links: [
      { title: 'Go', href: 'https://status.starinc.xyz', primary: true },
      { title: 'Source Code', href: 'https://github.com/star-inc/planter' }
    ]
  },
  {
    id: 'justin',
    title: 'Justin',
    org: 'star-inc',
    stars: 2,
    description: {
      en: 'Minimal boilerplate for creating RESTful APIs quickly in PHP.',
      'zh-TW': '在 PHP 中快速建立 RESTful API 的精簡架構。'
    },
    category: 'protocol',
    tags: ['PHP', 'REST API', 'Minimal'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/justin', primary: true }]
  },
  {
    id: 'bhttp-go',
    title: 'bhttp.go',
    org: 'star-inc',
    stars: 1,
    description: {
      en: 'Ergonomic HTTP client library for Go extracted from Butterfly.',
      'zh-TW': '從 Butterfly 專案萃取出來的極簡 Go HTTP 客戶端函式庫。'
    },
    category: 'protocol',
    tags: ['Go', 'HTTP', 'Library'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/bhttp.go', primary: true }]
  },
  {
    id: 'inaba',
    title: 'inaba / mond',
    org: 'star-inc',
    stars: 1,
    description: {
      en: 'HTTP reverse tunneling server (inaba) and agent (mond) built in JavaScript.',
      'zh-TW': '以 JavaScript 實作的 HTTP 穿透隧道伺服器（inaba）與代理端（mond）。'
    },
    category: 'protocol',
    tags: ['JavaScript', 'Tunnel', 'Networking'],
    links: [
      { title: 'inaba', href: 'https://github.com/star-inc/inaba', primary: true },
      { title: 'mond', href: 'https://github.com/star-inc/mond' }
    ]
  },
  {
    id: 'it-toolbox',
    title: 'it-toolbox',
    org: 'star-inc',
    stars: 1,
    description: {
      en: 'Browser-based utility toolbox for developers and everyday tasks.',
      'zh-TW': '提供開發者與日常使用的線上網頁小工具箱。'
    },
    category: 'web',
    tags: ['Vue', 'Utilities', 'Web'],
    links: [
      { title: 'Go', href: 'https://debug.starinc.xyz', primary: true },
      { title: 'Source Code', href: 'https://github.com/star-inc/it-toolbox' }
    ]
  },
  {
    id: 'anpine',
    title: 'Anpine',
    org: 'star-inc',
    description: {
      en: 'Revive older Android devices by running lightweight Alpine Linux environments.',
      'zh-TW': '透過 Alpine Linux 讓老舊 Android 裝置重獲新生的實驗專案。'
    },
    category: 'runtime',
    tags: ['Alpine Linux', 'Android', 'Embedded'],
    links: [{ title: 'Source Code', href: 'https://github.com/star-inc/anpine', primary: true }]
  },

  // === web-tech-tw ===
  {
    id: 'arona',
    title: 'arona',
    org: 'web-tech-tw',
    stars: 32,
    description: {
      en: 'A simple, extensible message forwarding bridge for multiple chat platforms.',
      'zh-TW': '各類通訊軟體的簡易轉發橋接器。'
    },
    category: 'community',
    tags: ['TypeScript', 'Bridge', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech-tw.github.io/arona/', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/arona' }
    ]
  },
  {
    id: 'recv',
    title: 'recv',
    org: 'web-tech-tw',
    stars: 19,
    description: {
      en: 'A batteries-included Node.js boilerplate designed for rapid backend development.',
      'zh-TW': '功能齊全、為敏捷開發而生的 Node.js 後端專案範本。'
    },
    category: 'community',
    tags: ['JavaScript', 'Node.js', 'web-tech-tw'],
    links: [{ title: 'Source Code', href: 'https://github.com/web-tech-tw/recv', primary: true }]
  },
  {
    id: 'nymph',
    title: 'Nymph',
    org: 'web-tech-tw',
    stars: 7,
    description: {
      en: 'Community technical knowledge base consultant and assistant for web-tech-tw.',
      'zh-TW': '臺灣網際網路技術推廣組織的專屬技術知識庫顧問系統。'
    },
    category: 'community',
    tags: ['TypeScript', 'Knowledge Base', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/nymph', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/nymph' }
    ]
  },
  {
    id: 'wings',
    title: 'wings',
    org: 'web-tech-tw',
    stars: 4,
    description: {
      en: 'An agile full-stack starter boilerplate powered by Nuxt, Vite, and Tailwind CSS.',
      'zh-TW': '基於 Nuxt、Vite 與 Tailwind CSS 的敏捷全端專案範本。'
    },
    category: 'community',
    tags: ['Nuxt', 'Tailwind CSS', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://dear-wings.onrender.com', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/wings' }
    ]
  },
  {
    id: 'sara',
    title: 'Sara',
    org: 'web-tech-tw',
    stars: 2,
    description: {
      en: 'A passwordless single sign-on authentication system built on modern web cryptography.',
      'zh-TW': '採用現代密碼學設計的無密碼式身分認證系統（網頁端與 API）。'
    },
    category: 'community',
    tags: ['Cryptography', 'Auth', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/sara', primary: true },
      { title: 'API Docs', href: 'https://web-tech.tw/recv/sara/swagger/' },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/sara' }
    ]
  },
  {
    id: 'lucid',
    title: 'Lucid',
    org: 'web-tech-tw',
    stars: 2,
    description: {
      en: 'In-browser x86-compatible PC emulator running SliTaz Linux built with Vue.',
      'zh-TW': '基於純網頁運行的 SliTaz Linux x86 相容虛擬電腦前端。'
    },
    category: 'runtime',
    tags: ['Vue', 'x86', 'Linux'],
    links: [
      { title: 'Go', href: 'https://web-tech-tw.github.io/lucid/', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/lucid' }
    ]
  },
  {
    id: 'openchat-join',
    title: 'openchat-join',
    org: 'web-tech-tw',
    stars: 2,
    description: {
      en: 'Automated verification system for LINE OpenChat community join requests.',
      'zh-TW': 'LINE OpenChat 技術社群加入申請自動化驗證系統。'
    },
    category: 'community',
    tags: ['JavaScript', 'LINE', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/openchat', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/openchat-join' }
    ]
  },
  {
    id: 'web-tech-tw-index',
    title: 'web-tech.tw',
    org: 'web-tech-tw',
    stars: 3,
    description: {
      en: 'Official website of the Taiwan Web Technology Promotion Organization.',
      'zh-TW': '臺灣網際網路技術推廣組織官方網站。'
    },
    category: 'community',
    tags: ['Vue', 'Website', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/index' }
    ]
  },
  {
    id: 'wisdom',
    title: 'wisdom',
    org: 'web-tech-tw',
    stars: 2,
    description: {
      en: 'Technical knowledge extraction pipeline backing the Nymph consultant.',
      'zh-TW': '支援 Nymph 技術顧問的知識萃取處理管線。'
    },
    category: 'community',
    tags: ['TypeScript', 'Pipeline', 'RAG'],
    links: [{ title: 'Source Code', href: 'https://github.com/web-tech-tw/wisdom', primary: true }]
  },
  {
    id: 'archiver',
    title: 'archiver',
    org: 'web-tech-tw',
    stars: 1,
    description: {
      en: 'Chat log archiver bot for Discord communities.',
      'zh-TW': '專用於 Discord 社群的聊天紀錄封存機器人。'
    },
    category: 'tools',
    tags: ['TypeScript', 'Discord', 'Archiver'],
    links: [{ title: 'Source Code', href: 'https://github.com/web-tech-tw/archiver', primary: true }]
  },
  {
    id: 'mejob',
    title: 'mejob',
    org: 'web-tech-tw',
    stars: 1,
    description: {
      en: 'IT job board and career opportunities hub for Taiwan developers.',
      'zh-TW': '資訊科技職缺集散地與交流平台。'
    },
    category: 'community',
    tags: ['Vue', 'Jobs', 'Community'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/mejob/', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/mejob' }
    ]
  },
  {
    id: 'chew',
    title: 'chew',
    org: 'web-tech-tw',
    stars: 1,
    description: {
      en: 'Lightweight text snippet sharing platform web client.',
      'zh-TW': '文字片段分享平台網頁客戶端。'
    },
    category: 'web',
    tags: ['Vue', 'Pastebin', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/chew', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/chew' }
    ]
  },
  {
    id: 'web-tech-tw-tools',
    title: 'web-tech.tw/tools',
    org: 'web-tech-tw',
    description: {
      en: 'Free online toolbox offering everyday utilities for developers and users.',
      'zh-TW': '免費線上工具集合網站，提供各類實用開發工具。'
    },
    category: 'tools',
    tags: ['Vue', 'Toolbox', 'web-tech-tw'],
    links: [
      { title: 'Go', href: 'https://web-tech.tw/tools', primary: true },
      { title: 'Source Code', href: 'https://github.com/web-tech-tw/tools' }
    ]
  },

  // === studio-neptune ===
  {
    id: 'yuuki',
    title: 'Yuuki',
    org: 'studio-neptune',
    stars: 50,
    description: {
      en: 'Automated LINE group protection bot with long-running community history.',
      'zh-TW': '經典且高人氣的 LINE 群組防護自動化機器人。'
    },
    category: 'protocol',
    tags: ['Python', 'LINE', 'Bot'],
    links: [{ title: 'Source Code', href: 'https://github.com/studio-neptune/yuuki', primary: true }]
  },
  {
    id: 'olsb-cores',
    title: 'olsb_cores',
    org: 'studio-neptune',
    stars: 14,
    description: {
      en: 'Core components of the OLSB project written in Pascal.',
      'zh-TW': '以 Pascal 撰寫的 OLSB 專案核心元件。'
    },
    category: 'runtime',
    tags: ['Pascal', 'OLSB', 'Core'],
    links: [{ title: 'Source Code', href: 'https://github.com/studio-neptune/olsb_cores', primary: true }]
  },
  {
    id: 'nepcoreo',
    title: 'NepCoreO',
    org: 'studio-neptune',
    stars: 3,
    description: {
      en: 'LINE client protocol implementation written in Go.',
      'zh-TW': '使用 Go 語言實作的 LINE 客戶端通訊協定套件。'
    },
    category: 'protocol',
    tags: ['Go', 'Thrift', 'Protocol'],
    links: [{ title: 'Source Code', href: 'https://github.com/studio-neptune/nepcoreo', primary: true }]
  },
  {
    id: 'nepgear',
    title: 'Nepgear',
    org: 'studio-neptune',
    stars: 3,
    description: {
      en: 'Next-generation LINE group protection bot written in Go.',
      'zh-TW': '以 Go 語言打造的次世代 LINE 群組防護機器人。'
    },
    category: 'protocol',
    tags: ['Go', 'LINE', 'Bot'],
    links: [{ title: 'Source Code', href: 'https://github.com/studio-neptune/nepgear', primary: true }]
  },
  {
    id: 'thrift-go',
    title: 'thrift.go',
    org: 'studio-neptune',
    description: {
      en: 'Maintained Apache Thrift library tailored for Go projects.',
      'zh-TW': '專為 Go 專案維護的 Apache Thrift 通訊協定函式庫。'
    },
    category: 'protocol',
    tags: ['Go', 'Thrift', 'Library'],
    links: [{ title: 'Source Code', href: 'https://github.com/studio-neptune/thrift.go', primary: true }]
  },

  // === yaeverse ===
  {
    id: 'kaguya-kernel',
    title: 'kaguya_kernel',
    org: 'yaeverse',
    stars: 7,
    description: {
      en: 'Open-source instant messaging core framework written in Go (Apache-2.0).',
      'zh-TW': '基於 Go 撰寫的開源即時通訊核心框架（Apache-2.0）。'
    },
    category: 'protocol',
    tags: ['Go', 'Messaging', 'Framework'],
    links: [{ title: 'Source Code', href: 'https://github.com/yaeverse/kaguya_kernel', primary: true }]
  },
  {
    id: 'yae',
    title: 'yae',
    org: 'yaeverse',
    stars: 3,
    description: {
      en: 'Hyper-metaverse seed node server written in Go.',
      'zh-TW': '以 Go 撰寫的 Yaeverse 超元宇宙節點服務。'
    },
    category: 'protocol',
    tags: ['Go', 'Distributed', 'Yaeverse'],
    links: [{ title: 'Source Code', href: 'https://github.com/yaeverse/yae', primary: true }]
  },
  {
    id: 'easyauth',
    title: 'easyauth',
    org: 'yaeverse',
    description: {
      en: 'Lightweight standalone authentication server implemented in Python.',
      'zh-TW': '以 Python 實作的簡易獨立身分驗證伺服器。'
    },
    category: 'protocol',
    tags: ['Python', 'Auth', 'Server'],
    links: [{ title: 'Source Code', href: 'https://github.com/yaeverse/easyauth', primary: true }]
  },

  // === ai-tech-tw ===
  {
    id: 'ai-tech-tw-openai',
    title: 'openai',
    org: 'ai-tech-tw',
    stars: 16,
    description: {
      en: 'OpenAI-compatible trial API endpoint provided for developer testing and learning.',
      'zh-TW': '免費提供開發者測試與學習的 OpenAI 相容 API 試用端點。'
    },
    category: 'community',
    tags: ['API', 'OpenAI Compatible', 'Community'],
    links: [
      { title: 'Go', href: 'https://ai.web-tech.tw/openai/', primary: true },
      { title: 'Source Code', href: 'https://github.com/ai-tech-tw/openai' }
    ]
  },
  {
    id: 'uruha',
    title: 'uruha',
    org: 'ai-tech-tw',
    stars: 4,
    description: {
      en: 'Chroot machine learning environment setup for AMD GPUs with ROCm.',
      'zh-TW': '專為 AMD GPU 與 ROCm 打造的 chroot 運算環境腳本。'
    },
    category: 'runtime',
    tags: ['Shell', 'ROCm', 'AMDGPU'],
    links: [{ title: 'Source Code', href: 'https://github.com/ai-tech-tw/uruha', primary: true }]
  },
  {
    id: 'ironnect',
    title: 'ironnect',
    org: 'ai-tech-tw',
    stars: 2,
    description: {
      en: 'Packages Gemma 3 270M as a standalone llamafile behind Caddy with an OpenAI-compatible API.',
      'zh-TW': '以 llamafile 與 Caddy 封裝 Gemma 3 270M 的 OpenAI 相容 API 服務。'
    },
    category: 'runtime',
    tags: ['Shell', 'Caddy', 'llamafile'],
    links: [{ title: 'Source Code', href: 'https://github.com/ai-tech-tw/ironnect', primary: true }]
  },
  {
    id: 'lambda',
    title: 'lambda',
    org: 'ai-tech-tw',
    description: {
      en: 'Tool-calling LINE chatbot assistant built for beginners and developers.',
      'zh-TW': '具備工具呼叫能力的入門友善 LINE 助理機器人。'
    },
    category: 'community',
    tags: ['Python', 'LINE', 'Bot'],
    links: [{ title: 'Source Code', href: 'https://github.com/ai-tech-tw/lambda', primary: true }]
  },

  // === ai-twinkle ===
  {
    id: 'twinkle-website',
    title: 'twinkleai.tw',
    org: 'ai-twinkle',
    stars: 5,
    description: {
      en: 'Official website of the Twinkle AI Traditional Chinese open-source community.',
      'zh-TW': 'Twinkle AI 繁體中文開源社群官方網站（參與協作與維護）。'
    },
    category: 'community',
    tags: ['Vue', 'Community', 'zh-TW'],
    links: [
      { title: 'Go', href: 'https://twinkleai.tw', primary: true },
      { title: 'Source Code', href: 'https://github.com/ai-twinkle/ai-twinkle.github.io' }
    ]
  },
  {
    id: 'tw-eval-leaderboard',
    title: 'tw-eval-leaderboard',
    org: 'ai-twinkle',
    stars: 5,
    description: {
      en: 'Interactive leaderboard visualizer comparing evaluation results across models.',
      'zh-TW': 'Twinkle Eval 模型評測結果視覺化排行榜。'
    },
    category: 'web',
    tags: ['TypeScript', 'Visualizer', 'Leaderboard'],
    links: [
      { title: 'Go', href: 'https://www.twinkleai.tw/tw-eval-leaderboard/', primary: true },
      { title: 'Source Code', href: 'https://github.com/ai-twinkle/tw-eval-leaderboard' }
    ]
  },

  // === meta-star ===
  {
    id: 'pbp-analytics',
    title: 'pbp_analytics',
    org: 'meta-star',
    stars: 1,
    description: {
      en: 'Server-side analytics engine for the Phishing Blocker Project.',
      'zh-TW': '釣魚網站攔截計畫（PB Project）的伺服器端分析服務。'
    },
    category: 'protocol',
    tags: ['Python', 'Security', 'Anti-Phishing'],
    links: [{ title: 'Source Code', href: 'https://github.com/meta-star/pbp_analytics', primary: true }]
  },
  {
    id: 'sigma',
    title: 'sigma',
    org: 'meta-star',
    stars: 1,
    description: {
      en: 'Early passwordless authentication system prototype built in JavaScript.',
      'zh-TW': '無密碼式身分認證系統早期原型專案。'
    },
    category: 'protocol',
    tags: ['JavaScript', 'Auth', 'Security'],
    links: [{ title: 'Source Code', href: 'https://github.com/meta-star/sigma', primary: true }]
  },
  {
    id: 'caos',
    title: 'caOS',
    org: 'meta-star',
    description: {
      en: 'Linux-based central control UI and ESP8266 device firmware experiments.',
      'zh-TW': '基於 Linux 的操作介面與 ESP8266 裝置端系統實驗。'
    },
    category: 'runtime',
    tags: ['Java', 'C', 'ESP8266'],
    links: [
      { title: 'Central', href: 'https://github.com/meta-star/caOS-central', primary: true },
      { title: 'ESP8266', href: 'https://github.com/meta-star/caOS-devices-esp8266' }
    ]
  },

  // === anginger ===
  {
    id: 'anginger-erp',
    title: 'anginger-erp',
    org: 'anginger',
    stars: 1,
    description: {
      en: 'Lightweight ERP system tailored for Taiwanese businesses (Yii 2 + Alpine.js).',
      'zh-TW': '面向臺灣中小企業設計的輕量級 ERP 系統（Yii 2 + Alpine.js）。'
    },
    category: 'web',
    tags: ['PHP', 'Yii 2', 'Alpine.js'],
    links: [
      { title: 'Go', href: 'https://anginger-erp.onrender.com', primary: true },
      { title: 'Source Code', href: 'https://github.com/anginger/anginger-erp' }
    ]
  },
  {
    id: 'anginger-hr',
    title: 'anginger-hr',
    org: 'anginger',
    description: {
      en: 'Human resources management system designed for Taiwanese SMEs (Yii 2 + Alpine.js).',
      'zh-TW': '專為臺灣中小企業設計的人力資源管理系統（Yii 2 + Alpine.js）。'
    },
    category: 'web',
    tags: ['PHP', 'Yii 2', 'Alpine.js'],
    links: [
      { title: 'Go', href: 'https://anginger-hr.onrender.com', primary: true },
      { title: 'Source Code', href: 'https://github.com/anginger/anginger-hr' }
    ]
  },

  // === sa-kingdom ===
  {
    id: 'dunya',
    title: 'dunya / deter',
    org: 'sa-kingdom',
    description: {
      en: 'High-speed Discord-backed forum backend (dunya) and Vue frontend (deter).',
      'zh-TW': '串接 Discord 的論壇後端系統（dunya）與 Vue 前端（deter）。'
    },
    category: 'web',
    tags: ['TypeScript', 'Vue', 'Discord'],
    links: [
      { title: 'Go', href: 'https://deter.world', primary: true },
      { title: 'dunya', href: 'https://github.com/sa-kingdom/dunya' },
      { title: 'deter', href: 'https://github.com/sa-kingdom/deter' }
    ]
  },
  {
    id: 'berry-forum',
    title: 'berry_forum',
    org: 'sa-kingdom',
    description: {
      en: 'Modular PHP forum suite with extensible plugins for votes, mentions, and comment trees.',
      'zh-TW': '具備投票、留言樹與標籤等模組化外掛的 PHP 論壇系統。'
    },
    category: 'web',
    tags: ['PHP', 'Forum', 'Plugins'],
    links: [
      { title: 'Forum', href: 'https://github.com/sa-kingdom/berry_forum', primary: true },
      { title: 'Core', href: 'https://github.com/sa-kingdom/berry_core' }
    ]
  },

  // === zt-mate ===
  {
    id: 'ztmate',
    title: 'ztmate',
    org: 'zt-mate',
    description: {
      en: 'Instant terminal sharing client and relay server built in C.',
      'zh-TW': '以 C 語言開發的即時終端機分享客戶端與中繼伺服器。'
    },
    category: 'runtime',
    tags: ['C', 'Terminal', 'Sharing'],
    links: [
      { title: 'Client', href: 'https://github.com/zt-mate/ztmate', primary: true },
      { title: 'Server', href: 'https://github.com/zt-mate/ztmate-server' }
    ]
  }
] as const
