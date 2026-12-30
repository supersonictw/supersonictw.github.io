export interface SocialLink {
  title: string
  href: string
  slug: string
  icon: string
  handle: string
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    title: 'GitHub',
    href: 'https://github.com/supersonictw',
    slug: 'github',
    icon: 'i-simple-icons-github',
    handle: '@supersonictw'
  },
  {
    title: 'GitLab',
    href: 'https://gitlab.com/supersonictw',
    slug: 'gitlab',
    icon: 'i-simple-icons-gitlab',
    handle: '@supersonictw'
  },
  {
    title: 'Blog',
    href: 'https://blog.shiranui.xyz',
    slug: 'blog',
    icon: 'i-lucide-book-open',
    handle: 'blog.shiranui.xyz'
  },
  {
    title: 'Medium',
    href: 'https://medium.com/@supersonictw',
    slug: 'medium',
    icon: 'i-simple-icons-medium',
    handle: '@supersonictw'
  },
  {
    title: 'Threads',
    href: 'https://threads.com/supersonictw',
    slug: 'threads',
    icon: 'i-simple-icons-threads',
    handle: '@supersonictw'
  },
  {
    title: 'Facebook',
    href: 'https://facebook.com/startw333',
    slug: 'facebook',
    icon: 'i-simple-icons-facebook',
    handle: 'startw333'
  },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/supersonictw',
    slug: 'linkedin',
    icon: 'i-simple-icons-linkedin',
    handle: 'in/supersonictw'
  }
] as const

export const PRIMARY_ALIASES = ['Nia', '倪亞', 'SuperSonic'] as const

export const EXTRA_ALIASES = [
  'SuperSonicTW',
  'Datura',
  '矽',
  '彼岸花',
  '幻狐',
  '天神'
] as const

/* 3% Flandre Scarlet crystal prism micro-accent palette (shown in Dark / Yachiyo theme) */
export const FLANDRE_PRISMS = [
  '#5CE1E6',
  '#3876F2',
  '#8C52FF',
  '#FF66C4',
  '#FF914D',
  '#FFDE59',
  '#7ED957',
  '#5CE1E6'
] as const

/* 3% Tsukimi Yachiyo moonlight gem micro-accent palette (shown in Light / Flandre theme) */
export const YACHIYO_GEMS = [
  '#E3EEFF',
  '#C7DCFE',
  '#9DC2FC',
  '#7DA5F8',
  '#5C83EC',
  '#A564E4',
  '#BE8AF1',
  '#D5B2FA'
] as const
