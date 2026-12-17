// Harf Bahçesi — ek oyunlar: Harf Avı, Balon Patlat, Hafıza Kartları, Eksik Hece, Hece Treni, Şimşek Okuma
{
const OYUN = window.OYUN;
const bekle = ms => new Promise(r => setTimeout(r, ms));
const tekil = a => [...new Set(a)];
const temiz = k => k.replace(/-/g, '');
const salla = el => { el.classList.remove('yanlis'); void el.offsetWidth; el.classList.add('yanlis'); setTimeout(() => el.classList.remove('yanlis'), 450); };

// Yanlış seçenekler için harf komşuları (en az 6 harf)
const komsular = a => a.tumHarfler.slice(0, Math.max(6, a.ogrenilen(a.h).length));

// ---------- Harf Avı ----------
OYUN.avci = (alan, a) => {
  const TUR = 3, N = 20;
  let t = 0;
  a.turlar(TUR);
  const digerleri = komsular(a).filter(x => x !== a.h);
  function tur() {
    a.tur(t);
    const hedefSay = 5 + Math.floor(Math.random() * 3);
    const hucreler = a.karistir([
      ...Array.from({ length: hedefSay }, () => a.h),
      ...Array.from({ length: N - hedefSay }, () => a.sec(digerleri)),
    ]).map(x => Math.random() < 0.4 ? a.B(x) : x);
    let kalan = hedefSay;
    alan.innerHTML = `
      <div class="soru"><p>Bütün <b class="vurgu-harf">${a.B(a.h)}</b> ve <b class="vurgu-harf">${a.h}</b> harflerini bul.</p>
        <p class="kalan" id="kalan">${kalan} tane kaldı</p></div>
      <div class="av-tablo">${hucreler.map(x => `<button class="av-hucre" data-s="${a.esc(x)}">${a.esc(x)}</button>`).join('')}</div>`;
    alan.querySelectorAll('.av-hucre').forEach(b => b.onclick = async () => {
      if (b.classList.contains('dogru')) return;
      if (b.dataset.s.toLocaleLowerCase('tr-TR') === a.h) {
        b.classList.add('dogru'); a.bip(true); kalan--;
        alan.querySelector('#kalan').textContent = kalan ? `${kalan} tane kaldı` : 'Hepsini buldun!';
        if (!kalan) { await bekle(800); t++; t < TUR ? tur() : a.bitir(); }
      } else { a.bip(false); a.hata(); salla(b); }
    });
  }
  tur();
};

// ---------- Balon Patlat ----------
OYUN.balon = (alan, a) => {
  const HEDEF = 10;
  const digerleri = komsular(a).filter(x => x !== a.h);
  const renkler = ['#ff5d5d', '#2f80ed', '#12a39a', '#ffb020', '#8a5cf6', '#ff7ab6'];
  let patlayan = 0, balonlar = [], raf = 0, sayac = 0, bitti = false, son = performance.now();
  a.turlar(HEDEF);
  alan.innerHTML = `
    <div class="soru"><p><b class="vurgu-harf">${a.h}</b> yazan balonları patlat!</p></div>
    <div class="gokyuzu" id="gok"></div>`;
  const gok = alan.querySelector('#gok');
  function ekle() {
    if (bitti) return;
    const hedefMi = Math.random() < 0.45;
    const harf = hedefMi ? a.h : a.sec(digerleri);
    const el = document.createElement('button');
    el.className = 'balon';
    el.style.setProperty('--b', a.sec(renkler));
    el.textContent = Math.random() < 0.3 ? a.B(harf) : harf;
    const W = gok.clientWidth, H = gok.clientHeight;
    const b = { el, harf, x: 10 + Math.random() * Math.max(10, W - 100), y: H + 20, v: 45 + Math.random() * 35 + patlayan * 3, s: Math.random() * 6 };
    el.onpointerdown = e => { e.preventDefault(); vur(b); };
    gok.appendChild(el); balonlar.push(b);
  }
  function vur(b) {
    if (bitti || b.olu) return;
    if (b.harf === a.h) {
      b.olu = true; b.el.classList.add('patla'); a.bip(true); patlayan++; a.tur(patlayan);
      setTimeout(() => b.el.remove(), 300);
      if (patlayan >= HEDEF) { bitti = true; setTimeout(() => a.bitir(), 500); }
    } else { a.bip(false); a.hata(); salla(b.el); }
  }
  function dongu(t) {
    const dt = Math.min(0.05, (t - son) / 1000); son = t;
    sayac += dt;
    if (sayac > 0.85) { sayac = 0; ekle(); }
    for (const b of balonlar) {
      if (b.olu) continue;
      b.y -= b.v * dt; b.s += dt * 2;
      b.el.style.transform = `translate(${b.x + Math.sin(b.s) * 10}px, ${b.y}px)`;
      if (b.y < -120) { b.olu = true; b.el.remove(); }
    }
    balonlar = balonlar.filter(b => !b.olu || b.el.isConnected);
    if (!bitti) raf = requestAnimationFrame(dongu);
  }
  a.tur(0);
  raf = requestAnimationFrame(dongu);
  return () => { bitti = true; cancelAnimationFrame(raf); };
};

// ---------- Hafıza Kartları ----------
OYUN.hafiza = (alan, a) => {
  const h = a.heceler(a.h);
  let ogeler = tekil(a.havuzdan(h.yeni, h.hepsi, 10)).slice(0, 6);
  for (const x of a.karistir(a.ogrenilen(a.h)).concat(a.tumHarfler)) { if (ogeler.length >= 6) break; if (!ogeler.includes(x)) ogeler.push(x); }
  const kartlar = a.karistir([...ogeler, ...ogeler]);
  let acik = [], bulunan = 0, hamle = 0, kilit = false;
  a.turlar(6);
  alan.innerHTML = `
    <div class="soru"><p>Kartları çevir, aynı iki kartı bul.</p></div>
    <div class="hafiza-tablo">${kartlar.map((x, i) => `<button class="h-kart" data-i="${i}" aria-label="Kapalı kart"><span>${a.esc(x)}</span></button>`).join('')}</div>`;
  alan.querySelectorAll('.h-kart').forEach(k => k.onclick = async () => {
    if (kilit || k.classList.contains('acik')) return;
    const x = kartlar[k.dataset.i];
    k.classList.add('acik'); k.setAttribute('aria-label', x); a.oku(x);
    acik.push(k);
    if (acik.length < 2) return;
    hamle++; kilit = true;
    const [p, q] = acik; acik = [];
    if (kartlar[p.dataset.i] === kartlar[q.dataset.i]) {
      await bekle(350); p.classList.add('eslesti'); q.classList.add('eslesti'); a.bip(true);
      bulunan++; a.tur(bulunan); kilit = false;
      if (bulunan === 6) { await bekle(600); a.bitir({ yildiz: hamle <= 9 ? 3 : hamle <= 14 ? 2 : 1, yazi: `${hamle} hamlede bitirdin.` }); }
    } else {
      await bekle(1000); p.classList.remove('acik'); q.classList.remove('acik');
      p.setAttribute('aria-label', 'Kapalı kart'); q.setAttribute('aria-label', 'Kapalı kart'); kilit = false;
    }
  });
};

// Birden çok heceli kelime havuzu
const cokHeceli = a => { const k = a.kelimeler(a.h); const f = x => x.includes('-'); return { yeni: k.yeni.filter(f), hepsi: k.hepsi.filter(f) }; };

// ---------- Eksik Hece ----------
OYUN.eksik = (alan, a) => {
  const k = cokHeceli(a);
  const liste = a.havuzdan(k.yeni, k.hepsi, 6);
  const heceHavuzu = tekil([...a.kelimeler(a.h).hepsi.flatMap(x => x.split('-')), ...a.heceler(a.h).hepsi].map(x => x.toLocaleLowerCase('tr-TR')));
  let i = 0;
  a.turlar(liste.length);
  function tur() {
    a.tur(i);
    const kelime = liste[i], parca = kelime.split('-');
    const bos = Math.floor(Math.random() * parca.length);
    const dogru = parca[bos];
    const yanlis = a.karistir(heceHavuzu.filter(x => x !== dogru.toLocaleLowerCase('tr-TR'))).slice(0, 2);
    const secenek = a.karistir([dogru, ...yanlis]);
    alan.innerHTML = `
      <div class="soru">
        <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
        <p>Eksik heceyi bul.</p>
      </div>
      <div class="okuma">${parca.map((p, n) => n === bos ? '<span class="bosluk" id="bosluk">?</span>' : `<span class="hece h${n % 2}">${a.esc(p)}</span>`).join('')}</div>
      <div class="secenekler">${secenek.map(x => `<button class="kart harf" data-s="${a.esc(x)}">${a.esc(x)}</button>`).join('')}</div>`;
    const d = () => a.oku(kelime);
    alan.querySelector('#dinle').onclick = d; setTimeout(d, 250);
    let kilit = false;
    alan.querySelectorAll('.secenekler .kart').forEach(b => b.onclick = async () => {
      if (kilit) return;
      if (b.dataset.s === dogru) {
        kilit = true; b.classList.add('dogru'); a.bip(true);
        const bo = alan.querySelector('#bosluk'); bo.textContent = dogru; bo.classList.add('doldu');
        a.oku(kelime); await bekle(1100); i++; i < liste.length ? tur() : a.bitir();
      } else { a.bip(false); a.hata(); salla(b); }
    });
  }
  tur();
};

// ---------- Hece Treni ----------
OYUN.tren = (alan, a) => {
  const k = cokHeceli(a);
  const liste = a.havuzdan(k.yeni, k.hepsi, 6);
  let i = 0;
  a.turlar(liste.length);
  function tur() {
    a.tur(i);
    const kelime = liste[i], parca = kelime.split('-');
    let sira = a.karistir(parca.map((p, n) => ({ p, n })));
    if (parca.length > 1 && sira.every((x, n) => x.n === n)) sira = sira.reverse();
    let dolan = 0;
    alan.innerHTML = `
      <div class="soru">
        <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
        <p>Heceleri doğru sırayla trene koy.</p>
      </div>
      <div class="tren" id="tren">
        <span class="lokomotif" aria-hidden="true"><svg viewBox="0 0 90 70"><rect x="6" y="22" width="58" height="34" rx="6" fill="var(--r)"/><rect x="40" y="6" width="26" height="30" rx="4" fill="var(--r)"/><rect x="45" y="11" width="16" height="12" rx="2" fill="#dff3ff"/><rect x="12" y="10" width="10" height="14" rx="2" fill="#3b3b5c"/><circle cx="22" cy="58" r="9" fill="#3b3b5c"/><circle cx="50" cy="58" r="9" fill="#3b3b5c"/><path d="M64 46 L84 56 L64 56z" fill="#3b3b5c"/></svg></span>
        ${parca.map(() => '<span class="vagon"></span>').join('')}
      </div>
      <div class="secenekler">${sira.map(x => `<button class="kart harf" data-n="${x.n}">${a.esc(x.p)}</button>`).join('')}</div>`;
    const d = () => a.oku(kelime);
    alan.querySelector('#dinle').onclick = d; setTimeout(d, 250);
    const vagonlar = [...alan.querySelectorAll('.vagon')];
    alan.querySelectorAll('.secenekler .kart').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (+b.dataset.n === dolan) {
        a.oku(parca[dolan]);
        vagonlar[dolan].textContent = parca[dolan]; vagonlar[dolan].classList.add('dolu');
        b.disabled = true; b.classList.add('kullanildi'); dolan++;
        if (dolan === parca.length) {
          a.bip(true); alan.querySelector('#tren').classList.add('git');
          await bekle(500); a.oku(kelime); await bekle(1100);
          i++; i < liste.length ? tur() : a.bitir();
        }
      } else { a.bip(false); a.hata(); salla(b); }
    });
  }
  tur();
};

