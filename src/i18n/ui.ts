export const languages = {
  tr: 'Türkçe',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';

export const ui = {
  tr: {
    'nav.home': 'Hakkımda',
    'nav.publications': 'Yayınlar',
    'nav.courses': 'Ders Materyalleri',
    'nav.phd': 'Doktora Notları',
    'nav.blog': 'Blog',

    'home.cta.publications': 'Yayınları gör',
    'home.cta.courses': 'Ders materyalleri',

    'home.research': 'Araştırma Alanları',
    'home.links': 'Bağlantılar',
    'home.latest': 'Son Yazılar',
    'home.sections': 'Bölümler',

    'pub.title': 'Yayınlar & Makaleler',
    'pub.intro': 'Makaleler, bildiriler ve diğer akademik çalışmalar.',
    'pub.pdf': 'PDF',
    'pub.doi': 'DOI',
    'pub.link': 'Bağlantı',
    'pub.abstract': 'Özet',
    'pub.empty': 'Henüz yayın eklenmedi.',
    'pub.type.journal': 'Dergi Makalesi',
    'pub.type.conference': 'Konferans Bildirisi',
    'pub.type.thesis': 'Tez',
    'pub.type.preprint': 'Ön Baskı',
    'pub.type.other': 'Diğer',

    'courses.title': 'Ders Materyalleri',
    'courses.intro': 'Verdiğim derslere ait notlar, slaytlar ve örnekler.',
    'courses.empty': 'Henüz ders materyali eklenmedi.',
    'courses.level.lisans': 'Lisans',
    'courses.level.yuksek-lisans': 'Yüksek Lisans',
    'courses.level.doktora': 'Doktora',

    'phd.title': 'Doktora Ders Notları & Uygulamaları',
    'phd.intro': 'Doktora sürecinde aldığım derslere ait notlar, örnekler ve uygulamalar.',
    'phd.empty': 'Henüz içerik eklenmedi.',
    'phd.course': 'Ders',

    'blog.title': 'Blog & Yazılar',
    'blog.intro': 'Notlar, düşünceler ve yazılar.',
    'blog.empty': 'Henüz yazı eklenmedi.',
    'blog.readmore': 'Devamını oku',
    'blog.back': '← Tüm yazılar',

    'footer.rights': 'Tüm hakları saklıdır.',
    'common.backHome': '← Ana sayfa',
  },
  en: {
    'nav.home': 'About',
    'nav.publications': 'Publications',
    'nav.courses': 'Teaching',
    'nav.phd': 'PhD Notes',
    'nav.blog': 'Blog',

    'home.cta.publications': 'View publications',
    'home.cta.courses': 'Teaching materials',

    'home.research': 'Research Interests',
    'home.links': 'Links',
    'home.latest': 'Latest Posts',
    'home.sections': 'Sections',

    'pub.title': 'Publications & Papers',
    'pub.intro': 'Articles, proceedings and other academic work.',
    'pub.pdf': 'PDF',
    'pub.doi': 'DOI',
    'pub.link': 'Link',
    'pub.abstract': 'Abstract',
    'pub.empty': 'No publications added yet.',
    'pub.type.journal': 'Journal Article',
    'pub.type.conference': 'Conference Paper',
    'pub.type.thesis': 'Thesis',
    'pub.type.preprint': 'Preprint',
    'pub.type.other': 'Other',

    'courses.title': 'Teaching Materials',
    'courses.intro': 'Notes, slides and examples from courses I teach.',
    'courses.empty': 'No teaching materials added yet.',
    'courses.level.lisans': 'Undergraduate',
    'courses.level.yuksek-lisans': "Master's",
    'courses.level.doktora': 'PhD',

    'phd.title': 'PhD Course Notes & Exercises',
    'phd.intro': 'Notes, examples and exercises from my doctoral coursework.',
    'phd.empty': 'No content added yet.',
    'phd.course': 'Course',

    'blog.title': 'Blog & Writing',
    'blog.intro': 'Notes, thoughts and essays.',
    'blog.empty': 'No posts yet.',
    'blog.readmore': 'Read more',
    'blog.back': '← All posts',

    'footer.rights': 'All rights reserved.',
    'common.backHome': '← Home',
  },
} as const;

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['tr']): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key];
  };
}

/** Dili dikkate alarak URL üretir: TR kökte, EN "/en/" altında. */
export function localizedPath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'tr' ? clean : `/en${clean === '/' ? '' : clean}`;
}
