import type { Lang } from './i18n/ui';

/**
 * Kişisel bilgiler tek yerden düzenlenir (kaynak: Oktay_Akkurt_Academic_CV_2027).
 * Buradaki alanları kendi bilgilerinizle değiştirin.
 */

type Localized = Record<Lang, string>;

export const site = {
  name: 'Oktay Akkurt',

  // Unvan / pozisyon
  title: {
    tr: 'Araştırma Görevlisi',
    en: 'Research Assistant',
  } satisfies Localized,

  // Kurum
  affiliation: {
    tr: 'Bilgisayar ve Öğretim Teknolojileri Eğitimi, ODTÜ',
    en: 'Computer Education and Instructional Technology, METU',
  } satisfies Localized,

  // Kısa tanıtım (meta açıklaması olarak kullanılır)
  bio: {
    tr: 'ODTÜ Bilgisayar ve Öğretim Teknolojileri Eğitimi bölümünde araştırma görevlisi Oktay Akkurt: öğrenme analitiği, yayınlar, ders materyalleri ve yazılar.',
    en: 'Oktay Akkurt, research assistant in Computer Education and Instructional Technology at METU, Ankara: learning analytics, publications, teaching and writing.',
  } satisfies Localized,

  email: 'oakkurt@metu.edu.tr',

  // Araştırma profili (ana sayfadaki büyük cümle)
  profile: {
    tr: 'Dijital ortamlardaki insan davranışını boylamsal iz verisi, güven yargıları ve karma yöntemlerle inceliyorum. Şu sıralar <strong>yapay zekâya güvenme</strong>, insan yargısı ve gözlenen davranışla öz bildirim arasındaki ilişki üzerinde çalışıyorum.',
    en: 'I study human behaviour in digital environments through longitudinal trace data, confidence judgements and mixed methods. My current work looks at <strong>reliance on AI</strong>, human judgement and how observed behaviour relates to self reports.',
  } satisfies Localized,

  // Araştırma alanları
  research: {
    tr: ['Öğrenme analitiği', 'Eğitsel veri madenciliği', 'Boylamsal ve dizi analizi', 'Yapay zekâ destekli öğrenme', 'Öz düzenleme ve akademik erteleme', 'Programlama eğitimi', 'Karma yöntem araştırmaları'],
    en: ['Learning analytics', 'Educational data mining', 'Longitudinal and sequence analysis', 'AI-supported learning', 'Self-regulation and academic procrastination', 'Programming education', 'Mixed-methods research'],
  } satisfies Record<Lang, string[]>,

  // Yöntem ve araçlar. icon: public/assets/icons altındaki dosya (uzantısız ise .svg)
  tools: [
    { name: 'Python', icon: 'python' },
    { name: 'R', icon: 'r' },
    { name: 'C++', icon: 'c-plusplus' },
    { name: 'Java', icon: 'java' },
    { name: 'SPSS', icon: 'spss.png' },
    { name: 'MAXQDA', icon: 'maxqda.png' },
    { name: 'Google Colab', icon: 'googlecolab' },
    { name: 'Moodle', icon: 'moodle' },
    { name: 'Articulate Storyline', icon: 'articulate.png' },
    { name: 'Adobe Illustrator', icon: 'adobe-illustrator' },
    { name: 'Inkscape', icon: 'inkscape' },
    { name: 'Blender', icon: 'blender' },
  ] as { name: string; icon?: string }[],

  // Eğitim ve deneyim (yeniden eskiye)
  timeline: [
    {
      when: { tr: 'Mart 2022’den beri', en: 'Since March 2022' },
      what: { tr: 'Araştırma görevlisi, Bilgisayar ve Öğretim Teknolojileri Eğitimi', en: 'Research assistant, Computer Education and Instructional Technology' },
      where: { tr: 'ODTÜ, Ankara', en: 'METU, Ankara' },
    },
    {
      when: { tr: 'Ekim 2024', en: 'October 2024' },
      what: { tr: 'Yüksek lisans (tezli), Bilgisayar ve Öğretim Teknolojileri Eğitimi', en: 'M.A. with thesis, Computer Education and Instructional Technology' },
      where: { tr: 'Gazi Üniversitesi, Ankara · danışman Prof. Dr. Sibel Somyürek', en: 'Gazi University, Ankara · supervisor Prof. Dr. Sibel Somyürek' },
    },
    {
      when: { tr: 'Haziran 2019', en: 'June 2019' },
      what: { tr: 'Lisans, Bilgisayar ve Öğretim Teknolojileri Eğitimi', en: 'B.A., Computer Education and Instructional Technology' },
      where: { tr: 'Ondokuz Mayıs Üniversitesi, Samsun', en: 'Ondokuz Mayıs University, Samsun' },
    },
  ] satisfies { when: Localized; what: Localized; where: Localized }[],

  // Yüksek lisans tez araştırmasının adımları (ters yüz Python dersi, 2022–2024)
  thesis: {
    tr: [
      { name: 'Veri', line: '12 haftalık LMS ve ödev teslim izleri, ölçekler ve görüşmeler.' },
      { name: 'Dizi analizi', line: 'Haftalık davranışlar kategorik dizi olarak, R ve Python ile.' },
      { name: 'Profiller', line: 'Ward kümeleme ve silhouette ile davranış profilleri.' },
      { name: 'Karşılaştırma', line: 'Mann–Whitney U ve Kruskal–Wallis ile karşılaştırma.' },
    ],
    en: [
      { name: 'Data', line: '12 weeks of LMS and submission traces, scales and interviews.' },
      { name: 'Sequence analysis', line: 'Weekly behaviour as categorical sequences, in R and Python.' },
      { name: 'Profiles', line: 'Ward clustering and silhouettes for behaviour profiles.' },
      { name: 'Comparison', line: 'Mann–Whitney U and Kruskal–Wallis comparisons.' },
    ],
  } satisfies Record<Lang, { name: string; line: string }[]>,

  // Diller
  languages: {
    tr: [{ name: 'Türkçe', level: 'Ana dil' }, { name: 'İngilizce', level: 'Profesyonel çalışma düzeyi' }],
    en: [{ name: 'Turkish', level: 'Native' }, { name: 'English', level: 'Professional working proficiency' }],
  } satisfies Record<Lang, { name: string; level: string }[]>,

  // Asistanlık yaptığı dersler (ODTÜ BÖTE; adlar ceit.metu.edu.tr ders listelerinden)
  assisted: [
    { code: 'CEIT 207', tr: 'Öğretim Materyali Tasarımı ve Kullanımı', en: 'Design and Use of Instructional Material' },
    { code: 'CEIT 210', tr: 'Programlama Dilleri I', en: 'Programming Languages I' },
    { code: 'CEIT 211', tr: 'Programlama Dilleri II', en: 'Programming Languages II' },
    { code: 'CEIT 218', tr: 'Eğitimde Grafik ve Animasyon', en: 'Graphics and Animation in Education' },
    { code: 'CEIT 225', tr: 'Öğretim Tasarımı', en: 'Instructional Design' },
    { code: 'CEIT 503', tr: 'Eğitim İstatistiği', en: 'Educational Statistics' },
  ] satisfies ({ code: string } & Localized)[],

  // Akademik / sosyal bağlantılar (footer'da görünür). Gerçek profil adreslerinizi ekleyin;
  // boş bırakılırsa bağlantı sütunu hiç gösterilmez.
  links: [
    // { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=...' },
    // { label: 'ORCID', url: 'https://orcid.org/0000-...' },
    // { label: 'GitHub', url: 'https://github.com/...' },
  ] as { label: string; url: string }[],
};
