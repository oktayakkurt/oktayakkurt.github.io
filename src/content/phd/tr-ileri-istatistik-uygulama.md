---
lang: tr
title: "İleri İstatistik — Regresyon Uygulaması"
course: "İleri İstatistiksel Yöntemler"
topic: "Doğrusal Regresyon"
summary: "Ders kapsamında hazırladığım regresyon uygulaması ve çözümlü örnek."
date: 2025-03-15
order: 1
---

## Uygulama

Bu notta lisansüstü dersinde ele aldığımız doğrusal regresyon örneğini ve çözümünü paylaşıyorum.

### Problem

Bir veri kümesi üzerinde en küçük kareler yöntemiyle regresyon katsayılarını tahmin etmek.

### Çözüm Adımları

1. Veriyi yükle ve keşifçi analiz yap
2. Modeli kur
3. Varsayımları kontrol et
4. Sonuçları yorumla

```r
model <- lm(y ~ x1 + x2, data = veri)
summary(model)
```

Detaylı açıklamaları ve tabloları buraya ekleyebilirsiniz.
