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

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa iskeleti |
| `stil.css` | Görünüm (açık ve koyu tema) |
| `veri.js` | Ses grupları, kelimeler, cümleler, etkinlik listesi, ses dosyaları |
| `app.js` | Yönlendirme, ses çalma, ilerleme, ana ekran, Ses Yolu, oyun çerçevesi |
| `oyunlar.js` | İlk altı oyun |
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
