// Harf Bahçesi — Ses Stüdyosu ve kayıtlı sesler
// Çalma sırası: bu tarayıcıdaki kayıt → sitedeki dosya (ses/liste.json) → tarayıcının sesli okuması.
{
const V = window.VERI;
const kucuk = s => s.toLocaleLowerCase('tr-TR');
const anahtar = s => kucuk(String(s).replace(/-/g, '')).replace(/\s+/g, ' ').trim();
const SESLI = 'aeıioöuü';
const TUM = V.gruplar.flatMap(g => g.harfler);
const SAYI = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'];
const SAYILAR = [...SAYI, ...SAYI.slice(1, 10).map(s => 'on ' + s), 'yirmi'];

const kayitlar = new Map(); // anahtar → { blob, url }
const dosyalar = new Map(); // anahtar → sitedeki dosya yolu
for (const [k, v] of Object.entries(V.sesDosyalari || {})) dosyalar.set(anahtar(k), v);
window.SES_BUL = metin => { const k = anahtar(metin); return (kayitlar.get(k) || {}).url || dosyalar.get(k) || null; };

// ---------- IndexedDB ----------
let dbSoz = null;
const db = () => dbSoz || (dbSoz = new Promise((ok, no) => {
  const r = indexedDB.open('harfBahcesiSes', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kayit', { keyPath: 'k' });
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbSoz = null; }; ok(r.result); }; r.onerror = () => no(r.error);
}));
async function islem(mod, fn) {
  const d = await db();
  return new Promise((ok, no) => { const t = d.transaction('kayit', mod); const r = fn(t.objectStore('kayit')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); });
}
const dbKaydet = (k, blob) => islem('readwrite', s => s.put({ k, blob, t: Date.now() }));
const dbSil = k => islem('readwrite', s => s.delete(k));
const dbHepsi = () => islem('readonly', s => s.getAll());
function bellege(k, blob) { const e = kayitlar.get(k); if (e) URL.revokeObjectURL(e.url); kayitlar.set(k, { blob, url: URL.createObjectURL(blob) }); }
function bellektenSil(k) { const e = kayitlar.get(k); if (e) URL.revokeObjectURL(e.url); kayitlar.delete(k); }

const zamanAsimi = ms => new Promise(r => setTimeout(r, ms));
const hazir = Promise.race([zamanAsimi(3000), (async () => {
  try { for (const r of await dbHepsi()) bellege(r.k, r.blob); } catch (e) {}
  try {
    const r = await fetch('ses/liste.json', { cache: 'no-cache' });
    if (r.ok) for (const [k, v] of Object.entries(await r.json())) dosyalar.set(anahtar(k), v);
  } catch (e) {}
})()]);

// ---------- Kaydedilecekler ----------
function liste(id) {
  if (id === 'sayilar') return SAYILAR.map((s, n) => ({ tur: 'Sayı', metin: s, ipucu: String(n) }));
  const h = id, ogr = TUM.slice(0, TUM.indexOf(h) + 1);
  const sesli = ogr.filter(x => SESLI.includes(x)), sessiz = ogr.filter(x => !SESLI.includes(x));
  const hece = new Set();
  for (const c of sessiz) for (const v of sesli) for (const s of [c + v, v + c]) if (s.includes(h)) hece.add(s);
  const kel = V.kelimeler[h] || [], cum = V.cumleler[h] || [];
  kel.forEach(k => k.split('-').forEach(s => hece.add(kucuk(s))));
  cum.forEach(c => c.split(/[\s-]+/).forEach(s => { s = kucuk(s.replace(/[.,!?]/g, '')); if (s) hece.add(s); }));
  hece.delete(h);
  return [
    { tur: 'Harf sesi', metin: h, ipucu: `Harfin adını değil, sesini söyleyin${SESLI.includes(h) ? '' : ` (“${h}${h}${h}” gibi)`}.` },
    ...[...hece].map(x => ({ tur: 'Hece', metin: x })),
    ...kel.map(k => ({ tur: 'Kelime', metin: k.replace(/-/g, '') })),
    ...cum.map(c => ({ tur: 'Cümle', metin: c.replace(/-/g, '') })),
  ];
}
const durum = k => kayitlar.has(k) ? 'kayit' : dosyalar.has(k) ? 'site' : 'yok';
const ilerleme = id => { const l = liste(id); return [l.filter(x => durum(anahtar(x.metin)) !== 'yok').length, l.length]; };

