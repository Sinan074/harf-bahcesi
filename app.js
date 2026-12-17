// Harf Bahçesi — çekirdek: yönlendirme, ses, ilerleme, ana ekran, ses ekranı, oyun çerçevesi
{
const V = window.VERI;
const sahne = document.getElementById('sahne');
const B = s => s.toLocaleUpperCase('tr-TR');
const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sec = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- İçerik havuzları ----------
const tumHarfler = V.gruplar.flatMap(g => g.harfler);
const acikHarfler = V.gruplar.filter(g => !g.kilitli).flatMap(g => g.harfler);
const ogrenilen = h => tumHarfler.slice(0, tumHarfler.indexOf(h) + 1);
const sesli = h => V.sesliler.includes(h);

function heceler(h) {
  const ogr = ogrenilen(h), V_ = ogr.filter(sesli), C = ogr.filter(x => !sesli(x));
  const hepsi = [];
  for (const c of C) for (const v of V_) hepsi.push(c + v, v + c);
  return { hepsi, yeni: hepsi.filter(s => s.includes(h)) };
}
function kelimeler(h) {
  const ogr = ogrenilen(h);
  const hepsi = ogr.flatMap(x => V.kelimeler[x] || []);
  const cumle = ogr.flatMap(x => V.cumleler[x] || []);
  return { hepsi, yeni: V.kelimeler[h] || [], cumle, yeniCumle: V.cumleler[h] || [] };
}
// Yeni içerikten ağırlıklı, gerekirse tekrardan tamamlanan liste
function havuzdan(yeni, hepsi, n) {
  const y = karistir(yeni), eski = karistir(hepsi.filter(x => !yeni.includes(x)));
  const out = [...y.slice(0, Math.ceil(n * 0.7)), ...eski].slice(0, n);
  while (out.length < n && hepsi.length) out.push(sec(hepsi));
  return karistir(out);
}
function oyunAcikMi(h, o) {
  if (o.gerek === 'hece') return heceler(h).hepsi.length > 0;
  if (o.gerek === 'kelime') return kelimeler(h).hepsi.length > 0;
  if (o.gerek === 'kelime3') return kelimeler(h).hepsi.length >= 3;
  if (o.gerek === 'cokHece') return kelimeler(h).hepsi.some(k => k.includes('-'));
  return true;
}

// ---------- Ses ----------
let sesler = [];
const sesleriYukle = () => { try { sesler = speechSynthesis.getVoices(); } catch (e) {} };
if ('speechSynthesis' in window) { sesleriYukle(); speechSynthesis.onvoiceschanged = sesleriYukle; }
let calan = null;
function oku(metin, hiz, dil) {
  const temiz = String(metin).replace(/-/g, '');
  const url = !dil && window.SES_BUL && window.SES_BUL(temiz);
  try { if (calan) calan.pause(); speechSynthesis.cancel(); } catch (e) {}
  if (url) { calan = new Audio(url); calan.play().catch(() => tts(temiz, hiz)); return; }
  tts(temiz, hiz, dil);
}
function tts(metin, hiz = 0.8, dil = 'tr-TR') {
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(metin);
    u.lang = dil; u.rate = hiz;
    const on = dil.slice(0, 2);
    const v = sesler.find(v => v.lang.toLowerCase().startsWith(on) && /google|natural|enhanced/i.test(v.name)) || sesler.find(v => v.lang.toLowerCase().startsWith(on));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}
let actx;
function bip(dogru) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    const notalar = dogru ? [660, 880] : [220, 180];
    notalar.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = dogru ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.11);
      g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.11 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.18);
      o.connect(g).connect(actx.destination); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.2);
    });
  } catch (e) {}
}

