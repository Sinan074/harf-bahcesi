// Harf Bahçesi — Matematik bölümü (1. sınıf)
// Konular ve oyunlar aşağıdaki KONULAR listesinde. Sorular her turda yeniden üretilir.
{
const HB = window.HB;
const { oku, bip, karistir, sec, esc, S } = HB.ortak;
const sahne = HB.sahne;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const bekle = ms => new Promise(r => setTimeout(r, ms));
const salla = el => { el.classList.remove('yanlis'); void el.offsetWidth; el.classList.add('yanlis'); setTimeout(() => el.classList.remove('yanlis'), 450); };

const SAYI = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'];
const sayiAd = n => n <= 10 ? SAYI[n] : n < 20 ? 'on ' + SAYI[n - 10] : n === 20 ? 'yirmi' : String(n);

// ---------- Çizimler ----------
const NESNE = {
  elma: '<svg viewBox="0 0 40 40"><path d="M20 12c-6-5-16-2-15 9 1 9 7 15 11 15 2 0 3-1 4-1s2 1 4 1c4 0 10-6 11-15 1-11-9-14-15-9z" fill="#ef4444"/><path d="M20 12c0-4 1-6 3-8" stroke="#7c4a1e" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M22 8c4-4 9-3 10 0-4 2-7 2-10 0z" fill="#22a447"/><ellipse cx="12" cy="20" rx="2.5" ry="4" fill="#fff" opacity=".45"/></svg>',
  yildiz: '<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1.5-9 8.3 2.5 12L20 30l-10.5 5.8 2.5-12-9-8.3L15 14z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  top: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#3b82f6"/><path d="M6 16c8 3 20 3 28 0M7 26c8-3 18-3 26 0" stroke="#fff" stroke-width="3" fill="none"/></svg>',
  cicek: '<svg viewBox="0 0 40 40"><g fill="#f472b6"><circle cx="20" cy="9" r="7"/><circle cx="31" cy="17" r="7"/><circle cx="27" cy="30" r="7"/><circle cx="13" cy="30" r="7"/><circle cx="9" cy="17" r="7"/></g><circle cx="20" cy="20" r="6" fill="#facc15"/></svg>',
  balik: '<svg viewBox="0 0 40 40"><path d="M4 20c6-9 18-11 26 0-8 11-20 9-26 0z" fill="#f97316"/><path d="M29 20l9-7v14z" fill="#f97316"/><circle cx="12" cy="18" r="2.2" fill="#1d2b4f"/></svg>',
};
const TURLER = Object.keys(NESNE);
const grup = (n, tur, ciz = 0) => `<div class="nesneler">${Array.from({ length: n }, (_, i) => `<span class="nesne${i >= n - ciz ? ' cizik' : ''}">${NESNE[tur]}</span>`).join('')}</div>`;

function onluk(n) {
  const cerceve = k => `<div class="onluk">${Array.from({ length: 10 }, (_, i) => `<span class="${i < k ? 'dolu' : ''}"></span>`).join('')}</div>`;
  return `<div class="onluklar">${cerceve(Math.min(n, 10))}${n > 10 ? cerceve(n - 10) : ''}</div>`;
}

function sayiDogrusu(max, bas, adim, yon) {
  const W = 60, w = (max + 1) * W, son = bas + adim * yon;
  let s = `<line x1="${W / 2 - 10}" y1="70" x2="${w - W / 2 + 10}" y2="70" stroke="currentColor" stroke-width="3"/>`;
  for (let i = 0; i <= max; i++) {
    const x = W / 2 + i * W;
    s += `<line x1="${x}" y1="62" x2="${x}" y2="78" stroke="currentColor" stroke-width="3"/>`;
    s += `<text x="${x}" y="102" text-anchor="middle" class="${i === bas ? 'bas' : ''}">${i === son ? '?' : i}</text>`;
  }
  for (let k = 0; k < adim; k++) {
    const x1 = W / 2 + (bas + k * yon) * W, x2 = x1 + W * yon;
    s += `<path d="M${x1} 60 Q${(x1 + x2) / 2} 18 ${x2} 60" fill="none" stroke="var(--r)" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M${x2} 60 l${-8 * yon} -10 M${x2} 60 l${-11 * yon} 3" stroke="var(--r)" stroke-width="4" stroke-linecap="round"/>`;
  }
  s += `<circle cx="${W / 2 + bas * W}" cy="70" r="9" fill="var(--r)"/>`;
  return `<div class="dogru-kap"><svg class="sayi-dogrusu" viewBox="0 0 ${w} 115" style="min-width:${Math.min(w, 560)}px">${s}</svg></div>`;
}

const SEKIL = {
  'üçgen': { kose: 3, svg: r => `<polygon points="30,6 56,52 4,52" fill="${r}"/>` },
  kare: { kose: 4, svg: r => `<rect x="8" y="8" width="44" height="44" rx="2" fill="${r}"/>` },
  'dikdörtgen': { kose: 4, svg: r => `<rect x="2" y="14" width="56" height="32" rx="2" fill="${r}"/>` },
  daire: { kose: 0, svg: r => `<circle cx="30" cy="30" r="25" fill="${r}"/>` },
};
const RENK = ['#ef4444', '#3b82f6', '#22a447', '#f59e0b', '#8b5cf6'];
const sekil = (ad, renk) => `<svg class="sekil" viewBox="0 0 60 60" aria-label="${ad}">${SEKIL[ad].svg(renk)}</svg>`;

// Doğru cevabın çevresinden farklı sayılar
function secenek(dogru, min, max, n = 3) {
  const s = new Set([dogru]);
  let deneme = 0;
  while (s.size < n && deneme++ < 200) {
    const x = dogru + rnd(-3, 3);
    if (x >= min && x <= max) s.add(x);
  }
  for (let x = min; s.size < n && x <= max; x++) s.add(x);
  return [...s];
}
// Tur numarasına göre büyüyen üst sınır
const sinir = (i, N, alt, ust) => Math.round(alt + (ust - alt) * i / Math.max(1, N - 1));

// ---------- Oyun motorları ----------
// Çoktan seçmeli: uret(i) → { soru, gorsel, dogru, secenekler, oku, etiket(s), genis }
function coktan(alan, a, N, uret) {
  let i = 0;
  a.turlar(N);
  function tur() {
    a.tur(i);
    const q = uret(i);
    const ops = karistir([...new Set(q.secenekler.map(String))]);
    alan.innerHTML = `
      <div class="soru">
        ${q.oku ? `<button class="dinle-btn buyuk" id="dinle">${S.hoparlor}<span>Dinle</span></button>` : ''}
        <p>${q.soru}</p>
      </div>
      ${q.gorsel ? `<div class="mat-gorsel">${q.gorsel}</div>` : ''}
      <div class="secenekler${q.boyut === 'uzun' ? ' dikey' : ''}">${ops.map(s => `<button class="kart harf${q.genis ? ' genis' : ''}${q.boyut ? ' ' + q.boyut : ''}" data-s="${esc(s)}">${q.etiket ? q.etiket(s) : esc(s)}</button>`).join('')}</div>`;
    if (q.oku) { const d = () => oku(q.oku, q.hiz, q.dil); alan.querySelector('#dinle').onclick = d; setTimeout(d, 250); }
    let kilit = false;
    alan.querySelectorAll('.secenekler .kart').forEach(b => b.onclick = async () => {
      if (kilit) return;
      if (b.dataset.s === String(q.dogru)) {
        kilit = true; b.classList.add('dogru'); bip(true);
        if (q.sonra) oku(q.sonra);
        await bekle(900); i++; i < N ? tur() : a.bitir();
      } else { bip(false); a.hata(); salla(b); }
    });
  }
  tur();
}

// Küçükten büyüğe sıralama
function sirala(alan, a, N) {
  let i = 0;
  a.turlar(N);
  function tur() {
    a.tur(i);
    const adet = i < 2 ? 3 : i < 4 ? 4 : 5, ust = i < 2 ? 10 : 20;
    const sayilar = new Set(); while (sayilar.size < adet) sayilar.add(rnd(0, ust));
    const dogruSira = [...sayilar].sort((x, y) => x - y);
    let dolan = 0;
    alan.innerHTML = `
      <div class="soru"><p>Sayıları küçükten büyüğe sırala.</p></div>
      <div class="sira-kutular">${dogruSira.map(() => '<span class="kutu"></span>').join('')}</div>
      <div class="secenekler">${karistir(dogruSira).map(n => `<button class="kart harf" data-s="${n}">${n}</button>`).join('')}</div>`;
    const kutular = [...alan.querySelectorAll('.kutu')];
    alan.querySelectorAll('.secenekler .kart').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (+b.dataset.s === dogruSira[dolan]) {
        oku(sayiAd(dogruSira[dolan]));
        kutular[dolan].textContent = dogruSira[dolan]; kutular[dolan].classList.add('dolu');
        b.disabled = true; b.classList.add('kullanildi'); dolan++;
        if (dolan === dogruSira.length) { bip(true); kutular.forEach(k => k.classList.add('dogru')); await bekle(1000); i++; i < N ? tur() : a.bitir(); }
      } else { bip(false); a.hata(); salla(b); }
    });
  }
  tur();
}

