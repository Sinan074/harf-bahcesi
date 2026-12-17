// Harf Bahçesi — oyunlar. Her oyun alan (div) ve api alır, isteğe bağlı temizlik fonksiyonu döner.
{
const OYUN = window.OYUN;
const bekle = ms => new Promise(r => setTimeout(r, ms));

// Heceli gösterim: "an-ne" → <span>an</span><span>ne</span>
const heceHTML = (k, esc) => k.split(' ').map(s => `<span class="kelime">${s.split('-').map((h, i) => `<button class="hece h${i % 2}" data-h="${esc(h.replace(/[.,!?]/g, ''))}">${esc(h)}</button>`).join('')}</span>`).join(' ');

// ---------- 1. Sesi Bul ----------
OYUN.tanima = (alan, a) => {
  const N = 8;
  const ogr = a.ogrenilen(a.h);
  const komsu = a.tumHarfler.slice(0, Math.max(6, ogr.length));
  const hedefler = a.karistir([...Array(5).fill(a.h), ...Array(N - 5).fill(0).map(() => a.sec(ogr.length > 1 ? ogr.filter(x => x !== a.h) : komsu.filter(x => x !== a.h)))]);
  let i = 0, kilit = false;
  a.turlar(N);
  function tur() {
    a.tur(i);
    const hedef = hedefler[i];
    const secenek = a.karistir([hedef, ...a.karistir(komsu.filter(x => x !== hedef)).slice(0, 3)]);
    const buyuk = Math.random() < 0.35;
    alan.innerHTML = `
      <div class="soru">
        <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
        <p>Hangi sesi duydun?</p>
      </div>
      <div class="secenekler dort">${secenek.map(s => `<button class="kart harf" data-s="${s}">${buyuk ? a.B(s) : s}</button>`).join('')}</div>`;
    const dinle = () => a.oku(hedef);
    alan.querySelector('#dinle').onclick = dinle;
    setTimeout(dinle, 250);
    kilit = false;
    alan.querySelectorAll('.kart').forEach(k => k.onclick = async () => {
      if (kilit) return;
      if (k.dataset.s === hedef) {
        kilit = true; k.classList.add('dogru'); a.bip(true);
        await bekle(700); i++; i < N ? tur() : a.bitir();
      } else { k.classList.add('yanlis'); a.bip(false); a.hata(); setTimeout(() => k.classList.remove('yanlis'), 500); }
    });
  }
  tur();
};

// ---------- 2. Harfi Yaz (izleyerek yazma) ----------
OYUN.yazma = (alan, a) => {
  const harfler = [a.h, a.h, a.B(a.h), a.B(a.h)];
  let i = 0;
  a.turlar(harfler.length);
  alan.innerHTML = `
    <div class="yazma">
      <p class="yonerge" id="yonerge"></p>
      <div class="defter"><canvas id="kanvas"></canvas></div>
      <div class="yazma-btn">
        <button class="btn ikincil" id="temizle">Sil</button>
        <button class="btn" id="kontrol">Bitirdim</button>
      </div>
      <p class="geri-bildirim" id="bildirim" aria-live="polite"></p>
    </div>`;
  const kanvas = alan.querySelector('#kanvas'), ctx = kanvas.getContext('2d');
  const kul = document.createElement('canvas'), kctx = kul.getContext('2d');   // çocuğun çizgileri
  const mask = document.createElement('canvas'), mctx = mask.getContext('2d'); // harfin kendisi
  const genis = document.createElement('canvas'), gctx = genis.getContext('2d'); // toleranslı harf
  let W = 0, H = 0, dpr = 1, font = 0, fircA = 20, cizgiler = {}, ciziyor = false, son = null;
  // light-dark() değerlerini canvas'ın anlayacağı renge çevir
  const olcer = document.createElement('span'); olcer.hidden = true; alan.appendChild(olcer);
  const renk = n => { olcer.style.color = `var(${n})`; return getComputedStyle(olcer).color || '#333'; };

  function boyutla() {
    const r = kanvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(280, Math.floor(r.width)); H = Math.floor(Math.min(W * 0.62, window.innerHeight * 0.55, 460));
    for (const c of [kanvas, kul, mask, genis]) { c.width = W * dpr; c.height = H * dpr; }
    kanvas.style.height = H + 'px';
    for (const c of [ctx, kctx, mctx, gctx]) c.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Defter çizgileri: üst, orta (kesikli), taban, alt
    const ara = H / 4.2;
    cizgiler = { ust: ara * 0.6, orta: ara * 0.6 + ara, taban: ara * 0.6 + ara * 2, alt: ara * 0.6 + ara * 3 };
    font = ara * 2.95;  // küçük harfin x-yüksekliği orta–taban arasına oturur
    fircA = Math.max(14, font * 0.13);
    harfHazirla();
  }
  function harfYaz(c, stil) {
    c.font = `700 ${font}px Andika, sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    stil(c, W / 2, cizgiler.taban);
  }
  function harfHazirla() {
    const h = harfler[i];
    mctx.clearRect(0, 0, W, H); gctx.clearRect(0, 0, W, H); kctx.clearRect(0, 0, W, H);
    harfYaz(mctx, (c, x, y) => { c.fillStyle = '#000'; c.fillText(h, x, y); });
    harfYaz(gctx, (c, x, y) => { c.fillStyle = '#000'; c.strokeStyle = '#000'; c.lineWidth = fircA * 1.6; c.lineJoin = 'round'; c.strokeText(h, x, y); c.fillText(h, x, y); });
    ciz();
  }
  function ciz() {
    ctx.clearRect(0, 0, W, H);
    const cizgi = renk('--cizgi'), soluk = renk('--soluk'), kalem = renk('--r');
    ctx.lineWidth = 2;
    for (const [k, y] of Object.entries(cizgiler)) {
      ctx.strokeStyle = k === 'taban' ? kalem : cizgi; ctx.setLineDash(k === 'orta' ? [10, 8] : []);
      ctx.globalAlpha = k === 'taban' ? 0.5 : 1;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    harfYaz(ctx, (c, x, y) => { c.fillStyle = soluk; c.fillText(harfler[i], x, y); c.setLineDash([6, 6]); c.lineWidth = 2; c.strokeStyle = cizgi; c.strokeText(harfler[i], x, y); });
    ctx.setLineDash([]);
    ctx.drawImage(kul, 0, 0, W, H);
  }
  function tur() {
    a.tur(i);
    alan.querySelector('#yonerge').textContent = `${i < 2 ? 'Küçük' : 'Büyük'} ${harfler[i]} harfini parmağınla yaz.`;
    alan.querySelector('#bildirim').textContent = '';
    harfHazirla();
  }
  const nokta = e => { const r = kanvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  kanvas.onpointerdown = e => { ciziyor = true; son = nokta(e); kanvas.setPointerCapture(e.pointerId); cizgiCek(son, son); };
  kanvas.onpointermove = e => { if (!ciziyor) return; const p = nokta(e); cizgiCek(son, p); son = p; };
  kanvas.onpointerup = kanvas.onpointercancel = () => { ciziyor = false; };
  function cizgiCek(p, q) {
    kctx.strokeStyle = renk('--r'); kctx.lineWidth = fircA; kctx.lineCap = 'round'; kctx.lineJoin = 'round';
    kctx.beginPath(); kctx.moveTo(p.x, p.y); kctx.lineTo(q.x + 0.01, q.y); kctx.stroke();
    ciz();
  }
  function olc() {
    const w = W * dpr, h = H * dpr;
    const m = mctx.getImageData(0, 0, w, h).data, g = gctx.getImageData(0, 0, w, h).data, u = kctx.getImageData(0, 0, w, h).data;
    const adim = Math.max(2, Math.round(3 * dpr));
    let harf = 0, ortu = 0, cizim = 0, disari = 0;
    for (let y = 0; y < h; y += adim) for (let x = 0; x < w; x += adim) {
      const k = (y * w + x) * 4 + 3;
      if (m[k] > 128) { harf++; if (u[k] > 0) ortu++; }
      if (u[k] > 0) { cizim++; if (g[k] < 10) disari++; }
    }
    return { kapsama: harf ? ortu / harf : 0, tasma: cizim ? disari / cizim : 1, cizim };
  }
  alan.querySelector('#temizle').onclick = () => { kctx.clearRect(0, 0, W, H); ciz(); };
  alan.querySelector('#kontrol').onclick = async () => {
    const s = olc(), b = alan.querySelector('#bildirim');
    if (!s.cizim) { b.textContent = 'Önce harfin üstünden geç.'; return; }
    if (s.kapsama >= 0.6 && s.tasma <= 0.35) {
      b.textContent = 'Çok güzel yazdın!'; b.className = 'geri-bildirim iyi'; a.bip(true);
      await bekle(800); i++; b.className = 'geri-bildirim';
      i < harfler.length ? tur() : a.bitir();
    } else {
      a.hata(); a.bip(false); b.className = 'geri-bildirim kotu';
      b.textContent = s.tasma > 0.35 ? 'Çizgilerin harfin dışına taştı. Sil ve yeniden dene.' : 'Harfin tamamının üstünden geç.';
    }
  };
  const ro = new ResizeObserver(() => { const eski = W; boyutla(); if (eski && eski !== W) kctx.clearRect(0, 0, W, H); ciz(); });
  ro.observe(kanvas.parentElement);
  boyutla(); tur();
  return () => ro.disconnect();
};

// ---------- 3. Hece Birleştir ----------
OYUN.hece = (alan, a) => {
  const { hepsi, yeni } = a.heceler(a.h);
  const liste = a.havuzdan(yeni, hepsi, 8);
  let i = 0;
  a.turlar(liste.length);
  function tur() {
    a.tur(i);
    const s = liste[i];
    if (i % 2 === 0) {
      // Birleştir ve dinle
      const [x, y] = [s[0], s.slice(1)];
      alan.innerHTML = `
        <div class="soru"><p>İki sesi birleştir.</p></div>
        <div class="birlestir" id="bir">
          <span class="kart harf p0">${x}</span><span class="arti">+</span><span class="kart harf p1">${y}</span>
        </div>
        <div class="ortala"><button class="btn buyuk" id="birBtn">Birleştir</button></div>`;
      alan.querySelector('.p0').onclick = () => a.oku(x);
      alan.querySelector('.p1').onclick = () => a.oku(y);
      alan.querySelector('#birBtn').onclick = async e => {
        const btn = e.currentTarget;
        if (btn.dataset.olan) { i++; return i < liste.length ? tur() : a.bitir(); }
        alan.querySelector('#bir').classList.add('birlesti');
        await bekle(550);
        alan.querySelector('#bir').innerHTML = `<button class="kart harf hece-kart" id="heceK">${s}</button>`;
        alan.querySelector('#heceK').onclick = () => a.oku(s);
        a.oku(s);
        btn.textContent = 'Okudum, devam'; btn.dataset.olan = '1';
      };
    } else {
      // Dinle ve seç
      const sec = a.karistir([s, ...a.karistir(hepsi.filter(x => x !== s)).slice(0, 2)]);
      alan.innerHTML = `
        <div class="soru">
          <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
          <p>Hangi heceyi duydun?</p>
        </div>
        <div class="secenekler">${sec.map(x => `<button class="kart harf" data-s="${x}">${x}</button>`).join('')}</div>`;
      const d = () => a.oku(s);
      alan.querySelector('#dinle').onclick = d; setTimeout(d, 250);
      let kilit = false;
      alan.querySelectorAll('.secenekler .kart').forEach(k => k.onclick = async () => {
        if (kilit) return;
        if (k.dataset.s === s) { kilit = true; k.classList.add('dogru'); a.bip(true); await bekle(700); i++; i < liste.length ? tur() : a.bitir(); }
        else { k.classList.add('yanlis'); a.bip(false); a.hata(); setTimeout(() => k.classList.remove('yanlis'), 500); }
      });
    }
  }
  tur();
};

// ---------- 4. Kelime Okuma ----------
OYUN.kelime = (alan, a) => {
  const k = a.kelimeler(a.h);
  const kel = a.havuzdan(k.yeni, k.hepsi, Math.min(6, Math.max(3, k.hepsi.length)));
  const cum = a.havuzdan(k.yeniCumle, k.cumle, Math.min(2, k.cumle.length));
  const liste = [...kel, ...cum];
  let i = 0;
  a.turlar(liste.length);
  function tur() {
    a.tur(i);
    const m = liste[i];
    const cumleMi = m.includes(' ');
    alan.innerHTML = `
      <div class="soru"><p>${cumleMi ? 'Cümleyi oku.' : 'Heceye dokun, sonra kelimeyi oku.'}</p></div>
      <div class="okuma ${cumleMi ? 'cumle' : ''}">${heceHTML(m, a.esc)}</div>
      <div class="ortala ikili">
        <button class="dinle-btn" id="tum">${a.S.hoparlor}<span>${cumleMi ? 'Cümleyi' : 'Kelimeyi'} dinle</span></button>
        <button class="btn buyuk" id="ok">Okudum</button>
      </div>`;
    alan.querySelectorAll('.hece').forEach(b => b.onclick = () => {
      a.oku(b.dataset.h);
      b.classList.add('vurgu'); setTimeout(() => b.classList.remove('vurgu'), 600);
    });
    alan.querySelector('#tum').onclick = () => a.oku(m.replace(/-/g, ''), 0.7);
    alan.querySelector('#ok').onclick = () => { a.bip(true); i++; i < liste.length ? tur() : a.bitir({ yildiz: 3, yazi: `${liste.length} kelime ve cümle okudun.` }); };
  }
  tur();
};

// ---------- 5. Dikte ----------
OYUN.dikte = (alan, a) => {
  const ogr = a.ogrenilen(a.h);
  const h = a.heceler(a.h), k = a.kelimeler(a.h);
  const kisa = x => x.replace(/-/g, '').length <= 5 && !/[A-ZÇĞİÖŞÜ]/.test(x);
  const hepsi = [...h.hepsi, ...k.hepsi.filter(kisa)].map(x => x.replace(/-/g, ''));
  const yeni = [...h.yeni, ...k.yeni.filter(kisa)].map(x => x.replace(/-/g, ''));
  const liste = a.havuzdan(yeni, hepsi, 6);
  let i = 0, yazilan = [];
  a.turlar(liste.length);
  function tur() {
    a.tur(i); yazilan = [];
    const hedef = liste[i];
    alan.innerHTML = `
      <div class="soru">
        <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
        <p>Duyduğunu yaz.</p>
      </div>
      <div class="kutular" id="kutular">${[...hedef].map(() => '<span class="kutu"></span>').join('')}</div>
      <div class="klavye">
        ${ogr.map(x => `<button class="tus" data-t="${x}">${x}</button>`).join('')}
        <button class="tus sil" id="sil" aria-label="Sil">${a.S.geri}</button>
      </div>`;
    const d = () => a.oku(hedef);
    alan.querySelector('#dinle').onclick = d; setTimeout(d, 250);
    const kutular = [...alan.querySelectorAll('.kutu')];
    const goster = () => kutular.forEach((el, n) => { el.textContent = yazilan[n] || ''; el.classList.toggle('dolu', !!yazilan[n]); el.classList.remove('yanlis', 'dogru'); });
    let kilit = false;
    alan.querySelector('#sil').onclick = () => { if (!kilit) { yazilan.pop(); goster(); } };
    alan.querySelectorAll('.tus[data-t]').forEach(t => t.onclick = async () => {
      if (kilit || yazilan.length >= hedef.length) return;
      yazilan.push(t.dataset.t); goster();
      if (yazilan.length < hedef.length) return;
      kilit = true;
      if (yazilan.join('') === hedef) {
        kutular.forEach(el => el.classList.add('dogru')); a.bip(true);
        await bekle(900); i++; i < liste.length ? tur() : a.bitir();
      } else {
        a.hata(); a.bip(false);
        kutular.forEach((el, n) => { if (yazilan[n] !== hedef[n]) el.classList.add('yanlis'); });
        await bekle(1100);
        yazilan = yazilan.filter((x, n) => x === hedef[n] && yazilan.slice(0, n).every((y, m) => y === hedef[m]));
        goster(); kilit = false; d();
      }
    });
  }
  tur();
};

// ---------- 6. Halat Çekme (iki takım) ----------
OYUN.yaris = (alan, a) => {
  const h = a.heceler(a.h);
  const havuz = h.hepsi.length >= 3 ? h.hepsi : a.tumHarfler.slice(0, 6);
  const yeniH = h.hepsi.length >= 3 ? h.yeni : [a.h];
  const HEDEF = 3;
  let konum = 0, soru = null, kilitli = { mavi: false, kirmizi: false }, bitti = false;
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
      <div class="yaris-soru">
        <button class="dinle-btn buyuk" id="dinle">${a.S.hoparlor}<span>Dinle</span></button>
        <p id="ysoru">Hazır olunca başla.</p>
      </div>
      <svg class="halat-sahne" viewBox="0 0 800 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0" y="150" width="800" height="20" fill="var(--zemin)"/>
        <line x1="400" y1="40" x2="400" y2="160" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/>
        <g id="halat">
          <path d="M120 100 L680 100" stroke="#b07a3c" stroke-width="8" stroke-linecap="round"/>
          <path d="M400 100 L400 60 L428 70 L400 80" fill="#ff5d5d" stroke="#ff5d5d" stroke-width="2"/>
          ${cocuk(150, '#2f80ed', 1)}${cocuk(220, '#2f80ed', 1)}
          ${cocuk(650, '#ff5d5d', -1)}${cocuk(580, '#ff5d5d', -1)}
        </g>
      </svg>
      <div class="takimlar">
        <div class="takim mavi" id="mavi"><h2>Mavi takım</h2><div class="secenekler"></div></div>
        <div class="takim kirmizi" id="kirmizi"><h2>Kırmızı takım</h2><div class="secenekler"></div></div>
      </div>
      <div class="ortala"><button class="btn buyuk" id="basla">Başla</button></div>
    </div>`;
  const halat = alan.querySelector('#halat');
  const yer = () => halat.style.transform = `translateX(${-konum * 45}px)`;
  function yeniSoru() {
    const yeniMi = Math.random() < 0.65 && yeniH.length;
    const hedef = a.sec(yeniMi ? yeniH : havuz);
    const sec = [hedef, ...a.karistir(havuz.filter(x => x !== hedef)).slice(0, 2)];
    soru = hedef; kilitli = { mavi: false, kirmizi: false };
    alan.querySelector('#ysoru').textContent = 'Duyduğun heceye ilk dokunan takım çeker!';
    for (const t of ['mavi', 'kirmizi']) {
      const kutu = alan.querySelector(`#${t} .secenekler`);
      kutu.closest('.takim').classList.remove('bekle');
      kutu.innerHTML = a.karistir(sec).map(x => `<button class="kart harf" data-s="${x}">${x}</button>`).join('');
      kutu.querySelectorAll('.kart').forEach(k => k.onclick = () => cevap(t, k));
    }
    a.oku(hedef);
  }
  async function cevap(t, k) {
    if (bitti || kilitli[t] || !soru) return;
    if (k.dataset.s === soru) {
      soru = null; k.classList.add('dogru'); a.bip(true);
      konum += t === 'mavi' ? 1 : -1; yer();
      if (Math.abs(konum) >= HEDEF) {
        bitti = true; await bekle(900);
        const kazanan = konum > 0 ? 'Mavi' : 'Kırmızı';
        return a.bitir({ yildiz: 3, baslik: `${kazanan} takım kazandı!`, yazi: 'İki takım da çok iyi okudu.' });
      }
      await bekle(900); yeniSoru();
    } else {
      a.bip(false); k.classList.add('yanlis');
      kilitli[t] = true; k.closest('.takim').classList.add('bekle');
      setTimeout(() => { kilitli[t] = false; k.classList.remove('yanlis'); k.closest('.takim')?.classList.remove('bekle'); }, 1500);
    }
  }
  alan.querySelector('#dinle').onclick = () => soru && a.oku(soru);
  alan.querySelector('#basla').onclick = e => { e.currentTarget.parentElement.remove(); yeniSoru(); };
};
}
