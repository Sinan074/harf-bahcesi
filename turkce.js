// Harf Bahçesi — Türkçe bölümü (1. sınıf, okuma yazmadan sonra)
{
const { coktan, yaris, bolum, salla, bekle, rnd, NESNE } = window.MOTOR;
const { oku, bip, karistir, sec, esc, S } = window.HB.ortak;
const kucuk = s => s.toLocaleLowerCase('tr-TR');
const buyukBas = s => s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);

// ---------- İçerik ----------
const ALFABE = 'abcçdefgğhıijklmnoöprsştuüvyz'.split('');
const SESLI = 'aeıioöuü';

const HECELI = ['top', 'ev', 'kuş', 'gül', 'dağ', 'süt', 'el-ma', 'ka-lem', 'ço-cuk', 'ki-tap', 'ba-lık', 'u-çak', 'ge-mi', 'sı-nıf',
  'o-kul', 'ta-bak', 'çi-çek', 'ma-sa', 'tır-tıl', 'yağ-mur', 'a-ğaç', 'ka-rın-ca', 'ke-le-bek', 'kır-mı-zı', 'mer-di-ven', 'şem-si-ye',
  'öğ-ret-men', 'pen-ce-re', 'ar-ka-daş', 'kum-ba-ra', 'o-yun-cak', 'pa-ra-şüt', 'te-le-viz-yon', 'buz-do-la-bı', 'bil-gi-sa-yar', 'ma-ta-ma-tik'];

const ZIT = [['büyük', 'küçük'], ['uzun', 'kısa'], ['sıcak', 'soğuk'], ['açık', 'kapalı'], ['hızlı', 'yavaş'], ['iyi', 'kötü'],
  ['gece', 'gündüz'], ['ağır', 'hafif'], ['dolu', 'boş'], ['temiz', 'kirli'], ['yeni', 'eski'], ['ıslak', 'kuru'], ['alt', 'üst'],
  ['ön', 'arka'], ['güzel', 'çirkin'], ['genç', 'yaşlı'], ['kalın', 'ince'], ['geniş', 'dar'], ['erken', 'geç'], ['tatlı', 'acı']];

const ES = [['siyah', 'kara'], ['beyaz', 'ak'], ['kırmızı', 'al'], ['cevap', 'yanıt'], ['misafir', 'konuk'], ['kelime', 'sözcük'],
  ['okul', 'mektep'], ['hediye', 'armağan'], ['sınav', 'imtihan'], ['yıl', 'sene'], ['ihtiyar', 'yaşlı'], ['öykü', 'hikâye']];

const KATEGORI = {
  meyve: ['elma', 'armut', 'muz', 'çilek', 'kiraz', 'üzüm', 'karpuz'],
  hayvan: ['kedi', 'köpek', 'aslan', 'tavşan', 'at', 'kuş', 'fil'],
  renk: ['kırmızı', 'mavi', 'sarı', 'yeşil', 'mor', 'turuncu'],
  taşıt: ['araba', 'otobüs', 'uçak', 'gemi', 'tren', 'bisiklet'],
  okul: ['kalem', 'silgi', 'defter', 'kitap', 'çanta', 'cetvel'],
  giysi: ['gömlek', 'etek', 'ceket', 'pantolon', 'çorap', 'şapka'],
};
const TUM_KELIME = Object.values(KATEGORI).flat();

const RESIM = { elma: 'elma', yildiz: 'yıldız', top: 'top', cicek: 'çiçek', balik: 'balık' };

const CUMLE = ['Ali topu attı.', 'Ayşe kitap okuyor.', 'Kedi süt içti.', 'Bugün hava çok güzel.', 'Annem bana elma verdi.',
  'Okula erken gittim.', 'Kuşlar ağaçta ötüyor.', 'Babam arabayı yıkadı.', 'Biz parkta oynadık.', 'Elif resim yaptı.',
  'Dedem bahçede çalışıyor.', 'Öğretmenimiz bize masal anlattı.'];
const SORU_CUMLE = ['Sen kaç yaşındasın?', 'Adın ne?', 'Yarın okula gelecek misin?', 'Bu kalem kimin?', 'Parka gidelim mi?', 'Kedin var mı?'];
const UNLEM_CUMLE = ['Eyvah, süt döküldü!', 'Aman, dikkat et!', 'Yaşasın, tatil başladı!', 'Ne güzel bir gün!', 'Haydi, koşalım!'];
const ISIMLER = ['Ali', 'Ayşe', 'Elif'];

