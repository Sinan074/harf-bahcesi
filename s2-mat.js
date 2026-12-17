// Harf Bahçesi — 2. sınıf Matematik
{
const { coktan, yaris, bolum, rnd, secenek, NESNE, grup } = window.MOTOR;
const { karistir, sec, esc } = window.HB.ortak;

const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const ad = n => n === 0 ? 'sıfır' : n === 100 ? 'yüz' : [ON[Math.floor(n / 10)], BIR[n % 10]].filter(Boolean).join(' ');
const sinir = (i, N, a, b) => Math.round(a + (b - a) * i / Math.max(1, N - 1));
const ISIM = ['Ali', 'Ayşe', 'Mert', 'Elif', 'Can', 'Zeynep', 'Ece', 'Emir'];
const kutu = '<span class="kutu soru-kutu">?</span>';
const islem = s => `<div class="islem">${s}</div>`;
const problem = t => `<div class="metin">${esc(t)}</div>`;

// ---------- Çizimler ----------
function bloklar(n) {
  const o = Math.floor(n / 10), b = n % 10, K = 12;
  let s = '', x = 0;
  for (let i = 0; i < o; i++) { for (let j = 0; j < 10; j++) s += `<rect x="${x}" y="${j * K}" width="${K}" height="${K}" fill="#3b82f6" stroke="#1e3a8a"/>`; x += K + 8; }
  x += 8;
  for (let j = 0; j < b; j++) s += `<rect x="${x + (j % 3) * (K + 4)}" y="${120 - K - Math.floor(j / 3) * (K + 4)}" width="${K}" height="${K}" fill="#f59e0b" stroke="#92400e"/>`;
  const w = x + 3 * (K + 4);
  return `<svg class="bloklar" viewBox="-2 -2 ${w + 4} 124" style="width:${Math.min(560, (w + 4) * 2)}px">${s}</svg>`;
}
function saat(h, m) {
  let s = '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#1d2b4f" stroke-width="6"/>';
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${100 + 72 * Math.sin(a)}" y="${108 - 72 * Math.cos(a)}" text-anchor="middle" class="saat-sayi">${i}</text>`; }
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 88 : 84; s += `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + 92 * Math.sin(a)}" y2="${100 - 92 * Math.cos(a)}" stroke="#1d2b4f" stroke-width="${i % 5 ? 1 : 3}"/>`; }
  const ah = ((h % 12) + m / 60) * Math.PI / 6, am = m * Math.PI / 30;
  s += `<line x1="100" y1="100" x2="${100 + 44 * Math.sin(ah)}" y2="${100 - 44 * Math.cos(ah)}" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>`;
  s += `<line x1="100" y1="100" x2="${100 + 70 * Math.sin(am)}" y2="${100 - 70 * Math.cos(am)}" stroke="#1d2b4f" stroke-width="6" stroke-linecap="round"/>`;
  s += '<circle cx="100" cy="100" r="7" fill="#1d2b4f"/>';
  return `<svg class="saat" viewBox="0 0 200 200">${s}</svg>`;
}
function kesir(parca, boyali, sekil) {
  const r = '#8b5cf6', bos = '#ede9fe';
  if (sekil === 'kare') {
    const w = 160 / parca;
    return `<svg class="kesir" viewBox="0 0 170 110">${Array.from({ length: parca }, (_, i) => `<rect x="${5 + i * w}" y="5" width="${w}" height="100" fill="${i < boyali ? r : bos}" stroke="#4c1d95" stroke-width="3"/>`).join('')}</svg>`;
  }
  if (parca === 1) return `<svg class="kesir" viewBox="0 0 110 110"><circle cx="55" cy="55" r="50" fill="${boyali ? r : bos}" stroke="#4c1d95" stroke-width="3"/></svg>`;
  let s = '';
  for (let i = 0; i < parca; i++) {
    const a1 = i * 2 * Math.PI / parca - Math.PI / 2, a2 = (i + 1) * 2 * Math.PI / parca - Math.PI / 2;
    s += `<path d="M55 55 L${55 + 50 * Math.cos(a1)} ${55 + 50 * Math.sin(a1)} A50 50 0 ${parca === 1 ? 1 : 0} 1 ${55 + 50 * Math.cos(a2)} ${55 + 50 * Math.sin(a2)}Z" fill="${i < boyali ? r : bos}" stroke="#4c1d95" stroke-width="3"/>`;
  }
  return `<svg class="kesir" viewBox="0 0 110 110">${s}</svg>`;
}
const PARA = {
  'b100': { d: 100, s: 'banknot', r: '#c4b5fd' }, 'b50': { d: 50, s: 'banknot', r: '#fdba74' }, 'b20': { d: 20, s: 'banknot', r: '#86efac' },
  'b10': { d: 10, s: 'banknot', r: '#fca5a5' }, 'b5': { d: 5, s: 'banknot', r: '#c7d2fe' }, 'm1': { d: 1, s: 'madeni', r: '#fcd34d' },
};
const paraCiz = k => { const p = PARA[k]; return p.s === 'banknot'
  ? `<svg class="banknot" viewBox="0 0 120 60"><rect x="2" y="2" width="116" height="56" rx="6" fill="${p.r}" stroke="#1d2b4f" stroke-width="2"/><circle cx="30" cy="30" r="14" fill="#fff" opacity=".6"/><text x="80" y="38" text-anchor="middle" class="para-yazi">${p.d} TL</text></svg>`
  : `<svg class="madeni" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="${p.r}" stroke="#a16207" stroke-width="3"/><text x="30" y="36" text-anchor="middle" class="para-yazi kucuk">${p.d} TL</text></svg>`; };
