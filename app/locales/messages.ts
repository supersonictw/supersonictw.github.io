export type SiteLocale = 'zh-TW' | 'en'

export interface TalentPillar {
  key: string
  icon: string
  accent: 'yachiyo' | 'moonmist' | 'torii'
  title: string
  points: string[]
}

export interface LocaleMessages {
  brandTitle: string
  brandSubtitle: string
  fullName: string
  nav: {
    home: string
    gallery: string
    locale: string
    languageLabel: string
  }
  curtain: {
    home: string
    gallery: string
    locale: string
    notFound: string
  }
  rail: {
    roseWhisper: string
  }
  hero: {
    headline: string
    subhead: string
    ctaPrimary: string
    ctaSecondary: string
  }
  profile: {
    aka: string
    bio: string[]
  }
  talents: {
    heading: string
    pillars: TalentPillar[]
  }
  social: {
    heading: string
    description: string
  }
  contact: {
    heading: string
    description: string
    button: string
  }
  credit: {
    heading: string
    avatarNotice: string
    videoCaption: string
  }
  gallery: {
    heading: string
    description: string
    searchPlaceholder: string
    filterAll: string
    filterProtocol: string
    filterRuntime: string
    filterWeb: string
    emptyTitle: string
    emptyDescription: string
    clearFilter: string
    linkDemo: string
    linkSource: string
  }
  localePage: {
    heading: string
    description: string
    currentBadge: string
    returnHome: string
  }
  errorPage: {
    heading: string
    description: string
    returnHome: string
  }
}

