// Harf Bahçesi — içerik verisi.
// Yeni ses / kelime eklemek için yalnızca bu dosyayı düzenlemek yeterli.
// Kelimelerde heceler "-" ile ayrılır; cümlelerde kelimeler boşlukla ayrılır.

window.VERI = {
  sesliler: 'aeıioöuü',

  gruplar: [
    { ad: '1. Grup', harfler: ['a', 'n', 'e', 't', 'i', 'l'] },
    { ad: '2. Grup', harfler: ['o', 'k', 'u', 'r', 'ı', 'm'] },
    { ad: '3. Grup', harfler: ['ü', 's', 'ö', 'y', 'd', 'z'] },
    { ad: '4. Grup', harfler: ['ç', 'b', 'g', 'c', 'ş'] },
    { ad: '5. Grup', harfler: ['p', 'h', 'v', 'ğ', 'f', 'j'] },
  ],

  // Her sesle birlikte gelen yeni kelimeler ve cümleler
  kelimeler: {
    a: [],
    n: ['an', 'a-na'],
    e: ['en', 'ne', 'an-ne', 'na-ne', 'ne-ne'],
    t: ['at', 'et', 'tat', 'ten', 'net', 'a-ta', 'ta-ne', 'an-ten', 'ten-te'],
    i: ['in', 'it', 'i-ne', 'ni-ne', 'nin-ni', 'i-nat', 'et-ti'],
    l: ['al', 'el', 'il', 'tel', 'nal', 'la-le', 'el-li', 'i-lan', 'a-let', 'ta-til', 'A-li'],
    o: ['on', 'ol', 'ot', 'ton', 'o-ta', 'o-tel', 'to-na', 'ol-ta'],
    k: ['ek', 'ok', 'kek', 'kol', 'kat', 'tek', 'kil', 'ka-le', 'ki-lo', 'tek-ne'],
    u: ['un', 'tut', 'ku-tu', 'ku-lak', 'tu-tun', 'kuk-la', 'u-nut'],
    r: ['kar', 'kur', 'ter', 'ka-re', 'ra-ket', 'ar-ka', 'er-ken', 'ku-ru', 'or-ta'],
    'ı': ['kır', 'kıl', 'ar-tı', 'ta-kı', 'kı-na', 'kı-rık', 'al-tın', 'ka-lın', 'ı-lık'],
    m: ['mum', 'kum', 'el-ma', 'ka-lem', 'ke-mer', 'e-mek', 'ma-kar-na', 'mi-mar', 'ar-mut'],
    'ü': ['tüm', 'kül', 'ü-tü', 'ül-ke', 'kü-rek', 'tü-nel', 'ü-mit'],
    s: ['ses', 'süt', 'su', 'si-mit', 'ma-sa', 'ma-sal', 'as-lan', 'ses-li'],
    'ö': ['ön', 'öt', 'kök', 'ö-te', 'kö-mür', 'tö-ren', 'ö-mür', 'kö-tü'],
    y: ['ay', 'yol', 'yer', 'ye-mek', 'ka-yık', 'ko-yun', 'ya-tak', 'ma-yo'],
    d: ['dal', 'dil', 'dut', 'de-de', 'du-man', 'dü-dük', 'ka-dın', 'ye-di', 'dok-tor'],
    z: ['tuz', 'kız', 'zil', 'de-niz', 'ü-züm', 'mü-ze', 'zey-tin', 'ka-zak', 'yıl-dız', 'ku-zu'],
    'ç': ['üç', 'saç', 'çay', 'çam', 'çi-çek', 'çiz-me', 'çi-lek', 'çan-ta'],
    b: ['bal', 'bir', 'ba-ba', 'bu-lut', 'ba-lık', 'bo-ya', 'be-bek', 'ka-buk', 'çor-ba'],
    g: ['göl', 'göz', 'gül', 'gün', 'ge-mi', 'göm-lek', 'gi-tar', 'gö-bek', 'ga-ze-te'],
    c: ['cam', 'can', 'ce-ket', 'cüz-dan', 'ge-ce', 'in-ci', 'ço-cuk', 'cad-de', 'bö-cek'],
    'ş': ['taş', 'kuş', 'baş', 'şe-ker', 'gü-neş', 'kar-deş', 'ye-şil', 'şem-si-ye', 'şi-şe'],
    p: ['top', 'ip', 'pul', 'pa-ra', 'pey-nir', 'ka-pı', 'pi-lot', 'po-şet', 'ço-rap', 'pa-muk'],
    h: ['hız', 'hal', 'ha-lı', 'he-ce', 'ha-ri-ta', 'şe-hir', 'ho-roz', 'hem-şi-re'],
    v: ['ev', 'av', 'ka-vun', 'ha-vuç', 'ce-viz', 'va-zo', 'kah-ve', 'hay-van', 'tav-şan', 'da-vul'],
    'ğ': ['dağ', 'yağ', 'ağ', 'a-ğaç', 'do-ğa', 'yo-ğurt', 'öğ-ret-men', 'ka-ğıt'],
    f: ['fil', 'fa-re', 'fın-dık', 'sı-nıf', 'fır-ça', 'ka-fe', 'fıs-tık'],
    j: ['jet', 'jö-le', 'ja-ket', 'pi-ja-ma', 'ga-raj', 'ba-gaj', 'plaj', 'ma-saj'],
  },
  cumleler: {
    t: ['An-ne, at.', 'Ne-ne, na-ne.'],
    i: ['Ni-ne, i-ne.', 'An-ne, nin-ni.'],
    l: ['A-li, at al.', 'Ni-ne, na-ne al.', 'An-ne, la-le al.', 'E-la i-le A-li.'],
    o: ['O-na, o-tel.'],
    k: ['A-li, kek al.', 'Ne-ne, ka-le al.'],
    r: ['A-li, ku-ru ot al.'],
    m: ['Ke-mal, el-ma al.', 'Mi-ne, kum al.', 'Ke-mal, ka-lem al.'],
    s: ['Se-ma, si-mit al.', 'Se-ma, süt al.'],
    y: ['Ay-la, ye-mek ye.'],
    z: ['Ze-ki, tuz al.'],
    'ç': ['Çi-çek-ler sa-rı.'],
    b: ['Ba-bam ba-lık al-dı.'],
    g: ['Gü-ler gö-le git-ti.'],
    'ş': ['Kuş-lar u-çar.'],
    p: ['Top-la oy-na.'],
    h: ['Ha-ti-ce ha-lı-yı sil-di.'],
    v: ['Ev-de kah-ve var.'],
    'ğ': ['Dağ-da a-ğaç-lar var.'],
    f: ['Fil fın-dık ye-di.'],
    j: ['Ja-ke-ti-ni giy.'],
  },

  // Etkinlik türleri (Ses Yolu sırası)
  oyunlar: [
    { id: 'tanima', ad: 'Sesi Bul', acik: 'Dinle, doğru harfe dokun.', renk: '#12a39a' },
    { id: 'yazma', ad: 'Harfi Yaz', acik: 'Parmağınla harfin üstünden geç.', renk: '#7b61ff' },
    { id: 'avci', ad: 'Harf Avı', acik: 'Tablodaki bütün harfleri bul.', renk: '#d6457a' },
    { id: 'balon', ad: 'Balon Patlat', acik: 'Doğru harfli balonları patlat.', renk: '#2f80ed' },
    { id: 'hece', ad: 'Hece Birleştir', acik: 'Harfleri birleştir, heceyi oku.', renk: '#ff8a3d', gerek: 'hece' },
    { id: 'hafiza', ad: 'Hafıza Kartları', acik: 'Aynı iki kartı bul.', renk: '#8a5cf6' },
    { id: 'kelime', ad: 'Kelime Okuma', acik: 'Heceye dokun, sonra kelimeyi oku.', renk: '#ff5d5d', gerek: 'kelime' },
    { id: 'eksik', ad: 'Eksik Hece', acik: 'Kelimenin eksik hecesini bul.', renk: '#0f9d58', gerek: 'cokHece' },
    { id: 'tren', ad: 'Hece Treni', acik: 'Heceleri sırayla trene diz.', renk: '#c2410c', gerek: 'cokHece' },
    { id: 'flas', ad: 'Şimşek Okuma', acik: 'Kelime bir an görünür, hangisiydi?', renk: '#0e7490', gerek: 'kelime3' },
    { id: 'dikte', ad: 'Dikte', acik: 'Duyduğunu harflerle yaz.', renk: '#2f80ed', gerek: 'hece' },
    { id: 'yaris', ad: 'Halat Çekme', acik: 'İki takım yarışır, ilk bilen çeker.', renk: '#e0a400' },
  ],

  // Kayıtlı ses dosyaları: { "na": "ses/na.mp3", ... }
  // Boşsa tarayıcının Türkçe sesli okuması kullanılır.
  sesDosyalari: {},
};