// ---------- Zip (dış bağımlılık yok) ----------
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipYap(liste) {
  const enc = new TextEncoder(), parca = [], merkez = []; let ofs = 0;
  for (const d of liste) {
    const ad = enc.encode(d.ad), crc = crc32(d.veri), n = d.veri.length;
    const h = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 4], [4, 20], [6, 0x0800], [8, 0], [10, 0], [12, 0x21], [14, crc, 4], [18, n, 4], [22, n, 4], [26, ad.length], [28, 0]].forEach(([o, x, b]) => b === 4 ? h.setUint32(o, x, true) : h.setUint16(o, x, true));
    parca.push(h, ad, d.veri);
    const c = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 4], [4, 20], [6, 20], [8, 0x0800], [10, 0], [12, 0], [14, 0x21], [16, crc, 4], [20, n, 4], [24, n, 4], [28, ad.length], [30, 0], [32, 0], [34, 0], [36, 0], [38, 0, 4], [42, ofs, 4]].forEach(([o, x, b]) => b === 4 ? c.setUint32(o, x, true) : c.setUint16(o, x, true));
    merkez.push(c, ad);
    ofs += 30 + ad.length + n;
  }
  const boy = merkez.reduce((t, x) => t + x.byteLength, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, liste.length, true); e.setUint16(10, liste.length, true); e.setUint32(12, boy, true); e.setUint32(16, ofs, true);
  return new Blob([...parca, ...merkez, e], { type: 'application/zip' });
}
async function zipOku(buf) {
  const v = new DataView(buf), u = new Uint8Array(buf), dec = new TextDecoder();
  let e = u.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Bu bir zip dosyası değil.');
  const say = v.getUint16(e + 10, true); let p = v.getUint32(e + 16, true); const out = [];
  for (let i = 0; i < say; i++) {
    const yontem = v.getUint16(p + 10, true), boy = v.getUint32(p + 20, true), adB = v.getUint16(p + 28, true), ek = v.getUint16(p + 30, true), yorum = v.getUint16(p + 32, true), lofs = v.getUint32(p + 42, true);
    const ad = dec.decode(u.subarray(p + 46, p + 46 + adB)); p += 46 + adB + ek + yorum;
    const bas = lofs + 30 + v.getUint16(lofs + 26, true) + v.getUint16(lofs + 28, true);
    let veri = u.slice(bas, bas + boy);
    if (yontem === 8 && 'DecompressionStream' in window) veri = new Uint8Array(await new Response(new Blob([veri]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    else if (yontem !== 0) continue;
    out.push({ ad, veri });
  }
  return out;
}
const UZANTI = t => /webm/.test(t) ? 'webm' : /ogg/.test(t) ? 'ogg' : /mp4|aac|m4a/.test(t) ? 'm4a' : /mpeg|mp3/.test(t) ? 'mp3' : /wav/.test(t) ? 'wav' : 'webm';
const TIP = { webm: 'audio/webm', ogg: 'audio/ogg', m4a: 'audio/mp4', mp3: 'audio/mpeg', wav: 'audio/wav' };
const dosyaAdi = k => k.replace(/ç/g, 'c_').replace(/ğ/g, 'g_').replace(/ı/g, 'i_').replace(/ö/g, 'o_').replace(/ş/g, 's_').replace(/ü/g, 'u_').replace(/â/g, 'a').replace(/\s+/g, '-').replace(/[^a-z0-9_-]/g, '') || 'ses';

async function disaAktar() {
  const out = [], harita = {}, kullanilan = new Set();
  for (const [k, { blob }] of kayitlar) {
    let ad = dosyaAdi(k), n = 1; while (kullanilan.has(ad)) ad = dosyaAdi(k) + '-' + (++n);
    kullanilan.add(ad);
    const yol = `ses/${ad}.${UZANTI(blob.type)}`;
    harita[k] = yol;
    out.push({ ad: yol, veri: new Uint8Array(await blob.arrayBuffer()) });
  }
  // Sitede zaten olan dosyaları da listede tut
  for (const [k, yol] of dosyalar) if (!(k in harita)) harita[k] = yol;
  out.push({ ad: 'ses/liste.json', veri: new TextEncoder().encode(JSON.stringify(harita, null, 1)) });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(zipYap(out)); a.download = 'harf-bahcesi-sesler.zip';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return out.length - 1;
}
async function iceAktar(dosya) {
  const parca = await zipOku(await dosya.arrayBuffer());
  const lj = parca.find(p => /(^|\/)liste\.json$/.test(p.ad));
  if (!lj) throw new Error('Zip içinde ses/liste.json bulunamadı.');
  const harita = JSON.parse(new TextDecoder().decode(lj.veri));
  const yoldan = {}; for (const [k, y] of Object.entries(harita)) yoldan[y.replace(/^.*?ses\//, 'ses/')] = k;
  let say = 0;
  for (const p of parca) {
    const yol = p.ad.replace(/^.*?ses\//, 'ses/'), k = yoldan[yol];
    if (!k || /\.json$/.test(yol)) continue;
    const blob = new Blob([p.veri], { type: TIP[yol.split('.').pop()] || 'audio/webm' });
    await dbKaydet(anahtar(k), blob); bellege(anahtar(k), blob); say++;
  }
  return say;
}

// ---------- Kayıt ----------
let akis = null, kayitci = null, sayac = null;
async function mikrofon() {
  if (akis) return akis;
  akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  return akis;
}
function mikrofonuKapat() { if (akis) akis.getTracks().forEach(t => t.stop()); akis = null; }
function cal(url) { const a = new Audio(url); a.play().catch(() => {}); return a; }

// ---------- Ekran ----------
const sahne = () => window.HB.sahne;
const { S, esc, oku } = window.HB ? window.HB.ortak : {};
const IKON = {
  kayit: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>',
  dur: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  sil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const DURUM_YAZI = { kayit: 'Kaydedildi', site: 'Sitede var', yok: 'Kayıt yok' };

async function studyo(id) {
  await hazir;
  const el = sahne();
  if (!TUM.includes(id) && id !== 'sayilar') id = TUM[0];
  const satirlar = liste(id);
  let secili = Math.max(0, satirlar.findIndex(x => durum(anahtar(x.metin)) === 'yok'));
  el.className = 'studyo';
  const ciz = () => {
    const [v, t] = ilerleme(id);
    el.innerHTML = `
      <a class="geri-btn" href="#">${S.geri}<span>Ana sayfa</span></a>
      <section class="karsilama">
        <h1>Ses Stüdyosu</h1>
        <p>Harf, hece, kelime ve cümleleri kendi sesinizle kaydedin. Uygulama kayıt varsa onu çalar, yoksa tarayıcının sesli okumasını kullanır.</p>
      </section>
      <div class="studyo-bar">
        <div class="cipler">${[...TUM, 'sayilar'].map(x => { const [a, b] = ilerleme(x); return `<a class="cip ${x === id ? 'secili' : ''} ${a === b ? 'tam' : ''}" href="#studyo-${encodeURIComponent(x)}"><b>${x === 'sayilar' ? '0–20' : x.toLocaleUpperCase('tr-TR') + x}</b><small>${a}/${b}</small></a>`; }).join('')}</div>
        <div class="studyo-islem">
          <button class="btn" id="disa">Kayıtları indir (.zip)</button>
          <label class="btn ikincil" for="ice">Zip yükle</label><input type="file" id="ice" accept=".zip,application/zip" hidden>
          <span class="studyo-not" id="not" aria-live="polite">${kayitlar.size} kayıt bu tarayıcıda.</span>
        </div>
      </div>
      <div class="studyo-baslik"><h2>${id === 'sayilar' ? 'Sayılar (0–20)' : id.toLocaleUpperCase('tr-TR') + ' sesi'} · ${v}/${t} hazır</h2>
        <p>Kısayol: <kbd>Boşluk</kbd> seçili satırı kaydeder ve durdurur, kayıttan sonra sıradakine geçer. <kbd>Enter</kbd> dinletir. <kbd>↑</kbd><kbd>↓</kbd> satır seçer.</p></div>
      <ol class="kayit-liste">${satirlar.map((x, i) => { const k = anahtar(x.metin), d = durum(k); return `
        <li class="kayit-satir ${i === secili ? 'secili' : ''}" data-i="${i}">
          <span class="tur">${esc(x.tur)}</span>
          <span class="k-metin"><b>${esc(x.metin)}</b>${x.ipucu ? `<small>${esc(x.ipucu)}</small>` : ''}</span>
          <span class="durum ${d}">${DURUM_YAZI[d]}</span>
          <button class="ikon-btn cal" aria-label="Dinle: ${esc(x.metin)}">${IKON.cal}</button>
          <button class="ikon-btn kaydet" aria-label="Kaydet: ${esc(x.metin)}">${IKON.kayit}</button>
          <button class="ikon-btn sil" aria-label="Kaydı sil: ${esc(x.metin)}" ${d === 'kayit' ? '' : 'disabled'}>${IKON.sil}</button>
        </li>`; }).join('')}</ol>
      <section class="studyo-yardim">
        <h2>Kayıtları herkesin duyması için</h2>
        <p>Kayıtlar yalnızca bu tarayıcıda saklanır. Öğrencilerin de duyması için <b>Kayıtları indir</b> düğmesiyle zip dosyasını alın, sonra zip'in içindeki <code>ses</code> klasörünü GitHub'daki repoya yükleyin (ya da dosyayı Claude'a gönderin). Başka bir bilgisayarda kayda devam etmek için aynı zip'i <b>Zip yükle</b> ile açabilirsiniz.</p>
        <p class="lisans">“Sitede var” yazan sesler Piper ses motoru ve DFKI Türkçe ses modeliyle üretildi (CC BY-NC-SA 4.0, yalnızca ticari olmayan kullanım). Harf sesleri, heceler ve iki harfli kelimeler yapay seste belirsiz çıktığı için yok; onları sizin kaydetmeniz gerekiyor. Sizin kaydınız her zaman yapay sesin önüne geçer.</p>
      </section>`;
    el.querySelectorAll('.kayit-satir').forEach(li => {
      const i = +li.dataset.i;
      li.onclick = e => { if (!e.target.closest('button')) sec(i); };
      li.querySelector('.cal').onclick = () => { sec(i); dinlet(i); };
      li.querySelector('.kaydet').onclick = () => { sec(i); kayitAc(i); };
      li.querySelector('.sil').onclick = async () => { const k = anahtar(satirlar[i].metin); await dbSil(k); bellektenSil(k); ciz(); };
    });
    el.querySelector('#disa').onclick = async () => {
      const n = el.querySelector('#not');
      if (!kayitlar.size) { n.textContent = 'Henüz indirilecek kayıt yok.'; return; }
      const say = await disaAktar(); n.textContent = `${say} kayıt zip olarak indirildi.`;
    };
    el.querySelector('#ice').onchange = async e => {
      const f = e.target.files[0], n = el.querySelector('#not'); if (!f) return;
      try { const say = await iceAktar(f); ciz(); el.querySelector('#not').textContent = `${say} kayıt yüklendi.`; }
      catch (err) { n.textContent = 'Yüklenemedi: ' + err.message; }
    };
  };
  const satirEl = i => el.querySelector(`.kayit-satir[data-i="${i}"]`);
  function sec(i) {
    secili = Math.max(0, Math.min(satirlar.length - 1, i));
    el.querySelectorAll('.kayit-satir.secili').forEach(x => x.classList.remove('secili'));
    const s = satirEl(secili); if (s) { s.classList.add('secili'); s.scrollIntoView({ block: 'nearest' }); }
  }
  function dinlet(i) { const u = window.SES_BUL(satirlar[i].metin); u ? cal(u) : oku(satirlar[i].metin); }
  async function kayitAc(i) {
    if (kayitci) return kayitDur();
    const s = satirEl(i), n = el.querySelector('#not');
    try { await mikrofon(); }
    catch (e) { n.textContent = 'Mikrofona izin verilmedi. Tarayıcının adres çubuğundan mikrofon iznini açın.'; return; }
    const parca = [], mr = new MediaRecorder(akis);
    mr.ondataavailable = e => { if (e.data.size) parca.push(e.data); };
    mr.onstop = async () => {
      s.classList.remove('kayitta'); s.querySelector('.kaydet').innerHTML = IKON.kayit;
      const blob = new Blob(parca, { type: mr.mimeType || 'audio/webm' });
      if (blob.size < 200) { n.textContent = 'Ses alınamadı, yeniden deneyin.'; return; }
      const k = anahtar(satirlar[i].metin);
      await dbKaydet(k, blob); bellege(k, blob);
      cal(kayitlar.get(k).url);
      const yeni = satirlar.findIndex((x, j) => j > i && durum(anahtar(x.metin)) === 'yok');
      secili = yeni >= 0 ? yeni : i;
      ciz(); sec(secili);
    };
    mr.start(); kayitci = mr;
    s.classList.add('kayitta'); s.querySelector('.kaydet').innerHTML = IKON.dur;
    n.textContent = `Kaydediliyor: “${satirlar[i].metin}”. Bitince durdurun (en fazla 6 saniye).`;
    sayac = setTimeout(kayitDur, 6000);
  }
  function kayitDur() { clearTimeout(sayac); if (kayitci && kayitci.state !== 'inactive') kayitci.stop(); kayitci = null; }
  const tus = e => {
    if (e.target.closest('input,textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); kayitAc(secili); }
    else if (e.key === 'Enter' && !e.target.closest('a,button')) { e.preventDefault(); dinlet(secili); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sec(secili + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sec(secili - 1); }
  };
  window.addEventListener('keydown', tus);
  window.HB.ayril = () => { kayitDur(); mikrofonuKapat(); window.removeEventListener('keydown', tus); };
  ciz();
}

if (window.HB) window.HB.yollar.push({
  eslesir: h => /^#studyo(-|$)/.test(h),
  goster: h => { studyo((/^#studyo-(.+)$/.exec(h) || [])[1]); },
});
window.SES = { liste, anahtar, zipYap, zipOku, hazir };
}
