import type { Lang } from './i18n/ui';

/**
 * Kişisel bilgiler tek yerden düzenlenir.
 * Buradaki alanları kendi bilgilerinizle değiştirin.
 */

type Localized = Record<Lang, string>;

export const site = {
  // İsminiz (her iki dilde de aynıysa ikisine de yazın)
  name: 'Ad Soyad',

  // Unvan / pozisyon
  title: {
    tr: 'Araştırma Görevlisi',
    en: 'Research Assistant',
  } satisfies Localized,

  // Kurum
  affiliation: {
    tr: 'Bölüm Adı, Üniversite Adı',
    en: 'Department, University',
  } satisfies Localized,

  // Kısa tanıtım (ana sayfada görünür)
  bio: {
    tr: 'Merhaba! Ben bir araştırma görevlisiyim. Bu sayfada derslerimde hazırladığım materyalleri, makalelerimi, yazılarımı ve doktora sürecinde aldığım derslerin notlarını paylaşıyorum.',
    en: 'Hello! I am a research assistant. Here I share course materials I prepare, my papers and writings, and notes from my doctoral coursework.',
  } satisfies Localized,

  email: 'eposta@ornek.com',

  // Araştırma alanları
  research: {
    tr: ['İlgi alanı 1', 'İlgi alanı 2', 'İlgi alanı 3'],
    en: ['Research interest 1', 'Research interest 2', 'Research interest 3'],
  } satisfies Record<Lang, string[]>,

  // Akademik / sosyal bağlantılar. İstemediklerinizi silebilirsiniz.
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/' },
    { label: 'ORCID', url: 'https://orcid.org/' },
    { label: 'ResearchGate', url: 'https://www.researchgate.net/' },
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    // { label: 'CV (PDF)', url: '/cv.pdf' },
  ],
};
