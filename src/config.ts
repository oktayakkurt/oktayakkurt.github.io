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

  // Görev (eğitim kurumları bilerek gösterilmiyor)
  timeline: [
    {
      when: { tr: 'Mart 2022’den beri', en: 'Since March 2022' },
      what: { tr: 'Araştırma görevlisi, Bilgisayar ve Öğretim Teknolojileri Eğitimi', en: 'Research assistant, Computer Education and Instructional Technology' },
      where: { tr: 'ODTÜ, Ankara', en: 'METU, Ankara' },
    },
  ] satisfies { when: Localized; what: Localized; where: Localized }[],

  // Yüksek lisans tezinin konusu ve araştırma adımları (ters yüz Python dersi, 2022–2024)
  thesisTitle: {
    tr: 'Ters yüz öğrenme ortamında akademik başarı, aşırı güven ve akademik erteleme',
    en: 'Academic achievement, overconfidence and academic procrastination in a flipped learning environment',
  } satisfies Localized,
  thesis: {
    tr: [
      { name: 'Veri', line: '12 haftalık LMS ve ödev teslim izleri, ölçekler ve görüşmeler.' },
      { name: 'Dizi analizi', line: 'Haftalık davranışlar kategorik dizi olarak, R ve Python ile.' },
      { name: 'Profiller', line: 'Ward kümeleme ve silhouette ile davranış profilleri.' },
      { name: 'Karşılaştırma', line: 'Mann–Whitney U ve Kruskal–Wallis ile karşılaştırma.' },
      { name: 'İzleme çerçevesi', line: 'Erken tespit, profil ayrımı, hedefli destek ve sürekli izleme.' },
    ],
    en: [
      { name: 'Data', line: '12 weeks of LMS and submission traces, scales and interviews.' },
      { name: 'Sequence analysis', line: 'Weekly behaviour as categorical sequences, in R and Python.' },
      { name: 'Profiles', line: 'Ward clustering and silhouettes for behaviour profiles.' },
      { name: 'Comparison', line: 'Mann–Whitney U and Kruskal–Wallis comparisons.' },
      { name: 'Monitoring framework', line: 'Early identification, profile differentiation, targeted support, continuous monitoring.' },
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
    { code: 'CEIT 210', tr: 'Programlama Dilleri I (Python)', en: 'Programming Languages I (Python)' },
    { code: 'CEIT 211', tr: 'Programlama Dilleri II (Java)', en: 'Programming Languages II (Java)' },
    { code: 'CEIT 218', tr: 'Eğitimde Grafik ve Animasyon', en: 'Graphics and Animation in Education' },
    { code: 'CEIT 225', tr: 'Öğretim Tasarımı', en: 'Instructional Design' },
    { code: 'CEIT 503', tr: 'Eğitim İstatistiği (SPSS)', en: 'Educational Statistics (SPSS)' },
  ] satisfies ({ code: string } & Localized)[],

  // Akademik / sosyal bağlantılar (ana sayfanın girişinde ve footer'da logolarıyla görünür).
  // icon: public/assets/icons altındaki .svg dosyası; boş bırakılırsa bağlantı sütunu hiç gösterilmez.
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=hWWz8hoAAAAJ&hl=en', icon: 'google-scholar' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0002-3789-9668', icon: 'orcid' },
    { label: 'GitHub', url: 'https://github.com/oktayakkurt', icon: 'github' },
  ] as { label: string; url: string; icon?: string }[],
};