// ---------- Şimşek Okuma ----------
OYUN.flas = (alan, a) => {
  const k = a.kelimeler(a.h);
  const liste = a.havuzdan(k.yeni, k.hepsi, 6);
  let i = 0, sure = 1600;
  a.turlar(liste.length);
  function tur() {
    a.tur(i);
    const kelime = liste[i];
    const secenek = a.karistir([kelime, ...a.karistir(tekil(k.hepsi).filter(x => x !== kelime)).slice(0, 2)]);
    alan.innerHTML = `
      <div class="soru"><p id="flasSoru">Hazır ol, kelimeye dikkatle bak!</p></div>
      <div class="flas-kutu" id="kutu"><button class="btn buyuk" id="goster">Göster</button></div>
      <div class="secenekler" id="sec" hidden>${secenek.map(x => `<button class="kart harf" data-s="${a.esc(x)}">${a.esc(temiz(x))}</button>`).join('')}</div>`;
    const kutu = alan.querySelector('#kutu');
    alan.querySelector('#goster').onclick = async () => {
      kutu.innerHTML = `<span class="flas-kelime">${a.esc(temiz(kelime))}</span>`;
      await bekle(sure);
      if (!kutu.isConnected) return;
      kutu.innerHTML = '<span class="flas-kelime gizli">?</span>';
      alan.querySelector('#flasSoru').textContent = 'Hangi kelimeyi gördün?';
      alan.querySelector('#sec').hidden = false;
    };
    let kilit = false;
    alan.querySelectorAll('#sec .kart').forEach(b => b.onclick = async () => {
      if (kilit) return;
      if (b.dataset.s === kelime) {
        kilit = true; b.classList.add('dogru'); a.bip(true); a.oku(kelime);
        sure = Math.max(700, sure - 150);
        await bekle(900); i++; i < liste.length ? tur() : a.bitir();
      } else { a.bip(false); a.hata(); salla(b); }
    });
  }
  tur();
};
}
