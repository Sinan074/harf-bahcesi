# Harf Bahçesi

1. sınıf ilk okuma yazma için tarayıcıda çalışan etkinlik uygulaması. Akıllı tahtada, tablette ve telefonda kurulum gerektirmeden açılır.

## Şu anki kapsam (deneme sürümü)

- 5 ses grubu, 29 ses
- 29 sesin hepsi açık. Her ses için Ses Yolu ve 12 etkinlik (Harf Avı, Balon Patlat, Hafıza Kartları, Eksik Hece, Hece Treni ve Şimşek Okuma dahil). İlk altısı:
  1. Sesi Bul: dinle, doğru harfe dokun
  2. Harfi Yaz: defter çizgilerinde parmakla harfin üstünden geç
  3. Hece Birleştir: iki sesi birleştir, duyduğun heceyi seç
  4. Kelime Okuma: heceli kelimeler ve kısa cümleler
  5. Dikte: yalnızca öğrenilen harflerle yaz
  6. Halat Çekme: akıllı tahta için iki takımlı yarış
- Yıldız ilerlemesi tarayıcıda (localStorage) saklanır.

## 2. sınıf

Üstteki **sınıf seçiciden** “2. Sınıf” seçilince açılır (`#s2`). Seçilen sınıf hatırlanır.

| Ders | Konular |
|---|---|
| Matematik (`s2-mat.js`) | 100’e kadar sayılar, toplama, çıkarma, çarpma, bölme, kesirler, zaman (saat, takvim), paralar, uzunluk ölçme, geometrik cisimler, grafik |
| Türkçe (`s2-tr.js`) | Alfabetik sıralama, sözlük sırası, heceleme, eş/zıt/eş sesli kelimeler, yazım kuralları, noktalama, cümle kurma, olay sıralama, okuduğunu anlama, başlık bulma |
| Hayat Bilgisi (`s2-hb.js`) | Okulumuzda, Evimizde, Sağlıklı, Güvenli, Ülkemizde ve Doğada Hayat; sorular, doğru/yanlış, trafik ışıkları, sağlıklı besinler, geri dönüşüm, bilgi yarışması |
| İngilizce (`s2-en.js`) | Selamlaşma, sayılar, renkler, sınıf eşyaları, vücudumuz, hayvanlar, meyveler; kelimeler İngilizce sesle okunur |

Toplam 100 oyun. İçerik (sorular, metinler, kelimeler) her dosyanın başındaki listelerde.

## 3. sınıf

Sınıf seçiciden “3. Sınıf” (`#s3`). Toplam 131 oyun.

| Ders | Konular |
|---|---|
| Matematik (`s3-mat.js`) | 1000’e kadar sayılar, basamak değeri, yuvarlama, Romen rakamları, üç basamaklı toplama/çıkarma, çarpım tablosu, iki basamaklı çarpma, kalanlı bölme, birim kesirler, saat ve zaman dönüşümleri, uzunluk/kütle/sıvı dönüşümleri, çevre, alan, grafik |
| Türkçe (`s3-tr.js`) | Eş/zıt anlam, kök ve ek, çoğul eki, olumlu/olumsuz, neden-sonuç, gerçek-hayal, cümle kurma, yazım, noktalama, 5 okuma metni ve ana fikir |
| Hayat Bilgisi (`s3-hb.js`) | Seçim ve okul kuralları, akrabalık, ihtiyaç/istek, besin grupları, trafik işaretleri, yönler (pusula), doğal/yapay unsurlar |
| Fen Bilimleri (`s3-fen.js`) | Dünya, beş duyu, kuvvet (itme/çekme), madde halleri, ışık ve ses, canlılar, elektrik |
| İngilizce (`s3-en.js`) | Aile, duygular, oyuncaklar, ev, şehir, ulaşım, hava durumu; kelimeler ve kısa cümleler |

`banka.js`: soru bankası dersleri ve İngilizce kelime dersleri için ortak kurucular. Yeni sınıflar bu yapıyla yalnızca içerik yazılarak eklenir.

## Türkçe bölümü

Üstteki **Türkçe** sekmesinden açılır. 6 konuda 19 oyun var; kelime, cümle ve hikâyeler `turkce.js` başındaki listelerde durur.

| Konu | Oyunlar |
|---|---|
| Harf ve Hece | Alfabe Sırası, Sesli mi Sessiz mi?, Kaç Heceli?, Kaç Harf? |
| Kelime Dünyası | Resim ve Kelime, Zıt Anlam, Eş Anlam, Hangisi Farklı? |
| Cümle Atölyesi | Cümle Kur, Cümle Tamamla, Saçma Cümle Avı |
| Yazım ve Noktalama | Noktayı Koy, Büyük Harf, Boşluk Koy |
| Okuduğunu Anlama | Kısa Hikâyeler, Doğru mu Yanlış mı? |
| Hızlı Okuma | Şimşek Kelime, İkiz mi?, Kelime Yarışı (iki takım) |

