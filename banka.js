// Harf Bahçesi — ortak ders kurucuları (3. sınıf ve sonrası)
//  bankaKonular(UNITE): soru bankası olan dersler (Hayat Bilgisi, Fen, Sosyal…)
//    UNITE = { id: { ad, renk, simge, acik, sorular: [[soru, doğru, [yanlışlar], görsel?]], dy: [[cümle, doğru mu]],
//                    siniflar: [{ id, ad, acik, soru, secenekler, liste: [[öğe, doğru seçenek]] }], ek: [oyun] } }
//  enKonular(KELIME): İngilizce kelime dersleri
//    KELIME = { id: { ad, renk, simge, acik, l: [[ingilizce, türkçe, renk?]], sayi?, renkMi? } }
{
const { coktan, yaris } = window.MOTOR;
const { karistir, esc } = window.HB.ortak;
const uz = s => Math.max(String(s[1]).length, ...s[2].map(x => String(x).length));

function bankaKonular(UNITE) {
  return Object.entries(UNITE).map(([id, u]) => {
    const oy = [];
    if (u.sorular) oy.push({ id: 'sorular', ad: 'Sorular', acik: 'Soruları oku ve doğru cevabı seç.', calis: (al, a) => {
      const l = karistir(u.sorular);
      coktan(al, a, Math.min(8, l.length), i => { const s = l[i]; return { soru: esc(s[0]), oku: s[0], gorsel: s[3] || '', dogru: s[1], secenekler: [s[1], ...s[2]], boyut: uz(s) > 12 ? 'uzun' : 'orta' }; });
    } });
    if (u.dy) oy.push({ id: 'dy', ad: 'Doğru mu, Yanlış mı?', acik: 'Cümle doğru mu?', calis: (al, a) => {
      const l = karistir(u.dy);
      coktan(al, a, l.length, i => ({ soru: 'Bu cümle doğru mu, yanlış mı?', gorsel: `<div class="metin">${esc(l[i][0])}</div>`, oku: l[i][0], dogru: l[i][1] ? 'Doğru' : 'Yanlış', secenekler: ['Doğru', 'Yanlış'], boyut: 'orta' }));
    } });
    for (const g of u.siniflar || []) oy.push({ id: g.id, ad: g.ad, acik: g.acik, calis: (al, a) => {
      const l = karistir(g.liste);
      coktan(al, a, Math.min(10, l.length), i => ({ soru: `<b>${esc(l[i][0])}</b> ${g.soru}`, oku: l[i][0], dogru: l[i][1], secenekler: g.secenekler, boyut: Math.max(...g.secenekler.map(x => x.length)) > 14 ? 'uzun' : 'orta' }));
    } });
    for (const g of u.ek || []) oy.push(g);
    if (u.sorular) oy.push({ id: 'yaris', ad: 'Bilgi Yarışması', acik: 'İki takım yarışır.', calis: (al, a) => {
      const l = karistir([...u.sorular].sort((x, y) => uz(x) - uz(y)).slice(0, 6)); let i = 0;
      yaris(al, a, () => { const s = l[i++ % l.length]; return { soru: s[0], dogru: s[1], secenekler: [s[1], ...s[2]], oku: s[0], boyut: uz(s) > 14 ? 'uzun' : 'orta' }; });
    } });
    return { id, ad: u.ad, renk: u.renk, simge: u.simge, acik: u.acik, oyunlar: oy };
  });
}

const EN = 'en-US';
const kutuRenk = r => `<span class="renk-kutu" style="background:${r}"></span>`;
function enKonular(KELIME) {
  return Object.entries(KELIME).map(([id, k]) => {
    const l = k.l;
    const yanlis = (d, i) => karistir(l.filter(x => x[i] !== d).map(x => x[i])).slice(0, 2);
    const oyunlar = [
      { id: 'dinle', ad: 'Listen and Choose', acik: 'Dinle, doğru cevabı seç.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => {
        const x = s[i];
        if (k.renkMi) return { soru: 'Dinle ve doğru rengi seç.', oku: x[0], dil: EN, hiz: 0.8, dogru: x[0], secenekler: [x[0], ...yanlis(x[0], 0)], etiket: v => kutuRenk(l.find(y => y[0] === v)[2]) };
        return { soru: 'Dinle. Türkçesi hangisi?', oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: x[1].length > 12 ? 'uzun' : 'orta' };
      }); } },
      { id: 'turkce', ad: 'Türkçesi Ne?', acik: 'İngilizce kelimenin anlamını bul.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => { const x = s[i]; return { soru: `<b lang="en">${esc(x[0])}</b> ne demek?`, oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: x[1].length > 12 ? 'uzun' : 'orta' }; }); } },
      { id: 'ingilizce', ad: 'İngilizcesi Ne?', acik: 'Türkçe kelimenin İngilizcesini bul.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => { const x = s[i]; return { soru: `<b>${esc(x[1])}</b> İngilizcede nasıl söylenir?`, dogru: x[0], secenekler: [x[0], ...yanlis(x[0], 0)], boyut: x[0].length > 12 ? 'uzun' : 'orta' }; }); } },
      { id: 'yaris', ad: 'Word Race', acik: 'Duyduğun kelimenin Türkçesini ilk bulan takım çeker.', calis: (al, a) => { const s = karistir(l.filter(x => x[1].length <= 14)); let i = 0; yaris(al, a, () => { const x = s[i++ % s.length]; return { soru: 'Listen! Türkçesi ne?', oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: 'orta' }; }); } },
    ];
    if (k.cumle) oyunlar.splice(3, 0, { id: 'cumle', ad: 'Sentences', acik: 'İngilizce cümlenin anlamını bul.', calis: (al, a) => { const s = karistir(k.cumle); coktan(al, a, Math.min(6, s.length), i => { const [e, t, y] = s[i]; return { soru: `<b lang="en">${esc(e)}</b>`, oku: e, dil: EN, hiz: 0.8, dogru: t, secenekler: [t, ...y], boyut: 'uzun' }; }); } });
    return { id, ad: k.ad, renk: k.renk, simge: k.simge, acik: k.acik, oyunlar };
  });
}

// Bir sınıfın dersini kaydet: bölüm ekranları + sınıf giriş kartı
function dersKaydet(n, d) {
  window.MOTOR.bolum({ on: d.on, baslik: `${n}. Sınıf ${d.ad}`, yazi: d.yazi, konular: d.konular });
  (window['SINIF' + n] = window['SINIF' + n] || []).push(d);
}
Object.assign(window.MOTOR, { bankaKonular, enKonular, dersKaydet });
}