// İki takımlı halat çekme: uret() → { soru, dogru, secenekler, oku }
function yaris(alan, a, uret) {
  const HEDEF = 3;
  let konum = 0, q = null, kilitli = {}, bitti = false;
  a.turlar(0);
  const cocuk = (x, renk, yon) => `
    <g transform="translate(${x} 0) scale(${yon} 1)">
      <ellipse cx="0" cy="150" rx="22" ry="5" fill="#000" opacity=".15"/>
      <path d="M-6 148 L2 118 L10 148" stroke="#3b3b5c" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-4 120 Q0 92 6 82" stroke="${renk}" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M6 92 L26 100" stroke="#f2c29b" stroke-width="7" stroke-linecap="round"/>
      <circle cx="8" cy="66" r="14" fill="#f2c29b"/>
      <path d="M-6 62 Q8 44 22 60" fill="#4a3426"/>
    </g>`;
  alan.innerHTML = `
    <div class="yaris">
      <div class="yaris-soru"><button class="dinle-btn buyuk" id="ydinle" hidden>${S.hoparlor}<span>Dinle</span></button><p class="yaris-islem" id="ysoru">Hazır olunca başla.</p></div>
      <svg class="halat-sahne" viewBox="0 0 800 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0" y="150" width="800" height="20" fill="var(--zemin)"/>
        <line x1="400" y1="40" x2="400" y2="160" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/>
        <g id="halat">
          <path d="M120 100 L680 100" stroke="#b07a3c" stroke-width="8" stroke-linecap="round"/>
          <path d="M400 100 L400 60 L428 70 L400 80" fill="#ff5d5d" stroke="#ff5d5d" stroke-width="2"/>
          ${cocuk(150, '#2f80ed', 1)}${cocuk(220, '#2f80ed', 1)}${cocuk(650, '#ff5d5d', -1)}${cocuk(580, '#ff5d5d', -1)}
        </g>
      </svg>
      <div class="takimlar">
        <div class="takim mavi" id="mavi"><h2>Mavi takım</h2><div class="secenekler"></div></div>
        <div class="takim kirmizi" id="kirmizi"><h2>Kırmızı takım</h2><div class="secenekler"></div></div>
      </div>
      <div class="ortala"><button class="btn buyuk" id="basla">Başla</button></div>
    </div>`;
  const halat = alan.querySelector('#halat');
  function yeni() {
    q = uret(); kilitli = {};
    alan.querySelector('#ysoru').textContent = q.soru;
    const ops = q.secenekler.map(String);
    for (const t of ['mavi', 'kirmizi']) {
      const kutu = alan.querySelector(`#${t} .secenekler`);
      kutu.closest('.takim').classList.remove('bekle');
      kutu.innerHTML = karistir(ops).map(x => `<button class="kart harf${q.boyut ? ' ' + q.boyut : ''}" data-s="${esc(x)}">${esc(x)}</button>`).join('');
      kutu.querySelectorAll('.kart').forEach(k => k.onclick = () => cevap(t, k));
    }
    alan.querySelector('#ydinle').hidden = !q.oku;
    if (q.oku) oku(q.oku, q.hiz, q.dil);
  }
  alan.querySelector('#ydinle').onclick = () => q && q.oku && oku(q.oku, q.hiz, q.dil);
  async function cevap(t, k) {
    if (bitti || kilitli[t] || !q) return;
    if (k.dataset.s === String(q.dogru)) {
      q = null; k.classList.add('dogru'); bip(true);
      konum += t === 'mavi' ? 1 : -1;
      halat.style.transform = `translateX(${-konum * 45}px)`;
      if (Math.abs(konum) >= HEDEF) {
        bitti = true; await bekle(900);
        return a.bitir({ yildiz: 3, baslik: `${konum > 0 ? 'Mavi' : 'Kırmızı'} takım kazandı!`, yazi: 'İki takım da çok iyi oynadı.' });
      }
      await bekle(900); yeni();
    } else {
      bip(false); k.classList.add('yanlis'); kilitli[t] = true; k.closest('.takim').classList.add('bekle');
      setTimeout(() => { kilitli[t] = false; k.classList.remove('yanlis'); k.closest('.takim')?.classList.remove('bekle'); }, 1500);
    }
  }
  alan.querySelector('#basla').onclick = e => { e.currentTarget.parentElement.remove(); yeni(); };
}

