// Harf Bahçesi — içerik verisi.
// Yeni ses / kelime eklemek için yalnızca bu dosyayı düzenlemek yeterli.
// Kelimelerde heceler "-" ile ayrılır; cümlelerde kelimeler boşlukla ayrılır.

window.VERI = {
  sesliler: 'aeıioöuü',

  gruplar: [
    { ad: '1. Grup', harfler: ['a', 'n', 'e', 't', 'i', 'l'] },
    { ad: '2. Grup', harfler: ['o', 'k', 'u', 'r', 'ı', 'm'], kilitli: true },
    { ad: '3. Grup', harfler: ['ü', 's', 'ö', 'y', 'd', 'z'], kilitli: true },
    { ad: '4. Grup', harfler: ['ç', 'b', 'g', 'c', 'ş'], kilitli: true },
    { ad: '5. Grup', harfler: ['p', 'h', 'v', 'ğ', 'f', 'j'], kilitli: true },
  ],

  // Her sesle birlikte gelen yeni kelimeler ve cümleler
  kelimeler: {
    a: [],
    n: ['an', 'a-na'],
    e: ['en', 'ne', 'an-ne', 'na-ne', 'ne-ne'],
    t: ['at', 'et', 'tat', 'ten', 'net', 'a-ta', 'ta-ne', 'an-ten', 'ten-te'],
    i: ['in', 'it', 'i-ne', 'ni-ne', 'nin-ni', 'i-nat', 'et-ti'],
    l: ['al', 'el', 'il', 'tel', 'nal', 'la-le', 'el-li', 'i-lan', 'a-let', 'ta-til', 'A-li'],
  },
  cumleler: {
    t: ['An-ne, at.', 'Ne-ne, na-ne.'],
    i: ['Ni-ne, i-ne.', 'An-ne, nin-ni.'],
    l: ['A-li, at al.', 'Ni-ne, na-ne al.', 'An-ne, la-le al.', 'E-la i-le A-li.'],
  },

  // Etkinlik türleri (Ses Yolu sırası)
  oyunlar: [
    { id: 'tanima', ad: 'Sesi Bul', acik: 'Dinle, doğru harfe dokun.', renk: '#12a39a' },
    { id: 'yazma', ad: 'Harfi Yaz', acik: 'Parmağınla harfin üstünden geç.', renk: '#7b61ff' },
    { id: 'hece', ad: 'Hece Birleştir', acik: 'Harfleri birleştir, heceyi oku.', renk: '#ff8a3d', gerek: 'hece' },
    { id: 'kelime', ad: 'Kelime Okuma', acik: 'Heceye dokun, sonra kelimeyi oku.', renk: '#ff5d5d', gerek: 'kelime' },
    { id: 'dikte', ad: 'Dikte', acik: 'Duyduğunu harflerle yaz.', renk: '#2f80ed', gerek: 'hece' },
    { id: 'yaris', ad: 'Halat Çekme', acik: 'İki takım yarışır, ilk bilen çeker.', renk: '#e0a400' },
  ],

  // Kayıtlı ses dosyaları: { "na": "ses/na.mp3", ... }
  // Boşsa tarayıcının Türkçe sesli okuması kullanılır.
  sesDosyalari: {},
};