function cetvel(n) {
  let s = '<rect x="10" y="70" width="460" height="46" fill="#fde68a" stroke="#a16207" stroke-width="2"/>';
  for (let i = 0; i <= 15; i++) { const x = 20 + i * 30; s += `<line x1="${x}" y1="70" x2="${x}" y2="${i % 5 ? 86 : 94}" stroke="#1d2b4f" stroke-width="2"/><text x="${x}" y="110" text-anchor="middle" class="cetvel-sayi">${i}</text>`; }
  const x2 = 20 + n * 30;
  s += `<rect x="20" y="30" width="${n * 30 - 18}" height="22" rx="3" fill="#3b82f6"/><path d="M${x2 - 18} 30 L${x2} 41 L${x2 - 18} 52Z" fill="#fbbf24"/><path d="M${x2 - 6} 37.5 L${x2} 41 L${x2 - 6} 44.5Z" fill="#1d2b4f"/><rect x="20" y="30" width="14" height="22" fill="#f472b6"/>`;
  return `<div class="dogru-kap"><svg class="cetvel" viewBox="0 0 480 122">${s}</svg></div>`;
}
const CISIM = {
  'küp': '<svg class="cisim" viewBox="0 0 120 120"><path d="M20 40 L60 20 L100 40 L60 60Z" fill="#93c5fd"/><path d="M20 40 L60 60 L60 105 L20 85Z" fill="#3b82f6"/><path d="M100 40 L60 60 L60 105 L100 85Z" fill="#1d4ed8"/></svg>',
  'küre': '<svg class="cisim" viewBox="0 0 120 120"><defs><radialGradient id="kg" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="60" cy="60" r="46" fill="url(#kg)"/></svg>',
  'silindir': '<svg class="cisim" viewBox="0 0 120 120"><path d="M25 25 V95 A35 12 0 0 0 95 95 V25Z" fill="#22a447"/><ellipse cx="60" cy="25" rx="35" ry="12" fill="#86efac"/></svg>',
  'koni': '<svg class="cisim" viewBox="0 0 120 120"><path d="M60 12 L22 95 A38 13 0 0 0 98 95Z" fill="#f59e0b"/><ellipse cx="60" cy="95" rx="38" ry="13" fill="#d97706"/></svg>',
  'dikdörtgen prizma': '<svg class="cisim" viewBox="0 0 120 120"><path d="M10 50 L40 35 L110 35 L80 50Z" fill="#c4b5fd"/><path d="M10 50 L80 50 L80 100 L10 100Z" fill="#8b5cf6"/><path d="M80 50 L110 35 L110 85 L80 100Z" fill="#6d28d9"/></svg>',
};
function grafik(veri) {
  const max = Math.max(...veri.map(v => v[1]));
  return `<div class="grafik">${veri.map(([a, n]) => `<div class="g-satir"><span>${esc(a)}</span><span class="g-cubuk">${Array.from({ length: n }, () => '<i></i>').join('')}</span></div>`).join('')}<p class="g-not">Her kare 1 öğrenciyi gösterir.</p></div>`;
}