const TAMAMLA = [
  ['Kuşlar gökyüzünde ___.', 'uçar', ['yüzer', 'okur']], ['Balıklar suda ___.', 'yüzer', ['uçar', 'koşar']],
  ['Ben her sabah süt ___.', 'içerim', ['yazarım', 'uyurum']], ['Kalemle defterime ___.', 'yazarım', ['içerim', 'yüzerim']],
  ['Yağmur yağınca ___ açarız.', 'şemsiye', ['kitap', 'top']], ['Gece gökyüzünde ___ parlar.', 'yıldızlar', ['balıklar', 'arabalar']],
  ['Arı çiçekten ___ yapar.', 'bal', ['süt', 'ekmek']], ['İnek bize ___ verir.', 'süt', ['bal', 'yumurta']],
  ['Tavuk bize ___ verir.', 'yumurta', ['süt', 'bal']], ['Kışın hava ___ olur.', 'soğuk', ['sıcak', 'tatlı']],
];

const SACMA = ['Balık ağaca tırmandı.', 'Kedi gökyüzünde uçtu.', 'Ayşe çorbayı çatalla içti.', 'Kar yazın sıcakta yağar.',
  'Fil çantama sığdı.', 'Ali kitabı ayağıyla okudu.', 'Güneş gece doğdu.', 'Tavşan denizde balık tuttu.'];

const HIKAYE = [
  { metin: 'Ece bir kedi buldu. Kedi çok açtı. Ece kediye süt verdi. Kedi sütü içip uyudu.',
    sorular: [['Ece ne buldu?', 'kedi', ['köpek', 'kuş']], ['Ece kediye ne verdi?', 'süt', ['ekmek', 'su']]],
    dy: [['Ece kediye süt verdi.', true], ['Kedi tok idi.', false]] },
  { metin: 'Mert ile Can parka gitti. Mert salıncağa bindi. Can top oynadı. Akşam olunca eve döndüler.',
    sorular: [['Mert ile Can nereye gitti?', 'parka', ['okula', 'markete']], ['Can ne yaptı?', 'top oynadı', ['salıncağa bindi', 'kitap okudu']]],
    dy: [['Mert salıncağa bindi.', true], ['Çocuklar sabah eve döndü.', false]] },
  { metin: 'Zeynep’in doğum günüydü. Annesi pasta yaptı. Pastanın üstünde yedi mum vardı. Zeynep mumları üfledi.',
    sorular: [['Pastayı kim yaptı?', 'annesi', ['babası', 'Zeynep']], ['Pastada kaç mum vardı?', 'yedi', ['beş', 'on']]],
    dy: [['Zeynep mumları üfledi.', true], ['Pastayı babası yaptı.', false]] },
  { metin: 'Sonbahar geldi. Ağaçların yaprakları sarardı. Rüzgâr esince yapraklar yere düştü. Ali yaprakları topladı.',
    sorular: [['Hangi mevsim geldi?', 'sonbahar', ['yaz', 'ilkbahar']], ['Yaprakları kim topladı?', 'Ali', ['Ece', 'Mert']]],
    dy: [['Yapraklar sarardı.', true], ['Ağaçlar çiçek açtı.', false]] },
  { metin: 'Küçük kuş yuvadan düştü. Elif kuşu gördü. Kuşu dikkatle yuvasına koydu. Anne kuş çok sevindi.',
    sorular: [['Kuşu kim gördü?', 'Elif', ['Ali', 'Can']], ['Elif kuşu nereye koydu?', 'yuvasına', ['kafese', 'çantasına']]],
    dy: [['Kuş yuvadan düştü.', true], ['Anne kuş üzüldü.', false]] },
  { metin: 'Bugün hava yağmurluydu. Selin yağmurluğunu giydi. Şemsiyesini de aldı. Okula ıslanmadan gitti.',
    sorular: [['Hava nasıldı?', 'yağmurlu', ['güneşli', 'karlı']], ['Selin nereye gitti?', 'okula', ['parka', 'çarşıya']]],
    dy: [['Selin okula ıslanmadan gitti.', true], ['Selin şemsiyesini unuttu.', false]] },
];

