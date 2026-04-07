# 🎯 YKS Koçluk 2026 — Sayısal Net Yükseltme Programı

<div align="center">

![Platform](https://img.shields.io/badge/Platform-Windows-blue?style=for-the-badge&logo=windows)
![Electron](https://img.shields.io/badge/Electron-33-47848F?style=for-the-badge&logo=electron)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Status](https://img.shields.io/badge/YKS_2026-79_Gün_Kaldı-red?style=for-the-badge)

**79 günde TYT 50→65+ | AYT 15→40+ | İlk 200.000 hedefi**

*Akıllı çalışma stratejisi ile net yükseltmeye odaklı masaüstü koçluk uygulaması*

</div>

---

## 📸 Ekran Görüntüleri

> Uygulama neon dark theme ile tasarlanmıştır. Glassmorphism kartlar, glow efektler ve modern tipografi kullanır.

| Dashboard | Deneme Analizi | Mars Koloni |
|:---------:|:--------------:|:-----------:|
| Geri sayım, net özeti, hedef ilerleme | Branş/genel deneme girişi + grafikler | Pomodoro ile büyüyen Mars medeniyeti |

---

## ✨ Özellikler

### 📊 Dashboard
- ⏰ Sınava **canlı geri sayım** (gün:saat:dakika:saniye)
- 📈 TYT/AYT net özeti ve hedef ilerleme çubukları
- 🔥 Çalışma serisi (streak) takibi
- 💪 Günlük motivasyon mesajları
- 📝 Son deneme sonuçları ve net trend grafiği

### 📚 Konu Takip
- **144+ konu** — TYT ve AYT Sayısal tüm müfredat
- Öncelik sistemi: 🔴 Kritik | 🟡 Önemli | 🟢 Bonus
- Durum takibi: ❌ Başlanmadı → 🔄 Devam Ediyor → ✅ Tamamlandı → 🔁 Tekrar Gerekli
- Her konu için **tahmini soru sayısı** ve **çalışma ipuçları**
- Ders bazında ilerleme çubukları
- Öncelik ve durum filtreleri

### 📝 Deneme Analizi
- **Genel Deneme** veya **Branş Denemesi** seçimi
- TYT/AYT ayrı ayrı doğru/yanlış/boş girişi
- **Otomatik net hesaplama** (Doğru - Yanlış/4)
- **Branş bazlı net değişim grafikleri** (Chart.js)
- Toplam net trendi + hedef çizgisi
- Her branş için ayrı mini trend grafiği
- Deneme geçmişi tablosu

### 📅 Günlük Çalışma Planı
- **Otomatik plan oluşturma** — kalan güne, zayıf konulara ve çalışma fazına göre
- Sabah / Öğle / Akşam blokları
- Görev süreleri ile zaman yönetimi
- Faz bazlı strateji tavsiyeleri (Temel → Pratik → Yoğun → Final)

### ⏱️ Pomodoro Zamanlayıcı
- 25/5 ve 50/10 çalışma/mola döngüsü
- Ders seçerek çalışma süresi kaydı
- Sesli bildirim
- 4 pomodoro → otomatik uzun mola

### 🔴 Mars Koloni Sistemi (Forest App benzeri)
Her pomodoro tamamlandığında Mars'ta medeniyetin büyüyor!

| Pomodoro | Seviye | Açıklama |
|:--------:|:------:|:---------|
| 1 | 👣 İlk Adım | Mars'a ilk ayak izin |
| 5 | ⛺ İlk Çadır | İlk barınağını kurdun |
| 8 | 🌱 Sera Kuruldu | Bitkiler yetişmeye başladı |
| 15 | 🌿 İlk Hasat | Ekinler hasat edildi |
| 20 | ⚡ Enerji Santrali | Güneş panelleri kuruldu |
| 30 | 🏗️ İlk Bina | Kalıcı yapılar inşa edildi |
| 50 | 🏙️ İlk Koloni | İnsanlar gelmeye başladı |
| 60 | 🌳 Orman Alanı | Ağaçlar yetişiyor |
| 100 | 🌆 Şehir Merkezi | Mars'ta bir şehir kurdun |
| 120 | 🎓 Üniversite | Bilim gelişiyor |
| 150 | 🚀 Uzay Limanı | Dünya ile ticaret |
| 200 | 🌍 Yeşil Mars | Terraforming başarılı |
| 300 | ✨ Galaktik Medeniyet | Efsane oldun! |

### 📈 İstatistikler
- Toplam çalışma süresi ve pomodoro sayısı
- Ders bazlı çalışma dağılımı (pasta grafik)
- Konu tamamlama oranı (çubuk grafik)
- En zayıf kritik konular listesi
- Haftalık çalışma ısı haritası

### ⚙️ Ayarlar
- Hedef net değerleri özelleştirme
- Sınav tarihi güncelleme
- Pomodoro süreleri ayarlama
- **Veri yedekleme/geri yükleme** (JSON export/import)

---

## 🚀 Kurulum

### Hazır .exe ile (Önerilen)

1. [Releases](../../releases) sayfasından son sürümü indir
2. ZIP'i çıkar
3. `YKS-Kocluk-2026.exe`'ye çift tıkla
4. **Kurulum gerektirmez!**

### Kaynaktan Derleme

#### Gereksinimler
- [Node.js](https://nodejs.org/) v18+
- [Git](https://git-scm.com/)

#### Adımlar

```bash
# 1. Repoyu klonla
git clone https://github.com/KULLANICI_ADIN/yks-kocluk-2026.git
cd yks-kocluk-2026

# 2. Bağımlılıkları kur
npm install

# 3. Uygulamayı çalıştır (geliştirme)
npm start

# 4. .exe olarak paketle (opsiyonel)
npx @electron/packager . "YKS-Kocluk-2026" --platform=win32 --arch=x64 --out=dist --overwrite
```

---

## 🏗️ Teknolojiler

| Teknoloji | Kullanım |
|:---------:|:---------|
| **Electron** | Masaüstü uygulama çatısı |
| **Vanilla JS** | Sıfır framework, hızlı ve hafif |
| **Chart.js** | Net trend ve istatistik grafikleri |
| **CSS3** | Neon dark theme, glassmorphism, animasyonlar |
| **localStorage** | Offline veri saklama (internet gerektirmez) |
| **Google Fonts** | Inter & JetBrains Mono tipografi |

---

## 📂 Proje Yapısı

```
yks-kocluk-2026/
├── main.js              # Electron ana süreç
├── preload.js           # Güvenlik köprüsü
├── index.html           # SPA ana sayfa
├── package.json         # Proje yapılandırması
├── css/
│   └── styles.css       # Neon dark theme (1500+ satır)
├── js/
│   ├── app.js           # SPA routing ve sayfa yönetimi
│   ├── data.js          # 144+ konu veritabanı
│   ├── storage.js       # localStorage yönetimi
│   ├── dashboard.js     # Dashboard sayfası
│   ├── topics.js        # Konu takip sayfası
│   ├── exam.js          # Deneme analizi sayfası
│   ├── planner.js       # Günlük plan sayfası
│   ├── timer.js         # Pomodoro + Mars Koloni
│   ├── stats.js         # İstatistikler sayfası
│   └── settings.js      # Ayarlar sayfası
└── dist/                # Paketlenmiş .exe çıktısı
```

---

## 📋 Konu Kapsamı (Sayısal)

### TYT (120 Soru)
| Ders | Soru | Konu Sayısı |
|:-----|:----:|:-----------:|
| Türkçe | 40 | 16 |
| Matematik | 30 | 19 |
| Geometri | 10 | 8 |
| Fizik | 7 | 9 |
| Kimya | 7 | 8 |
| Biyoloji | 6 | 7 |
| Tarih | 5 | 5 |
| Coğrafya | 5 | 5 |
| Felsefe | 5 | 5 |
| Din Kültürü | 5 | 5 |

### AYT Sayısal (80 Soru)
| Ders | Soru | Konu Sayısı |
|:-----|:----:|:-----------:|
| Matematik | 30 | 12 |
| Geometri | 10 | 6 |
| Fizik | 14 | 13 |
| Kimya | 13 | 12 |
| Biyoloji | 13 | 14 |

---

## 🎯 Net Artırma Stratejisi

### Hedef: TYT 50→65+ | AYT 15→40+

```
Hafta 1-3  → 📗 Temel: Konu eksiklerini kapat + günlük paragraf/problem
Hafta 4-6  → 📙 Pratik: Haftada 2 deneme + deneme analizi + orta konular
Hafta 7-9  → 📕 Yoğun: Haftada 3-4 deneme + zayıf konu tekrarları
Hafta 10-11 → 🔴 Final: Sadece deneme + analiz + tekrar (yeni konu yok!)
```

---

## 🤝 Katkıda Bulunma

1. Fork'la
2. Feature branch oluştur (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerini commit et (`git commit -m 'Yeni özellik eklendi'`)
4. Push et (`git push origin feature/yeni-ozellik`)
5. Pull Request aç

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

<div align="center">

**Başarı tesadüf değil, disiplinin sonucudur. 🔥**

*YKS 2026'da başarılar!* 🎯

</div>
