# Akademik Web Sayfası

Astro ile hazırlanmış, iki dilli (Türkçe + İngilizce), sade ve akademik bir kişisel web sitesi.
İçerikler Markdown dosyalarından otomatik olarak sayfalara dönüşür.

## Çalıştırma

```bash
npm install      # bağımlılıkları yükle (ilk sefer)
npm run dev      # http://localhost:4321 adresinde geliştirme sunucusu
npm run build    # yayına hazır statik siteyi dist/ klasörüne üret
npm run preview  # üretilen siteyi yerelde önizle
```

- Türkçe: `/`  ·  İngilizce: `/en/`

## İlk Ayar

Kişisel bilgilerinizi tek bir dosyadan düzenleyin:

- **`src/config.ts`** — isim, unvan, kurum, biyografi, e‑posta, araştırma alanları ve bağlantılar (Google Scholar, ORCID, GitHub…).
- **`astro.config.mjs`** — `site` alanına yayınlayacağınız adresi yazın.

## İçerik Ekleme

İçerikler `src/content/` altındaki klasörlerde `.md` dosyaları olarak durur.
Yeni bir dosya ekleyince site otomatik olarak günceller.

| Bölüm | Klasör | Not |
|------|--------|-----|
| Yayınlar | `src/content/publications/` | Dile bağlı değil, tek liste |
| Ders Materyalleri | `src/content/courses/` | `lang: tr` veya `lang: en` |
| Doktora Notları | `src/content/phd/` | `lang: tr` veya `lang: en` |
| Blog | `src/content/blog/` | `lang: tr` veya `lang: en` |

### Örnek: yeni bir blog yazısı

`src/content/blog/yeni-yazi.md` oluşturun:

```markdown
---
lang: tr
title: "Yazı Başlığı"
description: "Kısa açıklama"
date: 2026-09-10
tags: ["etiket1", "etiket2"]
draft: false
---

Yazı içeriği buraya. Markdown: **kalın**, _italik_, listeler, tablolar,
kod blokları ve [bağlantılar](https://ornek.com) desteklenir.
```

### Örnek: yeni bir yayın

`src/content/publications/2025-makale.md`:

```markdown
---
title: "Makale Başlığı"
authors: "Ad Soyad, B. Yazar"
venue: "Dergi / Konferans Adı"
year: 2025
type: journal   # journal | conference | thesis | preprint | other
doi: "10.0000/xxxx"
pdf: "/files/makale.pdf"
url: "https://..."
abstract: "İsteğe bağlı özet."
---
```

> İki dilde de göstermek istediğiniz ders/not için biri `lang: tr`, diğeri `lang: en`
> olan iki ayrı dosya oluşturun.

## Dosya Yükleme (PDF, slayt, kod)

Dosyaları `public/files/` klasörüne koyun, içerikte `/files/dosya-adi.pdf` şeklinde bağlantı verin.

## Yayınlama (ücretsiz)

`npm run build` çıktısı `dist/` klasöründe statik bir sitedir. Şu servislerde ücretsiz yayınlanır:

- **GitHub Pages**, **Netlify**, **Cloudflare Pages** veya **Vercel** — repoyu bağlayın, build komutu `npm run build`, çıktı klasörü `dist`.

> GitHub Pages kullanacaksanız `astro.config.mjs` içinde `site` (ve gerekirse `base`) ayarını yapın.
> Ayrıntı: https://docs.astro.build/en/guides/deploy/