const IKIZ = [['masa', 'maşa'], ['kır', 'kar'], ['dal', 'dil'], ['kol', 'kul'], ['yol', 'yel'], ['kaş', 'kuş'], ['tuz', 'buz'],
  ['göl', 'gül'], ['saç', 'sap'], ['elma', 'alma'], ['ayna', 'ayva'], ['bal', 'bel'], ['kalem', 'kalen'], ['kedi', 'kidi']];

// ---------- Yardımcılar ----------
// Bir listeden tekrarsız sırayla seçen üretici
const sirayla = liste => { let havuz = []; return () => { if (!havuz.length) havuz = karistir(liste); return havuz.pop(); }; };
const metinKutu = t => `<div class="metin">${esc(t)}</div>`;

// Kelimeleri sırayla dizme (Cümle Kur)
function diz(alan, a, N, uret) {
  let i = 0;
  a.turlar(N);
  function tur() {
    a.tur(i);
    const { parca, oku: sesli } = uret();
    let karisik = karistir(parca.map((p, n) => ({ p, n })));
    if (karisik.every((x, n) => x.n === n)) karisik.reverse();
    let dolan = 0;
    alan.innerHTML = `
      <div class="soru">
        <button class="dinle-btn buyuk" id="dinle">${S.hoparlor}<span>Dinle</span></button>
        <p>Kelimeleri doğru sırayla dizip cümleyi kur.</p>
      </div>
      <div class="cumle-satir" id="satir">${parca.map(() => '<span class="cumle-bos"></span>').join('')}</div>
      <div class="secenekler">${karisik.map(x => `<button class="kart harf orta" data-n="${x.n}">${esc(x.p)}</button>`).join('')}</div>`;
    const d = () => oku(sesli); alan.querySelector('#dinle').onclick = d; setTimeout(d, 250);
    const bos = [...alan.querySelectorAll('.cumle-bos')];
    alan.querySelectorAll('.secenekler .kart').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (+b.dataset.n === dolan) {
        bos[dolan].textContent = parca[dolan]; bos[dolan].classList.add('dolu');
        b.disabled = true; b.classList.add('kullanildi'); dolan++;
        if (dolan === parca.length) { bip(true); alan.querySelector('#satir').classList.add('tamam'); oku(sesli); await bekle(1500); i++; i < N ? tur() : a.bitir(); }
      } else { bip(false); a.hata(); salla(b); }
    });
  }
  tur();
}

// Kısa süre gösterip sorma (Şimşek Kelime)
function simsek(alan, a, N) {
  let i = 0, sure = 1500;
  const yeni = sirayla(TUM_KELIME);
  a.turlar(N);
  function tur() {
    a.tur(i);
    const k = yeni();
    const ops = karistir([k, ...karistir(TUM_KELIME.filter(x => x !== k && Math.abs(x.length - k.length) <= 1)).slice(0, 2)]);
    alan.innerHTML = `
      <div class="soru"><p id="ss">Hazır ol, kelimeye dikkatle bak!</p></div>
      <div class="flas-kutu" id="kutu"><button class="btn buyuk" id="goster">Göster</button></div>
      <div class="secenekler" id="sec" hidden>${ops.map(x => `<button class="kart harf orta" data-s="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
    const kutu = alan.querySelector('#kutu');
    alan.querySelector('#goster').onclick = async () => {
      kutu.innerHTML = `<span class="flas-kelime">${esc(k)}</span>`;
      await bekle(sure);
      if (!kutu.isConnected) return;
      kutu.innerHTML = '<span class="flas-kelime gizli">?</span>';
      alan.querySelector('#ss').textContent = 'Hangi kelimeyi gördün?';
      alan.querySelector('#sec').hidden = false;
    };
    let kilit = false;
    alan.querySelectorAll('#sec .kart').forEach(b => b.onclick = async () => {
      if (kilit) return;
      if (b.dataset.s === k) { kilit = true; b.classList.add('dogru'); bip(true); oku(k); sure = Math.max(600, sure - 150); await bekle(900); i++; i < N ? tur() : a.bitir(); }
      else { bip(false); a.hata(); salla(b); }
    });
  }
  tur();
}

