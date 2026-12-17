// Harf Bahçesi — 3. sınıf Türkçe
{
const { coktan, yaris, diz, dersKaydet } = window.MOTOR;
const { karistir, sec, esc } = window.HB.ortak;
const metinKutu = t => `<div class="metin">${esc(t)}</div>`;
const sirayla = l => { let h = []; return () => { if (!h.length) h = karistir(l); return h.pop(); }; };
const tekil = l => l.filter((v, i) => l.indexOf(v) === i);

const KOK = [['kitapçı', 'kitap'], ['gözlük', 'göz'], ['çiçekçi', 'çiçek'], ['denizci', 'deniz'], ['tuzluk', 'tuz'], ['balıkçı', 'balık'], ['yolcu', 'yol'], ['güzellik', 'güzel'],
  ['kalemlik', 'kalem'], ['sütçü', 'süt'], ['evler', 'ev'], ['okullar', 'okul'], ['bahçıvan', 'bahçe'], ['tatlıcı', 'tatlı'], ['başlık', 'baş'], ['simitçi', 'simit']];
const COGUL = [['ağaç', 'ağaçlar'], ['kedi', 'kediler'], ['kitap', 'kitaplar'], ['göz', 'gözler'], ['okul', 'okullar'], ['çiçek', 'çiçekler'], ['masa', 'masalar'], ['ev', 'evler'], ['kuş', 'kuşlar'], ['gül', 'güller'], ['bulut', 'bulutlar'], ['köprü', 'köprüler']];
const ES = [['cevap', 'yanıt'], ['kelime', 'sözcük'], ['okul', 'mektep'], ['misafir', 'konuk'], ['hediye', 'armağan'], ['yıl', 'sene'], ['öykü', 'hikâye'], ['ırmak', 'nehir'], ['doktor', 'hekim'], ['sınav', 'imtihan'],
  ['istek', 'dilek'], ['yüce', 'yüksek'], ['ödül', 'mükâfat'], ['vatan', 'yurt'], ['millet', 'ulus'], ['özgür', 'hür'], ['akıl', 'us'], ['ilgi', 'alaka'], ['neden', 'sebep'], ['örnek', 'misal']];
const ZIT = [['cesur', 'korkak'], ['çalışkan', 'tembel'], ['zengin', 'fakir'], ['gelmek', 'gitmek'], ['gülmek', 'ağlamak'], ['almak', 'vermek'], ['açmak', 'kapamak'], ['yakın', 'uzak'], ['derin', 'sığ'], ['ilk', 'son'],
  ['kolay', 'zor'], ['doğru', 'yanlış'], ['savaş', 'barış'], ['sevinç', 'üzüntü'], ['dost', 'düşman'], ['iç', 'dış'], ['giriş', 'çıkış'], ['eksik', 'tam'], ['dar', 'geniş'], ['sıcak', 'soğuk']];
const GERCEK = [['Kedi kanatlarıyla gökyüzüne uçtu.', false], ['Ayşe akşam kitap okudu.', true], ['Ağaçlar el ele tutuşup şarkı söyledi.', false], ['Kuşlar ağaçta yuva yaptı.', true], ['Fil tek başına koca evi sırtında taşıdı.', false],
  ['Babam akşam işten eve geldi.', true], ['Ay bana gülümseyip el salladı.', false], ['Kış gelince dağlara kar yağdı.', true], ['Bulutlar pamuk şekere dönüştü.', false], ['Arılar çiçeklerden nektar topladı.', true],
  ['Balıklar denizden çıkıp bisiklete bindi.', false], ['Öğretmenimiz tahtaya bir soru yazdı.', true]];
const NEDEN = [
  ['Ali çok koştuğu için yoruldu.', 'Ali neden yoruldu?', 'çok koştuğu için', ['uyuduğu için', 'yemek yediği için']],
  ['Yağmur yağdığı için maç ertelendi.', 'Maç neden ertelendi?', 'yağmur yağdığı için', ['güneş açtığı için', 'top kaybolduğu için']],
  ['Elif ödevini bitirdiği için parka gitti.', 'Elif neden parka gidebildi?', 'ödevini bitirdiği için', ['hastalandığı için', 'okul tatil olduğu için']],
  ['Bitkiyi sulamadığımız için yaprakları sarardı.', 'Bitkinin yaprakları neden sarardı?', 'sulanmadığı için', ['çok sulandığı için', 'güneş almadığı için']],
  ['Mert montunu giymediği için üşüdü.', 'Mert neden üşüdü?', 'montunu giymediği için', ['koştuğu için', 'yemek yediği için']],
  ['Kar yağdığı için okullar tatil edildi.', 'Okullar neden tatil edildi?', 'kar yağdığı için', ['bayram olduğu için', 'yaz geldiği için']],
  ['Kitabı dikkatle okuduğu için soruları kolayca cevapladı.', 'Soruları neden kolayca cevapladı?', 'kitabı dikkatle okuduğu için', ['sorular kısa olduğu için', 'arkadaşı yardım ettiği için']],
];
const OLUMSUZ = [['Bugün okula erken gittim.', 'Olumlu'], ['Ödevimi henüz bitirmedim.', 'Olumsuz'], ['Kardeşim süt içmeyi sever.', 'Olumlu'], ['Dün hiç yağmur yağmadı.', 'Olumsuz'], ['Akşam parka gitmeyeceğiz.', 'Olumsuz'],
  ['Annem çok güzel kek yapar.', 'Olumlu'], ['Kedimiz balkona çıkmaz.', 'Olumsuz'], ['Yarın dedemi ziyaret edeceğiz.', 'Olumlu'], ['Bu kitabı daha önce okumadım.', 'Olumsuz'], ['Kuşlar sabah erkenden öter.', 'Olumlu']];
const YAZIM = [
  ['Annem bana on beş lira verdi.', ['Annem bana onbeş lira verdi.', 'Annem bana on-beş lira verdi.']],
  ['Duydum ki yarın okul tatilmiş.', ['Duydumki yarın okul tatilmiş.', 'duydum ki yarın okul tatilmiş.']],
  ['Ben de sizinle sinemaya geleceğim.', ['Bende sizinle sinemaya geleceğim.', 'Ben de sizinle sinemaya geleceğim']],
  ['23 Nisan 1920’de Meclis açıldı.', ['23 nisan 1920’de Meclis açıldı.', '23 Nisan 1920 de Meclis açıldı.']],
  ['Ödevini yaptın mı?', ['Ödevini yaptınmı?', 'Ödevini yaptın mı.']],
  ['TBMM Ankara’dadır.', ['Tbmm Ankara’dadır.', 'TBMM ankara’dadır.']],
  ['Kardeşimin adı Deniz’dir.', ['Kardeşimin adı deniz’dir.', 'Kardeşimin adı Denizdir.']],
  ['Yüz yirmi beş sayfalık kitabı bitirdim.', ['Yüzyirmibeş sayfalık kitabı bitirdim.', 'Yüz yirmibeş sayfalık kitabı bitirdim.']],
  ['Okulda da evde de kitap okurum.', ['Okulda da evdede kitap okurum.', 'Okuldada evde de kitap okurum.']],
  ['Van Gölü Türkiye’nin en büyük gölüdür.', ['Van gölü Türkiye’nin en büyük gölüdür.', 'van Gölü Türkiye’nin en büyük gölüdür.']],
];
const NOKTA = [
  ['Pazardan şunları aldık___ elma, armut ve muz.', ':'], ['Ankara___da yaşıyorum.', '’'], ['Kalem, silgi___ defter ve kitap aldım.', ','], ['Bugün hava çok güzel___', '.'],
  ['Hangi takımı tutuyorsun___', '?'], ['Yaşasın, takımımız kazandı___', '!'], ['Atatürk___ün doğum yeri Selanik’tir.', '’'], ['Çantamda şunlar var___ defter, kalem ve kitap.', ':'],
  ['Zeynep___ Can ve Emir sinemaya gitti.', ','], ['İzmir___e tatile gittik.', '’'],
];
const ISARETLER = ['.', ',', ':', '’', '?', '!'];
const CUMLE = ['Okulumuzun bahçesine yeni fidanlar diktik.', 'Dedem bize eski zamanlardan hikâyeler anlattı.', 'Kütüphaneden ödünç aldığım kitabı bitirdim.', 'Sonbaharda göçmen kuşlar sıcak ülkelere gider.',
  'Kardeşimle birlikte odamızı topladık.', 'Bayramda büyüklerimizin ellerini öptük.', 'Sabah kahvaltısında peynir ve zeytin yedik.'];
const METIN = [
  { metin: 'Deniz’in dedesi bir bahçıvandı. Her sabah erkenden kalkar, bahçedeki ağaçları ve çiçekleri sulardı. Deniz de tatillerde dedesine yardım ederdi. Bir gün dedesi ona küçük bir fidan verdi. “Bunu sen büyüt.” dedi. Deniz fidanı her gün suladı, etrafını temizledi. Yıllar sonra fidan kocaman bir ağaç oldu. Deniz o ağacın gölgesinde dedesini her hatırladığında gülümsedi.',
    sorular: [['Deniz’in dedesinin mesleği neydi?', 'bahçıvan', ['öğretmen', 'aşçı']], ['Dedesi Deniz’e ne verdi?', 'fidan', ['kitap', 'tohum paketi']], ['Deniz fidanı nasıl büyüttü?', 'her gün sulayıp temizleyerek', ['hiç ilgilenmeyerek', 'dedesine bırakarak']]],
    anaFikir: 'Emek verilen şeyler zamanla büyür.', yanlisFikir: ['Ağaçlar hiç büyümez.', 'Bahçede oyun oynamak eğlencelidir.'] },
  { metin: 'Sınıfta sınıf başkanı seçimi yapılacaktı. Aday olan öğrenciler sınıfa neler yapacaklarını anlattı. Ece, sınıf kitaplığı kurmayı önerdi. Emir, teneffüslerde oyun turnuvaları düzenleyeceğini söyledi. Öğrenciler gizli oyla seçim yaptı. Oyları sayınca Ece’nin seçildiği görüldü. Emir, Ece’yi tebrik etti ve ona yardım edeceğini söyledi.',
    sorular: [['Sınıfta ne seçimi yapıldı?', 'sınıf başkanı seçimi', ['spor seçimi', 'kitap seçimi']], ['Ece ne kurmayı önerdi?', 'sınıf kitaplığı', ['futbol takımı', 'resim kulübü']], ['Seçimi kim kazandı?', 'Ece', ['Emir', 'öğretmen']]],
    anaFikir: 'Seçim sonuçlarına saygı göstermek önemlidir.', yanlisFikir: ['Seçimi kaybeden üzülmelidir.', 'Kitap okumak sıkıcıdır.'] },
  { metin: 'Kuzey kutbunda yaşayan kutup ayıları çok soğuk havalara dayanıklıdır. Kalın tüyleri ve derilerinin altındaki yağ tabakası onları sıcak tutar. Kutup ayıları iyi yüzücülerdir ve buzların arasında fok avlar. Ancak buzullar eridiği için yaşam alanları küçülmektedir. Doğayı korumak bu güzel hayvanları da korumak demektir.',
    sorular: [['Kutup ayıları nerede yaşar?', 'Kuzey kutbunda', ['çölde', 'ormanda']], ['Kutup ayılarını ne sıcak tutar?', 'kalın tüyleri ve yağ tabakası', ['evleri', 'güneş']], ['Kutup ayılarının yaşam alanı neden küçülüyor?', 'buzullar eridiği için', ['çok kar yağdığı için', 'denizler büyüdüğü için']]],
    anaFikir: 'Doğayı korumak hayvanları da korumaktır.', yanlisFikir: ['Kutup ayıları yüzemez.', 'Buzullar her yıl büyür.'] },
  { metin: 'Selin’in en yakın arkadaşı Mira başka bir şehre taşındı. Selin çok üzüldü. Annesi ona arkadaşına mektup yazmasını önerdi. Selin, okulda olanları ve Mira’yı çok özlediğini yazdı. Birkaç gün sonra Mira’dan cevap geldi. Mira yeni okulunu anlatmış, yaz tatilinde Selin’i ziyarete geleceğini yazmıştı. Selin çok sevindi.',
    sorular: [['Mira nereye taşındı?', 'başka bir şehre', ['yan sokağa', 'Selin’in evine']], ['Annesi Selin’e ne önerdi?', 'mektup yazmasını', ['yeni arkadaş bulmasını', 'ağlamasını']], ['Mira ne zaman ziyarete gelecek?', 'yaz tatilinde', ['bayramda', 'hafta sonu']]],
    anaFikir: 'Gerçek dostluk uzaklıkla bitmez.', yanlisFikir: ['Taşınmak çok eğlencelidir.', 'Mektup yazmak zordur.'] },
  { metin: 'Okulda geri dönüşüm haftası düzenlendi. Öğrenciler evlerinden kullanılmış kâğıt, plastik şişe ve cam kavanoz getirdi. Her sınıf atıkları doğru kutulara ayırdı. Öğretmenleri, geri dönüşümle ağaçların daha az kesileceğini ve doğanın korunacağını anlattı. Hafta sonunda en çok atık toplayan sınıfa bir ödül verildi.',
    sorular: [['Okulda hangi hafta düzenlendi?', 'geri dönüşüm haftası', ['spor haftası', 'kitap haftası']], ['Öğrenciler neler getirdi?', 'kâğıt, plastik ve cam', ['oyuncak', 'yiyecek']], ['Ödül kime verildi?', 'en çok atık toplayan sınıfa', ['öğretmenlere', 'müdüre']]],
    anaFikir: 'Geri dönüşüm doğayı korur.', yanlisFikir: ['Atıkları karışık atmalıyız.', 'Ödül almak her şeyden önemlidir.'] },
];

const KONULAR = [
  { id: 'kelime', ad: 'Kelime Bilgisi', renk: '#ff8a3d', simge: 'eş ↔ zıt', acik: 'Eş ve zıt anlamlı kelimeler.', oyunlar: [
    { id: 'es', ad: 'Eş Anlamlı', acik: 'Aynı anlama gelen kelimeyi bul.', calis: (al, a) => { const y = sirayla(ES); coktan(al, a, 8, () => { const [x, z] = karistir(y()); return { soru: `<b>${esc(x)}</b> kelimesinin eş anlamlısı hangisi?`, oku: x, dogru: z, secenekler: [z, ...karistir(ES.flat().filter(w => w !== x && w !== z)).slice(0, 2)], boyut: 'orta' }; }); } },
    { id: 'zit', ad: 'Zıt Anlamlı', acik: 'Kelimenin zıddını bul.', calis: (al, a) => { const y = sirayla(ZIT); coktan(al, a, 8, () => { const [x, z] = karistir(y()); return { soru: `<b>${esc(x)}</b> kelimesinin zıt anlamlısı hangisi?`, oku: x, dogru: z, secenekler: [z, ...karistir(ZIT.flat().filter(w => w !== x && w !== z)).slice(0, 2)], boyut: 'orta' }; }); } },
    { id: 'yaris', ad: 'Eş Anlam Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const [x, z] = karistir(sec(ES)); return { soru: `${x} = ?`, dogru: z, secenekler: [z, ...karistir(ES.flat().filter(w => w !== x && w !== z)).slice(0, 2)], oku: x, boyut: 'orta' }; }) },
  ] },
  { id: 'ek', ad: 'Kök ve Ek', renk: '#0e7490', simge: 'kitap+çı', acik: 'Kelimenin kökü, çoğul eki.', oyunlar: [
    { id: 'kok', ad: 'Kökü Bul', acik: 'Kelimenin kökünü seç.', calis: (al, a) => { const y = sirayla(KOK); coktan(al, a, 8, () => { const [k, r] = y(); return { soru: `<b>${esc(k)}</b> kelimesinin kökü hangisi?`, oku: k, dogru: r, secenekler: tekil([r, k.slice(0, r.length + 1), r.slice(0, -1)]), boyut: 'orta' }; }); } },
    { id: 'cogul', ad: 'Çoğul Eki', acik: '-ler mi, -lar mı?', calis: (al, a) => { const y = sirayla(COGUL); coktan(al, a, 8, () => { const [k, d] = y(), ters = d.endsWith('lar') ? k + 'ler' : k + 'lar'; return { soru: `<b>${esc(k)}</b> kelimesinin çoğulu nasıl yazılır?`, dogru: d, secenekler: [d, ters], boyut: 'orta' }; }); } },
  ] },
  { id: 'cumle', ad: 'Cümle Bilgisi', renk: '#ff5d5d', simge: 'Cümle', acik: 'Olumlu-olumsuz, neden-sonuç, gerçek-hayal.', oyunlar: [
    { id: 'olumlu', ad: 'Olumlu mu, Olumsuz mu?', acik: 'Cümlenin anlamını bul.', calis: (al, a) => { const l = karistir(OLUMSUZ); coktan(al, a, l.length, i => ({ soru: 'Bu cümle olumlu mu, olumsuz mu?', gorsel: metinKutu(l[i][0]), oku: l[i][0], dogru: l[i][1], secenekler: ['Olumlu', 'Olumsuz'], boyut: 'orta' })); } },
    { id: 'neden', ad: 'Neden ve Sonuç', acik: 'Olayın nedenini bul.', calis: (al, a) => { const l = karistir(NEDEN); coktan(al, a, l.length, i => { const [c, q, d, y] = l[i]; return { soru: esc(q), gorsel: metinKutu(c), oku: c, dogru: d, secenekler: [d, ...y], boyut: 'uzun' }; }); } },
    { id: 'gercek', ad: 'Gerçek mi, Hayal mi?', acik: 'Olay gerçek hayatta olabilir mi?', calis: (al, a) => { const l = karistir(GERCEK); coktan(al, a, 10, i => ({ soru: 'Bu olay gerçek mi, hayal ürünü mü?', gorsel: metinKutu(l[i][0]), oku: l[i][0], dogru: l[i][1] ? 'Gerçek' : 'Hayal', secenekler: ['Gerçek', 'Hayal'], boyut: 'orta' })); } },
    { id: 'kur', ad: 'Cümle Kur', acik: 'Kelimeleri sıraya diz.', calis: (al, a) => { const y = sirayla(CUMLE); diz(al, a, 6, () => { const c = y(); return { parca: c.split(' '), oku: c }; }); } },
  ] },
  { id: 'yazim', ad: 'Yazım Kuralları', renk: '#2f80ed', simge: 'Aa', acik: 'Sayılar, ki, de/da, mi, büyük harf.', oyunlar: [
    { id: 'dogru', ad: 'Doğru Yazılmış Cümle', acik: 'Yazım kurallarına uygun cümleyi bul.', calis: (al, a) => { const y = sirayla(YAZIM); coktan(al, a, 10, () => { const [d, yl] = y(); return { soru: 'Hangi cümle <b>doğru</b> yazılmış?', dogru: d, secenekler: [d, ...yl], boyut: 'uzun' }; }); } },
  ] },
  { id: 'noktalama', ad: 'Noktalama', renk: '#7c3aed', simge: ': ’ , .', acik: 'İki nokta, kesme işareti, virgül.', oyunlar: [
    { id: 'isaret', ad: 'İşareti Koy', acik: 'Boşluğa uygun işareti koy.', calis: (al, a) => { const y = sirayla(NOKTA); coktan(al, a, 10, () => { const [c, d] = y(); return { soru: 'Boşluğa hangi işaret gelir?', gorsel: `<div class="metin">${esc(c).replace('___', '<span class="soru-isaret">?</span>')}</div>`, dogru: d, secenekler: [d, ...karistir(ISARETLER.filter(x => x !== d)).slice(0, 3)] }; }); } },
  ] },
  { id: 'anlama', ad: 'Okuduğunu Anlama', renk: '#8a5cf6', simge: 'Ana fikir', acik: 'Metin oku, soruları cevapla, ana fikri bul.', oyunlar: [
    { id: 'sorular', ad: 'Metni Oku, Cevapla', acik: '5N 1K soruları.', calis: (al, a) => { const l = karistir(METIN).flatMap(m => m.sorular.map(s => ({ m, s }))).slice(0, 9); coktan(al, a, l.length, i => { const { m, s: [q, d, y] } = l[i]; return { soru: esc(q), gorsel: metinKutu(m.metin), oku: q, dogru: d, secenekler: [d, ...y], boyut: 'uzun' }; }); } },
    { id: 'anafikir', ad: 'Ana Fikir', acik: 'Metnin ana fikrini bul.', calis: (al, a) => { const l = karistir(METIN); coktan(al, a, l.length, i => ({ soru: 'Bu metnin ana fikri hangisidir?', gorsel: metinKutu(l[i].metin), dogru: l[i].anaFikir, secenekler: [l[i].anaFikir, ...l[i].yanlisFikir], boyut: 'uzun' })); } },
  ] },
];

dersKaydet(3, { on: 's3-tr', ad: 'Türkçe', renk: '#12a39a', simge: 'Aa', konular: KONULAR, acik: 'Kelime, ek, cümle, yazım, noktalama, okuma', yazi: 'Kelime bilgisi, kök ve ek, cümle bilgisi, yazım, noktalama ve okuduğunu anlama.' });
}
