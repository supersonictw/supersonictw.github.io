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
    interests: string
    locale: string
    languageLabel: string
  }
  curtain: {
    home: string
    gallery: string
    interests: string
    locale: string
    notFound: string
    flandreCaption: string
  }
  rail: {
    roseWhisper: string
    flandreWhisper: string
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
  interests: {
    heading: string
    subtitle: string
    filterAll: string
    motionOn: string
    motionOff: string
    ragdoll: {
      title: string
      sub: string
      hint: string
      purr: string
      petCount: string
      desc: string
    }
    cloudBuddy: {
      title: string
      sub: string
      hint: string
      happy: string
      desc: string
    }
    usagi: {
      title: string
      sub: string
      hint: string
      cheer: string
      count: string
      desc: string
    }
    shiranui: {
      title: string
      sub: string
      hint: string
      dance: string
      count: string
      desc: string
    }
    flandre: {
      title: string
      sub: string
      hint: string
      glow: string
      count: string
      desc: string
    }
    musicDeck: {
      title: string
      label: string
      playingHint: string
      previewOpen: string
      previewClose: string
      tracks: Array<{
        id: string
        title: string
        artist: string
        badge: string
        detail: string
        tags: string[]
        youtubeId?: string
      }>
    }
    categories: Array<{
      key: 'anime' | 'games' | 'art'
      label: string
      title: string
      icon: string
      accent: 'yachiyo' | 'moonmist' | 'torii'
      items: Array<{
        id: string
        name: string
        badge?: string
        detail: string
        tags?: string[]
        special?: 'flandre' | 'csp' | 'shiranui' | 'kaguya'
      }>
    }>
    filterCute: string
    filterMusic: string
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
    filterCommunity: string
    filterTools: string
    orgAll: string
    projectCount: string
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
    brandTitle: '不知火',
    brandSubtitle: 'SHIRANUI',
    fullName: '不知火 Shiranui',
    nav: {
      home: '首頁',
      gallery: '我的作品們',
      interests: '興趣愛好',
      locale: '切換語言',
      languageLabel: '正體中文'
    },
    curtain: {
      home: '不知火 Shiranui',
      gallery: '月夜見 · 不知火',
      interests: '興趣與喜好',
      locale: '湖之善良魔女',
      notFound: '躲起來偷偷睡覺 zz',
      flandreCaption: '綺麗な舞台の出来上がり 私独り其処で踊る'
    },
    rail: {
      roseWhisper: '湖之善良魔女',
      flandreWhisper: '私独り其処で踊る'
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
    interests: {
      heading: '興趣與喜好',
      subtitle: '收錄平時最喜歡的萌物、動漫、遊戲、音樂與繪畫日常',
      filterAll: '全部',
      filterCute: '萌物與本命',
      filterMusic: '音樂歌單',
      motionOn: '動態中',
      motionOff: '已靜止',
      ragdoll: {
        title: '布偶貓',
        sub: 'Ragdoll',
        hint: '點點牠摸摸頭',
        purr: '呼嚕呼嚕...',
        petCount: '已摸頭',
        desc: '毫無懸念最愛的貓咪品種，透亮藍眼睛加上蓬鬆毛絨，看一眼就能瞬間被療癒。'
      },
      cloudBuddy: {
        title: '大耳狗喜拿',
        sub: 'Cinnamoroll',
        hint: '點一下飛高高',
        happy: '軟綿綿~',
        desc: '超喜歡軟萌的三麗鷗大耳狗，偶爾會關注限定快閃店周邊、聯名特展與主題市集。'
      },
      usagi: {
        title: '烏薩奇',
        sub: 'Chiikawa · Usagi',
        hint: '點一下一起呀哈',
        cheer: '呀哈!',
        count: '元氣',
        desc: '《吉伊卡哇》裡最自由奔放又充滿元氣的小兔子，無厘頭的「呀哈！」總能瞬間掃光疲憊。'
      },
      shiranui: {
        title: '不知火',
        sub: '離島蝶焰 · Shiranui',
        hint: '點一下起舞蝶焰',
        dance: '蝶舞離歌...',
        count: '點燃蝶焰',
        desc: '《決戰！平安京》最長情的本命角色，夜色月影下翩然飛舞的緋紅蝶焰，也是陪伴多年的代表意象。'
      },
      flandre: {
        title: '芙蘭朵露',
        sub: '七色結晶 · Flandre',
        hint: '點一下折射結晶',
        glow: '七色微光...',
        count: '結晶折射',
        desc: '《東方 Project》長期不變的本命角色，最喜歡那雙如彩色玻璃般閃耀的七色水晶之翼與紅魔館氛圍。'
      },
      musicDeck: {
        title: '音樂、同人社團與歌手',
        label: '音樂歌單',
        playingHint: '點選曲目切換焦點',
        previewOpen: '展開試聽',
        previewClose: '收合播放器',
        tracks: [
          {
            id: 'hoshifuru-umi',
            title: '〈星降る海〉',
            artist: 'Aqu3ra / 月見ヤチヨ',
            badge: 'CV. 早見沙織',
            detail: '澄澈且帶有餘韻的《超時空輝耀姬！》劇中主旋律，現在最常單曲循環的一首。',
            tags: ['劇中歌', '月夜見'],
            youtubeId: 'h5XQqKuek5A'
          },
          {
            id: 'hiiro-gekka',
            title: '〈緋色月下、狂咲ノ絶〉',
            artist: 'EastNewSound',
            badge: '2017 nayuta ver.',
            detail: '最推崇的東方同人音樂社團與神曲，尤其最愛 2017 年 nayuta 演唱版本。',
            tags: ['東方同人電音', '經典神曲'],
            youtubeId: 'a_RcadbsFRc'
          },
          {
            id: 'tuki',
            title: 'tuki.（ツキ）',
            artist: '日本創作女歌手',
            badge: 'Live 關注',
            detail: '喜歡具穿透力與細膩情感的嗓音，持續關注演唱會與台灣場次動態。',
            tags: ['J-Pop', '日系女聲']
          },
          {
            id: 'everyday-vibe',
            title: '日常循環曲風',
            artist: '個人播放清單',
            badge: '抒情與電音',
            detail: '偏愛細膩具故事感的日系女聲、東方同人電音／抒情改編，以及溫柔的療癒系樂曲。',
            tags: ['日系女聲', '抒情改編', '療癒系']
          }
        ]
      },
      categories: [
        {
          key: 'anime',
          label: '動漫作品',
          title: '動漫、輕小說與喜愛角色',
          icon: 'i-lucide-sparkles',
          accent: 'yachiyo',
          items: [
            {
              id: 'kaguya',
              name: '《超時空輝耀姬！》',
              badge: '月見八千代',
              detail: '最貼近現在整體形象的世界觀與角色，喜歡月夜見通透的氛圍與演出。',
              tags: ['動畫電影', '月夜見'],
              special: 'kaguya'
            },
            {
              id: 'touhou',
              name: '《東方 Project》',
              badge: '芙蘭朵露·斯卡雷特',
              detail: '長期不變的本命角色，喜歡七色水晶翅膀的意象與紅魔館同人文化。',
              tags: ['本命角色', '同人專場'],
              special: 'flandre'
            },
            {
              id: 'ngnl',
              name: '《遊戲人生》',
              badge: '休比 & 里克',
              detail: '從本篇到劇場版 ZERO 都非常喜愛，尤其深深喜歡休比與里克之間的羈絆。',
              tags: ['No Game No Life', 'ZERO']
            },
            {
              id: 'sao',
              name: '《刀劍神域》',
              badge: '結城明日奈 / 亞絲娜',
              detail: '入坑多年始終印象深刻的作品，特別喜歡明日奈溫柔又堅定的角色魅力。',
              tags: ['SAO', '亞絲娜']
            },
            {
              id: 'dal',
              name: '《約會大作戰》',
              badge: '狂三 · 琴里 · 夜刀神十香',
              detail: '長期喜愛並持續關注的系列，特別喜歡時崎狂三、五河琴里與夜刀神十香。',
              tags: ['時崎狂三', '五河琴里', '夜刀神十香']
            },
            {
              id: 'chuunibyou',
              name: '《中二病也想談戀愛！》',
              badge: '小鳥遊六花 · 邪王真眼',
              detail: '爆裂吧現實、粉碎吧精神——中二又真摯的青春日常與邪王真眼最強！',
              tags: ['邪王真眼', '京阿尼']
            },
            {
              id: 'neptunia',
              name: '《超次元戰記 戰機少女》',
              badge: '涅普迪努',
              detail: '充滿元氣與電波吐槽的超次元世界觀，主角涅普迪努的開朗風格非常討喜。',
              tags: ['超次元', '涅普迪努']
            },
            {
              id: 'soraoto',
              name: '《天降之物》',
              badge: '經典作品',
              detail: '笑中帶淚的經典人造天使故事，日常搞笑與催淚反差令人難忘。',
              tags: ['經典動畫', '人造天使']
            },
            {
              id: 'accel-world',
              name: '《加速世界》',
              badge: '加速世界',
              detail: '令人熱血的加速對戰世界觀與角色成長故事，與 SAO 同世界觀彩蛋百看不厭。',
              tags: ['科幻', '加速對戰']
            },
            {
              id: 'rose-witch',
              name: '《你好，身為魔女的我，被心上人委託製作迷情藥》',
              badge: '蘿賽 · 湖之善良魔女',
              detail: '喜歡湖畔隱居魔女的溫柔氣質與輕快戀愛日常。',
              tags: ['輕小說', '湖之善良魔女']
            }
          ]
        },
        {
          key: 'games',
          label: '遊戲清單',
          title: '常玩與喜愛的遊戲',
          icon: 'i-lucide-gamepad-2',
          accent: 'moonmist',
          items: [
            {
              id: 'onmyoji-arena',
              name: '《決戰！平安京》',
              badge: '不知火',
              detail: '陪伴很久的 MOBA 作品，本命角色就是不知火，我的名號也是源自於此。',
              tags: ['MOBA', '和風', '不知火'],
              special: 'shiranui'
            },
            {
              id: 'pubg',
              name: '《絕地求生》',
              badge: 'PUBG',
              detail: '緊張刺激的戰術競技吃雞體驗，重視走位、聽聲辨位與隊友配合。',
              tags: ['FPS', '大逃殺']
            },
            {
              id: 'cs2',
              name: '《CS2》',
              badge: 'Counter-Strike 2',
              detail: '純粹講究槍法、道具投擲與殘局博弈的經典競技射擊遊戲。',
              tags: ['FPS', '競技射擊']
            },
            {
              id: 'pubgm',
              name: '《絕地求生 M》',
              badge: 'PUBG MOBILE',
              detail: '隨時開局就能打上一場的行動端吃雞戰場。',
              tags: ['手遊', '大逃殺']
            },
            {
              id: 'genshin',
              name: '《原神》',
              badge: '主線劇情',
              detail: '持續遊玩並追蹤提瓦特七國的主線故事、音樂與角色劇情。',
              tags: ['開放世界', 'RPG']
            },
            {
              id: 'hi3',
              name: '《崩壞 3rd》',
              badge: 'Honkai Impact 3rd',
              detail: '動作打擊感與長篇情感敘事兼具的經典崩壞系列。',
              tags: ['動作', '劇情向']
            },
            {
              id: 'hsr',
              name: '《崩壞：星穹鐵道》',
              badge: 'Honkai: Star Rail',
              detail: '搭乘星穹列車穿梭群星的太空喜劇與回合制冒險。',
              tags: ['回合制', '太空冒險']
            },
            {
              id: 'blue-archive',
              name: '《蔚藍檔案》',
              badge: 'Blue Archive',
              detail: '清新明亮的學園都市氛圍、角色互動與令人驚豔的電子配樂。',
              tags: ['學園', '劇情與音樂']
            },
            {
              id: 'identity-v',
              name: '《第五人格》',
              badge: '非對稱競技',
              detail: '熟悉求生者（祭司、園丁等）玩法、公共地圖互動與各季精華皮膚。',
              tags: ['非對稱對抗', '哥德美術']
            }
          ]
        },
        {
          key: 'art',
          label: '繪畫與藝文',
          title: '電繪創作、詩詞與展會',
          icon: 'i-lucide-palette',
          accent: 'yachiyo',
          items: [
            {
              id: 'csp',
              name: '數位插畫創作',
              badge: 'Clip Studio Paint',
              detail: '平時會使用 CSP 畫數位插畫，喜歡把腦中的畫面與角色氛圍親手畫下來。',
              tags: ['電繪', 'CSP'],
              special: 'csp'
            },
            {
              id: 'poetry',
              name: '古典詩詞與東方美學',
              badge: '王國維《人間詞話》',
              detail: '喜愛古典詞句的留白與意境，特別喜歡王國維的詞作與傳統東方美學展覽。',
              tags: ['古典詩詞', '文史講座']
            },
            {
              id: 'exhibitions',
              name: '插畫展、文創市集與同人展',
              badge: '週末逛展',
              detail: '關注台北插畫藝術節、獨立插畫文創展覽，以及 FF、CWT 與東方 Project 專場同人展會。',
              tags: ['FF / CWT', '插畫展', '文創市集']
            }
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
      filterCommunity: '開源組織',
      filterTools: '工具系統',
      orgAll: '全部組織',
      projectCount: '個專案',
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
    brandTitle: '不知火',
    brandSubtitle: 'SHIRANUI',
    fullName: '不知火 Shiranui',
    nav: {
      home: 'Home',
      gallery: 'Gallery',
      interests: 'Interests',
      locale: 'Language',
      languageLabel: 'English'
    },
    curtain: {
      home: '不知火 Shiranui',
      gallery: 'Tsukuyomi · Shiranui',
      interests: 'Interests & Favorites',
      locale: 'Good Witch of the Lake',
      notFound: 'Hiding away for a nap zz',
      flandreCaption: '綺麗な舞台の出来上がり 私独り其処で踊る'
    },
    rail: {
      roseWhisper: '湖之善良魔女',
      flandreWhisper: '私独り其処で踊る'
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
    interests: {
      heading: 'Interests & Favorites',
      subtitle: 'Fluffy companions, anime, games, music, digital art, and exhibitions.',
      filterAll: 'All',
      filterCute: 'Featured Stage',
      filterMusic: 'Music',
      motionOn: 'Motion On',
      motionOff: 'Paused',
      ragdoll: {
        title: 'Ragdoll Cat',
        sub: 'Favorite Breed',
        hint: 'Tap to pet',
        purr: 'purr...',
        petCount: 'Pets',
        desc: 'All-time favorite feline — sapphire-blue eyes, soft fluffy coat, and instant comfort.'
      },
      cloudBuddy: {
        title: 'Cinnamoroll',
        sub: 'Sanrio',
        hint: 'Tap to hop',
        happy: 'fluffy~',
        desc: 'Soft white-eared puppy from Sanrio — keeping an eye on pop-up shops and themed exhibitions.'
      },
      usagi: {
        title: 'Usagi',
        sub: 'Chiikawa',
        hint: 'Tap for YAHA',
        cheer: 'YAHA!',
        count: 'Energy',
        desc: 'The chaotic, carefree yellow rabbit from Chiikawa — boundless energy that brightens any day.'
      },
      shiranui: {
        title: 'Shiranui',
        sub: 'Crimson Butterflies',
        hint: 'Tap to kindle embers',
        dance: 'Ember Dance...',
        count: 'Embers',
        desc: 'My longtime main from Onmyoji Arena — crimson-gold fire butterflies dancing over moonlit waves.'
      },
      flandre: {
        title: 'Flandre Scarlet',
        sub: 'Seven Prisms · Touhou',
        hint: 'Tap to refract crystals',
        glow: 'Prism Glow...',
        count: 'Refractions',
        desc: 'My all-time Touhou Project favorite — captivated by the stained-glass rainbow crystal wings and Scarlet Devil Mansion aesthetic.'
      },
      musicDeck: {
        title: 'Music, Circles & Artists',
        label: 'Music',
        playingHint: 'Select a track to spotlight',
        previewOpen: 'Play Preview',
        previewClose: 'Hide Player',
        tracks: [
          {
            id: 'hoshifuru-umi',
            title: 'Hoshifuru Umi',
            artist: 'Aqu3ra / Tsukimi Yachiyo',
            badge: 'CV. Saori Hayami',
            detail: 'Clear, ethereal centerpiece song from Cosmic Princess Kaguya! — constantly on repeat.',
            tags: ['Insert Song', 'Tsukuyomi'],
            youtubeId: 'h5XQqKuek5A'
          },
          {
            id: 'hiiro-gekka',
            title: 'Hiiro Gekka, Kyousai no Zetsu',
            artist: 'EastNewSound',
            badge: '2017 nayuta ver.',
            detail: 'Favorite Touhou doujin circle and anthem, especially the 2017 nayuta vocal version.',
            tags: ['Touhou Arrange', 'Anthem'],
            youtubeId: 'a_RcadbsFRc'
          },
          {
            id: 'tuki',
            title: 'tuki.',
            artist: 'Japanese Singer-Songwriter',
            badge: 'Live Watchlist',
            detail: 'Drawn to her piercing, expressive voice and following live tour announcements.',
            tags: ['J-Pop', 'J-Vocals']
          },
          {
            id: 'everyday-vibe',
            title: 'Everyday Listening',
            artist: 'Personal Rotation',
            badge: 'Ballads & Electronic',
            detail: 'Expressive Japanese female vocals, Touhou electronic & ballad arranges, and calm melodies.',
            tags: ['J-Vocals', 'Arranges', 'Chill']
          }
        ]
      },
      categories: [
        {
          key: 'anime',
          label: 'Anime',
          title: 'Anime, Light Novels & Characters',
          icon: 'i-lucide-sparkles',
          accent: 'yachiyo',
          items: [
            {
              id: 'kaguya',
              name: 'Cosmic Princess Kaguya!',
              badge: 'Tsukimi Yachiyo',
              detail: 'The luminous Tsukuyomi atmosphere and character closest to my current persona.',
              tags: ['Anime Film', 'Tsukuyomi'],
              special: 'kaguya'
            },
            {
              id: 'touhou',
              name: 'Touhou Project',
              badge: 'Flandre Scarlet',
              detail: 'All-time favorite character — drawn to the seven-prism wings and doujin culture.',
              tags: ['Favorite Character', 'Doujin Events'],
              special: 'flandre'
            },
            {
              id: 'ngnl',
              name: 'No Game No Life',
              badge: 'Schwi & Riku',
              detail: 'Loved both the main series and the Zero film, especially the bond between Schwi and Riku.',
              tags: ['NGNL', 'Zero']
            },
            {
              id: 'sao',
              name: 'Sword Art Online',
              badge: 'Asuna Yuuki',
              detail: 'A lasting favorite — especially drawn to Asuna’s gentle yet unwavering strength.',
              tags: ['SAO', 'Asuna']
            },
            {
              id: 'dal',
              name: 'Date A Live',
              badge: 'Kurumi · Kotori · Tohka',
              detail: 'Longtime favorite series, especially Kurumi Tokisaki, Kotori Itsuka, and Tohka Yatogami.',
              tags: ['Kurumi', 'Kotori', 'Tohka']
            },
            {
              id: 'chuunibyou',
              name: 'Love, Chunibyo & Other Delusions!',
              badge: 'Rikka · Wicked Lord Shingan',
              detail: 'Banish this world! Heartfelt everyday comedy and Rikka’s iconic Wicked Lord Shingan.',
              tags: ['Wicked Eye', 'KyoAni']
            },
            {
              id: 'neptunia',
              name: 'Hyperdimension Neptunia',
              badge: 'Neptune',
              detail: 'Energetic fourth-wall humor and colorful world led by Neptune.',
              tags: ['Neptunia', 'Neptune']
            },
            {
              id: 'soraoto',
              name: "Heaven's Lost Property",
              badge: 'Classic Series',
              detail: 'A classic angeloid story balancing slapstick comedy with deeply emotional turns.',
              tags: ['Classic Anime', 'Angeloid']
            },
            {
              id: 'accel-world',
              name: 'Accel World',
              badge: 'Brain Burst',
              detail: 'High-stakes accelerated battles and character growth sharing threads with SAO.',
              tags: ['Sci-Fi', 'Action']
            },
            {
              id: 'rose-witch',
              name: 'The Witch Who Was Asked to Make a Love Potion',
              badge: 'Rose · Good Witch of the Lake',
              detail: 'Fond of the gentle lakeside witch and cozy romantic storytelling.',
              tags: ['Light Novel', 'Good Witch']
            }
          ]
        },
        {
          key: 'games',
          label: 'Games',
          title: 'Games I Play & Enjoy',
          icon: 'i-lucide-gamepad-2',
          accent: 'moonmist',
          items: [
            {
              id: 'onmyoji-arena',
              name: 'Onmyoji Arena',
              badge: 'Shiranui',
              detail: 'Longtime MOBA favorite with Shiranui as my all-time main — also the origin of my handle.',
              tags: ['MOBA', 'Japanese Fantasy', 'Shiranui'],
              special: 'shiranui'
            },
            {
              id: 'pubg',
              name: 'PUBG: BATTLEGROUNDS',
              badge: 'PUBG',
              detail: 'Tactical battle royale focused on positioning, sound cues, and squad coordination.',
              tags: ['FPS', 'Battle Royale']
            },
            {
              id: 'cs2',
              name: 'Counter-Strike 2',
              badge: 'CS2',
              detail: 'Pure competitive tactical shooter built on aim, utility, and clutch play.',
              tags: ['FPS', 'Tactical']
            },
            {
              id: 'pubgm',
              name: 'PUBG MOBILE',
              badge: 'Mobile',
              detail: 'Quick pick-up-and-play battle royale matches anytime on the go.',
              tags: ['Mobile', 'Battle Royale']
            },
            {
              id: 'genshin',
              name: 'Genshin Impact',
              badge: 'Main Story',
              detail: 'Following the storyline, music, and character quests across Teyvat.',
              tags: ['Open World', 'RPG']
            },
            {
              id: 'hi3',
              name: 'Honkai Impact 3rd',
              badge: 'HI3',
              detail: 'Fast-paced action combat paired with long-form emotional storytelling.',
              tags: ['Action', 'Story']
            },
            {
              id: 'hsr',
              name: 'Honkai: Star Rail',
              badge: 'HSR',
              detail: 'Space fantasy turn-based adventure aboard the Astral Express.',
              tags: ['Turn-Based', 'Space Fantasy']
            },
            {
              id: 'blue-archive',
              name: 'Blue Archive',
              badge: 'Kivotos',
              detail: 'Bright academy-city vibe, character stories, and standout electronic soundtracks.',
              tags: ['Academy', 'Soundtrack']
            },
            {
              id: 'identity-v',
              name: 'Identity V',
              badge: 'Asymmetrical',
              detail: 'Survivor gameplay (Priestess, Gardener), public map hangouts, and essence skins.',
              tags: ['1v4', 'Gothic Art']
            }
          ]
        },
        {
          key: 'art',
          label: 'Art & Events',
          title: 'Illustration, Poetry & Exhibitions',
          icon: 'i-lucide-palette',
          accent: 'yachiyo',
          items: [
            {
              id: 'csp',
              name: 'Digital Illustration',
              badge: 'Clip Studio Paint',
              detail: 'Drawing digital illustrations in CSP to bring favorite scenes and character moods to life.',
              tags: ['Digital Art', 'CSP'],
              special: 'csp'
            },
            {
              id: 'poetry',
              name: 'Classical Poetry & Aesthetics',
              badge: 'Wang Guowei',
              detail: 'Appreciating the quiet imagery of classical Chinese ci poetry and East Asian aesthetics.',
              tags: ['Classical Poetry', 'Talks']
            },
            {
              id: 'exhibitions',
              name: 'Art Fairs & Doujin Conventions',
              badge: 'Weekend Outings',
              detail: 'Exploring Taipei illustration festivals, creative markets, and doujin conventions (FF, CWT, Touhou events).',
              tags: ['FF / CWT', 'Illustration Fair', 'Markets']
            }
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
      filterCommunity: 'Open Source Org',
      filterTools: 'Systems & Tools',
      orgAll: 'All Orgs',
      projectCount: 'projects',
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