// Doğru yazılmış cümle için yanlış biçimler
function yanlisBuyukHarf(c) {
  const out = new Set();
  out.add(c.charAt(0).toLocaleLowerCase('tr-TR') + c.slice(1));
  const isim = ISIMLER.find(n => c.includes(n));
  if (isim && !c.startsWith(isim)) out.add(c.replace(isim, kucuk(isim)));
  const k = c.split(' ');
  if (k.length > 2) { const n = rnd(1, k.length - 1); if (!ISIMLER.includes(k[n])) { const z = k.slice(); z[n] = buyukBas(z[n]); out.add(z.join(' ')); } }
  out.add(c.slice(0, -1));
  out.delete(c);
  return karistir([...out]).slice(0, 2);
}
function yanlisBosluk(c) {
  const k = c.split(' '), out = new Set();
  for (let t = 0; t < 10 && out.size < 2; t++) {
    const z = k.slice();
    if (Math.random() < 0.5 && z.length > 1) { const n = rnd(0, z.length - 2); z.splice(n, 2, z[n] + z[n + 1]); }
    else { const n = rnd(0, z.length - 2); if (z[n].length > 2) { z[n + 1] = z[n].slice(-1) + z[n + 1]; z[n] = z[n].slice(0, -1); } }
    const s = z.join(' ');
    if (s !== c) out.add(s);
  }
  return [...out];
}

