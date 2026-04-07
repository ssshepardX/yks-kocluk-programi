// ========================================
// YKS 2026 - TÜM KONU VERİTABANI (SAYISAL)
// ========================================
window.YKS = window.YKS || {};

YKS.Data = {
  examDate: '2026-06-14',

  // ==================== TYT ====================
  tyt: {
    turkce: {
      name: 'Türkçe',
      totalQuestions: 40,
      icon: '📝',
      topics: [
        { id: 'tyt_tur_01', name: 'Sözcükte Anlam (Gerçek, Mecaz, Terim)', priority: 'critical', estQ: '3-4', tip: 'Her gün 10 soru çöz, sözcük defteri tut' },
        { id: 'tyt_tur_02', name: 'Söz Sanatları', priority: 'bonus', estQ: '1', tip: 'Teşbih, istiare, kinaye, mecaz-ı mürsel yeter' },
        { id: 'tyt_tur_03', name: 'Cümlede Anlam', priority: 'critical', estQ: '4-5', tip: 'Neden-sonuç, amaç-sonuç, koşul ilişkilerini öğren' },
        { id: 'tyt_tur_04', name: 'Deyim ve Atasözleri', priority: 'important', estQ: '1-2', tip: 'En sık çıkan 100 deyimi ezberle' },
        { id: 'tyt_tur_05', name: 'Paragraf - Ana Düşünce', priority: 'critical', estQ: '6-7', tip: 'Her gün 10 paragraf çöz, son cümleye dikkat' },
        { id: 'tyt_tur_06', name: 'Paragraf - Yardımcı Düşünce', priority: 'critical', estQ: '3-4', tip: 'Destekleyici detayları bul' },
        { id: 'tyt_tur_07', name: 'Paragraf - Başlık', priority: 'critical', estQ: '2-3', tip: 'Genel kapsamlı, parçayı özetleyen başlık' },
        { id: 'tyt_tur_08', name: 'Paragraf - Yapı (Giriş-Gelişme-Sonuç)', priority: 'important', estQ: '2-3', tip: 'Paragrafın bütünlüğünü koru' },
        { id: 'tyt_tur_09', name: 'Paragraf - Anlatım Teknikleri', priority: 'important', estQ: '2-3', tip: 'Açıklama, tartışma, betimleme, öyküleme' },
        { id: 'tyt_tur_10', name: 'Ses Bilgisi', priority: 'bonus', estQ: '0-1', tip: 'Ünsüz benzeşmesi/yumuşaması temel kurallar' },
        { id: 'tyt_tur_11', name: 'Yapı Bilgisi (Ek-Kök)', priority: 'bonus', estQ: '1', tip: 'Yapım ve çekim ekleri' },
        { id: 'tyt_tur_12', name: 'Sözcük Türleri', priority: 'important', estQ: '1', tip: 'İsim, sıfat, zarf, edat, bağlaç' },
        { id: 'tyt_tur_13', name: 'Cümle Türleri ve Öğeleri', priority: 'important', estQ: '1-2', tip: 'Yüklem, özne, nesne, tümleç' },
        { id: 'tyt_tur_14', name: 'Anlatım Bozuklukları', priority: 'important', estQ: '1-2', tip: 'En sık çıkan 10 bozukluk tipini bil' },
        { id: 'tyt_tur_15', name: 'Yazım Kuralları', priority: 'important', estQ: '1', tip: 'de/da, ki, büyük harf kuralları' },
        { id: 'tyt_tur_16', name: 'Noktalama İşaretleri', priority: 'important', estQ: '1', tip: 'Virgül, noktalı virgül, iki nokta kuralları' }
      ]
    },
    matematik: {
      name: 'Matematik',
      totalQuestions: 30,
      icon: '🔢',
      topics: [
        { id: 'tyt_mat_01', name: 'Temel Kavramlar (Doğal, Tam Sayılar)', priority: 'critical', estQ: '2-3', tip: 'EBOB-EKOK, bölünebilme kesin çık' },
        { id: 'tyt_mat_02', name: 'Rasyonel Sayılar', priority: 'important', estQ: '1-2', tip: 'Kesir işlemleri hızlı yapabilmeli' },
        { id: 'tyt_mat_03', name: 'Üslü Sayılar', priority: 'important', estQ: '1', tip: 'Üs kurallarını ezberle, pratik yap' },
        { id: 'tyt_mat_04', name: 'Köklü Sayılar', priority: 'important', estQ: '1', tip: 'Kökten kurtarma, eşlenik çarpma' },
        { id: 'tyt_mat_05', name: 'Mutlak Değer', priority: 'important', estQ: '1', tip: 'Pozitif/negatif durum analizi' },
        { id: 'tyt_mat_06', name: 'Oran ve Orantı', priority: 'critical', estQ: '1-2', tip: 'Doğru/ters orantı problem çözümü' },
        { id: 'tyt_mat_07', name: 'Problemler - Sayı', priority: 'critical', estQ: '2-3', tip: 'Denklem kurma pratiği yap' },
        { id: 'tyt_mat_08', name: 'Problemler - Kesir', priority: 'critical', estQ: '1-2', tip: 'Bütünün kaçta kaçı sorularına alış' },
        { id: 'tyt_mat_09', name: 'Problemler - Yüzde', priority: 'critical', estQ: '1-2', tip: 'Kâr-zarar, indirim hesapları' },
        { id: 'tyt_mat_10', name: 'Problemler - Hız', priority: 'critical', estQ: '1-2', tip: 'Yol=Hız×Zaman formülü temeldir' },
        { id: 'tyt_mat_11', name: 'Problemler - Yaş', priority: 'important', estQ: '1', tip: 'Yaş farkı sabittir kuralı' },
        { id: 'tyt_mat_12', name: 'Problemler - İşçi-Havuz', priority: 'important', estQ: '1', tip: 'Birim zamandaki iş miktarı' },
        { id: 'tyt_mat_13', name: 'Problemler - Karışım', priority: 'bonus', estQ: '0-1', tip: 'Terazi yöntemi öğren' },
        { id: 'tyt_mat_14', name: 'Denklem ve Eşitsizlik', priority: 'important', estQ: '1-2', tip: '1. derece denklem çözümü' },
        { id: 'tyt_mat_15', name: 'Fonksiyonlar (Temel)', priority: 'important', estQ: '1-2', tip: 'f(x) kavramı, bileşke, ters fonksiyon' },
        { id: 'tyt_mat_16', name: 'Permütasyon-Kombinasyon', priority: 'bonus', estQ: '1', tip: 'Sıralı/sırasız seçim ayrımı' },
        { id: 'tyt_mat_17', name: 'Olasılık', priority: 'important', estQ: '1', tip: 'Temel olasılık formülleri' },
        { id: 'tyt_mat_18', name: 'Veri Analizi (Tablo, Grafik)', priority: 'important', estQ: '1-2', tip: 'Grafik okuma pratiği yap' },
        { id: 'tyt_mat_19', name: 'Küme ve Mantık', priority: 'bonus', estQ: '0-1', tip: 'Venn şeması soruları' }
      ]
    },
    geometri: {
      name: 'Geometri',
      totalQuestions: 10,
      icon: '📐',
      topics: [
        { id: 'tyt_geo_01', name: 'Temel Kavramlar (Açı, Doğru)', priority: 'important', estQ: '1', tip: 'İç-dış açı, tümler-bütünler' },
        { id: 'tyt_geo_02', name: 'Üçgenler (Açı-Kenar Bağıntıları)', priority: 'critical', estQ: '2-3', tip: 'Açı toplamı 180°, eşitsizlik kuralı' },
        { id: 'tyt_geo_03', name: 'Üçgenlerde Alan', priority: 'critical', estQ: '1-2', tip: 'Taban×Yükseklik/2, özel formüller' },
        { id: 'tyt_geo_04', name: 'Üçgen Benzerlikleri & Eşlikleri', priority: 'important', estQ: '1', tip: 'AA, KAK, KKK benzerlikleri' },
        { id: 'tyt_geo_05', name: 'Dörtgenler (Kare, Dikdörtgen, Paralelkenar)', priority: 'important', estQ: '1-2', tip: 'Alan ve çevre formülleri' },
        { id: 'tyt_geo_06', name: 'Çokgenler', priority: 'bonus', estQ: '0-1', tip: 'İç açı toplamı (n-2)×180' },
        { id: 'tyt_geo_07', name: 'Çember ve Daire', priority: 'important', estQ: '1', tip: 'Çevre açı, merkez açı ilişkisi' },
        { id: 'tyt_geo_08', name: 'Katı Cisimler', priority: 'bonus', estQ: '1', tip: 'Prizma, silindir, koni hacim/alan' }
      ]
    },
    fen_fizik: {
      name: 'Fizik',
      totalQuestions: 7,
      icon: '⚡',
      topics: [
        { id: 'tyt_fiz_01', name: 'Fizik Bilimine Giriş', priority: 'bonus', estQ: '0-1', tip: 'Büyüklükler, birimler' },
        { id: 'tyt_fiz_02', name: 'Madde ve Özellikleri', priority: 'critical', estQ: '1', tip: 'Kütle, hacim, yoğunluk' },
        { id: 'tyt_fiz_03', name: 'Hareket ve Kuvvet', priority: 'important', estQ: '1', tip: 'Sürat, hız, ivme kavramları' },
        { id: 'tyt_fiz_04', name: 'Enerji', priority: 'important', estQ: '1', tip: 'Kinetik, potansiyel enerji dönüşümleri' },
        { id: 'tyt_fiz_05', name: 'Isı ve Sıcaklık', priority: 'critical', estQ: '1', tip: 'Isı hesaplama Q=mcΔT' },
        { id: 'tyt_fiz_06', name: 'Elektrik', priority: 'important', estQ: '1', tip: 'Ohm yasası, seri-paralel devre' },
        { id: 'tyt_fiz_07', name: 'Optik (Aynalar & Mercekler)', priority: 'important', estQ: '1', tip: 'Yansıma, kırılma kuralları' },
        { id: 'tyt_fiz_08', name: 'Basınç', priority: 'bonus', estQ: '0-1', tip: 'Katı, sıvı, gaz basıncı' },
        { id: 'tyt_fiz_09', name: 'Dalga', priority: 'bonus', estQ: '0-1', tip: 'Dalga boyu, frekans, periyot' }
      ]
    },
    fen_kimya: {
      name: 'Kimya',
      totalQuestions: 7,
      icon: '🧪',
      topics: [
        { id: 'tyt_kim_01', name: 'Kimya Bilimi', priority: 'bonus', estQ: '0-1', tip: 'Simya→Kimya, element sembolleri' },
        { id: 'tyt_kim_02', name: 'Atom ve Periyodik Sistem', priority: 'critical', estQ: '1-2', tip: 'Atom modelleri, elektron dizilimi, periyodik özellikler' },
        { id: 'tyt_kim_03', name: 'Kimyasal Türler Arası Etkileşimler', priority: 'critical', estQ: '1', tip: 'İyonik, kovalent, metalik bağ' },
        { id: 'tyt_kim_04', name: 'Maddenin Halleri', priority: 'important', estQ: '1', tip: 'Katı, sıvı, gaz özellikleri' },
        { id: 'tyt_kim_05', name: 'Karışımlar', priority: 'important', estQ: '1', tip: 'Homojen/heterojen, ayırma yöntemleri' },
        { id: 'tyt_kim_06', name: 'Kimyanın Temel Kanunları', priority: 'bonus', estQ: '0-1', tip: 'Kütlenin korunumu, sabit oranlar' },
        { id: 'tyt_kim_07', name: 'Asit-Baz-Tuz', priority: 'important', estQ: '1', tip: 'pH kavramı, indikatörler' },
        { id: 'tyt_kim_08', name: 'Kimyasal Tepkimeler', priority: 'important', estQ: '1', tip: 'Denkleştirme, tepkime türleri' }
      ]
    },
    fen_biyoloji: {
      name: 'Biyoloji',
      totalQuestions: 6,
      icon: '🧬',
      topics: [
        { id: 'tyt_bio_01', name: 'Canlıların Ortak Özellikleri', priority: 'important', estQ: '0-1', tip: 'Üreme, beslenme, solunum vb.' },
        { id: 'tyt_bio_02', name: 'Hücre (Yapı ve Organeller)', priority: 'critical', estQ: '1', tip: 'Hayvan/bitki hücresi farkları, organeller' },
        { id: 'tyt_bio_03', name: 'Hücre Bölünmeleri (Mitoz-Mayoz)', priority: 'important', estQ: '1', tip: 'Mitoz: büyüme, Mayoz: üreme' },
        { id: 'tyt_bio_04', name: 'Canlıların Sınıflandırılması', priority: 'critical', estQ: '1', tip: 'Âlem, şube, sınıf, takım, aile, cins, tür' },
        { id: 'tyt_bio_05', name: 'Kalıtım (Temel Genetik)', priority: 'important', estQ: '1', tip: 'Mendel kanunları, çaprazlama' },
        { id: 'tyt_bio_06', name: 'Ekosistem ve Ekoloji', priority: 'important', estQ: '1', tip: 'Besin zinciri, enerji akışı' },
        { id: 'tyt_bio_07', name: 'Canlılarda Enerji Dönüşümleri', priority: 'bonus', estQ: '0-1', tip: 'Fotosentez, hücresel solunum temel' }
      ]
    },
    sosyal_tarih: {
      name: 'Tarih',
      totalQuestions: 5,
      icon: '🏛️',
      topics: [
        { id: 'tyt_tar_01', name: 'İlk Uygarlıklar', priority: 'important', estQ: '1', tip: 'Sümer, Mısır, Hitit kısa notlar' },
        { id: 'tyt_tar_02', name: 'İlk Türk Devletleri', priority: 'important', estQ: '1', tip: 'Göktürkler, Uygurlar' },
        { id: 'tyt_tar_03', name: 'İslam ve Türk-İslam Devletleri', priority: 'important', estQ: '1', tip: 'Selçuklular, Gazneliler' },
        { id: 'tyt_tar_04', name: 'Osmanlı Devleti', priority: 'critical', estQ: '1', tip: 'Kuruluş-Duraklama kronoloji' },
        { id: 'tyt_tar_05', name: 'Atatürk İnkılapları', priority: 'critical', estQ: '1', tip: 'Saltanatın kaldırılması, harf devrimi vb.' }
      ]
    },
    sosyal_cografya: {
      name: 'Coğrafya',
      totalQuestions: 5,
      icon: '🌍',
      topics: [
        { id: 'tyt_cog_01', name: 'Harita Bilgisi', priority: 'important', estQ: '1', tip: 'Ölçek, koordinat sistemi' },
        { id: 'tyt_cog_02', name: 'Dünya ve Hareketleri', priority: 'important', estQ: '1', tip: 'Günlük/yıllık hareket sonuçları' },
        { id: 'tyt_cog_03', name: 'İklim ve Bitki Örtüsü', priority: 'critical', estQ: '1-2', tip: 'Türkiye iklimleri, bitki örtüleri' },
        { id: 'tyt_cog_04', name: 'Nüfus ve Yerleşme', priority: 'important', estQ: '1', tip: 'Nüfus piramitleri, göç türleri' },
        { id: 'tyt_cog_05', name: 'Doğal Afetler', priority: 'bonus', estQ: '0-1', tip: 'Deprem, sel, heyelan' }
      ]
    },
    sosyal_felsefe: {
      name: 'Felsefe',
      totalQuestions: 5,
      icon: '🤔',
      topics: [
        { id: 'tyt_fel_01', name: 'Felsefenin Mahiyeti', priority: 'important', estQ: '1', tip: 'Felsefe nedir, bilim ile farkı' },
        { id: 'tyt_fel_02', name: 'Bilgi Felsefesi', priority: 'critical', estQ: '1-2', tip: 'Rasyonalizm, empirizm, kritisizm' },
        { id: 'tyt_fel_03', name: 'Varlık Felsefesi', priority: 'important', estQ: '1', tip: 'Materyalizm, idealizm' },
        { id: 'tyt_fel_04', name: 'Ahlak Felsefesi', priority: 'important', estQ: '1', tip: 'Evrensel ahlak, görev ahlakı' },
        { id: 'tyt_fel_05', name: 'Din Felsefesi', priority: 'bonus', estQ: '0-1', tip: 'Tanrı kanıtlamaları' }
      ]
    },
    sosyal_din: {
      name: 'Din Kültürü',
      totalQuestions: 5,
      icon: '🕌',
      topics: [
        { id: 'tyt_din_01', name: 'Bilgi ve İnanç', priority: 'critical', estQ: '1-2', tip: 'İmanın şartları, İslam kavramları' },
        { id: 'tyt_din_02', name: 'İbadetler', priority: 'important', estQ: '1', tip: 'Namaz, oruç, hac, zekât' },
        { id: 'tyt_din_03', name: 'Hz. Muhammed\'in Hayatı', priority: 'important', estQ: '1', tip: 'Mekke-Medine dönemi temel olaylar' },
        { id: 'tyt_din_04', name: 'İslam Düşüncesinde Yorumlar', priority: 'bonus', estQ: '0-1', tip: 'Mezhepler, tasavvuf' },
        { id: 'tyt_din_05', name: 'Din ve Laiklik', priority: 'bonus', estQ: '0-1', tip: 'Laiklik ilkesi' }
      ]
    }
  },

  // ==================== AYT SAYISAL ====================
  ayt: {
    matematik: {
      name: 'AYT Matematik',
      totalQuestions: 30,
      icon: '📊',
      topics: [
        { id: 'ayt_mat_01', name: 'Fonksiyonlar (İleri)', priority: 'critical', estQ: '3-4', tip: 'Bileşke, ters, parçalı fonksiyon mutlaka çalış' },
        { id: 'ayt_mat_02', name: 'Polinomlar', priority: 'critical', estQ: '2-3', tip: 'Bölme, çarpanlara ayırma sık çıkar' },
        { id: 'ayt_mat_03', name: '2. Dereceden Denklemler', priority: 'critical', estQ: '2-3', tip: 'Diskriminant, köklerin toplamı/çarpımı' },
        { id: 'ayt_mat_04', name: 'Karmaşık Sayılar', priority: 'important', estQ: '1-2', tip: 'i² = -1, modül, argüman' },
        { id: 'ayt_mat_05', name: '2. Dereceden Eşitsizlikler', priority: 'important', estQ: '1-2', tip: 'Parabol ile çözüm tekniği' },
        { id: 'ayt_mat_06', name: 'Parabol', priority: 'important', estQ: '1-2', tip: 'Tepe noktası, simetri ekseni' },
        { id: 'ayt_mat_07', name: 'Trigonometri', priority: 'critical', estQ: '3-4', tip: 'Birim çember, toplam-fark, dönüşüm formülleri' },
        { id: 'ayt_mat_08', name: 'Logaritma', priority: 'critical', estQ: '2-3', tip: 'Logaritma kuralları, denklemler' },
        { id: 'ayt_mat_09', name: 'Diziler', priority: 'important', estQ: '2-3', tip: 'Aritmetik, geometrik dizi formülleri' },
        { id: 'ayt_mat_10', name: 'Limit ve Süreklilik', priority: 'critical', estQ: '2-3', tip: '0/0 belirsizliği, L\'Hôpital kuralı' },
        { id: 'ayt_mat_11', name: 'Türev', priority: 'critical', estQ: '3-4', tip: 'Türev kuralları, max-min, teğet denklemi' },
        { id: 'ayt_mat_12', name: 'İntegral', priority: 'critical', estQ: '2-3', tip: 'Belirsiz/belirli integral, alan hesabı' }
      ]
    },
    geometri: {
      name: 'AYT Geometri',
      totalQuestions: 10,
      icon: '📏',
      topics: [
        { id: 'ayt_geo_01', name: 'Üçgenler (İleri)', priority: 'important', estQ: '2', tip: 'Açıortay, kenarortay, Stewart teoremi' },
        { id: 'ayt_geo_02', name: 'Çokgenler ve Özel Dörtgenler', priority: 'important', estQ: '1-2', tip: 'Yamuk, eşkenar dörtgen alan formülleri' },
        { id: 'ayt_geo_03', name: 'Çember ve Daire (İleri)', priority: 'important', estQ: '1-2', tip: 'Kuvvet bağıntısı, ortak teğet' },
        { id: 'ayt_geo_04', name: 'Analitik Geometri', priority: 'critical', estQ: '2-3', tip: 'Doğru denklemi, çemberin analitik denklemi' },
        { id: 'ayt_geo_05', name: 'Katı Cisimler (İleri)', priority: 'bonus', estQ: '1', tip: 'Küre, koni, kesik koni' },
        { id: 'ayt_geo_06', name: 'Dönüşüm Geometrisi', priority: 'bonus', estQ: '0-1', tip: 'Öteleme, yansıma, dönme' }
      ]
    },
    fizik: {
      name: 'AYT Fizik',
      totalQuestions: 14,
      icon: '🔬',
      topics: [
        { id: 'ayt_fiz_01', name: 'Vektörler', priority: 'important', estQ: '1', tip: 'Bileşke, bileşen vektörler' },
        { id: 'ayt_fiz_02', name: 'Kuvvet ve Hareket (Newton Yasaları)', priority: 'critical', estQ: '2', tip: 'F=ma, sürtünme kuvveti' },
        { id: 'ayt_fiz_03', name: 'İş, Güç ve Enerji', priority: 'critical', estQ: '1-2', tip: 'W=F.d, enerjinin korunumu' },
        { id: 'ayt_fiz_04', name: 'İtme ve Çizgisel Momentum', priority: 'important', estQ: '1', tip: 'I=F.Δt, momentum korunumu' },
        { id: 'ayt_fiz_05', name: 'Tork ve Denge', priority: 'important', estQ: '1', tip: 'τ=F.d, denge şartları' },
        { id: 'ayt_fiz_06', name: 'Düzgün Çembersel Hareket', priority: 'important', estQ: '1', tip: 'Merkezcil kuvvet, açısal hız' },
        { id: 'ayt_fiz_07', name: 'Basit Harmonik Hareket', priority: 'bonus', estQ: '1', tip: 'Yay, sarkaç periyot formülleri' },
        { id: 'ayt_fiz_08', name: 'Dalga Mekaniği', priority: 'bonus', estQ: '0-1', tip: 'Girişim, kırınım, rezonans' },
        { id: 'ayt_fiz_09', name: 'Elektrik Alan ve Potansiyel', priority: 'critical', estQ: '1-2', tip: 'Coulomb yasası, alan çizgileri' },
        { id: 'ayt_fiz_10', name: 'Manyetizma ve İndüksiyon', priority: 'important', estQ: '1', tip: 'Manyetik alan, Faraday yasası' },
        { id: 'ayt_fiz_11', name: 'Atom Fiziğine Giriş', priority: 'critical', estQ: '1', tip: 'Bohr modeli, enerji seviyeleri' },
        { id: 'ayt_fiz_12', name: 'Radyoaktivite', priority: 'important', estQ: '1', tip: 'Alfa, beta, gama bozunma, yarı ömür' },
        { id: 'ayt_fiz_13', name: 'Modern Fizik', priority: 'critical', estQ: '1-2', tip: 'Fotoelektrik, Compton, de Broglie' }
      ]
    },
    kimya: {
      name: 'AYT Kimya',
      totalQuestions: 13,
      icon: '⚗️',
      topics: [
        { id: 'ayt_kim_01', name: 'Modern Atom Teorisi', priority: 'important', estQ: '1', tip: 'Kuantum sayıları, orbital dizilimi' },
        { id: 'ayt_kim_02', name: 'Gazlar', priority: 'critical', estQ: '1-2', tip: 'İdeal gaz yasası PV=nRT' },
        { id: 'ayt_kim_03', name: 'Sıvı Çözeltiler ve Çözünürlük', priority: 'critical', estQ: '1-2', tip: 'Molarite, derişim hesapları' },
        { id: 'ayt_kim_04', name: 'Kimyasal Tepkimelerde Enerji', priority: 'important', estQ: '1', tip: 'Ekzotermik/endotermik, Hess yasası' },
        { id: 'ayt_kim_05', name: 'Tepkimelerde Hız', priority: 'important', estQ: '1', tip: 'Hız denklemi, faktörler' },
        { id: 'ayt_kim_06', name: 'Kimyasal Denge', priority: 'critical', estQ: '1-2', tip: 'Kc, Kp, Le Chatelier ilkesi' },
        { id: 'ayt_kim_07', name: 'Asit-Baz Dengesi', priority: 'critical', estQ: '1-2', tip: 'pH, Ka, Kb, tampon çözeltiler' },
        { id: 'ayt_kim_08', name: 'Çözünürlük Dengesi', priority: 'important', estQ: '1', tip: 'Kçç, ortak iyon etkisi' },
        { id: 'ayt_kim_09', name: 'Kimya ve Elektrik (Pil, Elektroliz)', priority: 'important', estQ: '1', tip: 'Galvanik pil, standart potansiyel' },
        { id: 'ayt_kim_10', name: 'Karbon Kimyasına Giriş', priority: 'critical', estQ: '1', tip: 'Hibritleşme, izomeri' },
        { id: 'ayt_kim_11', name: 'Organik Bileşikler', priority: 'critical', estQ: '1-2', tip: 'Alkanlar, alkenler, alkoller, karboksil asitler' },
        { id: 'ayt_kim_12', name: 'Enerji Kaynakları', priority: 'bonus', estQ: '0-1', tip: 'Fosil, nükleer, yenilenebilir enerji' }
      ]
    },
    biyoloji: {
      name: 'AYT Biyoloji',
      totalQuestions: 13,
      icon: '🌿',
      topics: [
        { id: 'ayt_bio_01', name: 'Genden Proteine (DNA-RNA-Protein Sentezi)', priority: 'critical', estQ: '1-2', tip: 'Replikasyon, transkripsiyon, translasyon' },
        { id: 'ayt_bio_02', name: 'Canlılarda Enerji Dönüşümleri (Fotosentez)', priority: 'critical', estQ: '1', tip: 'Işığa bağımlı/bağımsız reaksiyonlar' },
        { id: 'ayt_bio_03', name: 'Canlılarda Enerji Dönüşümleri (Hücresel Solunum)', priority: 'critical', estQ: '1', tip: 'Glikoliz, Krebs, ETS' },
        { id: 'ayt_bio_04', name: 'Sinir Sistemi', priority: 'important', estQ: '1', tip: 'Nöron yapısı, sinaps, refleks yayı' },
        { id: 'ayt_bio_05', name: 'Endokrin Sistem', priority: 'important', estQ: '1', tip: 'Hormonlar ve görevleri' },
        { id: 'ayt_bio_06', name: 'Duyu Organları', priority: 'bonus', estQ: '0-1', tip: 'Göz, kulak yapısı' },
        { id: 'ayt_bio_07', name: 'Destek ve Hareket Sistemi', priority: 'bonus', estQ: '0-1', tip: 'Kemik, kas, eklem' },
        { id: 'ayt_bio_08', name: 'Sindirim Sistemi', priority: 'important', estQ: '1', tip: 'Sindirim organları, enzimler' },
        { id: 'ayt_bio_09', name: 'Dolaşım ve Bağışıklık', priority: 'important', estQ: '1', tip: 'Kalp, kan grupları, antikor' },
        { id: 'ayt_bio_10', name: 'Solunum Sistemi', priority: 'important', estQ: '1', tip: 'Akciğer, gaz alışverişi' },
        { id: 'ayt_bio_11', name: 'Boşaltım Sistemi', priority: 'important', estQ: '1', tip: 'Nefron, süzülme, geri emilim' },
        { id: 'ayt_bio_12', name: 'Üreme ve Gelişme', priority: 'bonus', estQ: '0-1', tip: 'Gametogenez, embriyonik gelişim' },
        { id: 'ayt_bio_13', name: 'Bitki Biyolojisi', priority: 'important', estQ: '1', tip: 'Kök-gövde-yaprak, su taşınması' },
        { id: 'ayt_bio_14', name: 'Komünite ve Popülasyon Ekolojisi', priority: 'bonus', estQ: '0-1', tip: 'Popülasyon dinamikleri' }
      ]
    }
  },

  // ==================== BRANŞ TANIMLARI ====================
  // Deneme girişi için kullanılacak branş listeleri
  tytBranches: [
    { key: 'turkce', name: 'Türkçe', total: 40 },
    { key: 'matematik', name: 'Matematik', total: 30 },
    { key: 'geometri', name: 'Geometri', total: 10 },
    { key: 'fizik', name: 'Fizik', total: 7 },
    { key: 'kimya', name: 'Kimya', total: 7 },
    { key: 'biyoloji', name: 'Biyoloji', total: 6 },
    { key: 'tarih', name: 'Tarih', total: 5 },
    { key: 'cografya', name: 'Coğrafya', total: 5 },
    { key: 'felsefe', name: 'Felsefe', total: 5 },
    { key: 'din', name: 'Din Kültürü', total: 5 }
  ],
  aytBranches: [
    { key: 'matematik', name: 'Matematik', total: 30 },
    { key: 'geometri', name: 'Geometri', total: 10 },
    { key: 'fizik', name: 'Fizik', total: 14 },
    { key: 'kimya', name: 'Kimya', total: 13 },
    { key: 'biyoloji', name: 'Biyoloji', total: 13 }
  ],

  // ==================== MOTİVASYON MESAJLARI ====================
  motivations: [
    "Her gün bir adım daha yakınsın. Vazgeçme! 🔥",
    "Bugün çözdüğün her soru, sınav günü kazandığın bir puandır. 💪",
    "Disiplin, motivasyonun bittiği yerde başlar. ⚡",
    "200.000 içine girmek zor değil, istikrarlı çalışmak yeterli. 🎯",
    "Dün yapamadığını bugün yap. Erteleme düşmanındır. ⏰",
    "Küçük adımlar, büyük sonuçlar doğurur. 🚀",
    "Rakiplerin uyurken sen çalışıyorsun. Fark burada! 🌙",
    "Bu yolu sen seçtin. Sonuna kadar yürü! 🏆",
    "Her yanlış, bir doğruya giden yolun başlangıcıdır. ✨",
    "79 gün kısa ama yeterli. Sen yapabilirsin! 💯",
    "Paragraf ve problem çözmeden gün bitmesin. 📝",
    "Deneme analizi yapmadan sonuçlara bakma. 📊",
    "Konuyu anla, formülü ezberle, soruyu çöz. Tekrarla! 🔄",
    "Zayıf konularından kaçma, onlarla yüzleş. 🦁",
    "Net artışı mucize değil, düzenli çalışmanın sonucudur. 📈",
    "Bugün 1 net artırmak yarın 1 adım daha yaklaşmak demek. 🎯",
    "Unutma: TYT'nin her neti altın değerinde! ✨",
    "Yorulduğunda hedefini hatırla, neden başladığını düşün. 🌟",
    "Deneme puanın seni tanımlamaz, eksiklerini gösterir. 🔍",
    "Her geçen gün daha güçlü, daha hazırsın. 💪"
  ],

  // ==================== RENK PALETİ ====================
  priorityColors: {
    critical: '#ff3366',
    important: '#ffcc00',
    bonus: '#00ff88',
    skip: '#666'
  },
  priorityLabels: {
    critical: '🔴 Kritik',
    important: '🟡 Önemli',
    bonus: '🟢 Bonus',
    skip: '⚪ Atla'
  },
  statusLabels: {
    notStarted: '❌ Başlanmadı',
    inProgress: '🔄 Devam Ediyor',
    completed: '✅ Tamamlandı',
    needsReview: '🔁 Tekrar Gerekli'
  }
};