// ---------- Soru üreticileri ----------
const toplamaSoru = ust => { const t = rnd(2, ust), x = rnd(0, t); return { x, y: t - x, t }; };
const cikarmaSoru = ust => { const x = rnd(2, ust), y = rnd(1, x); return { x, y, t: x - y }; };

const RITMIK = { 2: 'İkişer', 5: 'Beşer', 10: 'Onar' };

const KONULAR = [
  { id: 'sayilar', ad: 'Sayılar', renk: '#12a39a', simge: '1 2 3', acik: '0–20 arası sayıları tanı ve say.', oyunlar: [
    { id: 'say', ad: 'Sayalım', acik: 'Nesneleri say, sayıyı seç.', calis: (al, a) => coktan(al, a, 8, i => {
      const n = rnd(1, sinir(i, 8, 5, 10)), t = sec(TURLER);
      return { soru: 'Kaç tane var?', gorsel: grup(n, t), dogru: n, secenekler: secenek(n, 1, 10), sonra: sayiAd(n) };
    }) },
    { id: 'rakam', ad: 'Rakamı Bul', acik: 'Duyduğun sayıya dokun.', calis: (al, a) => coktan(al, a, 8, i => {
      const n = rnd(0, sinir(i, 8, 9, 20));
      return { soru: 'Duyduğun sayıya dokun.', oku: sayiAd(n), dogru: n, secenekler: secenek(n, 0, 20, 4) };
    }) },
    { id: 'onluk', ad: 'Onluk Çerçeve', acik: 'Noktaları say.', calis: (al, a) => coktan(al, a, 8, i => {
      const n = rnd(1, sinir(i, 8, 10, 20));
      return { soru: 'Çerçevede kaç nokta var?', gorsel: onluk(n), dogru: n, secenekler: secenek(n, 1, 20), sonra: sayiAd(n) };
    }) },
    { id: 'seri', ad: 'Hangi Sayı Gelir?', acik: 'Sayı dizisindeki boşluğu doldur.', calis: (al, a) => coktan(al, a, 8, i => {
      const bas = rnd(0, sinir(i, 8, 6, 16)), bos = rnd(1, 3);
      const dizi = [0, 1, 2, 3].map(k => bas + k);
      return { soru: 'Boşluğa hangi sayı gelir?', gorsel: `<div class="seri">${dizi.map((x, k) => k === bos ? '<span class="kutu soru-kutu">?</span>' : `<span class="kutu dolu">${x}</span>`).join('')}</div>`, dogru: dizi[bos], secenekler: secenek(dizi[bos], 0, 20) };
    }) },
  ] },
  { id: 'karsilastir', ad: 'Karşılaştırma', renk: '#ff8a3d', simge: '3 > 2', acik: 'Çok mu az mı, büyük mü küçük mü?', oyunlar: [
    { id: 'cokaz', ad: 'Çok mu, Az mı?', acik: 'Hangi grupta daha çok nesne var?', calis: (al, a) => coktan(al, a, 8, () => {
      const x = rnd(1, 9); let y; do { y = rnd(1, 9); } while (y === x);
      const t = sec(TURLER), cok = Math.random() < 0.6;
      const dogru = (x > y) === cok ? 'sol' : 'sag';
      return { soru: `Hangisinde daha <b>${cok ? 'çok' : 'az'}</b> var?`, dogru, secenekler: ['sol', 'sag'], genis: true, etiket: s => grup(s === 'sol' ? x : y, t) };
    }) },
    { id: 'buyuk', ad: 'Büyük Sayı', acik: 'Hangi sayı daha büyük?', calis: (al, a) => coktan(al, a, 8, i => {
      const ust = sinir(i, 8, 10, 20), x = rnd(0, ust); let y; do { y = rnd(0, ust); } while (y === x);
      const buyuk = Math.random() < 0.6;
      return { soru: `Hangisi daha <b>${buyuk ? 'büyük' : 'küçük'}</b>?`, dogru: buyuk ? Math.max(x, y) : Math.min(x, y), secenekler: [x, y] };
    }) },
    { id: 'isaret', ad: 'Büyüktür, Küçüktür', acik: 'Doğru işareti seç.', calis: (al, a) => coktan(al, a, 8, i => {
      const ust = sinir(i, 8, 10, 20), x = rnd(0, ust), y = Math.random() < 0.2 ? x : rnd(0, ust);
      const d = x > y ? '>' : x < y ? '<' : '=';
      const ad = { '>': 'büyüktür', '<': 'küçüktür', '=': 'eşittir' };
      return { soru: 'Doğru işareti seç.', gorsel: `<div class="islem">${x} <span class="soru-kutu kutu">?</span> ${y}</div>`, dogru: d, secenekler: ['<', '=', '>'], sonra: `${sayiAd(x)} ${ad[d]} ${sayiAd(y)}` };
    }) },
    { id: 'sirala', ad: 'Sayıları Sırala', acik: 'Küçükten büyüğe diz.', calis: (al, a) => sirala(al, a, 6) },
  ] },
  { id: 'toplama', ad: 'Toplama', renk: '#ff5d5d', simge: '2 + 1', acik: 'Toplamı 20’ye kadar toplama.', oyunlar: [
    { id: 'nesne', ad: 'Nesnelerle Toplama', acik: 'İki grubu birlikte say.', calis: (al, a) => coktan(al, a, 8, () => {
      const x = rnd(1, 5), y = rnd(1, 5), t1 = sec(TURLER);
      return { soru: `${x} + ${y} = ?`, gorsel: `<div class="iki-grup">${grup(x, t1)}<span class="isaret">+</span>${grup(y, t1)}</div>`, dogru: x + y, secenekler: secenek(x + y, 2, 10), sonra: `${sayiAd(x)} artı ${sayiAd(y)}, ${sayiAd(x + y)}` };
    }) },
    { id: 'dogru', ad: 'Sayı Doğrusu', acik: 'İleri doğru zıpla.', calis: (al, a) => coktan(al, a, 8, i => {
      const max = i < 4 ? 10 : 20, { x, y, t } = toplamaSoru(max);
      return { soru: `${x} + ${y} = ?`, gorsel: sayiDogrusu(max, x, y, 1), dogru: t, secenekler: secenek(t, 0, max) };
    }) },
    { id: 'islem', ad: 'Toplama İşlemi', acik: 'İşlemi zihinden yap.', calis: (al, a) => coktan(al, a, 10, i => {
      const { x, y, t } = toplamaSoru(sinir(i, 10, 10, 20));
      return { soru: 'Sonucu bul.', gorsel: `<div class="islem">${x} + ${y} = <span class="soru-kutu kutu">?</span></div>`, dogru: t, secenekler: secenek(t, 0, 20, 4) };
    }) },
    { id: 'yaris', ad: 'Toplama Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => {
      const { x, y, t } = toplamaSoru(10);
      return { soru: `${x} + ${y} = ?`, dogru: t, secenekler: secenek(t, 0, 10), oku: `${sayiAd(x)} artı ${sayiAd(y)}` };
    }) },
  ] },
  { id: 'cikarma', ad: 'Çıkarma', renk: '#2f80ed', simge: '5 − 2', acik: '20’ye kadar çıkarma.', oyunlar: [
    { id: 'nesne', ad: 'Nesnelerle Çıkarma', acik: 'Çizilenleri çıkar, kalanı say.', calis: (al, a) => coktan(al, a, 8, () => {
      const { x, y, t } = cikarmaSoru(10), tr = sec(TURLER);
      return { soru: `${x} − ${y} = ?`, gorsel: grup(x, tr, y), dogru: t, secenekler: secenek(t, 0, 10), sonra: `${sayiAd(x)} eksi ${sayiAd(y)}, ${sayiAd(t)}` };
    }) },
    { id: 'dogru', ad: 'Sayı Doğrusu', acik: 'Geriye doğru zıpla.', calis: (al, a) => coktan(al, a, 8, i => {
      const max = i < 4 ? 10 : 20, { x, y, t } = cikarmaSoru(max);
      return { soru: `${x} − ${y} = ?`, gorsel: sayiDogrusu(max, x, y, -1), dogru: t, secenekler: secenek(t, 0, max) };
    }) },
    { id: 'islem', ad: 'Çıkarma İşlemi', acik: 'İşlemi zihinden yap.', calis: (al, a) => coktan(al, a, 10, i => {
      const { x, y, t } = cikarmaSoru(sinir(i, 10, 10, 20));
      return { soru: 'Sonucu bul.', gorsel: `<div class="islem">${x} − ${y} = <span class="soru-kutu kutu">?</span></div>`, dogru: t, secenekler: secenek(t, 0, 20, 4) };
    }) },
    { id: 'yaris', ad: 'Çıkarma Yarışı', acik: 'İki takım yarışır.', calis: (al, a) => yaris(al, a, () => {
      const { x, y, t } = cikarmaSoru(10);
      return { soru: `${x} − ${y} = ?`, dogru: t, secenekler: secenek(t, 0, 10), oku: `${sayiAd(x)} eksi ${sayiAd(y)}` };
    }) },
  ] },
  { id: 'oruntu', ad: 'Örüntüler', renk: '#8a5cf6', simge: '2 4 6', acik: 'Kuralı bul, devam ettir.', oyunlar: [
    { id: 'sekil', ad: 'Şekil Örüntüsü', acik: 'Sıradaki şekli bul.', calis: (al, a) => coktan(al, a, 8, i => {
      const kaliplar = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]];
      const k = kaliplar[Math.min(kaliplar.length - 1, Math.floor(i / 2))];
      const parca = karistir(Object.keys(SEKIL)).slice(0, 3).map((ad, n) => ({ ad, r: RENK[n] }));
      const uzunluk = k.length * 2 + 1;
      const dizi = Array.from({ length: uzunluk }, (_, n) => parca[k[n % k.length]]);
      const dogru = dizi.pop();
      const ops = parca.map(p => p.ad + '|' + p.r);
      return { soru: 'Sırada hangi şekil var?', gorsel: `<div class="seri">${dizi.map(p => `<span class="sekil-kutu">${sekil(p.ad, p.r)}</span>`).join('')}<span class="kutu soru-kutu">?</span></div>`,
        dogru: dogru.ad + '|' + dogru.r, secenekler: ops, etiket: s => { const [ad, r] = s.split('|'); return sekil(ad, r); } };
    }) },
    { id: 'ritmik', ad: 'Ritmik Sayma', acik: 'İkişer, beşer, onar say.', calis: (al, a) => coktan(al, a, 8, i => {
      const adim = [2, 2, 5, 5, 10, 10, 2, 5][i], bas = adim * rnd(0, adim === 10 ? 4 : 3);
      const dizi = [0, 1, 2, 3, 4].map(k => bas + k * adim), bos = rnd(2, 4), d = dizi[bos];
      return { soru: `${RITMIK[adim]} sayalım. Boşluğa ne gelir?`,
        gorsel: `<div class="seri">${dizi.map((x, k) => k === bos ? '<span class="kutu soru-kutu">?</span>' : `<span class="kutu dolu">${x}</span>`).join('')}</div>`,
        dogru: d, secenekler: [d, d + 1, d - 1, d + adim] };
    }) },
  ] },
  { id: 'geometri', ad: 'Geometrik Şekiller', renk: '#e0a400', simge: '▲ ●', acik: 'Üçgen, kare, dikdörtgen, daire.', oyunlar: [
    { id: 'bul', ad: 'Şekli Bul', acik: 'Adı söylenen şekle dokun.', calis: (al, a) => coktan(al, a, 8, () => {
      const ad = sec(Object.keys(SEKIL)), r = sec(RENK);
      return { soru: `Hangisi <b>${ad}</b>?`, oku: ad, dogru: ad, secenekler: Object.keys(SEKIL), etiket: s => sekil(s, r) };
    }) },
    { id: 'kose', ad: 'Kaç Köşesi Var?', acik: 'Şeklin köşelerini say.', calis: (al, a) => coktan(al, a, 8, () => {
      const ad = sec(Object.keys(SEKIL));
      return { soru: `Bu ${ad} şeklinin kaç köşesi var?`, gorsel: `<div class="tek-sekil">${sekil(ad, sec(RENK))}</div>`, dogru: SEKIL[ad].kose, secenekler: [0, 3, 4, 5] };
    }) },
  ] },
];