// ---------- Konular ----------
const KONULAR = [
  { id: 'harf', ad: 'Harf ve Hece', renk: '#12a39a', simge: 'a b c', acik: 'Alfabe, sesli harfler ve heceler.', oyunlar: [
    { id: 'alfabe', ad: 'Alfabe Sırası', acik: 'Eksik harfi bul.', calis: (al, a) => coktan(al, a, 8, () => {
      const bas = rnd(0, ALFABE.length - 3), bos = rnd(0, 2), dizi = ALFABE.slice(bas, bas + 3), d = dizi[bos];
      return { soru: 'Alfabede boşluğa hangi harf gelir?', gorsel: `<div class="seri">${dizi.map((x, k) => k === bos ? '<span class="kutu soru-kutu">?</span>' : `<span class="kutu dolu">${x}</span>`).join('')}</div>`,
        dogru: d, secenekler: [d, ...karistir(ALFABE.filter(x => x !== d)).slice(0, 3)] };
    }) },
    { id: 'sesli', ad: 'Sesli mi, Sessiz mi?', acik: 'Harfin türünü seç.', calis: (al, a) => coktan(al, a, 10, i => {
      const h = i % 2 ? sec(SESLI.split('')) : sec(ALFABE.filter(x => !SESLI.includes(x)));
      return { soru: 'Bu harf sesli mi, sessiz mi?', gorsel: `<div class="islem">${h.toLocaleUpperCase('tr-TR')} ${h}</div>`, dogru: SESLI.includes(h) ? 'Sesli' : 'Sessiz', secenekler: ['Sesli', 'Sessiz'], boyut: 'orta', oku: h };
    }) },
    { id: 'hece', ad: 'Kaç Heceli?', acik: 'Kelimenin hecelerini say.', calis: (al, a) => { const y = sirayla(HECELI); coktan(al, a, 8, () => {
      const k = y(), n = k.split('-').length;
      return { soru: 'Bu kelime kaç heceli?', gorsel: `<div class="buyuk-kelime">${esc(k.replace(/-/g, ''))}</div>`, dogru: n, secenekler: [1, 2, 3, 4], oku: k.replace(/-/g, ''), sonra: k.split('-').join(', ') };
    }); } },
    { id: 'harfSay', ad: 'Kaç Harf?', acik: 'Kelimedeki harfleri say.', calis: (al, a) => { const y = sirayla(TUM_KELIME.filter(k => k.length <= 7)); coktan(al, a, 8, () => {
      const k = y(), n = k.length;
      return { soru: 'Bu kelimede kaç harf var?', gorsel: `<div class="buyuk-kelime">${esc(k)}</div>`, dogru: n, secenekler: [n - 1, n, n + 1, n + 2].filter(x => x > 0) };
    }); } },
  ] },
  { id: 'kelime', ad: 'Kelime Dünyası', renk: '#ff8a3d', simge: 'az ↔ çok', acik: 'Zıt ve eş anlamlılar, gruplar.', oyunlar: [
    { id: 'resim', ad: 'Resim ve Kelime', acik: 'Resmin adını seç.', calis: (al, a) => coktan(al, a, 8, () => {
      const anah = sec(Object.keys(RESIM)), d = RESIM[anah];
      return { soru: 'Bu resmin adı ne?', gorsel: `<div class="tek-resim">${NESNE[anah]}</div>`, dogru: d, secenekler: [d, ...karistir(Object.values(RESIM).filter(x => x !== d)).slice(0, 2)], boyut: 'orta' };
    }) },
    { id: 'zit', ad: 'Zıt Anlam', acik: 'Kelimenin zıddını bul.', calis: (al, a) => { const y = sirayla(ZIT); coktan(al, a, 8, () => {
      const [x, z] = karistir(y());
      const diger = karistir(ZIT.flat().filter(w => w !== x && w !== z)).slice(0, 2);
      return { soru: `<b>${esc(x)}</b> kelimesinin zıt anlamlısı hangisi?`, oku: x, dogru: z, secenekler: [z, ...diger], boyut: 'orta' };
    }); } },
    { id: 'es', ad: 'Eş Anlam', acik: 'Aynı anlama gelen kelimeyi bul.', calis: (al, a) => { const y = sirayla(ES); coktan(al, a, 8, () => {
      const [x, z] = y();
      const diger = karistir(ES.flat().filter(w => w !== x && w !== z)).slice(0, 2);
      return { soru: `<b>${esc(x)}</b> kelimesiyle aynı anlama gelen hangisi?`, oku: x, dogru: z, secenekler: [z, ...diger], boyut: 'orta' };
    }); } },
    { id: 'farkli', ad: 'Hangisi Farklı?', acik: 'Gruba uymayanı bul.', calis: (al, a) => coktan(al, a, 8, () => {
      const [g1, g2] = karistir(Object.keys(KATEGORI));
      const ayni = karistir(KATEGORI[g1]).slice(0, 3), d = sec(KATEGORI[g2]);
      return { soru: 'Hangisi diğerlerinden farklı?', dogru: d, secenekler: [...ayni, d], boyut: 'orta' };
    }) },
  ] },
  { id: 'cumle', ad: 'Cümle Atölyesi', renk: '#ff5d5d', simge: 'Cümle', acik: 'Cümle kur, tamamla, düzelt.', oyunlar: [
    { id: 'kur', ad: 'Cümle Kur', acik: 'Kelimeleri sıraya diz.', calis: (al, a) => { const y = sirayla(CUMLE); diz(al, a, 6, () => { const c = y(); return { parca: c.split(' '), oku: c }; }); } },
    { id: 'tamamla', ad: 'Cümle Tamamla', acik: 'Boşluğa uygun kelimeyi koy.', calis: (al, a) => { const y = sirayla(TAMAMLA); coktan(al, a, 8, () => {
      const [c, d, yanlis] = y();
      return { soru: 'Boşluğa hangi kelime gelir?', gorsel: metinKutu(c), dogru: d, secenekler: [d, ...yanlis], boyut: 'orta', sonra: c.replace('___', d) };
    }); } },
    { id: 'sacma', ad: 'Saçma Cümle Avı', acik: 'Anlamsız cümleyi bul.', calis: (al, a) => { const y = sirayla(SACMA); coktan(al, a, 6, () => {
      const d = y();
      return { soru: 'Hangi cümle <b>saçma</b>?', dogru: d, secenekler: [d, ...karistir(CUMLE).slice(0, 2)], boyut: 'uzun' };
    }); } },
  ] },
  { id: 'yazim', ad: 'Yazım ve Noktalama', renk: '#2f80ed', simge: '. ? !', acik: 'Nokta, soru işareti, büyük harf.', oyunlar: [
    { id: 'nokta', ad: 'Noktayı Koy', acik: 'Cümlenin sonuna doğru işareti koy.', calis: (al, a) => { const y = sirayla([...CUMLE.slice(0, 6), ...SORU_CUMLE, ...UNLEM_CUMLE]); coktan(al, a, 10, () => {
      const c = y(), isaret = c.slice(-1);
      return { soru: 'Cümlenin sonuna hangi işaret gelir?', gorsel: `<div class="metin">${esc(c.slice(0, -1))} <span class="soru-isaret">?</span></div>`, dogru: isaret, secenekler: ['.', '?', '!'], oku: c };
    }); } },
    { id: 'buyuk', ad: 'Büyük Harf', acik: 'Doğru yazılmış cümleyi seç.', calis: (al, a) => { const y = sirayla(CUMLE); coktan(al, a, 8, () => {
      const c = y();
      return { soru: 'Hangi cümle <b>doğru</b> yazılmış?', dogru: c, secenekler: [c, ...yanlisBuyukHarf(c)], boyut: 'uzun' };
    }); } },
    { id: 'bosluk', ad: 'Boşluk Koy', acik: 'Kelimeleri doğru ayıran cümleyi seç.', calis: (al, a) => { const y = sirayla(CUMLE); coktan(al, a, 8, () => {
      const c = y();
      return { soru: 'Bitişik yazılmış cümle:', gorsel: metinKutu(c.replace(/ /g, '')), dogru: c, secenekler: [c, ...yanlisBosluk(c)], boyut: 'uzun' };
    }); } },
  ] },
  { id: 'anlama', ad: 'Okuduğunu Anlama', renk: '#8a5cf6', simge: 'Oku, anla', acik: 'Kısa hikâyeleri oku, soruları cevapla.', oyunlar: [
    { id: 'hikaye', ad: 'Kısa Hikâyeler', acik: 'Metni oku, soruyu cevapla.', calis: (al, a) => {
      const sorular = karistir(HIKAYE).flatMap(h => h.sorular.map(s => ({ h, s }))).slice(0, 8);
      coktan(al, a, sorular.length, i => {
        const { h, s: [soru, d, yanlis] } = sorular[i];
        return { soru: esc(soru), gorsel: metinKutu(h.metin), dogru: d, secenekler: [d, ...yanlis], boyut: 'orta', oku: soru };
      });
    } },
    { id: 'dy', ad: 'Doğru mu, Yanlış mı?', acik: 'Metne göre cümle doğru mu?', calis: (al, a) => {
      const liste = karistir(HIKAYE.flatMap(h => h.dy.map(d => ({ h, d })))).slice(0, 8);
      coktan(al, a, liste.length, i => {
        const { h, d: [cumle, dogru] } = liste[i];
        return { soru: `Metne göre: <b>${esc(cumle)}</b>`, gorsel: metinKutu(h.metin), dogru: dogru ? 'Doğru' : 'Yanlış', secenekler: ['Doğru', 'Yanlış'], boyut: 'orta' };
      });
    } },
  ] },
  { id: 'hizli', ad: 'Hızlı Okuma', renk: '#0e7490', simge: 'oku!', acik: 'Göz hızı ve dikkat oyunları.', oyunlar: [
    { id: 'simsek', ad: 'Şimşek Kelime', acik: 'Kelime bir an görünür, hangisiydi?', calis: (al, a) => simsek(al, a, 8) },
    { id: 'ikiz', ad: 'İkiz mi?', acik: 'İki kelime aynı mı, farklı mı?', calis: (al, a) => coktan(al, a, 10, () => {
      const [x, z] = karistir(sec(IKIZ)), ayni = Math.random() < 0.4;
      return { soru: 'Bu iki kelime aynı mı?', gorsel: `<div class="ikiz"><span>${esc(x)}</span><span>${esc(ayni ? x : z)}</span></div>`, dogru: ayni ? 'Aynı' : 'Farklı', secenekler: ['Aynı', 'Farklı'], boyut: 'orta' };
    }) },
    { id: 'yaris', ad: 'Kelime Yarışı', acik: 'Duyduğun kelimeyi ilk bulan takım çeker.', calis: (al, a) => yaris(al, a, () => {
      const g = sec(Object.values(KATEGORI)), d = sec(g);
      return { soru: 'Duyduğun kelimeye dokun!', dogru: d, secenekler: [d, ...karistir(g.filter(x => x !== d)).slice(0, 2)], oku: d, boyut: 'orta' };
    }) },
  ] },
];

window.MOTOR.diz = diz;
bolum({ on: 'tr', baslik: 'Türkçe', yazi: 'Okuma yazmayı öğrendikten sonra: hece, kelime, cümle, noktalama ve okuduğunu anlama.', konular: KONULAR });
window.TR = { KONULAR };
}