// ---------- Soru üreticileri ----------
const topla = (eldeli, ust = 99) => { let x, y; do { x = rnd(10, ust - 10); y = rnd(1, ust - x); } while (eldeli !== null && ((x % 10 + y % 10 >= 10) !== eldeli)); return { x, y, t: x + y }; };
const cikar = (bozma, ust = 99) => { let x, y; do { x = rnd(11, ust); y = rnd(1, x - 1); } while (bozma !== null && ((x % 10 < y % 10) !== bozma)); return { x, y, t: x - y }; };
const PROB_T = [
  (x, y) => `Bir sepette ${x} kırmızı ve ${y} yeşil elma var. Sepette toplam kaç elma var?`,
  (x, y, a) => `${a} ${x} sayfa kitap okudu. Ertesi gün ${y} sayfa daha okudu. ${a} toplam kaç sayfa okudu?`,
  (x, y) => `Sınıfta ${x} kız ve ${y} erkek öğrenci var. Sınıfta toplam kaç öğrenci var?`,
  (x, y) => `Bir otobüste ${x} yolcu vardı. Durakta ${y} yolcu daha bindi. Otobüste kaç yolcu oldu?`,
];
const PROB_C = [
  (x, y) => `Bir ağaçta ${x} kuş vardı. ${y} kuş uçup gitti. Ağaçta kaç kuş kaldı?`,
  (x, y) => `Manavda ${x} karpuz vardı. ${y} tanesi satıldı. Manavda kaç karpuz kaldı?`,
  (x, y) => `Kütüphanede ${x} kitap vardı. ${y} kitap ödünç verildi. Kütüphanede kaç kitap kaldı?`,
  (x, y) => `Bir kavanozda ${x} şeker vardı. Çocuklar ${y} şeker yedi. Kavanozda kaç şeker kaldı?`,
];
const saatYazi = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const TAKVIM = [
  () => ({ soru: 'Bir haftada kaç gün var?', dogru: 7, secenekler: [5, 7, 10] }),
  () => ({ soru: 'Bir yılda kaç ay var?', dogru: 12, secenekler: [10, 12, 7] }),
  () => { const i = rnd(0, 6); return { soru: `<b>${GUN[i]}</b> gününden sonra hangi gün gelir?`, dogru: GUN[(i + 1) % 7], secenekler: [GUN[(i + 1) % 7], GUN[(i + 6) % 7], GUN[(i + 3) % 7]], boyut: 'orta' }; },
  () => { const i = rnd(1, 6); return { soru: `<b>${GUN[i]}</b> gününden önce hangi gün gelir?`, dogru: GUN[i - 1], secenekler: [GUN[i - 1], GUN[(i + 1) % 7], GUN[(i + 4) % 7]], boyut: 'orta' }; },
  () => { const i = rnd(0, 10); return { soru: `<b>${AY[i]}</b> ayından sonra hangi ay gelir?`, dogru: AY[i + 1], secenekler: [AY[i + 1], AY[(i + 11) % 12], AY[(i + 5) % 12]], boyut: 'orta' }; },
  () => ({ soru: 'Bir günde kaç saat var?', dogru: 24, secenekler: [12, 24, 60] }),
  () => ({ soru: 'Bir saatte kaç dakika var?', dogru: 60, secenekler: [24, 60, 100] }),
  () => ({ soru: 'Hafta sonu hangi günlerdir?', dogru: 'Cumartesi ve Pazar', secenekler: ['Cumartesi ve Pazar', 'Cuma ve Cumartesi', 'Pazartesi ve Salı'], boyut: 'uzun' }),
];
const OLCU = [['Sınıfın uzunluğu', 'metre'], ['Silginin uzunluğu', 'santimetre'], ['Okul bahçesinin uzunluğu', 'metre'], ['Kalemin boyu', 'santimetre'], ['Defterin genişliği', 'santimetre'], ['Koridorun uzunluğu', 'metre'], ['Bir parmağın boyu', 'santimetre'], ['Futbol sahasının uzunluğu', 'metre']];

