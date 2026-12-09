export const languages = {
  tr: 'Türkçe',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';

export const ui = {
  tr: {
    'nav.home': 'Hakkımda',
    'nav.research': 'Araştırma',
    'nav.publications': 'Yayınlar',
    'nav.courses': 'Dersler',
    'nav.phd': 'Notlar',
    'nav.blog': 'Blog',
    'nav.menu': 'Menü',
    'nav.skip': 'İçeriğe geç',
    'nav.main': 'Ana menü',

    'action.email': 'E-posta gönder',
    'action.courses': 'Ders notlarını gör',
    'action.allCourses': 'Tüm dersleri gör',
    'action.allPosts': 'Tüm yazıları gör',
    'action.allNotes': 'Tüm notları gör',
    'action.publications': 'Yayınları gör',
    'action.allPubs': 'Tüm yayınları gör',
    'home.hero.h1': 'Öğrenme analitiği ve eğitim teknolojisi',
    'home.hero.lead': 'Ben Oktay Akkurt. 2022’den beri ODTÜ Bilgisayar ve Öğretim Teknolojileri Eğitimi bölümünde araştırma görevlisiyim; öğrencilerin dijital ortamlardaki davranışını iz verisi ve karma yöntemlerle inceliyorum.',
    'home.profile.label': 'Araştırma profili',
    'home.research.h2': 'Araştırma alanları ve yöntemler',
    'home.research.line': 'Çalıştığım konular; analiz, programlama ve tasarımda kullandığım araçlar.',
    'home.research.topics': 'Alanlar',
    'home.research.tools': 'Yöntem ve araçlar',
    'home.timeline.h2': 'Deneyim ve tez araştırması',
    'home.timeline.line': 'ODTÜ’deki görevim ve yüksek lisans tezimde izlediğim yöntem.',
    'home.timeline.path': 'Görev',
    'home.timeline.languages': 'Diller',
    'home.timeline.thesis': 'Tez araştırması, 2022–2024',
    'home.pubs.h2': 'Seçilmiş yayınlar',
    'home.pubs.line': 'Hakemli makale, bildiriler ve yüksek lisans tezi.',
    'home.teach.h2': 'Dersler ve yazılar',
    'home.teach.line': 'ODTÜ’de asistanlık yaptığım dersler, ders materyalleri ve notlar.',
    'home.teach.assisted': 'Asistanlık yaptığım dersler',
    'home.teach.materials': 'Ders materyalleri',
    'home.teach.writing': 'Yazılar ve notlar',
    'home.close.h2': 'Ortak çalışma ve ders soruları',
    'home.close.line': 'Öğrenciler, araştırmacılar ve proje ortakları ODTÜ e-posta adresime yazabilir.',
    'footer.lede': 'ODTÜ BÖTE’de araştırma görevlisi.',

    'footer.site': 'Site',
    'footer.writing': 'Yazılar',
    'footer.links': 'Bağlantılar',
    'footer.lang': 'Dil',

    'pub.title': 'Yayınlar ve makaleler',
    'pub.intro': 'Makaleler, bildiriler ve tez, yıla göre.',
    'pub.review': 'Değerlendirmede',
    'pub.pdf': 'PDF',
    'pub.doi': 'DOI',
    'pub.link': 'Yayın sayfası',
    'pub.abstract': 'Özet',
    'pub.empty': 'Henüz yayın eklenmedi.',
    'pub.type.journal': 'Dergi makalesi',
    'pub.type.conference': 'Konferans bildirisi',
    'pub.type.thesis': 'Tez',
    'pub.type.preprint': 'Ön baskı',
    'pub.type.other': 'Diğer',

    'courses.title': 'Ders materyalleri',
    'courses.intro': 'Verdiğim derslere ait notlar, slaytlar ve örnekler.',
    'courses.empty': 'Henüz ders materyali eklenmedi.',
    'courses.level.lisans': 'Lisans',
    'courses.level.yuksek-lisans': 'Yüksek lisans',
    'courses.level.doktora': 'Doktora',

    'phd.title': 'Çalışma notları ve uygulamalar',
    'phd.intro': 'Lisansüstü derslerden notlar, çözümlü örnekler ve uygulamalar.',
    'phd.empty': 'Henüz içerik eklenmedi.',
    'phd.course': 'Ders',

    'blog.title': 'Blog ve yazılar',
    'blog.intro': 'Notlar, düşünceler ve yazılar.',
    'blog.empty': 'Henüz yazı eklenmedi.',
    'blog.readmore': 'Yazıyı oku',
    'blog.back': '← Tüm yazılar',

    'footer.rights': 'Tüm hakları saklıdır.',
    'common.backHome': '← Ana sayfa',
  },
  en: {
    'nav.home': 'About',
    'nav.research': 'Research',
    'nav.publications': 'Publications',
    'nav.courses': 'Teaching',
    'nav.phd': 'Notes',
    'nav.blog': 'Blog',
    'nav.menu': 'Menu',
    'nav.skip': 'Skip to content',
    'nav.main': 'Main',

    'action.email': 'Send an email',
    'action.courses': 'See course notes',
    'action.allCourses': 'See all courses',
    'action.allPosts': 'See all posts',
    'action.allNotes': 'See all notes',
    'action.publications': 'See publications',
    'action.allPubs': 'See all publications',
    'home.hero.h1': 'Learning analytics and educational technology',
    'home.hero.lead': 'I am Oktay Akkurt, a research assistant in Computer Education and Instructional Technology at METU since 2022. I study how students behave in digital environments, using trace data and mixed methods.',
    'home.profile.label': 'Research profile',
    'home.research.h2': 'Research interests and methods',
    'home.research.line': 'The topics I work on and the tools I use.',
    'home.research.topics': 'Topics',
    'home.research.tools': 'Methods and tools',
    'home.timeline.h2': 'Experience and thesis research',
    'home.timeline.line': 'My post at METU and the method of my master’s thesis.',
    'home.timeline.path': 'Post',
    'home.timeline.languages': 'Languages',
    'home.timeline.thesis': 'Thesis research, 2022–2024',
    'home.pubs.h2': 'Selected publications',
    'home.pubs.line': 'A peer-reviewed article, proceedings and my master’s thesis.',
    'home.teach.h2': 'Teaching and writing',
    'home.teach.line': 'Courses I assist at METU, materials and notes.',
    'home.teach.assisted': 'Courses I assist',
    'home.teach.materials': 'Course materials',
    'home.teach.writing': 'Writing and notes',
    'home.close.h2': 'Collaboration and course questions',
    'home.close.line': 'Students, researchers and project partners can write to my METU email address.',
    'footer.lede': 'Research assistant at METU CEIT.',

    'footer.site': 'Site',
    'footer.writing': 'Writing',
    'footer.links': 'Links',
    'footer.lang': 'Language',

    'pub.title': 'Publications and papers',
    'pub.intro': 'Articles, proceedings and thesis, by year.',
    'pub.review': 'Under review',
    'pub.pdf': 'PDF',
    'pub.doi': 'DOI',
    'pub.link': 'Publication page',
    'pub.abstract': 'Abstract',
    'pub.empty': 'No publications added yet.',
    'pub.type.journal': 'Journal article',
    'pub.type.conference': 'Conference paper',
    'pub.type.thesis': 'Thesis',
    'pub.type.preprint': 'Preprint',
    'pub.type.other': 'Other',

    'courses.title': 'Teaching materials',
    'courses.intro': 'Notes, slides and examples from courses I teach.',
    'courses.empty': 'No teaching materials added yet.',
    'courses.level.lisans': 'Undergraduate',
    'courses.level.yuksek-lisans': "Master's",
    'courses.level.doktora': 'PhD',

    'phd.title': 'Study notes and exercises',
    'phd.intro': 'Notes, worked examples and exercises from graduate courses.',
    'phd.empty': 'No content added yet.',
    'phd.course': 'Course',

    'blog.title': 'Blog and writing',
    'blog.intro': 'Notes, thoughts and essays.',
    'blog.empty': 'No posts yet.',
    'blog.readmore': 'Read the post',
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