export const MESSAGES: Record<SiteLocale, LocaleMessages> = {
  'zh-TW': {
    brandTitle: '倪亞',
    brandSubtitle: 'NIA',
    fullName: 'Nia 倪亞',
    nav: {
      home: '首頁',
      gallery: '我的作品們',
      locale: '切換語言',
      languageLabel: '正體中文'
    },
    curtain: {
      home: 'Nia 倪亞',
      gallery: '月夜見 · Nia',
      locale: '湖之善良魔女',
      notFound: '躲起來偷偷睡覺 zz'
    },
    rail: {
      roseWhisper: '湖之善良魔女'
    },
    hero: {
      headline: '一位活躍於網際網路的文字工作者',
      subhead: '投身致力於極具魅力與魔幻力量的開放原始碼社群',
      ctaPrimary: '我的作品們',
      ctaSecondary: '追蹤我'
    },
    profile: {
      aka: '又名',
      bio: [
        '系統架構師兼分散式基礎建設工程師',
        '以 Go、Zig 與 Bun 打造高併發系統與網路執行階段',
        '深耕現代密碼學、零信任基礎設施及 Linux 核心環境',
        '熱衷於瀏覽器虛擬化、系統級程式設計與網路通訊協定工程'
      ]
    },
    talents: {
      heading: '我的才能',
      pillars: [
        {
          key: 'distributed',
          icon: 'i-lucide-boxes',
          accent: 'yachiyo',
          title: '分散式系統',
          points: [
            '以 Go、Zig 與 Bun 打造高併發執行階段',
            '擁抱原生 Web 標準 API 與極小化相依性',
            '設計低延遲網路服務與事件驅動架構'
          ]
        },
        {
          key: 'security',
          icon: 'i-lucide-shield-check',
          accent: 'moonmist',
          title: '資安與密碼學',
          points: [
            '落實嚴謹密碼學協定與 RFC 標準實作',
            '採用 Curve25519 與 Argon2id 的現代無密碼身分驗證',
            '建構自動化私有憑證與 ACME 的零信任安全體系'
          ]
        },
        {
          key: 'cloud-native',
          icon: 'i-lucide-server',
          accent: 'yachiyo',
          title: '雲原生與 Linux 核心',
          points: [
            '維運 Proxmox VE 裸機叢集與 Alpine Linux',
            '針對虛擬化環境深入調校 linux-virt 核心',
            '透過 WireGuard 覆蓋網路與容器技術實現安全互聯'
          ]
        },
        {
          key: 'protocol',
          icon: 'i-lucide-git-fork',
          accent: 'torii',
          title: '通訊協定與虛擬化',
          points: [
            '於前端實現執行 Linux 核心的瀏覽器虛擬化',
            'Binary HTTP、Thrift 與自研通訊協定工程',
            '持續貢獻上游開放原始碼生態系與核心系統'
          ]
        }
      ]
    },
    social: {
      heading: '追蹤我',
      description: '歡迎使用這些社交媒體來追蹤或聯繫我'
    },
    contact: {
      heading: '需要找我？',
      description: '如果您有任何問題或合作討論，請隨時與我聯繫',
      button: 'supersonic@livemail.tw'
    },
    credit: {
      heading: '我的大頭貼版權聲明',
      avatarNotice: '這張圖片是源自於《超時空輝耀姬！》的角色。僅作為我的大頭貼供個人使用，無營利用途。',
      videoCaption: '星降る海 — Aqu3ra / 月見ヤチヨ (CV. 早見沙織)'
    },
    gallery: {
      heading: '我的作品們',
      description: '這裡展示了我的部分專案與開源實驗作品',
      searchPlaceholder: '搜尋專案名稱或關鍵字...',
      filterAll: '全部',
      filterProtocol: '協定與後端',
      filterRuntime: '虛擬化與核心',
      filterWeb: '網頁實驗',
      emptyTitle: '找不到符合條件的專案',
      emptyDescription: '試著清除搜尋條件或切換分類檢視全部作品。',
      clearFilter: '顯示全部專案',
      linkDemo: '前往體驗',
      linkSource: '原始碼'
    },
    localePage: {
      heading: '切換語言',
      description: '請選擇您偏好的顯示語言',
      currentBadge: '目前使用中',
      returnHome: '返回首頁'
    },
    errorPage: {
      heading: '找不到頁面',
      description: '您尋找的頁面不存在，也許它躲起來偷偷睡覺了。',
      returnHome: '返回首頁'
    }
  },
  en: {
    brandTitle: '倪亞',
    brandSubtitle: 'NIA',
    fullName: 'Nia 倪亞',
    nav: {
      home: 'Home',
      gallery: 'Gallery',
      locale: 'Language',
      languageLabel: 'English'
    },
    curtain: {
      home: 'Nia 倪亞',
      gallery: 'Tsukuyomi · Nia',
      locale: 'Good Witch of the Lake',
      notFound: 'Hiding away for a nap zz'
    },
    rail: {
      roseWhisper: '湖之善良魔女'
    },
    hero: {
      headline: 'The Composer of Internet',
      subhead: 'The one who is working on the romantic opensource community.',
      ctaPrimary: 'Explore Gallery',
      ctaSecondary: 'Follow Me'
    },
    profile: {
      aka: 'aka.',
      bio: [
        'Systems Architect & Distributed Infrastructure Engineer.',
        'Crafting high-concurrency systems & network runtimes with Go, Zig, and Bun.',
        'Deep expertise in Modern Cryptography, Zero-Trust Infrastructure, and Linux Runtimes.',
        'Passionate about Browser Virtualization, Systems Programming, and Protocol Engineering.'
      ]
    },
    talents: {
      heading: 'My Talents',
      pillars: [
        {
          key: 'distributed',
          icon: 'i-lucide-boxes',
          accent: 'yachiyo',
          title: 'Distributed Systems',
          points: [
            'Crafting high-concurrency runtimes with Go, Zig, and Bun.',
            'Embracing Web Standard APIs and minimal runtime dependencies.',
            'Designing low-latency network services and event-driven architecture.'
          ]
        },
        {
          key: 'security',
          icon: 'i-lucide-shield-check',
          accent: 'moonmist',
          title: 'Security & Cryptography',
          points: [
            'Implementing strict cryptographic protocols and RFC standards.',
            'Modern passwordless authentication with Curve25519 & Argon2id.',
            'Zero-Trust security models with automated Private CA and ACME.'
          ]
        },
        {
          key: 'cloud-native',
          icon: 'i-lucide-server',
          accent: 'yachiyo',
          title: 'Cloud-Native & Linux Runtimes',
          points: [
            'Managing bare-metal Proxmox VE clusters with Alpine Linux.',
            'Kernel optimization with virtualized linux-virt runtimes.',
            'Overlay networking via WireGuard and container orchestration.'
          ]
        },
        {
          key: 'protocol',
          icon: 'i-lucide-git-fork',
          accent: 'torii',
          title: 'Protocol & Virtualization',
          points: [
            'Browser virtualization running Linux in client-side runtimes.',
            'Binary HTTP, Thrift, and custom network protocol engineering.',
            'Contributing to upstream open source ecosystems and core systems.'
          ]
        }
      ]
    },
    social: {
      heading: 'Follow Me',
      description: 'Welcome to follow or reach out through these social channels.'
    },
    contact: {
      heading: 'Keep in Touch',
      description: 'If you have questions or want to collaborate, feel free to send an email.',
      button: 'supersonic@livemail.tw'
    },
    credit: {
      heading: 'Copyright of My Avatar',
      avatarNotice:
        'The image is a character from <Cosmic Princess Kaguya!>. Used strictly for personal non-profit avatar purposes.',
      videoCaption: 'Hoshifuru Umi — Aqu3ra / Tsukimi Yachiyo (CV. Saori Hayami)'
    },
    gallery: {
      heading: 'Gallery',
      description: 'Selected side projects and open-source experiments.',
      searchPlaceholder: 'Search projects or tags...',
      filterAll: 'All',
      filterProtocol: 'Protocol & Backend',
      filterRuntime: 'Virtualization & Runtime',
      filterWeb: 'Web Experiments',
      emptyTitle: 'No matching projects',
      emptyDescription: 'Clear your search query or switch category to view all projects.',
      clearFilter: 'Show all projects',
      linkDemo: 'Launch',
      linkSource: 'Source Code'
    },
    localePage: {
      heading: 'Switch Language',
      description: 'Select the display language you prefer.',
      currentBadge: 'Active',
      returnHome: 'Return Home'
    },
    errorPage: {
      heading: 'Page Not Found',
      description: 'The resource you are looking for could not be found.',
      returnHome: 'Return Home'
    }
  }
}