## Ses Stüdyosu (gerçek ses kayıtları)

Ana sayfanın altındaki **Ses Stüdyosu'nu aç** düğmesiyle ya da `#studyo` adresiyle açılır.

1. Bir ses seçin (A, N, E… ya da 0–20 sayılar). Harf sesi, heceler, kelimeler ve cümleler listelenir.
2. Kırmızı düğmeyle ya da <kbd>Boşluk</kbd> tuşuyla kaydedin; kayıt bitince otomatik sıradakine geçer.
3. Kayıtlar önce yalnızca o tarayıcıda saklanır ve uygulama hemen bu kayıtları çalar.
4. **Kayıtları indir** ile zip alın. Zip içindeki `ses` klasörünü repoya yükleyince (`ses/liste.json` ve ses dosyaları) kayıtlar sitedeki herkese çalınır.

Çalma sırası: tarayıcıdaki kayıt → `ses/liste.json` içindeki dosya → tarayıcının sesli okuması.

`ses/` klasöründe Piper ses motoruyla üretilmiş hazır sesler var: kelimeler (3 harf ve üstü), cümleler, sayılar ve kitap sayfaları. Lisans: CC BY-NC-SA 4.0, ayrıntılar `ses/LISANS.md` içinde. Tek harf sesleri, heceler ve iki harfli kelimeler yapay seste belirsiz çıktığı için (örneğin “a” sesi “ı” gibi duyuluyordu) eklenmedi; bunlar öğretmen kaydı bekliyor, o zamana kadar tarayıcının sesiyle okunur.

## Kitaplar

Üstteki **Kitaplar** sekmesinden açılır. 8 resimli kitap var: Tavşan ile Kaplumbağa, Ağustos Böceği ile Karınca, Aslan ile Fare, Karga ile Tilki, Leylek ile Tilki, Çirkin Ördek Yavrusu (klasik masalların yeniden anlatımı) ve iki özgün hikâye (Minik Fare ve Ay, Arkadaş Arayan Tavşan).

- Her kitap 6 sayfa; sayfa sesli okunur, kelimeye dokununca o kelime okunur, ok tuşlarıyla sayfa çevrilir.
- Sonda 3 anlama sorusu ve yıldız var.
- Metinler, sahneler ve karakter çizimleri `kitaplar.js` içinde; yeni kitap eklemek için `KITAPLAR` listesine bir öğe eklemek yeterli.

## Matematik bölümü

Üstteki **Matematik** sekmesinden açılır. 6 konuda 20 oyun var; sorular her turda yeniden üretilir ve turlar ilerledikçe sayılar büyür.

| Konu | Oyunlar |
|---|---|
| Sayılar | Sayalım, Rakamı Bul, Onluk Çerçeve, Hangi Sayı Gelir? |
| Karşılaştırma | Çok mu Az mı?, Büyük Sayı, Büyüktür Küçüktür, Sayıları Sırala |
| Toplama | Nesnelerle Toplama, Sayı Doğrusu, Toplama İşlemi, Toplama Yarışı |
| Çıkarma | Nesnelerle Çıkarma, Sayı Doğrusu, Çıkarma İşlemi, Çıkarma Yarışı |
| Örüntüler | Şekil Örüntüsü, Ritmik Sayma |
| Geometrik Şekiller | Şekli Bul, Kaç Köşesi Var? |

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa iskeleti |
| `stil.css` | Görünüm (açık ve koyu tema) |
| `veri.js` | Ses grupları, kelimeler, cümleler, etkinlik listesi, ses dosyaları |
| `app.js` | Yönlendirme, ses çalma, ilerleme, ana ekran, Ses Yolu, oyun çerçevesi |
| `oyunlar.js` | İlk altı oyun |
| `ses.js` | Ses Stüdyosu: mikrofonla kayıt, kayıtları çalma, zip indirme/yükleme |
| `s2-*.js` | 2. sınıf dersleri; `s2-giris.js` ders seçme sayfası |
| `kitaplar.js` | Kitaplar: karakter ve sahne çizimleri, masal metinleri, okuyucu |
| `turkce.js` | Türkçe bölümü: içerik listeleri ve oyunlar |
| `mat.js` | Matematik bölümü: konular, soru üreticileri, ekranlar |
| `oyunlar2.js` | Harf Avı, Balon Patlat, Hafıza Kartları, Eksik Hece, Hece Treni, Şimşek Okuma |

Yeni ses, kelime veya cümle eklemek için yalnızca `veri.js` düzenlenir. Kelimelerde heceler `-` ile ayrılır (`an-ne`).

## Ses

Kayıtlı ses dosyası yoksa tarayıcının Türkçe sesli okuması kullanılır. Gerçek kayıtlar için dosyaları `ses/` klasörüne koyup `veri.js` içindeki `sesDosyalari` listesine ekleyin:

```js
sesDosyalari: { "a": "ses/a.mp3", "na": "ses/na.mp3" }
```

## Çalıştırma

Herhangi bir statik sunucu yeterli:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini açın.