// ---------- Ekranlar (her bölüm için ortak) ----------
// B: { on: 'mat', baslik, yazi, konular }
function bolum(B) {
  const anahtar = k => B.on + '-' + k.id;
  const konuYildiz = k => k.oyunlar.reduce((t, o) => t + HB.yildiz(anahtar(k), o.id), 0);
  function ana() {
    sahne.className = 'ana';
    sahne.innerHTML = `
      <section class="karsilama"><h1>${esc(B.baslik)}</h1><p>${esc(B.yazi)}</p></section>
      <section class="konu-grid">
        ${B.konular.map(k => `
          <a class="konu-kart" href="#${B.on}-${k.id}" style="--r:${k.renk}">
            <span class="konu-simge">${esc(k.simge)}</span>
            <span class="konu-yazi"><b>${esc(k.ad)}</b><small>${esc(k.acik)}</small></span>
            <span class="konu-yildiz">${konuYildiz(k)}/${k.oyunlar.length * 3} ${S.yildiz}</span>
          </a>`).join('')}
      </section>`;
  }
  function konu(k) {
    sahne.className = 'ses';
    const siradaki = k.oyunlar.find(o => !HB.yildiz(anahtar(k), o.id));
    sahne.innerHTML = `
      <a class="geri-btn" href="#${B.on}">${S.geri}<span>Konular</span></a>
      <div class="ses-duzen">
        <section class="buyuk-harf" style="--r:${k.renk}">
          <div class="harf-blok konu-blok">${esc(k.simge)}</div>
          <p class="ozet">${konuYildiz(k)} / ${k.oyunlar.length * 3} yıldız</p>
        </section>
        <section class="ses-yolu">
          <h1>${esc(k.ad)}</h1>
          <ol>
            ${k.oyunlar.map((o, i) => { const y = HB.yildiz(anahtar(k), o.id); return `
              <li><a class="yol-adim ${o === siradaki ? 'siradaki' : ''}" href="#${B.on}-${k.id}-${o.id}" style="--r:${k.renk}">
                <span class="no">${y ? S.tamam : i + 1}</span>
                <span class="yazi"><b>${esc(o.ad)}</b><small>${esc(o.acik)}</small></span>
                ${HB.yildizlar(y)}
              </a></li>`; }).join('')}
          </ol>
        </section>
      </div>`;
  }
  function oyun(k, o) {
    const s = k.oyunlar[k.oyunlar.indexOf(o) + 1];
    HB.oyunCerceve({
      ad: o.ad, renk: k.renk,
      geri: [`#${B.on}-${k.id}`, k.ad],
      sonraki: s ? { href: `#${B.on}-${k.id}-${s.id}`, ad: s.ad } : { href: `#${B.on}-${k.id}`, ad: k.ad, son: true },
      kaydet: n => HB.yildizKaydet(anahtar(k), o.id, n),
      tekrar: () => oyun(k, o),
      calistir: o.calis,
    });
  }
  const yolRe = new RegExp('^#' + B.on + '(?:-([a-z]+)(?:-([a-zA-Z]+))?)?$');
  HB.yollar.push({
    eslesir: h => new RegExp('^#' + B.on + '(-|$)').test(h),
    goster(h) {
      const m = yolRe.exec(h) || [];
      const k = B.konular.find(x => x.id === m[1]);
      const o = k && k.oyunlar.find(x => x.id === m[2]);
      if (o) oyun(k, o); else if (k) konu(k); else ana();
    },
  });
}

bolum({ on: 'mat', baslik: 'Matematik', yazi: 'Bir konu seç. Her konuda oyunlar ve iki takımlı yarışlar var.', konular: KONULAR });
window.MAT = { KONULAR };
window.MOTOR = { coktan, yaris, bolum, salla, bekle, rnd, NESNE, secenek, SEKIL, sekil, RENK, grup };
}
