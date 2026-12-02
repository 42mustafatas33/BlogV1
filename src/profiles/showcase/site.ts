export interface FlipItem {
  icon: string;
  text: string;
  href?: string;
}

export interface FlipPanel {
  label: string;
  items: FlipItem[];
}

export const site = {
  siteName: 'Dijital Ajandam',
  /** Sitenin tam adresi */
  siteUrl: 'https://blogv1-5uj.pages.dev',
  siteNameEn: 'MUSTAFA.DEV',
  author: 'Mustafa',
  bio: 'Öğrenirken öğretmek: yeni konuları kavrama, deneme ve sadeleştirme defteri.',
  shortBio: 'Yeni öğrendiğim konuları not alıyor, düzenliyor ve paylaşıyorum.',
  avatar: '/images/avatar',
  /** Avatar kırpma odağı */
  avatarPosition: 'center',
  /** Varsayılan tema: 'system' | 'light' | 'dark' */
  themeDefault: 'dark' as 'system' | 'light' | 'dark',
  email: '1mustafaatas1@gmail.com',
  navigation: [
    { label: 'Ana Sayfa', href: '/', icon: 'home' },
    { label: 'Arşiv', href: '/archive', icon: 'archive' },
    { label: 'Etiketler', href: '/tags', icon: 'tag' },
    { label: 'Kategoriler', href: '/categories', icon: 'folder' },
    { label: 'Bağlantılar', href: '/links', icon: 'link' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/42mustafatas33', icon: 'github' },
  ],
  homeHero: {
    greeting: 'Merhaba, Ben Mustafa',
    titleEn: 'Öğren & Paylaş',
    tagline: 'Bilgiyi en iyi öğrenmenin yolu onu başkasına anlatmaktır.',
    intro:
      'Yeni öğrendiğim kavramları, bilgileri, teknik notları ve kendi deneyimlerimi kalıcı hale getirmek için tuttuğum dijital ajandam.',
    background: '/images/hero-bg-2.svg',
    /** Görsel üzeri yazı modu: 'auto' | 'on-dark' | 'on-light' */
    textMode: 'auto' as 'auto' | 'on-dark' | 'on-light',
  },
  pageBackdrops: {
    archive: '',
    tags: '',
    categories: '',
    links: '',
  },

  /** Sayfa başlıkları ve açıklamaları */
  pages: {
    archive: { title: 'Arşiv', titleEn: 'Arşiv', description: 'Yayınlanan tüm notlar ve yazılar kronolojik sırayla.' },
    tags: { title: 'Etiketler', titleEn: 'Etiketler', description: 'Konu başlıklarına göre ayrılmış detaylı etiketler.' },
    categories: { title: 'Kategoriler', titleEn: 'Kategoriler', description: 'Yazıların toplandığı ana çalışma alanları.' },
    links: { title: 'Bağlantılar', titleEn: 'Bağlantılar', description: 'Kullandığım araçlar, faydalı kaynaklar ve hesaplarım.' },
    notFound: {
      title: 'Sayfa Bulunamadı',
      description: 'Aradığın sayfa taşınmış veya adres hatalı girilmiş olabilir. Ana sayfadan tüm yazılara ulaşabilirsin.',
    },
  },
  currentStatus: {
    mode: 'Geliştiriyor' as 'writing' | 'Geliştiriyor' | 'available' | 'offline',
    text: 'Meraklı bir gencin öğrendiklerini ve araştırdıklarını yazdığı bu ajandaya hoşgeldiniz.',
  },
  stack: ['Git & GitHub', 'Python', 'Elektronik', 'Notlar', 'Astro'],
  /** Kategori simgeleri ve açıklamaları */
categoryMeta: {
    Tarih: {
      icon: 'book-open',
      tone: 'accent',
      description: 'Tarihsel olaylar, dönem analizleri ve uygarlık notları',
    },
    Elektronik: {
      icon: 'cpu',
      tone: 'contrast',
      description: 'Devre tasarımı, gömülü sistemler ve donanım notları',
    },
    Havacılık: {
      icon: 'rocket',
      tone: 'steel',
      description: 'Havacılık sistemleri, uçuş mekaniği ve aviyonik notları',
    },
    'Yapay Zeka': {
      icon: 'puzzle',
      tone: 'contrast',
      description: 'Makine öğrenmesi, görüntü işleme ve yapay zeka uygulamaları',
    },
    Bilim: {
      icon: 'omega',
      tone: 'accent',
      description: 'Fizik, matematik ve temel bilim kavramları',
    },
    Projeler: {
      icon: 'compass',
      tone: 'steel',
      description: 'Geliştirdiğim uygulamalar, sistemler ve teknik çalışmalar',
    },
  } as Record<string, { icon: string; tone: 'accent' | 'contrast' | 'steel'; description: string }>,
  /** Ana sayfa altındaki kayan bilgi bandı */
  flipRow: {
    interval: 3000,
    panels: [
      {
        label: 'ODAK ALANLARI',
        items: [
          { icon: 'book-open', text: 'Tarih' },
          { icon: 'rocket', text: 'Havacılık' },
          { icon: 'puzzle', text: 'Yapay Zeka' },
          { icon: 'omega', text: 'Bilim' },
          { icon: 'cpu', text: 'Elektronik' },
        ],
      },
      {
        label: 'İLETİŞİM',
        items: [
          { icon: 'github', text: 'github.com/42mustafatas33', href: 'https://github.com/42mustafatas33' },
          { icon: 'rss', text: 'RSS Akışı', href: '/rss.xml' },
        ],
      },
    ] as FlipPanel[],
  },
} as const;

export type SiteConfig = typeof site;