const KONULAR = [
  { id: 'sayilar', ad: '100’e Kadar Sayılar', renk: '#12a39a', simge: '47', acik: 'Onluk, birlik, basamak değeri.', oyunlar: [
    { id: 'blok', ad: 'Onluk ve Birlik', acik: 'Blokları say, sayıyı bul.', calis: (al, a) => coktan(al, a, 8, () => { const n = rnd(11, 99); return { soru: 'Bloklar hangi sayıyı gösteriyor? (Mavi çubuk 10, sarı kare 1)', gorsel: bloklar(n), dogru: n, secenekler: [n, n % 10 * 10 + Math.floor(n / 10) || n + 10, n + 10 > 99 ? n - 10 : n + 10, n + 1] }; }) },
    { id: 'basamak', ad: 'Basamak Değeri', acik: 'Rakamın basamak değerini bul.', calis: (al, a) => coktan(al, a, 8, () => {
      const n = rnd(11, 99), on = Math.floor(n / 10), b = n % 10, onlukMu = Math.random() < 0.5 || b === 0;
      const r = onlukMu ? on : b, d = onlukMu ? on * 10 : b;
      return { soru: `<b>${n}</b> sayısındaki <b>${r}</b> rakamının basamak değeri kaçtır?`, dogru: d, secenekler: [d, onlukMu ? on : b * 10, onlukMu ? on + 10 : b + 10].filter((v, i, s) => s.indexOf(v) === i) };
    }) },
    { id: 'okuma', ad: 'Sayıyı Bul', acik: 'Duyduğun sayıya dokun.', calis: (al, a) => coktan(al, a, 8, () => { const n = rnd(10, 100), ters = n % 10 * 10 + Math.floor(n / 10); return { soru: `Duyduğun sayıya dokun: <b>${ad(n)}</b>`, oku: ad(n), dogru: n, secenekler: [n, ters !== n && ters <= 100 ? ters : n + 1, n > 10 ? n - 10 : n + 20, n < 99 ? n + 1 : n - 2] }; }) },
    { id: 'tekcift', ad: 'Tek mi, Çift mi?', acik: 'Sayının tek mi çift mi olduğunu bul.', calis: (al, a) => coktan(al, a, 10, () => { const n = rnd(1, 99); return { soru: `<b>${n}</b> tek sayı mı, çift sayı mı?`, dogru: n % 2 ? 'Tek' : 'Çift', secenekler: ['Tek', 'Çift'], boyut: 'orta' }; }) },
    { id: 'ritmik', ad: 'Ritmik Sayma', acik: '2, 3, 4, 5 ve 10’ar say.', calis: (al, a) => coktan(al, a, 8, i => {
      const adim = [2, 3, 4, 5, 10, 3, 4, 5][i], bas = adim * rnd(0, 4), geri = i >= 5 && Math.random() < 0.5;
      let dizi = [0, 1, 2, 3, 4].map(k => bas + k * adim); if (geri) dizi = dizi.reverse();
      const bos = rnd(2, 4), d = dizi[bos];
      return { soru: `${adim}’er ${geri ? 'geriye' : 'ileriye'} sayıyoruz. Boşluğa ne gelir?`, gorsel: `<div class="seri">${dizi.map((x, k) => k === bos ? kutu : `<span class="kutu dolu">${x}</span>`).join('')}</div>`, dogru: d, secenekler: [d, d + 1, d - 1, d + adim].filter(x => x >= 0) };
    }) },
    { id: 'enbuyuk', ad: 'En Büyük, En Küçük', acik: 'Sayıları karşılaştır.', calis: (al, a) => coktan(al, a, 8, () => { const s = new Set(); while (s.size < 4) s.add(rnd(10, 99)); const l = [...s], b = Math.random() < 0.5; return { soru: `Hangisi en <b>${b ? 'büyük' : 'küçük'}</b>?`, dogru: b ? Math.max(...l) : Math.min(...l), secenekler: l }; }) },
  ] },
  { id: 'toplama', ad: 'Toplama', renk: '#ff5d5d', simge: '36 + 25', acik: 'Eldesiz ve eldeli toplama, problemler.', oyunlar: [
    { id: 'eldesiz', ad: 'Eldesiz Toplama', acik: 'Birlikler toplamı 10’u geçmez.', calis: (al, a) => coktan(al, a, 8, () => { const { x, y, t } = topla(false); return { soru: 'Sonucu bul.', gorsel: islem(`${x} + ${y} = ${kutu}`), dogru: t, secenekler: secenek(t, 0, 99, 4) }; }) },
    { id: 'eldeli', ad: 'Eldeli Toplama', acik: 'Eldeyi unutma!', calis: (al, a) => coktan(al, a, 8, () => { const { x, y, t } = topla(true); return { soru: 'Sonucu bul. Birlikler toplamı 10’u geçiyor, elde var.', gorsel: islem(`${x} + ${y} = ${kutu}`), dogru: t, secenekler: [t, t - 10, t + 10, t + 1].filter(v => v > 0) }; }) },
    { id: 'onluklar', ad: 'Onlukları Topla', acik: '30 + 40 gibi zihinden topla.', calis: (al, a) => coktan(al, a, 8, () => { const x = rnd(1, 8) * 10, y = rnd(1, 9 - x / 10) * 10; return { soru: 'Zihinden topla.', gorsel: islem(`${x} + ${y} = ${kutu}`), dogru: x + y, secenekler: [x + y, x + y - 10, x + y + 10] }; }) },
    { id: 'problem', ad: 'Toplama Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const { x, y, t } = topla(null, 90), m = sec(PROB_T)(x, y, sec(ISIM)); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: t, secenekler: [t, Math.abs(x - y), t + 10] }; }) },
    { id: 'yaris', ad: 'Toplama Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const { x, y, t } = topla(null, 60); return { soru: `${x} + ${y} = ?`, dogru: t, secenekler: [t, t + 10, t - 1].filter(v => v > 0) }; }) },
  ] },
  { id: 'cikarma', ad: 'Çıkarma', renk: '#2f80ed', simge: '52 − 17', acik: 'Onluk bozarak çıkarma, problemler.', oyunlar: [
    { id: 'bozmadan', ad: 'Onluk Bozmadan', acik: 'Birlikler yeterli.', calis: (al, a) => coktan(al, a, 8, () => { const { x, y, t } = cikar(false); return { soru: 'Sonucu bul.', gorsel: islem(`${x} − ${y} = ${kutu}`), dogru: t, secenekler: secenek(t, 0, 99, 4) }; }) },
    { id: 'bozarak', ad: 'Onluk Bozarak', acik: 'Onluktan birlik al.', calis: (al, a) => coktan(al, a, 8, () => { const { x, y, t } = cikar(true); return { soru: 'Sonucu bul. Birlikler yetmiyor, bir onluk boz.', gorsel: islem(`${x} − ${y} = ${kutu}`), dogru: t, secenekler: [t, t + 10, t - 10, t + 1].filter(v => v >= 0) }; }) },
    { id: 'problem', ad: 'Çıkarma Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const { x, y, t } = cikar(null, 90), m = sec(PROB_C)(x, y); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: t, secenekler: [t, x + y > 99 ? t + 10 : x + y, t + 10] }; }) },
    { id: 'yaris', ad: 'Çıkarma Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const { x, y, t } = cikar(null, 50); return { soru: `${x} − ${y} = ?`, dogru: t, secenekler: [t, t + 10, t + 1] }; }) },
  ] },
  { id: 'carpma', ad: 'Çarpma', renk: '#c2410c', simge: '3 × 4', acik: 'Tekrarlı toplama, çarpım tablosu.', oyunlar: [
    { id: 'gruplar', ad: 'Gruplar', acik: 'Eşit grupları say.', calis: (al, a) => coktan(al, a, 8, () => { const g = rnd(2, 4), n = rnd(2, 5), t = sec(['elma', 'yildiz', 'cicek', 'balik']); return { soru: `${g} grupta ${n}’er tane var. Toplam kaç tane?`, gorsel: `<div class="iki-grup">${Array.from({ length: g }, () => `<div class="carp-grup">${grup(n, t)}</div>`).join('')}</div>`, dogru: g * n, secenekler: [g * n, g + n, g * n + n] }; }) },
    { id: 'tekrarli', ad: 'Tekrarlı Toplama', acik: 'Toplamayı çarpma olarak yaz.', calis: (al, a) => coktan(al, a, 8, () => { const g = rnd(2, 5), n = rnd(2, 5); return { soru: 'Bu toplama hangi çarpma işlemine eşittir?', gorsel: islem(Array(g).fill(n).join(' + ')), dogru: `${g} × ${n}`, secenekler: [`${g} × ${n}`, `${g} + ${n}`, `${n} × ${n}`].filter((v, i, s) => s.indexOf(v) === i), boyut: 'orta' }; }) },
    { id: 'tablo', ad: 'Çarpım Tablosu', acik: '1–5 ve 10 ile çarpma.', calis: (al, a) => coktan(al, a, 10, () => { const x = sec([1, 2, 3, 4, 5, 10]), y = rnd(1, 10); return { soru: 'Sonucu bul.', gorsel: islem(`${x} × ${y} = ${kutu}`), dogru: x * y, secenekler: [x * y, x * y + x, x + y, Math.max(0, x * y - x)].filter((v, i, s) => s.indexOf(v) === i) }; }) },
    { id: 'problem', ad: 'Çarpma Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const g = rnd(2, 5), n = rnd(2, 10), m = sec([`${g} kutunun her birinde ${n} kalem var. Toplam kaç kalem var?`, `${g} çocuğun her birinin ${n} bilyesi var. Toplam kaç bilye var?`, `Bir masada ${n} sandalye var. ${g} masada toplam kaç sandalye var?`]); return { soru: 'Problemi çöz.', gorsel: problem(m), oku: m, dogru: g * n, secenekler: [g * n, g + n, g * n + g] }; }) },
    { id: 'yaris', ad: 'Çarpma Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => { const x = sec([2, 3, 4, 5, 10]), y = rnd(1, 10); return { soru: `${x} × ${y} = ?`, dogru: x * y, secenekler: [x * y, x * y + x, x + y].filter((v, i, s) => s.indexOf(v) === i) }; }) },
  ] },
  { id: 'bolme', ad: 'Bölme', renk: '#0e7490', simge: '12 ÷ 3', acik: 'Eşit paylaştırma ve gruplama.', oyunlar: [
    { id: 'paylas', ad: 'Eşit Paylaştır', acik: 'Herkese eşit pay düşsün.', calis: (al, a) => coktan(al, a, 8, () => { const k = rnd(2, 4), b = rnd(2, 5), t = k * b; const nes = sec(['elma', 'cicek', 'yildiz']); return { soru: `${t} nesne ${k} çocuğa eşit paylaştırılıyor. Her çocuğa kaç tane düşer?`, gorsel: grup(t, nes), dogru: b, secenekler: [b, b + 1, k].filter((v, i, s) => s.indexOf(v) === i) }; }) },
    { id: 'islem', ad: 'Bölme İşlemi', acik: 'Çarpım tablosunu tersten düşün.', calis: (al, a) => coktan(al, a, 8, () => { const b = rnd(2, 5), s = rnd(1, 10); return { soru: 'Sonucu bul.', gorsel: islem(`${b * s} ÷ ${b} = ${kutu}`), dogru: s, secenekler: [s, s + 1, b].filter((v, i, x) => x.indexOf(v) === i) }; }) },
    { id: 'problem', ad: 'Bölme Problemleri', acik: 'Problemi oku, çöz.', calis: (al, a) => coktan(al, a, 6, () => { const b = rnd(2, 5), s = rnd(2, 6), m = sec([`${b * s} ceviz ${b} çocuğa eşit paylaştırıldı. Her çocuğa kaç ceviz düştü?`, `${b * s} öğrenci ${b} kişilik gruplara ayrıldı. Kaç grup oldu?`]); const d = m.includes('grup') ? s : s; return { soru: 'Problemi çöz.', gorsel: problem(m.includes('grup') ? `${b * s} öğrenci ${b} kişilik gruplara ayrıldı. Kaç grup oldu?` : m), oku: m, dogru: d, secenekler: [d, d + 1, b * s - b].filter((v, i, x) => x.indexOf(v) === i && v > 0) }; }) },
  ] },
  { id: 'kesir', ad: 'Kesirler', renk: '#8b5cf6', simge: '½ ¼', acik: 'Bütün, yarım ve çeyrek.', oyunlar: [
    { id: 'tani', ad: 'Bütün, Yarım, Çeyrek', acik: 'Boyalı kısmın adını bul.', calis: (al, a) => coktan(al, a, 8, () => { const t = sec([[1, 1, 'bütün'], [2, 1, 'yarım'], [4, 1, 'çeyrek']]), sk = sec(['daire', 'kare']); return { soru: 'Boyalı kısım şeklin neyidir?', gorsel: kesir(t[0], t[1], sk), dogru: t[2], secenekler: ['bütün', 'yarım', 'çeyrek'], boyut: 'orta' }; }) },
    { id: 'kacparca', ad: 'Kaç Çeyrek?', acik: 'Bir bütünde kaç yarım, kaç çeyrek var?', calis: (al, a) => coktan(al, a, 6, () => sec([
      { soru: 'Bir bütünde kaç yarım vardır?', gorsel: kesir(2, 0, 'daire'), dogru: 2, secenekler: [2, 3, 4] },
      { soru: 'Bir bütünde kaç çeyrek vardır?', gorsel: kesir(4, 0, 'daire'), dogru: 4, secenekler: [2, 3, 4] },
      { soru: 'Bir yarımda kaç çeyrek vardır?', gorsel: kesir(4, 2, 'kare'), dogru: 2, secenekler: [1, 2, 4] },
    ])) },
    { id: 'yarisi', ad: 'Yarısı ve Çeyreği', acik: 'Bir çokluğun yarısını, çeyreğini bul.', calis: (al, a) => coktan(al, a, 8, () => { const c = Math.random() < 0.5, n = c ? rnd(1, 5) * 4 : rnd(1, 10) * 2, d = c ? n / 4 : n / 2; return { soru: `${n} elmanın ${c ? 'çeyreği' : 'yarısı'} kaç elmadır?`, gorsel: grup(n, 'elma'), dogru: d, secenekler: [d, c ? n / 2 : n / 4 || d + 1, d + 1].filter((v, i, s) => s.indexOf(v) === i && Number.isInteger(v)) }; }) },
  ] },
  { id: 'zaman', ad: 'Zaman', renk: '#db2777', simge: '3:30', acik: 'Saat okuma ve takvim.', oyunlar: [
    { id: 'saat', ad: 'Saat Kaç?', acik: 'Tam, yarım ve çeyrek saatler.', calis: (al, a) => coktan(al, a, 8, i => { const h = rnd(1, 12), m = i < 3 ? 0 : sec([0, 15, 30, 45]); const d = saatYazi(h, m); return { soru: 'Saat kaç? (Kısa kırmızı akrep saati, uzun lacivert yelkovan dakikayı gösterir.)', gorsel: saat(h, m), dogru: d, secenekler: [d, saatYazi(h % 12 + 1, m), saatYazi(h, (m + 30) % 60), saatYazi(m === 0 ? 12 : m / 5, h * 5 % 60)].filter((v, k, s) => s.indexOf(v) === k).slice(0, 4), boyut: 'orta' }; }) },
    { id: 'takvim', ad: 'Takvim', acik: 'Günler, haftalar, aylar.', calis: (al, a) => { const l = karistir(TAKVIM); coktan(al, a, 8, i => l[i % l.length]()); } },
  ] },
  { id: 'para', ad: 'Paralarımız', renk: '#16a34a', simge: '₺', acik: 'Lira ve kuruş, para sayma.', oyunlar: [
    { id: 'say', ad: 'Kaç Lira?', acik: 'Paraları say.', calis: (al, a) => coktan(al, a, 8, i => { const ks = Object.keys(PARA).filter(k => i < 3 ? PARA[k].d <= 10 : true); let l = [], t = 0; const n = rnd(2, 4); for (let j = 0; j < n; j++) { const k = sec(ks); if (t + PARA[k].d > 100) continue; l.push(k); t += PARA[k].d; } if (!l.length) { l = ['b10', 'm1']; t = 11; } l.sort((x, y) => PARA[y].d - PARA[x].d); return { soru: 'Toplam kaç lira var?', gorsel: `<div class="paralar">${l.map(paraCiz).join('')}</div>`, dogru: t + ' TL', secenekler: [t, t + 5, t > 10 ? t - 10 : t + 10, t + 1].map(v => v + ' TL'), boyut: 'orta' }; }) },
    { id: 'bilgi', ad: 'Para Bilgisi', acik: 'Lira ve kuruş ilişkisi.', calis: (al, a) => { const l = karistir([
      { soru: '1 lira kaç kuruştur?', dogru: '100 kuruş', secenekler: ['10 kuruş', '50 kuruş', '100 kuruş'], boyut: 'orta' },
      { soru: '50 kuruş + 50 kuruş kaç eder?', dogru: '1 lira', secenekler: ['1 lira', '10 lira', '100 lira'], boyut: 'orta' },
      { soru: '10 liralık banknot kaç tane 5 liraya eşittir?', dogru: 2, secenekler: [2, 5, 10] },
      { soru: '20 lira kaç tane 10 liraya eşittir?', dogru: 2, secenekler: [2, 3, 10] },
      { soru: '100 lira kaç tane 50 liraya eşittir?', dogru: 2, secenekler: [2, 5, 10] },
      { soru: 'Hangisi daha fazladır?', dogru: '20 TL', secenekler: ['20 TL', '5 TL', '10 TL'], boyut: 'orta' },
    ]); coktan(al, a, 6, i => l[i]); } },
  ] },
  { id: 'olcme', ad: 'Uzunluk Ölçme', renk: '#a16207', simge: 'cm', acik: 'Metre, santimetre, cetvel.', oyunlar: [
    { id: 'cetvel', ad: 'Cetvelle Ölç', acik: 'Kalemin boyunu oku.', calis: (al, a) => coktan(al, a, 8, () => { const n = rnd(3, 14); return { soru: 'Kalem kaç santimetre?', gorsel: cetvel(n), dogru: n + ' cm', secenekler: [n, n + 1, n - 1, n + 2].map(v => v + ' cm'), boyut: 'orta' }; }) },
    { id: 'birim', ad: 'Metre mi, Santimetre mi?', acik: 'Uygun ölçme birimini seç.', calis: (al, a) => { const l = karistir(OLCU); coktan(al, a, 8, i => ({ soru: `<b>${l[i][0]}</b> hangi birimle ölçülür?`, dogru: l[i][1], secenekler: ['metre', 'santimetre'], boyut: 'orta' })); } },
    { id: 'bilgi', ad: 'Metre ve Santimetre', acik: '1 metre kaç santimetre?', calis: (al, a) => coktan(al, a, 6, () => sec([
      { soru: '1 metre kaç santimetredir?', dogru: 100, secenekler: [10, 100, 1000] },
      { soru: '50 cm + 50 cm kaç metre eder?', dogru: '1 metre', secenekler: ['1 metre', '10 metre', '100 metre'], boyut: 'orta' },
      { soru: 'Hangisi daha uzundur?', dogru: '1 metre', secenekler: ['1 metre', '80 cm', '50 cm'], boyut: 'orta' },
      { soru: 'Hangisi daha kısadır?', dogru: '30 cm', secenekler: ['30 cm', '1 metre', '90 cm'], boyut: 'orta' },
    ])) },
  ] },
  { id: 'geometri', ad: 'Geometrik Cisimler', renk: '#e0a400', simge: '▲ ■', acik: 'Küp, küre, silindir, koni.', oyunlar: [
    { id: 'cisim', ad: 'Cismi Tanı', acik: 'Cismin adını seç.', calis: (al, a) => coktan(al, a, 8, () => { const ad_ = sec(Object.keys(CISIM)); return { soru: 'Bu cismin adı ne?', gorsel: CISIM[ad_], dogru: ad_, secenekler: [ad_, ...karistir(Object.keys(CISIM).filter(x => x !== ad_)).slice(0, 2)], boyut: 'orta' }; }) },
    { id: 'gunluk', ad: 'Hangi Cisme Benzer?', acik: 'Günlük eşyaları cisimlerle eşleştir.', calis: (al, a) => { const l = karistir([['top', 'küre'], ['zar', 'küp'], ['dondurma külahı', 'koni'], ['konserve kutusu', 'silindir'], ['karpuz', 'küre'], ['ayakkabı kutusu', 'dikdörtgen prizma'], ['bardak', 'silindir'], ['şeker küpü', 'küp']]); coktan(al, a, 8, i => ({ soru: `<b>${l[i][0]}</b> hangi cisme benzer?`, dogru: l[i][1], secenekler: [l[i][1], ...karistir(Object.keys(CISIM).filter(x => x !== l[i][1])).slice(0, 2)], boyut: 'orta' })); } },
  ] },
  { id: 'veri', ad: 'Veri ve Grafik', renk: '#475569', simge: '▮▮▯', acik: 'Grafik okuma.', oyunlar: [
    { id: 'grafik', ad: 'Grafik Oku', acik: 'Grafiğe bakıp soruyu cevapla.', calis: (al, a) => coktan(al, a, 6, () => {
      const adlar = karistir(['Elma', 'Muz', 'Çilek', 'Portakal', 'Üzüm']).slice(0, 4); let say; do { say = adlar.map(() => rnd(1, 9)); } while (new Set(say).size < 4);
      const veri = adlar.map((x, i) => [x, say[i]]), tur = rnd(0, 2);
      const mx = veri.reduce((p, c) => c[1] > p[1] ? c : p), mn = veri.reduce((p, c) => c[1] < p[1] ? c : p), s = sec(veri);
      const q = [
        { soru: 'Grafiğe göre en çok hangi meyve seçilmiş?', dogru: mx[0], secenekler: adlar, boyut: 'orta' },
        { soru: 'Grafiğe göre en az hangi meyve seçilmiş?', dogru: mn[0], secenekler: adlar, boyut: 'orta' },
        { soru: `<b>${s[0]}</b> meyvesini kaç öğrenci seçmiş?`, dogru: s[1], secenekler: [s[1], s[1] + 1, s[1] > 1 ? s[1] - 1 : s[1] + 2] },
      ][tur];
      return Object.assign({ gorsel: grafik(veri) }, q);
    }) },
  ] },
];

window.MOTOR.cizim = { saat, kesir, cetvel, grafik, bloklar, saatYazi, CISIM };
bolum({ on: 's2-mat', baslik: '2. Sınıf Matematik', yazi: '100’e kadar sayılar, dört işlem, kesirler, zaman, paralar, ölçme ve grafik.', konular: KONULAR });
(window.SINIF2 = window.SINIF2 || []).push({ on: 's2-mat', ad: 'Matematik', renk: '#ff5d5d', simge: '7 × 8', konular: KONULAR, acik: 'Dört işlem, kesirler, zaman, paralar' });
}
