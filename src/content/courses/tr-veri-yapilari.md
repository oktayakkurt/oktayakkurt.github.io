---
lang: tr
title: "Veri Yapıları ve Algoritmalar"
term: "2025 Güz"
level: lisans
summary: "Temel veri yapıları, algoritma analizi ve uygulama örnekleri."
order: 1
---

## Ders Hakkında

Bu dersin notları, slaytları ve örnek çözümleri aşağıda yer almaktadır.

## Konular

- Diziler, bağlı listeler, yığınlar ve kuyruklar
- Ağaçlar ve graflar
- Sıralama ve arama algoritmaları
- Algoritma karmaşıklığı (Big-O)

## Materyaller

- [Ders Notları (PDF)](#) — *dosyayı `public/files/` içine koyup bağlantıyı güncelleyin*
- [Örnek Kodlar](#)

> Markdown ile istediğiniz gibi başlık, liste, tablo, kod bloğu ve bağlantı ekleyebilirsiniz.

```python
def ikili_arama(dizi, hedef):
    alt, ust = 0, len(dizi) - 1
    while alt <= ust:
        orta = (alt + ust) // 2
        if dizi[orta] == hedef:
            return orta
        elif dizi[orta] < hedef:
            alt = orta + 1
        else:
            ust = orta - 1
    return -1
```
