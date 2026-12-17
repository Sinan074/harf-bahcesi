// Harf Bahçesi — 3. sınıf Matematik
{
const { coktan, yaris, rnd, secenek, grup, dersKaydet } = window.MOTOR;
const { saat, kesir, grafik, saatYazi } = window.MOTOR.cizim;
const { karistir, sec, esc } = window.HB.ortak;

const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const ad = n => { if (n === 1000) return 'bin'; if (n === 0) return 'sıfır'; const y = Math.floor(n / 100), r = n % 100;
  return [y ? (y === 1 ? 'yüz' : BIR[y] + ' yüz') : '', ON[Math.floor(r / 10)], BIR[r % 10]].filter(Boolean).join(' '); };
const romen = n => { let s = ''; for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
const kutu = '<span class="kutu soru-kutu">?</span>';
const islem = s => `<div class="islem">${s}</div>`;
const problem = t => `<div class="metin">${esc(t)}</div>`;
const tekil = l => l.filter((v, i) => l.indexOf(v) === i);
const KESIR_AD = { 2: 'ikide', 3: 'üçte', 4: 'dörtte', 5: 'beşte', 6: 'altıda', 7: 'yedide', 8: 'sekizde', 9: 'dokuzda', 10: 'onda' };
const kesirYazi = (p, q) => `<span class="kesir-yazi"><i>${p}</i><i>${q}</i></span>`;
const kesirEtiket = s => { const [p, q] = s.split('/'); return kesirYazi(p, q); };

function izgara(w, h) {
  const K = 28, W = 10, H = 7, ox = rnd(0, W - w), oy = rnd(0, H - h);
  let s = '';
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ic = x >= ox && x < ox + w && y >= oy && y < oy + h;
    s += `<rect x="${x * K}" y="${y * K}" width="${K}" height="${K}" fill="${ic ? '#93c5fd' : 'none'}" stroke="#94a3b8"/>`;
  }
  return `<svg class="izgara" viewBox="-2 -2 ${W * K + 4} ${H * K + 4}">${s}</svg>`;
}
function dikdortgen(a, b, birim) {
  const W = 260, H = Math.max(70, Math.round(260 * b / a * 0.6));
  return `<svg class="cevre" viewBox="0 0 340 ${H + 70}"><rect x="40" y="25" width="${W}" height="${H}" fill="#fde68a" stroke="#a16207" stroke-width="4"/>
    <text x="170" y="18" text-anchor="middle" class="olcu">${a} ${birim}</text><text x="170" y="${H + 52}" text-anchor="middle" class="olcu">${a} ${birim}</text>
    <text x="34" y="${25 + H / 2 + 6}" text-anchor="end" class="olcu">${b}</text><text x="306" y="${25 + H / 2 + 6}" class="olcu">${b}</text></svg>`;
}
function ucgen(a, b, c, birim) {
  return `<svg class="cevre" viewBox="0 0 340 230"><polygon points="170,20 300,190 40,190" fill="#bbf7d0" stroke="#15803d" stroke-width="4"/>
    <text x="90" y="100" text-anchor="end" class="olcu">${a} ${birim}</text><text x="250" y="100" class="olcu">${b} ${birim}</text><text x="170" y="222" text-anchor="middle" class="olcu">${c} ${birim}</text></svg>`;
}

const ISIM = ['Ali', 'Ayşe', 'Mert', 'Elif', 'Can', 'Zeynep', 'Ece', 'Emir'];
const DONUSUM = [
  n => [`${n} saat kaç dakikadır?`, n * 60], n => [`${n} dakika kaç saniyedir?`, n * 60], n => [`${n} hafta kaç gündür?`, n * 7],
  n => [`${n} yıl kaç aydır?`, n * 12], n => [`${n} gün kaç saattir?`, n * 24],
];
const OLCU = [
  n => [`${n} metre kaç santimetredir?`, n * 100, 'cm'], n => [`${n} kilometre kaç metredir?`, n * 1000, 'm'], n => [`${n * 100} santimetre kaç metredir?`, n, 'm'],
  n => [`${n} kilogram kaç gramdır?`, n * 1000, 'g'], n => [`${n} litre kaç mililitredir?`, n * 1000, 'mL'], n => [`${n * 1000} gram kaç kilogramdır?`, n, 'kg'],
];

const KONULAR = [
  { id: 'sayilar', ad: '1000’e Kadar Sayılar', renk: '#12a39a', simge: '358', acik: 'Basamaklar, yuvarlama, Romen rakamları.', oyunlar: [
    { id: 'basamak', ad: 'Basamak Değeri', acik: 'Yüzler, onlar, birler.', calis: (al, a) => coktan(al, a, 8, () => {
      const n = rnd(101, 999), r = String(n).split('').map(Number), b = rnd(0, 2), dg = r[b] * [100, 10, 1][b];
      if (!r[b]) return { soru: `<b>${n}</b> sayısında kaç tane yüzlük var?`, dogru: r[0], secenekler: tekil([r[0], r[1], r[0] + 1]) };
      return { soru: `<b>${n}</b> sayısındaki <b>${r[b]}</b> rakamının basamak değeri kaçtır?`, dogru: dg, secenekler: tekil([dg, r[b], r[b] * 10, r[b] * 100]).slice(0, 4) };
    }) },
    { id: 'okuma', ad: 'Sayıyı Bul', acik: 'Okunuşu verilen sayıyı bul.', calis: (al, a) => coktan(al, a, 8, () => { const n = rnd(100, 999), s = String(n), t = +(s[0] + s[2] + s[1]); return { soru: `<b>${ad(n)}</b>`, oku: ad(n), dogru: n, secenekler: tekil([n, t, n + 100 > 999 ? n - 100 : n + 100, n + 10 > 999 ? n - 10 : n + 10]) }; }) },
    { id: 'yuvarla', ad: 'Yuvarlama', acik: 'En yakın onluğa ve yüzlüğe yuvarla.', calis: (al, a) => coktan(al, a, 8, i => {
      const n = rnd(11, 989), yuz = i >= 4, d = yuz ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10, adim = yuz ? 100 : 10;
      return { soru: `<b>${n}</b> sayısını en yakın <b>${yuz ? 'yüzlüğe' : 'onluğa'}</b> yuvarla.`, dogru: d, secenekler: tekil([d, d - adim < 0 ? d + 2 * adim : d - adim, d + adim]) };
    }) },
    { id: 'romen', ad: 'Romen Rakamları', acik: 'I, V ve X ile 1–20.', calis: (al, a) => coktan(al, a, 8, i => { const n = rnd(1, 20), ters = i % 2;
      return ters ? { soru: `<b>${n}</b> sayısı Romen rakamıyla nasıl yazılır?`, dogru: romen(n), secenekler: tekil([romen(n), romen(n === 20 ? 19 : n + 1), romen(n > 1 ? n - 1 : 3)]), boyut: 'orta' }
                  : { soru: 'Bu Romen rakamı hangi sayıyı gösterir?', gorsel: islem(romen(n)), dogru: n, secenekler: tekil([n, n === 20 ? 18 : n + 1, n > 2 ? n - 2 : n + 3]) }; }) },
    { id: 'buyuk', ad: 'Karşılaştır', acik: '<, > ve = işaretleri.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(100, 999), y = Math.random() < 0.2 ? x : (Math.random() < 0.5 ? rnd(100, 999) : +(String(x)[0] + String(x)[2] + String(x)[1])); const d = x > y ? '>' : x < y ? '<' : '='; return { soru: 'Doğru işareti seç.', gorsel: islem(`${x} ${kutu} ${y}`), dogru: d, secenekler: ['<', '=', '>'] }; }) },
  ] },
  { id: 'toplama', ad: 'Toplama', renk: '#ff5d5d', simge: '245 + 368', acik: 'Üç basamaklı toplama, tahmin, problem.', oyunlar: [
    { id: 'islem', ad: 'Toplama İşlemi', acik: 'Eldeli toplama.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(100, 799), y = rnd(10, 999 - x), t = x + y; return { soru: 'Sonucu bul.', gorsel: islem(`${x} + ${y} = ${kutu}`), dogru: t, secenekler: tekil([t, t + 10, t - 10, t + 100 <= 999 ? t + 100 : t - 100]) }; }) },
    { id: 'tahmin', ad: 'Tahmin Et', acik: 'Onluğa yuvarlayıp tahmin et.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(11, 89), y = rnd(11, 89), r = v => Math.round(v / 10) * 10, d = r(x) + r(y); return { soru: 'Sayıları en yakın onluğa yuvarlayarak toplamı tahmin et.', gorsel: islem(`${x} + ${y} ≈ ${kutu}`), dogru: d, secenekler: tekil([d, d + 10, d - 10]) }; }) },
    { id: 'zihinden', ad: 'Zihinden Toplama', acik: '10’un ve 100’ün katları.', calis: (al, a) => coktan(al, a, 8, () => { const k = sec([10, 100]), x = rnd(1, 5) * k, y = rnd(1, 4) * k; return { soru: 'Zihinden topla.', gorsel: islem(`${x} + ${y} = ${kutu}`), dogru: x + y, secenekler: [x + y, x + y + k, x + y - k] }; }) },
    { id: 'problem', ad: 'Toplama Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const x = rnd(100, 500), y = rnd(100, 450), m = sec([`Bir okulda ${x} kız ve ${y} erkek öğrenci var. Okulda kaç öğrenci var?`, `Bir kitap ${x} sayfa, diğeri ${y} sayfadır. İki kitap toplam kaç sayfadır?`, `${sec(ISIM)} Pazartesi ${x} adım, Salı ${y} adım attı. Toplam kaç adım attı?`]); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: x + y, secenekler: [x + y, x + y + 10, Math.abs(x - y)] }; }) },
    { id: 'yaris', ad: 'Toplama Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const x = rnd(20, 90), y = rnd(10, 90); return { soru: `${x} + ${y} = ?`, dogru: x + y, secenekler: [x + y, x + y + 10, x + y - 1] }; }) },
  ] },
  { id: 'cikarma', ad: 'Çıkarma', renk: '#2f80ed', simge: '503 − 128', acik: 'Üç basamaklı çıkarma, problem.', oyunlar: [
    { id: 'islem', ad: 'Çıkarma İşlemi', acik: 'Onluk ve yüzlük bozarak.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(200, 999), y = rnd(10, x - 10), t = x - y; return { soru: 'Sonucu bul.', gorsel: islem(`${x} − ${y} = ${kutu}`), dogru: t, secenekler: tekil([t, t + 10, t - 10 >= 0 ? t - 10 : t + 20, t + 100]) }; }) },
    { id: 'eksik', ad: 'Eksik Sayı', acik: 'Toplama ve çıkarmada bilinmeyen.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(10, 90), y = rnd(10, 90), t = x + y; return { soru: 'Kutuya hangi sayı gelir?', gorsel: islem(`${x} + ${kutu} = ${t}`), dogru: y, secenekler: tekil([y, y + 10, t]) }; }) },
    { id: 'problem', ad: 'Çıkarma Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const x = rnd(300, 900), y = rnd(100, x - 50), m = sec([`Bir çiftlikte ${x} tavuk vardı. ${y} tanesi satıldı. Kaç tavuk kaldı?`, `Bir kitapçıda ${x} kitap vardı. ${y} kitap satıldı. Kaç kitap kaldı?`, `Bir sayının ${y} fazlası ${x} ediyor. Bu sayı kaçtır?`]); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: x - y, secenekler: [x - y, x - y + 10, x + y] }; }) },
    { id: 'yaris', ad: 'Çıkarma Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const x = rnd(40, 99), y = rnd(10, x - 5); return { soru: `${x} − ${y} = ?`, dogru: x - y, secenekler: [x - y, x - y + 10, x - y + 1] }; }) },
  ] },
  { id: 'carpma', ad: 'Çarpma', renk: '#c2410c', simge: '23 × 4', acik: 'Çarpım tablosu, iki basamaklı çarpma.', oyunlar: [
    { id: 'tablo', ad: 'Çarpım Tablosu', acik: '1’den 10’a kadar.', calis: (al, a) => coktan(al, a, 10, () => { const x = rnd(2, 10), y = rnd(2, 10); return { soru: 'Sonucu bul.', gorsel: islem(`${x} × ${y} = ${kutu}`), dogru: x * y, secenekler: tekil([x * y, x * y + x, x * y - y, x + y]).slice(0, 4) }; }) },
    { id: 'iki', ad: 'İki Basamaklı Çarpma', acik: '23 × 4 gibi.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(11, 49), y = rnd(2, 9), t = x * y; return { soru: 'Sonucu bul.', gorsel: islem(`${x} × ${y} = ${kutu}`), dogru: t, secenekler: tekil([t, t + 10, t - y, t + y]).slice(0, 4) }; }) },
    { id: 'kisa', ad: '10 ve 100 ile Çarpma', acik: 'Sağına sıfır ekle.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(2, 99), k = sec([10, 100]); return { soru: 'Kısa yoldan çarp.', gorsel: islem(`${x} × ${k} = ${kutu}`), dogru: x * k, secenekler: tekil([x * k, x * (k === 10 ? 100 : 10), x + k]) }; }) },
    { id: 'problem', ad: 'Çarpma Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const x = rnd(3, 9), y = rnd(12, 25), m = sec([`Bir kutuda ${y} kalem var. ${x} kutuda kaç kalem vardır?`, `Bir sınıfta ${y} öğrenci var. ${x} sınıfta kaç öğrenci vardır?`, `Bir kitap ${y} lira. ${x} kitap kaç lira eder?`]); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: x * y, secenekler: [x * y, x + y, x * y + y] }; }) },
    { id: 'yaris', ad: 'Çarpım Tablosu Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const x = rnd(2, 10), y = rnd(2, 10); return { soru: `${x} × ${y} = ?`, dogru: x * y, secenekler: tekil([x * y, x * y + x, x * y - y]) }; }) },
  ] },
  { id: 'bolme', ad: 'Bölme', renk: '#0e7490', simge: '17 ÷ 5', acik: 'Kalansız ve kalanlı bölme.', oyunlar: [
    { id: 'kalansiz', ad: 'Bölme İşlemi', acik: 'Çarpım tablosunu tersten düşün.', calis: (al, a) => coktan(al, a, 8, () => { const b = rnd(2, 9), s = rnd(2, 10); return { soru: 'Sonucu bul.', gorsel: islem(`${b * s} ÷ ${b} = ${kutu}`), dogru: s, secenekler: tekil([s, s + 1, s - 1, b]) }; }) },
    { id: 'kalanli', ad: 'Kalanlı Bölme', acik: 'Bölüm ve kalanı bul.', calis: (al, a) => coktan(al, a, 8, () => { const b = rnd(3, 9), q = rnd(2, 9), r = rnd(1, b - 1), n = b * q + r, d = `${q}, kalan ${r}`; return { soru: 'Bölümü ve kalanı bul.', gorsel: islem(`${n} ÷ ${b}`), dogru: d, secenekler: tekil([d, `${q + 1}, kalan ${r}`, `${q}, kalan ${r + 1 < b ? r + 1 : 0}`]), boyut: 'orta' }; }) },
    { id: 'problem', ad: 'Bölme Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const b = rnd(2, 9), q = rnd(3, 9), n = b * q, m = sec([`${n} ceviz ${b} çocuğa eşit paylaştırıldı. Her çocuğa kaç ceviz düştü?`, `${n} öğrenci ${b} kişilik gruplara ayrıldı. Kaç grup oluştu?`, `${n} lira ile tanesi ${b} lira olan defterlerden kaç tane alınır?`]); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: q, secenekler: tekil([q, q + 1, n - b]) }; }) },
  ] },
  { id: 'kesir', ad: 'Kesirler', renk: '#8b5cf6', simge: '1/4', acik: 'Birim kesirler, karşılaştırma.', oyunlar: [
    { id: 'birim', ad: 'Birim Kesir', acik: 'Boyalı kısmı kesirle göster.', calis: (al, a) => coktan(al, a, 8, () => { const q = rnd(2, 8), sk = sec(['daire', 'kare']); return { soru: 'Boyalı kısım bütünün kaçta kaçıdır?', gorsel: kesir(q, 1, sk), dogru: `1/${q}`, secenekler: tekil([`1/${q}`, `1/${q + 1}`, `${q}/1`, `1/${q > 2 ? q - 1 : q + 2}`]), etiket: kesirEtiket }; }) },
    { id: 'karsilastir', ad: 'Hangisi Büyük?', acik: 'Birim kesirleri karşılaştır.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(2, 10); let y; do { y = rnd(2, 10); } while (y === x); const b = Math.random() < 0.6; return { soru: `Hangisi daha <b>${b ? 'büyük' : 'küçük'}</b>?`, dogru: `1/${b ? Math.min(x, y) : Math.max(x, y)}`, secenekler: [`1/${x}`, `1/${y}`], etiket: kesirEtiket }; }) },
    { id: 'cokluk', ad: 'Çokluğun Kesri', acik: 'Bir çokluğun yarısını, üçte birini bul.', calis: (al, a) => coktan(al, a, 8, () => { const q = sec([2, 3, 4, 5]), d = rnd(2, 6), n = q * d; return { soru: `${n} elmanın <b>${q === 2 ? 'yarısı' : KESIR_AD[q] + ' biri'}</b> kaç elmadır?`, gorsel: n <= 20 ? grup(n, 'elma') : '', dogru: d, secenekler: tekil([d, d + 1, n - d]) }; }) },
    { id: 'pay', ad: 'Pay ve Payda', acik: 'Kesrin parçalarını tanı.', calis: (al, a) => coktan(al, a, 8, () => { const q = rnd(2, 9), p = 1, pay = Math.random() < 0.5; return { soru: `${kesirYazi(p, q)} kesrinin <b>${pay ? 'payı' : 'paydası'}</b> kaçtır?`, dogru: pay ? p : q, secenekler: tekil([p, q, q + 1]) }; }) },
  ] },
  { id: 'zaman', ad: 'Zaman Ölçme', renk: '#db2777', simge: '9:25', acik: 'Saat, dakika ve dönüşümler.', oyunlar: [
    { id: 'saat', ad: 'Saat Kaç?', acik: '5 dakikalık aralıklar.', calis: (al, a) => coktan(al, a, 8, () => { const h = rnd(1, 12), m = 5 * rnd(0, 11), d = saatYazi(h, m); return { soru: 'Saat kaç?', gorsel: saat(h, m), dogru: d, secenekler: tekil([d, saatYazi(h, (m + 5) % 60), saatYazi(h % 12 + 1, m), saatYazi(m === 0 ? 12 : m / 5, (h * 5) % 60)]).slice(0, 4), boyut: 'orta' }; }) },
    { id: 'donusum', ad: 'Zaman Dönüşümleri', acik: 'Saat, dakika, gün, hafta, ay, yıl.', calis: (al, a) => coktan(al, a, 8, () => { const [q, d] = sec(DONUSUM)(rnd(1, 4)); return { soru: q, oku: q, dogru: d, secenekler: tekil([d, d + 10, Math.round(d / 2)]) }; }) },
  ] },
  { id: 'olcme', ad: 'Ölçme', renk: '#a16207', simge: 'km kg L', acik: 'Uzunluk, kütle, sıvı; çevre ve alan.', oyunlar: [
    { id: 'birim', ad: 'Birim Dönüşümü', acik: 'm–cm, km–m, kg–g, L–mL.', calis: (al, a) => coktan(al, a, 8, () => { const [q, d] = sec(OLCU)(rnd(2, 9)); return { soru: q, oku: q, dogru: d, secenekler: tekil([d, d * 10, d >= 100 ? d / 10 : d * 100]) }; }) },
    { id: 'cevre', ad: 'Çevre Hesapla', acik: 'Kenarları topla.', calis: (al, a) => coktan(al, a, 8, () => { if (Math.random() < 0.6) { const x = rnd(4, 15), y = rnd(2, x - 1), d = 2 * (x + y); return { soru: 'Dikdörtgenin çevresi kaç santimetredir?', gorsel: dikdortgen(x, y, 'cm'), dogru: d, secenekler: tekil([d, x + y, x * y]) }; } const x = rnd(3, 12), y = rnd(3, 12), z = rnd(3, 12), d = x + y + z; return { soru: 'Üçgenin çevresi kaç metredir?', gorsel: ucgen(x, y, z, 'm'), dogru: d, secenekler: tekil([d, d + 2, d - 3]) }; }) },
    { id: 'alan', ad: 'Alan Ölç', acik: 'Birim kareleri say.', calis: (al, a) => coktan(al, a, 8, () => { const w = rnd(2, 6), h = rnd(2, 5); return { soru: 'Boyalı alan kaç birim karedir?', gorsel: izgara(w, h), dogru: w * h, secenekler: tekil([w * h, 2 * (w + h), w * h + w]) }; }) },
  ] },
  { id: 'veri', ad: 'Veri ve Grafik', renk: '#475569', simge: '▮▮▯', acik: 'Grafik okuma, toplam ve fark.', oyunlar: [
    { id: 'grafik', ad: 'Grafik Oku', acik: 'Grafiğe bakıp soruyu cevapla.', calis: (al, a) => coktan(al, a, 6, () => {
      const adlar = karistir(['Futbol', 'Basketbol', 'Voleybol', 'Yüzme', 'Satranç']).slice(0, 4); let say; do { say = adlar.map(() => rnd(2, 9)); } while (new Set(say).size < 4);
      const v = adlar.map((x, i) => [x, say[i]]), [x1, x2] = karistir(v), top = say.reduce((t, n) => t + n, 0);
      return Object.assign({ gorsel: grafik(v) }, sec([
        { soru: 'Grafiğe göre toplam kaç öğrenci var?', dogru: top, secenekler: tekil([top, top + 2, top - 3]) },
        { soru: `<b>${x1[0]}</b> sporunu seçenler, <b>${x2[0]}</b> sporunu seçenlerden kaç kişi fazla ya da eksiktir?`, dogru: Math.abs(x1[1] - x2[1]), secenekler: tekil([Math.abs(x1[1] - x2[1]), x1[1] + x2[1], Math.abs(x1[1] - x2[1]) + 1]) },
        { soru: 'En çok seçilen spor hangisi?', dogru: v.reduce((p, c) => c[1] > p[1] ? c : p)[0], secenekler: adlar, boyut: 'orta' },
      ]));
    }) },
  ] },
];

dersKaydet(3, { on: 's3-mat', ad: 'Matematik', renk: '#ff5d5d', simge: '× ÷', konular: KONULAR, acik: '1000’e kadar sayılar, dört işlem, kesirler, ölçme', yazi: 'Sayılar, dört işlem, kesirler, zaman, ölçme, çevre, alan ve grafik.' });
}