// ---------- İlerleme ----------
const ANAHTAR = 'harfBahcesi.v1';
let ilerleme = {};
try { ilerleme = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) {}
const yildiz = (h, o) => (ilerleme[h] && ilerleme[h][o]) || 0;
function yildizKaydet(h, o, n) {
  ilerleme[h] = ilerleme[h] || {};
  ilerleme[h][o] = Math.max(n, yildiz(h, o));
  try { localStorage.setItem(ANAHTAR, JSON.stringify(ilerleme)); } catch (e) {}
}
const harfYildiz = h => V.oyunlar.filter(o => oyunAcikMi(h, o)).reduce((t, o) => t + yildiz(h, o.id), 0);
const harfMaks = h => V.oyunlar.filter(o => oyunAcikMi(h, o)).length * 3;

// ---------- Simgeler ----------
const S = {
  hoparlor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  geri: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  yildiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="currentColor"/></svg>',
  kilit: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  tamam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const yildizlar = (n, maks = 3) => `<span class="yildizlar" aria-label="${n} yıldız">${Array.from({ length: maks }, (_, i) => `<i class="${i < n ? 'dolu' : ''}">${S.yildiz}</i>`).join('')}</span>`;

// ---------- Ana ekran ----------
function anaEkran() {
  sahne.className = 'ana';
  sahne.innerHTML = `
    <section class="karsilama">
      <h1>Hangi sesi çalışalım?</h1>
      <p>Bir harfe dokun. Her seste 12'ye kadar etkinlik ve oyun var.</p>
    </section>
    <section class="gruplar">
      ${V.gruplar.map(g => `
        <div class="grup ${g.kilitli ? 'kilitli' : ''}">
          <h2>${g.ad} Sesler ${g.kilitli ? `<span class="yakinda">${S.kilit} yakında</span>` : ''}</h2>
          <div class="harf-sira">
            ${g.harfler.map((h, i) => g.kilitli
              ? `<span class="harf-kart" aria-disabled="true"><b>${B(h)}</b><b>${h}</b></span>`
              : `<a class="harf-kart r${i % 6}" href="#ses-${h}"><b>${B(h)}</b><b>${h}</b>
                   <small>${harfYildiz(h)}/${harfMaks(h)} ${S.yildiz}</small></a>`).join('')}
          </div>
        </div>`).join('')}
    </section>
    <section class="studyo-giris">
      <p><b>Öğretmenler için Ses Stüdyosu:</b> harf, hece ve kelimeleri kendi sesinizle kaydedin; uygulama tarayıcının sesi yerine sizin sesinizi çalar.</p>
      <a class="btn" href="#studyo">Ses Stüdyosu'nu aç</a>
    </section>`;
}

// ---------- Ses ekranı (Ses Yolu) ----------
function sesEkrani(h) {
  sahne.className = 'ses';
  const oyunlar = V.oyunlar.filter(o => oyunAcikMi(h, o));
  const kapali = V.oyunlar.filter(o => !oyunAcikMi(h, o));
  const siradaki = oyunlar.find(o => !yildiz(h, o.id));
  sahne.innerHTML = `
    <a class="geri-btn" href="#">${S.geri}<span>Sesler</span></a>
    <div class="ses-duzen">
      <section class="buyuk-harf">
        <div class="harf-blok"><b>${B(h)}</b><b>${h}</b></div>
        <button class="dinle-btn" id="harfDinle">${S.hoparlor}<span>${B(h)} sesini dinle</span></button>
        <p class="ozet">${harfYildiz(h)} / ${harfMaks(h)} yıldız</p>
      </section>
      <section class="ses-yolu">
        <h1>${B(h)} sesi · Ses Yolu</h1>
        <ol>
          ${oyunlar.map((o, i) => `
            <li><a class="yol-adim ${o === siradaki ? 'siradaki' : ''} ${yildiz(h, o.id) ? 'bitti' : ''}" href="#ses-${h}-${o.id}" style="--r:${o.renk}">
              <span class="no">${yildiz(h, o.id) ? S.tamam : i + 1}</span>
              <span class="yazi"><b>${o.ad}</b><small>${o.acik}</small></span>
              ${yildizlar(yildiz(h, o.id))}
            </a></li>`).join('')}
        </ol>
        ${kapali.length ? `<p class="not">${kapali.map(o => o.ad).join(', ')}: sonraki seslerde açılır.</p>` : ''}
      </section>
    </div>`;
  document.getElementById('harfDinle').onclick = () => oku(h);
}

// ---------- Oyun çerçevesi (bütün bölümler kullanır) ----------
window.OYUN = window.OYUN || {};
let aktifTemizle = null;
const ortak = { B, oku, bip, karistir, sec, esc, S };

// o: { ad, renk, geri:[href, yazı], sonraki:{href, ad, son}, kaydet(n), tekrar(), calistir(alan, api) }
function oyunCerceve(o) {
  sahne.className = 'oyun';
  sahne.style.setProperty('--r', o.renk);
  sahne.innerHTML = `
    <div class="oyun-ust">
      <a class="geri-btn" href="${o.geri[0]}">${S.geri}<span>${esc(o.geri[1])}</span></a>
      <h1>${esc(o.ad)}</h1>
      <div class="turlar" id="turlar"></div>
    </div>
    <div class="oyun-alan" id="oyunAlan"></div>`;
  const alan = document.getElementById('oyunAlan');
  const turlarEl = document.getElementById('turlar');
  let hata = 0;
  const api = Object.assign({}, ortak, {
    turlar(n) { turlarEl.innerHTML = Array.from({ length: n }, () => '<i></i>').join(''); },
    tur(i) { [...turlarEl.children].forEach((el, k) => el.className = k < i ? 'gecti' : k === i ? 'simdi' : ''); },
    hata() { hata++; },
    bitir(ozel) {
      const n = ozel && ozel.yildiz != null ? ozel.yildiz : hata <= 1 ? 3 : hata <= 3 ? 2 : 1;
      o.kaydet(n);
      const s = o.sonraki;
      [...turlarEl.children].forEach(el => el.className = 'gecti');
      alan.innerHTML = `
        <div class="bitis">
          <h2>${esc(ozel && ozel.baslik || 'Harika!')}</h2>
          ${yildizlar(n)}
          <p>${esc(ozel && ozel.yazi || (hata ? `${hata} kez yeniden denedin.` : 'Hiç yanlış yapmadın.'))}</p>
          <div class="bitis-btn">
            <button class="btn ikincil" id="tekrar">Tekrar oyna</button>
            <a class="btn" href="${s.href}">${s.son ? esc(s.ad) : 'Sıradaki: ' + esc(s.ad)}</a>
          </div>
        </div>`;
      bip(true);
      document.getElementById('tekrar').onclick = o.tekrar;
    },
  });
  aktifTemizle = o.calistir(alan, api) || null;
}

function oyunEkrani(h, id) {
  const o = V.oyunlar.find(x => x.id === id);
  if (!o || !oyunAcikMi(h, o) || !window.OYUN[id]) return sesEkrani(h);
  const liste = V.oyunlar.filter(x => oyunAcikMi(h, x));
  const s = liste[liste.indexOf(o) + 1];
  oyunCerceve({
    ad: o.ad, renk: o.renk,
    geri: [`#ses-${h}`, `${B(h)} sesi`],
    sonraki: s ? { href: `#ses-${h}-${s.id}`, ad: s.ad } : { href: `#ses-${h}`, ad: 'Ses Yolu', son: true },
    kaydet: n => yildizKaydet(h, id, n),
    tekrar: () => oyunEkrani(h, id),
    calistir: (alan, api) => window.OYUN[id](alan, Object.assign(api, { h, ogrenilen, heceler, kelimeler, havuzdan, acikHarfler, tumHarfler, sesli })),
  });
}

// Diğer bölümler buraya yol ekler: { eslesir(hash) -> bool, goster(hash) }
window.HB = { oyunCerceve, ortak, yildiz, yildizKaydet, yildizlar, sahne, yollar: [] };

// ---------- Sınıflar ve sekmeler ----------
const SINIFLAR = {
  1: [['#', 'okuma', 'Okuma Yazma'], ['#tr', 'tr', 'Türkçe'], ['#mat', 'mat', 'Matematik'], ['#kitap', 'kitap', 'Kitaplar']],
  2: [['#s2-tr', 's2-tr', 'Türkçe'], ['#s2-mat', 's2-mat', 'Matematik'], ['#s2-hb', 's2-hb', 'Hayat Bilgisi'], ['#s2-en', 's2-en', 'İngilizce']],
  3: [['#s3-tr', 's3-tr', 'Türkçe'], ['#s3-mat', 's3-mat', 'Matematik'], ['#s3-hb', 's3-hb', 'Hayat Bilgisi'], ['#s3-fen', 's3-fen', 'Fen'], ['#s3-en', 's3-en', 'İngilizce']],
};
function ustCiz(sinif, bolum) {
  const sec = document.getElementById('sinifSec');
  sec.value = String(sinif);
  document.getElementById('logo').href = sinif === 1 ? '#' : '#s' + sinif;
  document.getElementById('sekmeler').innerHTML = SINIFLAR[sinif].map(([h, b, ad]) => `<a href="${h}" data-b="${b}" class="${b === bolum ? 'aktif' : ''}">${ad}</a>`).join('');
}
document.getElementById('sinifSec').onchange = e => {
  const n = +e.target.value;
  try { localStorage.setItem('harfBahcesi.sinif', String(n)); } catch (er) {}
  location.hash = n === 1 ? '#' : '#s' + n;
  if (n === 1 && !location.hash) yonlendir();
};

// ---------- Yönlendirme ----------
function yonlendir() {
  if (window.HB.ayril) { try { window.HB.ayril(); } catch (e) {} window.HB.ayril = null; }
  if (typeof aktifTemizle === 'function') { try { aktifTemizle(); } catch (e) {} }
  aktifTemizle = null;
  try { speechSynthesis.cancel(); } catch (e) {}
  sahne.removeAttribute('style');
  const hash = decodeURIComponent(location.hash);
  const sm = /^#s(\d)(-|$)/.exec(hash), sinif = sm && SINIFLAR[+sm[1]] ? +sm[1] : 1;
  const bolum = sinif === 1 ? (/^#(mat|tr|kitap)(-|$)/.exec(hash) || [])[1] || (/^#studyo/.test(hash) ? '' : 'okuma')
                            : (/^#(s\d-[a-z]+)(-|$)/.exec(hash) || [])[1] || '';
  ustCiz(sinif, bolum);
  try { localStorage.setItem('harfBahcesi.sinif', String(sinif)); } catch (e) {}
  const yol = window.HB.yollar.find(y => y.eslesir(hash));
  const m = /^#ses-([a-zçğıöşü])(?:-([a-z]+))?$/.exec(hash);
  if (yol) yol.goster(hash);
  else if (m && acikHarfler.includes(m[1])) { m[2] ? oyunEkrani(m[1], m[2]) : sesEkrani(m[1]); }
  else anaEkran();
  sahne.scrollTop = 0; window.scrollTo(0, 0);
}
window.addEventListener('hashchange', yonlendir);

// Tam ekran (akıllı tahta için)
document.getElementById('tamEkran').onclick = () => {
  const el = document.documentElement;
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen || el.webkitRequestFullscreen).call(el).catch?.(() => {});
  } catch (e) {}
};

window.claude?.hot?.snapshot?.(() => ({ h: location.hash }));
const basla0 = () => { if (document.fonts && document.fonts.load) document.fonts.load('700 40px Andika').finally(yonlendir); else yonlendir(); };
// oyunlar.js bu dosyadan sonra yüklenir; başlatmayı bir tık geciktir
const basla = () => {
  let son = '1'; try { son = localStorage.getItem('harfBahcesi.sinif') || '1'; } catch (e) {}
  if (!location.hash && son !== '1' && SINIFLAR[+son]) { location.replace('#s' + son); }
  basla0();
};
window.addEventListener('DOMContentLoaded', () => window.claude?.hot?.ready ? window.claude.hot.ready(basla) : basla());
}
