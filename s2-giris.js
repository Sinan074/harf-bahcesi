// Harf Bahçesi — sınıf giriş sayfaları (#s2 …)
{
const HB = window.HB;
const { esc, S } = HB.ortak;
const yildizToplam = d => d.konular.reduce((t, k) => t + k.oyunlar.reduce((u, o) => u + HB.yildiz(d.on + '-' + k.id, o.id), 0), 0);
const oyunSayisi = d => d.konular.reduce((t, k) => t + k.oyunlar.length, 0);

function giris(n, dersler) {
  HB.sahne.className = 'ana';
  HB.sahne.innerHTML = `
    <section class="karsilama"><h1>${n}. Sınıf</h1><p>Bir ders seç. Her derste konular, oyunlar ve iki takımlı yarışlar var.</p></section>
    <section class="konu-grid">
      ${dersler.map(d => `
        <a class="konu-kart" href="#${d.on}" style="--r:${d.renk}">
          <span class="konu-simge">${esc(d.simge)}</span>
          <span class="konu-yazi"><b>${esc(d.ad)}</b><small>${esc(d.acik)} · ${d.konular.length} konu, ${oyunSayisi(d)} oyun</small></span>
          <span class="konu-yildiz">${yildizToplam(d)}/${oyunSayisi(d) * 3} ${S.yildiz}</span>
        </a>`).join('')}
    </section>`;
}

for (const n of [2, 3, 4, 5]) HB.yollar.push({ eslesir: h => h === '#s' + n, goster: () => giris(n, window['SINIF' + n] || []) });
}
