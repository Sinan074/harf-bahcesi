// Harf Bahçesi — 2. sınıf Türkçe
{
const { coktan, yaris, bolum, rnd, diz } = window.MOTOR;
const { karistir, sec, esc } = window.HB.ortak;
const ALFABE = 'abcçdefgğhıijklmnoöprsştuüvyz';
const kucuk = s => s.toLocaleLowerCase('tr-TR');
const alfaKarsilastir = (x, y) => { x = kucuk(x); y = kucuk(y); for (let i = 0; i < Math.min(x.length, y.length); i++) { const d = ALFABE.indexOf(x[i]) - ALFABE.indexOf(y[i]); if (d) return d; } return x.length - y.length; };
const SESLI = 'aeıioöuü';
const metinKutu = t => `<div class="metin">${esc(t)}</div>`;
const sirayla = l => { let h = []; return () => { if (!h.length) h = karistir(l); return h.pop(); }; };

// ---------- İçerik ----------
const KELIMELER = ['araba', 'bulut', 'ceket', 'çanta', 'deniz', 'elma', 'fener', 'gemi', 'halı', 'ırmak', 'inek', 'jeton', 'kalem', 'limon', 'masa', 'nane', 'okul', 'ördek', 'portakal', 'resim', 'saat', 'şeker', 'tavşan', 'uçak', 'üzüm', 'vazo', 'yastık', 'zil',
  'kitap', 'kedi', 'kale', 'kum', 'kuş', 'bal', 'balık', 'bardak', 'sabun', 'salı', 'sandal', 'tabak', 'top', 'tren'];
const HECE = [['kalem', 'ka-lem', ['kal-em', 'kale-m']], ['araba', 'a-ra-ba', ['ar-a-ba', 'ara-ba']], ['öğretmen', 'öğ-ret-men', ['ö-ğret-men', 'öğr-et-men']], ['kardeş', 'kar-deş', ['ka-rdeş', 'kard-eş']],
  ['kelebek', 'ke-le-bek', ['kel-eb-ek', 'ke-leb-ek']], ['bilgisayar', 'bil-gi-sa-yar', ['bi-lgi-sa-yar', 'bil-gis-a-yar']], ['okul', 'o-kul', ['ok-ul', 'oku-l']], ['pencere', 'pen-ce-re', ['pe-nce-re', 'penc-e-re']],
  ['arkadaş', 'ar-ka-daş', ['a-rka-daş', 'ark-a-daş']], ['çiçek', 'çi-çek', ['çiç-ek', 'ç-içek']], ['sandalye', 'san-dal-ye', ['sa-ndal-ye', 'sand-al-ye']], ['televizyon', 'te-le-viz-yon', ['tel-e-viz-yon', 'te-lev-iz-yon']],
  ['ağaç', 'a-ğaç', ['ağ-aç', 'ağa-ç']], ['kırmızı', 'kır-mı-zı', ['kı-rmı-zı', 'kırm-ı-zı']], ['portakal', 'por-ta-kal', ['po-rta-kal', 'port-a-kal']]];
const ES = [['cevap', 'yanıt'], ['kelime', 'sözcük'], ['okul', 'mektep'], ['misafir', 'konuk'], ['hediye', 'armağan'], ['yıl', 'sene'], ['öykü', 'hikâye'], ['siyah', 'kara'], ['beyaz', 'ak'], ['kırmızı', 'al'],
  ['ihtiyar', 'yaşlı'], ['zengin', 'varlıklı'], ['doktor', 'hekim'], ['sınav', 'imtihan'], ['istek', 'dilek'], ['ırmak', 'nehir'], ['yemek', 'aş'], ['yüce', 'yüksek'], ['güzel', 'hoş'], ['mutlu', 'sevinçli']];
const ZIT = [['büyük', 'küçük'], ['uzun', 'kısa'], ['sıcak', 'soğuk'], ['açık', 'kapalı'], ['hızlı', 'yavaş'], ['iyi', 'kötü'], ['gece', 'gündüz'], ['ağır', 'hafif'], ['dolu', 'boş'], ['temiz', 'kirli'],
  ['yeni', 'eski'], ['ıslak', 'kuru'], ['güzel', 'çirkin'], ['genç', 'yaşlı'], ['kalın', 'ince'], ['geniş', 'dar'], ['erken', 'geç'], ['zengin', 'fakir'], ['cesur', 'korkak'], ['çalışkan', 'tembel'], ['gelmek', 'gitmek'], ['gülmek', 'ağlamak']];
const ES_SESLI = [
  ['Annem bana <b>yüz</b> lira verdi.', 'sayı', ['surat', 'yüzmek']], ['Elimi <b>yüz</b>ümü yıkadım.', 'surat', ['sayı', 'yüzmek']],
  ['Bahçedeki <b>gül</b> çok güzel kokuyor.', 'çiçek', ['gülmek', 'renk']], ['Arkadaşım bana bakıp <b>gül</b>dü.', 'gülmek', ['çiçek', 'renk']],
  ['Sınıfta <b>dil</b> dersi yaptık.', 'konuşulan dil', ['ağızdaki organ', 'dilimlemek']], ['Dondurmayı <b>dil</b>imle tattım.', 'ağızdaki organ', ['konuşulan dil', 'dilimlemek']],
  ['Yazın denize girdik, <b>yaz</b> çok sıcaktı.', 'mevsim', ['yazı yazmak', 'kış']], ['Deftere adını <b>yaz</b>.', 'yazı yazmak', ['mevsim', 'kış']],
  ['Gökyüzünde kocaman bir <b>ay</b> vardı.', 'gökteki ay', ['takvimdeki ay', 'hayvan']], ['Okullar Eylül <b>ay</b>ında açılır.', 'takvimdeki ay', ['gökteki ay', 'hayvan']],
];
// Büyük harf ve yazım: doğru cümle + yanlışlar
const YAZIM = [
  ['Ankara, Türkiye’nin başkentidir.', ['ankara, Türkiye’nin başkentidir.', 'Ankara, türkiye’nin başkentidir.']],
  ['Zeynep ile Can parka gitti.', ['zeynep ile Can parka gitti.', 'Zeynep ile can parka gitti.']],
  ['Kedimin adı Pamuk.', ['Kedimin adı pamuk.', 'kedimin adı Pamuk.']],
  ['Yazın İzmir’e gideceğiz.', ['Yazın izmir’e gideceğiz.', 'yazın İzmir’e gideceğiz.']],
  ['Ben de seninle geleceğim.', ['Bende seninle geleceğim.', 'Ben de seninle geleceğim']],
  ['Kitabım masada duruyor.', ['Kitabım masa da duruyor.', 'kitabım masada duruyor.']],
  ['Okula sen de gelecek misin?', ['Okula sen de gelecekmisin?', 'Okula sende gelecek misin?']],
  ['Bu kalem senin mi?', ['Bu kalem seninmi?', 'Bu kalem senin mi.']],
  ['Evde kimse yoktu.', ['Ev de kimse yoktu.', 'evde kimse yoktu.']],
  ['Atatürk, 1881 yılında Selanik’te doğdu.', ['Atatürk, 1881 yılında selanik’te doğdu.', 'atatürk, 1881 yılında Selanik’te doğdu.']],
  ['Karadeniz’de çok yağmur yağar.', ['karadeniz’de çok yağmur yağar.', 'Karadeniz de çok yağmur yağar.']],
];
// Noktalama: ___ yerine gelecek işaret
const NOKTALAMA = [
  ['Pazardan elma___ armut ve muz aldık.', ','], ['Bugün hava çok güzel___', '.'], ['Yarın parka gelecek misin___', '?'], ['Eyvah, bardak kırıldı___', '!'],
  ['Kalem___ silgi ve defterimi çantama koydum.', ','], ['Adın ne___', '?'], ['Yaşasın, kar yağıyor___', '!'], ['Annem bize kek yaptı___', '.'],
  ['Ayşe___ Ali ve Can sınıfa girdi.', ','], ['Bu kitap kimin___', '?'], ['Aman, dikkatli ol___', '!'], ['Kuşlar sıcak ülkelere göç eder___', '.'],
];
const SIRALI = [
  ['Sabah erkenden uyandım.', 'Elimi yüzümü yıkadım.', 'Kahvaltımı yaptım.', 'Okula gittim.'],
  ['Tohumu toprağa ektim.', 'Her gün suladım.', 'Tohum filizlendi.', 'Güzel bir çiçek açtı.'],
  ['Annem un, yumurta ve süt aldı.', 'Hepsini bir kapta karıştırdı.', 'Hamuru fırına koydu.', 'Sıcacık keki birlikte yedik.'],
  ['Kar yağmaya başladı.', 'Her yer bembeyaz oldu.', 'Kardeşimle dışarı çıktık.', 'Kocaman bir kardan adam yaptık.'],
  ['Zil çaldı.', 'Öğrenciler sınıfa girdi.', 'Öğretmenimiz derse başladı.', 'Teneffüste bahçede oynadık.'],
];
const CUMLELER = ['Kardeşim her akşam kitap okur.', 'Bahçemizdeki ağaçlar çiçek açtı.', 'Babam bize yeni bir top aldı.', 'Okulumuzun bahçesi çok geniştir.', 'Sonbaharda yapraklar sararır.', 'Öğretmenimiz bize bir masal anlattı.', 'Yaz tatilinde dedemin köyüne gittik.', 'Kuşlar ağacın dalına kondu.'];
const METINLER = [
  { baslik: 'Okulun İlk Günü', metin: 'Eylül ayında okullar açıldı. Ece sabah çok heyecanlıydı. Annesiyle birlikte okula yürüdü. Sınıfta yeni arkadaşlarıyla tanıştı. Öğretmeni onlara güzel bir şarkı öğretti. Ece eve döndüğünde çok mutluydu.',
    sorular: [['Okullar hangi ayda açıldı?', 'Eylül', ['Haziran', 'Ocak']], ['Ece okula kiminle gitti?', 'annesiyle', ['babasıyla', 'tek başına']], ['Öğretmen onlara ne öğretti?', 'şarkı', ['oyun', 'resim']]], baslikSec: ['Okulun İlk Günü', 'Yaz Tatili', 'Kayıp Kedi'] },
  { baslik: 'Kayıp Kedi', metin: 'Mert’in kedisi Pamuk bir gün kayboldu. Mert bütün sokağı aradı. Komşularına sordu. Akşam olunca Pamuk’u bahçedeki ağacın üstünde buldu. Pamuk korkmuştu. Mert onu dikkatle indirdi ve sevdi.',
    sorular: [['Kedinin adı neydi?', 'Pamuk', ['Boncuk', 'Tekir']], ['Mert kediyi nerede buldu?', 'ağacın üstünde', ['evin içinde', 'okulda']], ['Mert kediyi ne zaman buldu?', 'akşam', ['sabah', 'öğlen']]], baslikSec: ['Kayıp Kedi', 'Bahçede Oyun', 'Okulun İlk Günü'] },
  { baslik: 'Ormanda Yangın', metin: 'Bir yaz günü ormanda küçük bir ateş gördüler. Ateşi piknik yapanlar söndürmeyi unutmuştu. Çocuklar hemen 112’yi aradı. İtfaiye ekipleri kısa sürede geldi ve yangını söndürdü. Görevliler çocuklara teşekkür etti.',
    sorular: [['Ateşi kim söndürmeyi unutmuştu?', 'piknik yapanlar', ['çocuklar', 'itfaiye']], ['Çocuklar hangi numarayı aradı?', '112', ['155', '100']], ['Yangını kim söndürdü?', 'itfaiye ekipleri', ['çocuklar', 'öğretmen']]], baslikSec: ['Ormanda Yangın', 'Kış Geldi', 'Pazar Alışverişi'] },
  { baslik: 'Pazar Alışverişi', metin: 'Cumartesi sabahı Zeynep babasıyla pazara gitti. Pazarda renk renk meyve ve sebze vardı. Babası domates, biber ve elma aldı. Zeynep de en sevdiği meyve olan çileği seçti. Eve dönünce annesine yardım edip meyveleri yıkadılar.',
    sorular: [['Zeynep pazara hangi gün gitti?', 'Cumartesi', ['Pazartesi', 'Cuma']], ['Zeynep’in en sevdiği meyve hangisi?', 'çilek', ['elma', 'muz']], ['Eve dönünce ne yaptılar?', 'meyveleri yıkadılar', ['uyudular', 'oyun oynadılar']]], baslikSec: ['Pazar Alışverişi', 'Ormanda Yangın', 'Kayıp Kedi'] },
  { baslik: 'Kardan Adam', metin: 'Kış gelmişti. Bütün gece kar yağdı. Sabah Can ve kardeşi pencereden baktılar. Her yer bembeyazdı. Sıkıca giyinip bahçeye çıktılar. Kocaman bir kardan adam yaptılar. Burnuna havuç, gözlerine düğme taktılar.',
    sorular: [['Hangi mevsimdi?', 'kış', ['yaz', 'ilkbahar']], ['Kardan adamın burnu neydi?', 'havuç', ['düğme', 'taş']], ['Çocuklar ne yaptı?', 'kardan adam', ['kale', 'uçurtma']]], baslikSec: ['Kardan Adam', 'Yaz Tatili', 'Pazar Alışverişi'] },
  { baslik: 'Yardımsever Emir', metin: 'Emir okuldan dönerken yaşlı bir teyzenin ağır çantalarla zorlandığını gördü. Hemen yanına gidip yardım etmek istedi. Çantaları teyzenin evine kadar taşıdı. Teyze ona çok teşekkür etti. Emir yardım etmenin insanı mutlu ettiğini anladı.',
    sorular: [['Emir kime yardım etti?', 'yaşlı bir teyzeye', ['arkadaşına', 'öğretmenine']], ['Emir neyi taşıdı?', 'çantaları', ['kitapları', 'topu']], ['Emir ne anladı?', 'yardım etmenin mutlu ettiğini', ['oyunun eğlenceli olduğunu', 'okulun uzak olduğunu']]], baslikSec: ['Yardımsever Emir', 'Kardan Adam', 'Okulun İlk Günü'] },
];

const KONULAR = [
  { id: 'ses', ad: 'Ses ve Harf', renk: '#12a39a', simge: 'a b c', acik: 'Alfabetik sıralama, ünlü ve ünsüzler.', oyunlar: [
    { id: 'alfabetik', ad: 'Alfabetik Sıralama', acik: 'Kelimeleri alfabe sırasına diz.', calis: (al, a) => diz(al, a, 6, () => {
      const l = [], ilk = new Set(); for (const k of karistir(KELIMELER)) { if (!ilk.has(k[0])) { ilk.add(k[0]); l.push(k); } if (l.length === 4) break; }
      const s = l.sort(alfaKarsilastir); return { parca: s, oku: s.join(', ') };
    }) },
    { id: 'sozluk', ad: 'Sözlükte Hangisi Önce?', acik: 'Aynı harfle başlayanları karşılaştır.', calis: (al, a) => coktan(al, a, 8, () => {
      const gr = {}; KELIMELER.forEach(k => (gr[k[0]] = gr[k[0]] || []).push(k));
      const harf = sec(Object.keys(gr).filter(h => gr[h].length >= 2)), [x, y] = karistir(gr[harf]);
      return { soru: 'Sözlükte hangi kelime <b>önce</b> gelir?', dogru: alfaKarsilastir(x, y) < 0 ? x : y, secenekler: [x, y], boyut: 'orta' };
    }) },
    { id: 'unlu', ad: 'Kaç Ünlü Var?', acik: 'Kelimedeki ünlü harfleri say.', calis: (al, a) => coktan(al, a, 8, () => { const k = sec(KELIMELER), n = [...k].filter(h => SESLI.includes(h)).length; return { soru: 'Bu kelimede kaç <b>ünlü</b> (sesli) harf var?', gorsel: `<div class="buyuk-kelime">${esc(k)}</div>`, dogru: n, secenekler: [n, n + 1, Math.max(1, n - 1), n + 2] }; }) },
  ] },
  { id: 'hece', ad: 'Hece ve Heceleme', renk: '#0e7490', simge: 'ka-lem', acik: 'Doğru heceleme, satır sonu.', oyunlar: [
    { id: 'dogru', ad: 'Doğru Heceleme', acik: 'Kelimeyi doğru heceleyen seçeneği bul.', calis: (al, a) => { const y = sirayla(HECE); coktan(al, a, 8, () => { const [k, d, yl] = y(); return { soru: `<b>${esc(k)}</b> kelimesi nasıl hecelenir?`, oku: k, dogru: d, secenekler: [d, ...yl], boyut: 'orta' }; }); } },
    { id: 'sayi', ad: 'Kaç Heceli?', acik: 'Hece sayısını bul.', calis: (al, a) => { const y = sirayla(HECE); coktan(al, a, 8, () => { const [k, d] = y(), n = d.split('-').length; return { soru: 'Bu kelime kaç hecelidir?', gorsel: `<div class="buyuk-kelime">${esc(k)}</div>`, oku: k, dogru: n, secenekler: [1, 2, 3, 4], sonra: d.split('-').join(', ') }; }); } },
  ] },
  { id: 'kelime', ad: 'Kelime Bilgisi', renk: '#ff8a3d', simge: 'eş ↔ zıt', acik: 'Eş anlamlı, zıt anlamlı, eş sesli.', oyunlar: [
    { id: 'es', ad: 'Eş Anlamlı', acik: 'Aynı anlama gelen kelimeyi bul.', calis: (al, a) => { const y = sirayla(ES); coktan(al, a, 8, () => { const [x, z] = karistir(y()); return { soru: `<b>${esc(x)}</b> kelimesinin eş anlamlısı hangisi?`, oku: x, dogru: z, secenekler: [z, ...karistir(ES.flat().filter(w => w !== x && w !== z)).slice(0, 2)], boyut: 'orta' }; }); } },
    { id: 'zit', ad: 'Zıt Anlamlı', acik: 'Kelimenin zıddını bul.', calis: (al, a) => { const y = sirayla(ZIT); coktan(al, a, 8, () => { const [x, z] = karistir(y()); return { soru: `<b>${esc(x)}</b> kelimesinin zıt anlamlısı hangisi?`, oku: x, dogru: z, secenekler: [z, ...karistir(ZIT.flat().filter(w => w !== x && w !== z)).slice(0, 2)], boyut: 'orta' }; }); } },
    { id: 'essesli', ad: 'Eş Sesli Kelimeler', acik: 'Kelime cümlede hangi anlamda?', calis: (al, a) => { const y = sirayla(ES_SESLI); coktan(al, a, 8, () => { const [c, d, yl] = y(); return { soru: 'Koyu yazılan kelime bu cümlede hangi anlamda kullanılmış?', gorsel: `<div class="metin">${c}</div>`, dogru: d, secenekler: [d, ...yl], boyut: 'orta' }; }); } },
    { id: 'yaris', ad: 'Zıt Anlam Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const [x, z] = karistir(sec(ZIT)); return { soru: `${x} ↔ ?`, dogru: z, secenekler: [z, ...karistir(ZIT.flat().filter(w => w !== x && w !== z)).slice(0, 2)], oku: x, boyut: 'orta' }; }) },
  ] },
  { id: 'yazim', ad: 'Yazım Kuralları', renk: '#2f80ed', simge: 'Aa', acik: 'Büyük harf, de/da ve mi’nin yazımı.', oyunlar: [
    { id: 'dogru', ad: 'Doğru Yazılmış Cümle', acik: 'Yazım kurallarına uygun cümleyi bul.', calis: (al, a) => { const y = sirayla(YAZIM); coktan(al, a, 10, () => { const [d, yl] = y(); return { soru: 'Hangi cümle <b>doğru</b> yazılmış?', dogru: d, secenekler: [d, ...yl], boyut: 'uzun' }; }); } },
  ] },
  { id: 'noktalama', ad: 'Noktalama İşaretleri', renk: '#7c3aed', simge: '. , ? !', acik: 'Nokta, virgül, soru ve ünlem.', oyunlar: [
    { id: 'isaret', ad: 'İşareti Koy', acik: 'Boşluğa uygun işareti koy.', calis: (al, a) => { const y = sirayla(NOKTALAMA); coktan(al, a, 10, () => { const [c, d] = y(); return { soru: 'Boşluğa hangi noktalama işareti gelir?', gorsel: `<div class="metin">${esc(c).replace('___', '<span class="soru-isaret">?</span>')}</div>`, dogru: d, secenekler: ['.', ',', '?', '!'] }; }); } },
  ] },
  { id: 'cumle', ad: 'Cümle ve Metin', renk: '#ff5d5d', simge: '1 2 3', acik: 'Cümle kurma, olayları sıralama.', oyunlar: [
    { id: 'kur', ad: 'Cümle Kur', acik: 'Kelimeleri sıraya diz.', calis: (al, a) => { const y = sirayla(CUMLELER); diz(al, a, 6, () => { const c = y(); return { parca: c.split(' '), oku: c }; }); } },
    { id: 'sirala', ad: 'Olayları Sırala', acik: 'Cümleleri oluş sırasına göre diz.', calis: (al, a) => { const y = sirayla(SIRALI); diz(al, a, 5, () => { const l = y(); return { parca: l, oku: l.join(' ') }; }); } },
  ] },
  { id: 'anlama', ad: 'Okuduğunu Anlama', renk: '#8a5cf6', simge: '5N 1K', acik: 'Metin oku, soruları cevapla, başlık bul.', oyunlar: [
    { id: 'sorular', ad: 'Metni Oku, Cevapla', acik: 'Kim, ne, nerede, ne zaman?', calis: (al, a) => {
      const l = karistir(METINLER).flatMap(m => m.sorular.map(s => ({ m, s }))).slice(0, 9);
      coktan(al, a, l.length, i => { const { m, s: [q, d, y] } = l[i]; return { soru: esc(q), gorsel: metinKutu(m.metin), oku: q, dogru: d, secenekler: [d, ...y], boyut: d.length > 14 ? 'uzun' : 'orta' }; });
    } },
    { id: 'baslik', ad: 'Başlık Bul', acik: 'Metne en uygun başlığı seç.', calis: (al, a) => { const l = karistir(METINLER); coktan(al, a, l.length, i => ({ soru: 'Bu metne en uygun başlık hangisi?', gorsel: metinKutu(l[i].metin), dogru: l[i].baslik, secenekler: l[i].baslikSec, boyut: 'uzun' })); } },
  ] },
];

bolum({ on: 's2-tr', baslik: '2. Sınıf Türkçe', yazi: 'Alfabetik sıralama, heceleme, kelime bilgisi, yazım, noktalama ve okuduğunu anlama.', konular: KONULAR });
(window.SINIF2 = window.SINIF2 || []).push({ on: 's2-tr', ad: 'Türkçe', renk: '#12a39a', simge: 'Aa', konular: KONULAR, acik: 'Kelime, yazım, noktalama, okuma' });
}
