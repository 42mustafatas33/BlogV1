/** 链接分组的整色色调:不配=中性;配了整组浸染为该色。纪律:彩色分组不超过 3 个 */
export type LinkGroupTone = 'accent' | 'contrast' | 'steel';

export interface LinkGroupDef {
  /** 供链接的 group 字段引用,构建期类型校验 */
  id: string;
  /** 页面显示名 */
  label: string;
  description: string;
  tone?: LinkGroupTone;
}

/** 链接分组:id 供链接的 group 字段引用,label 为页面显示名;tone 给整组浸染色调 */
export const linkGroups = [
  { id: 'towards-light', label: 'TowardsLight', description: 'Tema ve proje bağlantıları', tone: 'accent' },
  { id: 'code', label: 'Kod', description: 'Kod barındırma ve açık kaynak projeler', tone: 'steel' },
  { id: 'build', label: 'Araç Zinciri', description: 'Bu siteyi ve günlük projeleri oluşturduğum araçlar',
      tone: 'contrast'
},
  { id: 'write', label: 'Yazım', description: 'Yazı platformları ve not alma araçları',
      tone: 'steel'
},
  { id: 'explore', label: 'Keşfet', description: 'Öğrenme ve kaynak araştırma durakları'
},
  { id: 'community', label: 'Topluluk', description: 'Sık takip ettiğim topluluklar', tone: 'contrast' },
  { id: 'tools', label: 'Araçlar', description: 'Günlük kullandığım yazılımlar' },
  { id: 'elsewhere', label: 'Diğer', description: 'Beni bulabileceğiniz diğer platformlar' },
  { id: 'currently-using', label: 'Şu An Kullandıklarım', description: 'Aktif olarak kullandığım servisler' },
] as const satisfies readonly LinkGroupDef[];

export type LinkGroupId = (typeof linkGroups)[number]['id'];

export interface TechLink {
  title: string;
  description: string;
  href: string;
  /** 必须是 linkGroups 里声明过的 id;拼错会在类型检查和构建期同时报错 */
  group: LinkGroupId;
  icon?: string;
  external?: boolean;
  featured?: boolean;
  /** 首页「常用去处」展示,与 featured 独立;最多 3 个,超出构建期只取前 3 */
  home?: boolean;
  status?: string;
}

export const techLinks: TechLink[] = [
  {
    title: 'GitHub',
    description: 'Kodlar, deneyler ve bazı açık kaynak küçük projeler',
    href: 'https://github.com/iceforYuri',
    group: 'code',
    icon: 'github',
    external: true,
    featured: true,
    home: true,
    status: 'Her gün',
  },
  {
    title: 'Codeberg',
    description: 'Büyük platformlara bağlamak istemediğim bazı depolar',
    href: 'https://codeberg.org',
    group: 'code',
    icon: 'git-branch',
    external: true,
  },
  {
                                title: 'TowardsLight-Plunge',
                                description: 'TowardsLight için özel blog yönetim eklentisi',
                                href: 'https://github.com/iceforYuri/TowardsLight_extension',
                                group: 'build',
                                icon: 'puzzle',
                                external: true,
                                featured: true,
                                home: true,
                                status: 'aktif',
                              },
  {
      title: 'Astro',
      description: 'Bu blog şu an onun üzerinde çalışıyor; içerik odaklı, çok az JS gönderiyor',
      href: 'https://astro.build',
      group: 'build',
      icon: 'rocket',
      external: true,
      featured: true,
      status: 'Bu sitede',
    },
  {
      title: 'Vite',
      description: 'Günlük projelerin varsayılan derleme aracı, olağanüstü hızlı',
      href: 'https://vite.dev',
      group: 'build',
      icon: 'zap',
      external: true,
    },
  {
      title: 'MDN Web Docs',
      description: 'Web API kontrolü için ilk durak, her türlü ikincil rehberden daha güvenilir',
      href: 'https://developer.mozilla.org',
      group: 'explore',
      icon: 'book-open',
      external: true,
      featured: true
    },
  {
      title: 'web.dev',
      description: 'Performans ve kullanılabilirlik üzerine düzenli güncellenen sistem yazıları',
      href: 'https://web.dev',
      group: 'explore',
      icon: 'compass',
      external: true,
    },
  {
      title: 'Hacker News',
      description: 'Her gün başlıklara göz atıp derinlemesine okumaları şansa bırakıyorum',
      href: 'https://news.ycombinator.com',
      group: 'community',
      icon: 'message-square',
      external: true,
    },
  {
      title: 'V2EX',
      description: 'İnsanların nelerle uğraştığını takip ettiğim teknoloji topluluğu',
      href: 'https://www.v2ex.com',
      group: 'community',
      icon: 'messages-square',
      external: true,
    },
  {
      title: 'Sspai',
      description: 'Uzun yazılar yazarken sayfa düzeni ve akış için referans aldığım site',
      href: 'https://sspai.com',
      group: 'write',
      icon: 'pen-line',
      external: true,
    },
  {
      title: 'Obsidian',
      description: 'Yazı taslakları yerel Markdown dosyalarında durur, önce yazar sonra yayınlarım',
      href: 'https://obsidian.md',
      group: 'write',
      icon: 'notebook-pen',
      external: true,
      status: 'Ana not aracı',
    },
  {
      title: 'Raycast',
      description: 'Başlatıcı, pano geçmişi, pencere yönetimi — tek başına birçoğunun yerini tutuyor',
      href: 'https://www.raycast.com',
      group: 'tools',
      icon: 'command',
      external: true,
    },
  {
      title: 'Excalidraw',
      description: 'Mimari taslaklar ve el çizimi şemalar için; güzel değil hızlı olması yeterli',
      href: 'https://excalidraw.com',
      group: 'tools',
      icon: 'pen-tool',
      external: true,
    },
  {
      title: 'Mastodon',
      description: 'Bazen yazıya dönüşmeyen dağınık düşünceleri paylaştığım yer',
      href: 'https://mastodon.social',
      group: 'elsewhere',
      icon: 'at-sign',
      external: true,
    },
  {
      title: 'RSS Okuyucu',
      description: 'Blogları RSS ile takip etmek; bilgi kaynağının kontrolü bende',
      href: 'https://netnewswire.com',
      group: 'currently-using',
      icon: 'rss',
      external: true,
      status: '40+ abonelik',
    },
  {
      title: 'TowardsLight',
      description: 'nothing is impossible',
      href: 'https://towardslight.vercel.app/',
      group: 'towards-light',
      icon: 'home',
      featured: true,
    },
  {
      title: 'TowardsLight Kişisel Site',
      description: 'Kişisel blog, göz atabilirsiniz!',
      href: 'https://towardslightcontent.vercel.app/',
      group: 'towards-light',
      icon: 'archive',
      external: true,
      featured: true,
      status: 'güncelleniyor',
      home: true,
    },
];

// 构建期校验:group 引用了未声明的分组 id 时直接报错,避免链接静默消失
const declaredGroups = new Set<string>(linkGroups.map((g) => g.id));
for (const link of techLinks) {
  if (!declaredGroups.has(link.group)) {
    throw new Error(`[links] "${link.title}" 的 group "${link.group}" 未在 linkGroups 中声明`);
  }
}

export function linksByGroup() {
  return linkGroups.map((g) => ({ ...g, links: techLinks.filter((l) => l.group === g.id) }));
}
