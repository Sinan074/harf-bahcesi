// Harf Bahçesi — Masal ve hikâye kitapları
// Her kitap: sayfalar (metin + sahne + kişiler) ve sonda anlama soruları.
// Kişi ve sahne çizimleri aşağıdaki KISI / SAHNE listelerinde.
{
const HB = window.HB;
const { oku, bip, karistir, esc, S } = HB.ortak;
const { coktan } = window.MOTOR;
const sahneEl = HB.sahne;

// ---------- Kişiler (100x100 kutuda, sağa bakar, ayaklar y≈96) ----------
const golge = '<ellipse cx="50" cy="96" rx="28" ry="4" fill="#000" opacity=".15"/>';
const KISI = {
  tavsan: { b: 1, svg: `${golge}<ellipse cx="44" cy="72" rx="25" ry="20" fill="#d6d0ca"/><circle cx="21" cy="68" r="7" fill="#fff"/>
    <ellipse cx="59" cy="22" rx="5.5" ry="17" fill="#e7e2dd" transform="rotate(-10 59 22)"/><ellipse cx="72" cy="22" rx="5.5" ry="17" fill="#e7e2dd" transform="rotate(12 72 22)"/>
    <ellipse cx="72" cy="22" rx="2.5" ry="12" fill="#f9a8d4" transform="rotate(12 72 22)"/><circle cx="66" cy="50" r="15" fill="#e7e2dd"/>
    <circle cx="71" cy="46" r="2.8" fill="#1d2b4f"/><circle cx="80" cy="53" r="2.4" fill="#f472b6"/><ellipse cx="58" cy="91" rx="10" ry="4.5" fill="#c9c2bb"/><ellipse cx="34" cy="91" rx="10" ry="4.5" fill="#c9c2bb"/>` },
  kaplumbaga: { b: .85, svg: `${golge}<rect x="24" y="82" width="11" height="13" rx="5" fill="#8fc65f"/><rect x="64" y="82" width="11" height="13" rx="5" fill="#8fc65f"/>
    <ellipse cx="90" cy="74" rx="11" ry="9" fill="#8fc65f"/><circle cx="94" cy="71" r="2" fill="#1d2b4f"/>
    <path d="M14 84 Q18 42 50 42 Q82 42 86 84Z" fill="#3f9b4b"/><path d="M34 58 L50 50 L66 58 L64 76 L36 76Z" fill="#4fb35c" stroke="#2c7a37" stroke-width="3"/>
    <rect x="10" y="80" width="80" height="8" rx="4" fill="#2c7a37"/>` },
  aslan: { b: 1.3, svg: `${golge}<path d="M18 68 Q4 60 8 46" stroke="#d99a2b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="8" cy="44" r="6" fill="#a0521a"/>
    <rect x="24" y="78" width="10" height="17" rx="4" fill="#d99a2b"/><rect x="52" y="78" width="10" height="17" rx="4" fill="#d99a2b"/>
    <ellipse cx="42" cy="70" rx="28" ry="17" fill="#e9b44c"/><circle cx="70" cy="46" r="24" fill="#b5651d"/><circle cx="73" cy="48" r="15" fill="#f2c45a"/>
    <circle cx="78" cy="44" r="2.6" fill="#1d2b4f"/><path d="M84 52 l5 -1 -2 4z" fill="#5b3412"/><path d="M80 58 q5 3 9 -1" stroke="#5b3412" stroke-width="2" fill="none"/>` },
  fare: { b: .6, svg: `${golge}<path d="M28 82 Q6 82 10 64" stroke="#f9a8d4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="48" cy="78" rx="22" ry="15" fill="#9ca3af"/><circle cx="70" cy="68" r="12" fill="#aab0ba"/>
    <circle cx="62" cy="54" r="9" fill="#aab0ba"/><circle cx="62" cy="54" r="5" fill="#f9a8d4"/><circle cx="74" cy="65" r="2.4" fill="#1d2b4f"/><circle cx="82" cy="70" r="2.6" fill="#f472b6"/>
    <ellipse cx="40" cy="93" rx="7" ry="3" fill="#f9a8d4"/><ellipse cx="60" cy="93" rx="7" ry="3" fill="#f9a8d4"/>` },
  karga: { b: .8, yukari: 70, svg: `<path d="M0 82 L100 82" stroke="#7c4a1e" stroke-width="6" stroke-linecap="round"/><path d="M70 82 l14 -12" stroke="#7c4a1e" stroke-width="4"/><ellipse cx="86" cy="68" rx="8" ry="4" fill="#22a447"/>
    <path d="M44 70 L42 82 M54 70 L56 82" stroke="#f59e0b" stroke-width="3"/><path d="M28 56 L8 48 L10 64Z" fill="#111827"/>
    <ellipse cx="48" cy="58" rx="23" ry="15" fill="#1f2937"/><circle cx="68" cy="42" r="12" fill="#1f2937"/>
    <path d="M78 40 L94 45 L78 50Z" fill="#f59e0b"/><circle cx="71" cy="39" r="2.6" fill="#fff"/><path d="M30 54 Q46 42 62 58 Q44 68 30 54Z" fill="#374151"/>` },
  kargaPeynir: { b: .8, yukari: 70, svg: '' },
  tilki: { b: 1, svg: `${golge}<path d="M24 66 Q0 58 6 84 Q18 88 28 74Z" fill="#ea7a2b"/><circle cx="7" cy="82" r="6" fill="#fff"/>
    <rect x="28" y="76" width="8" height="19" rx="3" fill="#7c2d12"/><rect x="54" y="76" width="8" height="19" rx="3" fill="#7c2d12"/>
    <ellipse cx="44" cy="68" rx="25" ry="14" fill="#ea7a2b"/><path d="M56 50 L90 60 L62 74Z" fill="#ea7a2b"/><path d="M70 64 L90 60 L66 72Z" fill="#fff"/>
    <path d="M58 52 L60 32 L70 48Z" fill="#c2410c"/><path d="M66 52 L74 34 L78 52Z" fill="#c2410c"/><circle cx="72" cy="56" r="2.6" fill="#1d2b4f"/><circle cx="90" cy="60" r="2.8" fill="#1d2b4f"/>` },
  leylek: { b: 1.2, svg: `${golge}<path d="M44 68 L42 96 M54 68 L56 96" stroke="#ef4444" stroke-width="3"/>
    <ellipse cx="46" cy="58" rx="20" ry="12" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/><path d="M26 56 Q38 48 52 60 L34 68Z" fill="#111827"/>
    <path d="M60 54 Q68 38 64 26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="64" cy="24" r="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
    <path d="M70 22 L97 28 L70 28Z" fill="#ef4444"/><circle cx="66" cy="21" r="2" fill="#1d2b4f"/>` },
  agustos: { b: .7, svg: `${golge}<path d="M36 80 l-8 14 M50 82 l0 13 M64 80 l8 14" stroke="#3f6212" stroke-width="3"/>
    <ellipse cx="50" cy="74" rx="24" ry="12" fill="#65a30d"/><ellipse cx="42" cy="64" rx="27" ry="10" fill="#bae6fd" opacity=".85" transform="rotate(-12 42 64)"/>
    <circle cx="76" cy="68" r="11" fill="#4d7c0f"/><circle cx="80" cy="64" r="3.5" fill="#dc2626"/>
    <circle cx="82" cy="30" r="5" fill="#1d2b4f"/><path d="M86 30 V10 l10 5" stroke="#1d2b4f" stroke-width="3" fill="none"/>` },
  karinca: { b: .45, svg: `${golge}<path d="M38 78 l-10 16 M50 80 l0 15 M62 78 l10 16" stroke="#3b2414" stroke-width="3.5"/>
    <circle cx="24" cy="74" r="13" fill="#5b3412"/><circle cx="48" cy="76" r="10" fill="#6b3f1a"/><circle cx="70" cy="68" r="11" fill="#5b3412"/>
    <path d="M74 58 Q78 42 90 40 M68 58 Q66 42 74 36" stroke="#3b2414" stroke-width="3" fill="none"/><circle cx="75" cy="66" r="2.6" fill="#fff"/>` },
  ordek: { b: .9, svg: `${golge}<path d="M60 86 l-4 10 M42 86 l-4 10" stroke="#f97316" stroke-width="3"/><ellipse cx="46" cy="72" rx="28" ry="17" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M18 68 L6 60 L14 76Z" fill="#fff"/><circle cx="72" cy="46" r="14" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M84 44 L98 48 L84 53Z" fill="#f97316"/><circle cx="75" cy="42" r="2.6" fill="#1d2b4f"/><path d="M34 68 Q48 60 60 72" stroke="#e2e8f0" stroke-width="3" fill="none"/>` },
  yavru: { b: .5, svg: `${golge}<ellipse cx="46" cy="74" rx="26" ry="18" fill="#fde047"/><circle cx="70" cy="50" r="15" fill="#fde047"/>
    <path d="M83 48 L96 52 L83 56Z" fill="#f97316"/><circle cx="73" cy="46" r="3" fill="#1d2b4f"/><path d="M50 92 l-2 5 M40 92 l-2 5" stroke="#f97316" stroke-width="3"/>` },
  gri: { b: .7, svg: `${golge}<ellipse cx="46" cy="74" rx="27" ry="18" fill="#9ca3af"/><path d="M60 64 Q66 46 70 40" stroke="#9ca3af" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="71" cy="38" r="12" fill="#9ca3af"/><path d="M81 36 L96 40 L81 44Z" fill="#6b7280"/><circle cx="73" cy="34" r="2.6" fill="#1d2b4f"/>` },
  kugu: { b: 1.1, svg: `${golge}<ellipse cx="44" cy="78" rx="32" ry="16" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M14 72 Q30 56 52 70" fill="#f1f5f9"/><path d="M64 74 Q76 60 66 42 Q60 28 72 20" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="74" cy="20" r="8" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/><path d="M80 18 L94 22 L80 26Z" fill="#f97316"/><circle cx="76" cy="17" r="2" fill="#1d2b4f"/>` },
  // Eşyalar
  peynir: { b: .45, esya: true, svg: `<path d="M10 92 L90 70 L90 94 L10 94Z" fill="#facc15"/><path d="M10 92 L90 70 L90 76 L12 92Z" fill="#fde68a"/><circle cx="58" cy="86" r="5" fill="#eab308"/><circle cx="76" cy="82" r="3.5" fill="#eab308"/>` },
  tabak: { b: .55, esya: true, svg: `<ellipse cx="50" cy="88" rx="44" ry="9" fill="#e2e8f0"/><ellipse cx="50" cy="86" rx="32" ry="5" fill="#f59e0b"/>` },
  testi: { b: .7, esya: true, svg: `<path d="M38 96 Q22 70 40 50 L44 14 L56 14 L60 50 Q78 70 62 96Z" fill="#c2410c"/><rect x="40" y="8" width="20" height="8" rx="3" fill="#9a3412"/><path d="M30 66 Q50 74 70 66" stroke="#fdba74" stroke-width="4" fill="none"/>` },
  ag: { b: 1.3, esya: true, ust: true, svg: `<g stroke="#57534e" stroke-width="2.5" fill="none" opacity=".85">${[10, 25, 40, 55, 70, 85].map(x => `<path d="M${x} 6 L${x + 4} 96"/>`).join('')}${[14, 30, 46, 62, 78].map(y => `<path d="M2 ${y} L98 ${y + 3}"/>`).join('')}</g>` },
};

KISI.kargaPeynir.svg = KISI.karga.svg + '<path d="M86 46 L100 40 L100 52Z" fill="#facc15"/>';

// ---------- Sahneler (600x300) ----------
const SAHNE = {
  cayir: `<defs><linearGradient id="g-gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc7f2"/><stop offset="1" stop-color="#d6f0ff"/></linearGradient></defs>
    <rect width="600" height="300" fill="url(#g-gok)"/><circle cx="520" cy="60" r="34" fill="#fde047"/>
    <ellipse cx="120" cy="300" rx="260" ry="90" fill="#86c76a"/><ellipse cx="480" cy="300" rx="280" ry="80" fill="#74b85a"/>
    <rect y="250" width="600" height="50" fill="#6aaf4f"/>${[60, 170, 400, 540].map(x => `<g transform="translate(${x} 262)"><circle r="5" fill="#f472b6"/><circle r="2" fill="#fde047"/></g>`).join('')}`,
  orman: `<rect width="600" height="300" fill="#bfe3f5"/>${[40, 150, 470, 570].map((x, i) => `<rect x="${x - 7}" y="140" width="14" height="120" fill="#7c4a1e"/><circle cx="${x}" cy="${120 + i % 2 * 14}" r="${52 - i % 2 * 8}" fill="${i % 2 ? '#2f7d3a' : '#3a8f45'}"/>`).join('')}
    <rect y="250" width="600" height="50" fill="#5d9e47"/>`,
  kis: `<rect width="600" height="300" fill="#dbe7f3"/>${[70, 520].map(x => `<path d="M${x} 260 V150 M${x} 190 l-30 -30 M${x} 180 l28 -34 M${x} 160 l-18 -24" stroke="#6b4f3a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
    <rect y="245" width="600" height="55" fill="#fff"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 230}" r="${2 + i % 3}" fill="#fff"/>`).join('')}`,
  gece: `<rect width="600" height="300" fill="#1e2a5a"/><circle cx="470" cy="70" r="36" fill="#fef3c7"/><circle cx="484" cy="62" r="32" fill="#1e2a5a"/>
    ${Array.from({ length: 20 }, (_, i) => `<circle cx="${(i * 131) % 600}" cy="${(i * 37) % 170}" r="${1 + i % 2}" fill="#fff"/>`).join('')}
    <ellipse cx="300" cy="300" rx="420" ry="70" fill="#1f4d36"/><rect y="255" width="600" height="45" fill="#1b4430"/>`,
  su: `<rect width="600" height="300" fill="#bfe6ff"/><circle cx="80" cy="60" r="30" fill="#fde047"/><rect y="200" width="600" height="100" fill="#79c2e8"/>
    <path d="M0 214 Q150 204 300 214 T600 214" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
    ${[30, 560].map(x => `<path d="M${x} 210 V140 M${x + 12} 210 V150 M${x - 10} 210 V160" stroke="#3f7d3a" stroke-width="5"/><ellipse cx="${x}" cy="140" rx="5" ry="14" fill="#7c4a1e"/>`).join('')}`,
};

function sahneCiz(ad, kisiler, etiket) {
  const n = kisiler.length;
  let son = null, g = '';
  kisiler.forEach((k, i) => {
    const d = KISI[k]; if (!d) return;
    const s = d.b * 1.25, x = 600 * (i + 1) / (n + 1);
    let tx = x, ty = 262 - s * 100 - (d.yukari || 0);
    if (d.ust && son) { tx = son.x; ty = son.y + son.s * 100 - s * 100; }
    const ters = !d.esya && x > 300;
    const tr = ters ? `translate(${tx + s * 50} ${ty}) scale(${-s} ${s})` : `translate(${tx - s * 50} ${ty}) scale(${s})`;
    g += `<g transform="${tr}">${d.svg}</g>`;
    if (!d.esya) son = { x: tx, y: ty, s };
  });
  // Aynı belgede birden çok sahne olabildiği için gradyan kimliklerini tekilleştir
  const id = 'g' + Math.random().toString(36).slice(2, 7);
  return `<svg class="kitap-sahne" viewBox="0 0 600 300" role="img" aria-label="${esc(etiket || '')}">${SAHNE[ad].replace(/g-gok/g, id)}${g}</svg>`;
}

// ---------- Kitaplar ----------
const KITAPLAR = [
  { id: 'tavsan', ad: 'Tavşan ile Kaplumbağa', renk: '#12a39a', tur: 'Masal', sayfalar: [
    ['cayir', ['tavsan', 'kaplumbaga'], 'Tavşan çok hızlı koşardı. Bir gün kaplumbağaya güldü: “Sen ne kadar yavaşsın!”'],
    ['cayir', ['tavsan', 'kaplumbaga'], 'Kaplumbağa sakin sakin cevap verdi: “Gel, yarışalım. Bakalım kim kazanacak?”'],
    ['cayir', ['tavsan'], 'Yarış başladı. Tavşan rüzgâr gibi koştu ve kısa sürede çok öne geçti.'],
    ['orman', ['tavsan'], '“Nasıl olsa ben kazanırım.” dedi tavşan. Bir ağacın altına uzandı ve uyuyakaldı.'],
    ['orman', ['kaplumbaga'], 'Kaplumbağa hiç durmadı. Yavaş ama azimle yürüdü, yürüdü.'],
    ['cayir', ['tavsan', 'kaplumbaga'], 'Tavşan uyandığında kaplumbağa bitiş çizgisine varmıştı. Yarışı kaplumbağa kazandı!'],
  ], sorular: [['Yarışı kim kazandı?', 'kaplumbağa', ['tavşan', 'tilki']], ['Tavşan yarışın ortasında ne yaptı?', 'uyudu', ['yüzdü', 'şarkı söyledi']],
    ['Bu masal bize ne anlatıyor?', 'Azimle çalışan başarır.', ['Hızlı olan her zaman kazanır.', 'Uyumak çok iyidir.']]] },
  { id: 'karinca', ad: 'Ağustos Böceği ile Karınca', renk: '#65a30d', tur: 'Masal', sayfalar: [
    ['cayir', ['agustos'], 'Yaz gelmişti. Ağustos böceği bütün gün şarkı söylüyordu.'],
    ['cayir', ['karinca'], 'Karınca ise sabahtan akşama kadar çalışıyor, yuvasına yiyecek taşıyordu.'],
    ['cayir', ['agustos', 'karinca'], '“Gel, biraz dinlen, şarkı söyleyelim.” dedi ağustos böceği. Karınca: “Kış için hazırlanıyorum.” dedi.'],
    ['kis', ['agustos'], 'Kış geldi. Her yer karla kaplandı. Ağustos böceğinin yiyeceği yoktu, çok üşüyordu.'],
    ['kis', ['agustos', 'karinca'], 'Karıncanın kapısını çaldı. Karınca onu içeri aldı ve yemeğini paylaştı.'],
    ['kis', ['agustos', 'karinca'], 'Ağustos böceği bir şey öğrendi: Önce çalışmalı, sonra eğlenmeli.'],
  ], sorular: [['Yazın karınca ne yaptı?', 'çalıştı', ['uyudu', 'şarkı söyledi']], ['Kışın her yer neyle kaplandı?', 'karla', ['çiçekle', 'kumla']],
    ['Karınca ağustos böceği için ne yaptı?', 'yemeğini paylaştı', ['kapıyı kapattı', 'ona kızdı']]] },
  { id: 'aslan', ad: 'Aslan ile Fare', renk: '#d97706', tur: 'Masal', sayfalar: [
    ['orman', ['aslan'], 'Ormanın kralı aslan bir ağacın altında uyuyordu.'],
    ['orman', ['aslan', 'fare'], 'Küçük bir fare oynarken aslanın üstüne çıktı. Aslan uyandı ve fareyi yakaladı.'],
    ['orman', ['aslan', 'fare'], '“Lütfen beni bırak.” dedi fare. “Bir gün ben de sana yardım ederim.” Aslan güldü ama fareyi bıraktı.'],
    ['orman', ['aslan', 'ag'], 'Birkaç gün sonra aslan bir avcının ağına yakalandı. Ne yaptıysa kurtulamadı.'],
    ['orman', ['aslan', 'ag', 'fare'], 'Fare aslanın sesini duydu. Koşarak geldi ve keskin dişleriyle ağı kemirdi.'],
    ['orman', ['aslan', 'fare'], 'Aslan kurtuldu. O günden sonra aslan ile fare iyi dost oldular.'],
  ], sorular: [['Aslanı ağdan kim kurtardı?', 'fare', ['tilki', 'karga']], ['Fare ağı nasıl açtı?', 'dişleriyle kemirdi', ['elleriyle çözdü', 'makasla kesti']],
    ['Bu masal bize ne anlatıyor?', 'Küçükler de yardım edebilir.', ['Aslanlar hiç uyumaz.', 'Fareler çok korkaktır.']]] },
  { id: 'karga', ad: 'Karga ile Tilki', renk: '#374151', tur: 'Masal', sayfalar: [
    ['orman', ['kargaPeynir'], 'Karga bir parça peynir buldu. Peyniri ağzına aldı ve bir dala kondu.'],
    ['orman', ['tilki', 'kargaPeynir'], 'Aç bir tilki peyniri gördü. “Bu peyniri nasıl alsam?” diye düşündü.'],
    ['orman', ['tilki', 'kargaPeynir'], '“Ne güzel tüylerin var karga kardeş!” dedi tilki. “Sesin de çok güzeldir. Bana bir şarkı söyler misin?”'],
    ['orman', ['tilki', 'karga'], 'Karga övülünce çok sevindi. Şarkı söylemek için ağzını açtı: “Gaak!”'],
    ['orman', ['tilki', 'peynir', 'karga'], 'Peynir aşağı düştü. Tilki peyniri kaptı ve koşarak gitti.'],
    ['orman', ['karga'], 'Karga üzüldü ama bir şey öğrendi: Herkesin övgüsüne hemen inanmamalı.'],
  ], sorular: [['Karga ne buldu?', 'peynir', ['ekmek', 'elma']], ['Tilki kargadan ne istedi?', 'şarkı söylemesini', ['uçmasını', 'uyumasını']],
    ['Peyniri sonunda kim aldı?', 'tilki', ['karga', 'fare']]] },
  { id: 'leylek', ad: 'Leylek ile Tilki', renk: '#ef4444', tur: 'Masal', sayfalar: [
    ['orman', ['tilki', 'leylek'], 'Tilki, leyleği akşam yemeğine çağırdı.'],
    ['orman', ['tilki', 'tabak', 'leylek'], 'Tilki çorbayı düz bir tabağa koydu. Kendisi çorbayı kolayca içti.'],
    ['orman', ['tabak', 'leylek'], 'Leyleğin gagası uzundu. Düz tabaktan hiç içemedi ve aç kaldı.'],
    ['cayir', ['leylek', 'tilki'], 'Ertesi gün leylek de tilkiyi yemeğe çağırdı.'],
    ['cayir', ['leylek', 'testi', 'tilki'], 'Leylek yemeği uzun boyunlu bir testiye koydu. Gagasıyla kolayca yedi. Tilki ise hiç yiyemedi.'],
    ['cayir', ['tilki', 'leylek'], 'Tilki anladı: Başkasına nasıl davranırsan, sana da öyle davranırlar.'],
  ], sorular: [['Tilki çorbayı neye koydu?', 'düz tabağa', ['testiye', 'bardağa']], ['Leylek çorbayı neden içemedi?', 'gagası uzundu', ['çorba sıcaktı', 'tok idi']],
    ['Leylek yemeği neye koydu?', 'testiye', ['tabağa', 'kutuya']]] },
  { id: 'ordek', ad: 'Çirkin Ördek Yavrusu', renk: '#0ea5e9', tur: 'Masal', sayfalar: [
    ['su', ['ordek', 'yavru', 'yavru'], 'Anne ördeğin yumurtaları çatladı. Sarı sarı yavrular çıktı.'],
    ['su', ['yavru', 'gri', 'yavru'], 'Son yumurtadan çıkan yavru diğerlerine benzemiyordu. Büyüktü ve griydi.'],
    ['su', ['gri'], 'Diğer hayvanlar onunla alay etti: “Çirkin ördek yavrusu!” Yavru çok üzüldü ve gölden uzaklaştı.'],
    ['kis', ['gri'], 'Kışı tek başına geçirdi. Hava soğuktu, o da çok yalnızdı.'],
    ['su', ['kugu'], 'Bahar geldi. Yavru suya baktı ve şaşırdı. Artık beyaz, güzel bir kuğuydu!'],
    ['su', ['kugu', 'kugu'], 'Diğer kuğular onu sevinçle karşıladı. Hiç kimse ona bir daha gülmedi.'],
  ], sorular: [['Son yavrunun rengi neydi?', 'gri', ['sarı', 'kırmızı']], ['Yavru büyüyünce ne oldu?', 'kuğu', ['tavuk', 'karga']],
    ['Bu masal bize ne anlatıyor?', 'Kimseyle görünüşü için alay etmemeliyiz.', ['Kış çok eğlencelidir.', 'Ördekler yüzemez.']]] },
  { id: 'ay', ad: 'Minik Fare ve Ay', renk: '#4f46e5', tur: 'Hikâye', sayfalar: [
    ['gece', ['fare'], 'Minik fare her gece gökyüzündeki aya bakardı. “Ay peynirden mi?” diye merak ederdi.'],
    ['gece', ['fare', 'karga'], 'Kargaya sordu: “Beni aya götürür müsün?” Karga güldü: “Ay çok uzakta, ben bile ulaşamam.”'],
    ['gece', ['fare'], 'Fare en yüksek tepeye tırmandı. Ama ay hâlâ çok uzaktaydı.'],
    ['gece', ['fare'], 'Sonra bir su birikintisinin başına geldi. Suyun içinde ay parlıyordu!'],
    ['gece', ['fare', 'kaplumbaga'], 'Kaplumbağa yanına geldi. “Ay suda değil, gökyüzünde. Su onun resmini gösteriyor.” dedi.'],
    ['gece', ['fare', 'kaplumbaga'], 'Fare gülümsedi. “Ay uzakta olsa da her gece bize ışık veriyor.” dedi ve mutlu mutlu uyudu.'],
  ], sorular: [['Fare neyi merak ediyordu?', 'ayı', ['güneşi', 'denizi']], ['Fare ayı nerede gördü?', 'suyun içinde', ['ağacın üstünde', 'evinde']],
    ['Ay suda neden görünüyordu?', 'Su ayın resmini gösteriyordu.', ['Ay suya düşmüştü.', 'Karga ayı getirmişti.']]] },
  { id: 'arkadas', ad: 'Arkadaş Arayan Tavşan', renk: '#db2777', tur: 'Hikâye', sayfalar: [
    ['cayir', ['tavsan'], 'Küçük tavşan yeni bir ormana taşındı. Hiç arkadaşı yoktu.'],
    ['cayir', ['tavsan', 'fare'], 'Fareye “Benimle oynar mısın?” dedi. Fare: “Ben çok küçüğüm, sen çok büyüksün.” dedi.'],
    ['cayir', ['tavsan', 'kaplumbaga'], 'Kaplumbağaya sordu. Kaplumbağa: “Sen çok hızlısın, ben sana yetişemem.” dedi.'],
    ['orman', ['tavsan', 'karga'], 'Kargaya sordu. Karga: “Ben uçarım, sen uçamazsın.” dedi. Tavşan çok üzüldü.'],
    ['orman', ['tavsan'], 'Sonra tavşanın aklına bir fikir geldi. Hepsini saklambaç oynamaya çağırdı. Bu oyunu herkes oynayabilirdi!'],
    ['cayir', ['fare', 'tavsan', 'kaplumbaga', 'karga'], 'Fare çok iyi saklandı, karga yukarıdan baktı, kaplumbağa sabırla bekledi. Hep birlikte çok eğlendiler.'],
  ], sorular: [['Tavşan neden üzgündü?', 'arkadaşı yoktu', ['acıkmıştı', 'kaybolmuştu']], ['Tavşan hangi oyunu önerdi?', 'saklambaç', ['futbol', 'yarış']],
    ['Bu hikâye bize ne anlatıyor?', 'Farklı olsak da birlikte oynayabiliriz.', ['Tavşanlar uçabilir.', 'Yalnız oynamak daha iyidir.']]] },
];

// ---------- Ekranlar ----------
const anahtar = k => 'kitap-' + k.id;
const okundu = k => HB.yildiz(anahtar(k), 'sorular');

function raf() {
  sahneEl.className = 'ana';
  sahneEl.innerHTML = `
    <section class="karsilama"><h1>Masal ve Hikâye Kitapları</h1><p>Bir kitap seç. Sayfaları oku ya da dinle, sonunda soruları cevapla.</p></section>
    <section class="kitap-raf">
      ${KITAPLAR.map(k => { const s = k.sayfalar[0]; return `
        <a class="kitap-kapak" href="#kitap-${k.id}" style="--r:${k.renk}">
          ${sahneCiz(s[0], s[1], k.ad)}
          <span class="kapak-yazi"><small>${esc(k.tur)} · ${k.sayfalar.length} sayfa</small><b>${esc(k.ad)}</b>${HB.yildizlar(okundu(k))}</span>
        </a>`; }).join('')}
    </section>`;
}

let tusDinle = null;
function okuyucu(k, sayfa) {
  sahneEl.className = 'oyun kitap-ekran';
  sahneEl.style.setProperty('--r', k.renk);
  const son = k.sayfalar.length - 1;
  const ciz = () => {
    const [ad, kisiler, metin] = k.sayfalar[sayfa];
    const kelimeler = metin.split(' ').map(w => `<button class="okunur" data-k="${esc(w.replace(/[“”".,!?:;’]/g, ''))}">${esc(w)}</button>`).join(' ');
    sahneEl.innerHTML = `
      <div class="oyun-ust">
        <a class="geri-btn" href="#kitap">${S.geri}<span>Kitaplar</span></a>
        <h1>${esc(k.ad)}</h1>
        <div class="turlar">${k.sayfalar.map((_, i) => `<i class="${i < sayfa ? 'gecti' : i === sayfa ? 'simdi' : ''}"></i>`).join('')}</div>
      </div>
      <article class="kitap-sayfa">
        <div class="resim">${sahneCiz(ad, kisiler, k.ad)}</div>
        <p class="sayfa-metin">${kelimeler}</p>
        <div class="sayfa-alt">
          <button class="btn ikincil" id="onceki" ${sayfa === 0 ? 'disabled' : ''} aria-label="Önceki sayfa">${S.geri}</button>
          <button class="dinle-btn" id="sayfaDinle">${S.hoparlor}<span>Sayfayı dinle</span></button>
          ${sayfa < son ? `<button class="btn" id="sonraki" aria-label="Sonraki sayfa"><span class="ileri">${S.geri}</span></button>`
                        : `<a class="btn" href="#kitap-${k.id}-sorular">Soruları cevapla</a>`}
        </div>
        <p class="sayfa-no">Sayfa ${sayfa + 1} / ${son + 1} · Bir kelimeye dokunursan o kelimeyi okurum.</p>
      </article>`;
    sahneEl.querySelector('#sayfaDinle').onclick = () => oku(metin, 0.85);
    sahneEl.querySelectorAll('.okunur').forEach(b => b.onclick = () => { oku(b.dataset.k); b.classList.add('vurgu'); setTimeout(() => b.classList.remove('vurgu'), 600); });
    sahneEl.querySelector('#onceki').onclick = () => git(-1);
    const sn = sahneEl.querySelector('#sonraki'); if (sn) sn.onclick = () => git(1);
  };
  const git = d => { const y = sayfa + d; if (y < 0 || y > son) return; try { speechSynthesis.cancel(); } catch (e) {} sayfa = y; ciz(); window.scrollTo(0, 0); };
  tusDinle = e => { if (e.key === 'ArrowRight') git(1); if (e.key === 'ArrowLeft') git(-1); };
  ciz();
  return () => { tusDinle = null; };
}
window.addEventListener('keydown', e => tusDinle && tusDinle(e));

function sorular(k) {
  HB.oyunCerceve({
    ad: k.ad + ': Sorular', renk: k.renk,
    geri: [`#kitap-${k.id}`, 'Kitaba dön'],
    sonraki: { href: '#kitap', ad: 'Başka kitap seç', son: true },
    kaydet: n => HB.yildizKaydet(anahtar(k), 'sorular', n),
    tekrar: () => sorular(k),
    calistir: (alan, a) => coktan(alan, a, k.sorular.length, i => {
      const [s, d, y] = k.sorular[i];
      return { soru: esc(s), oku: s, dogru: d, secenekler: [d, ...y], boyut: d.length > 14 ? 'uzun' : 'orta' };
    }),
  });
}

HB.yollar.push({
  eslesir: h => /^#kitap(-|$)/.test(h),
  goster(h) {
    tusDinle = null;
    const m = /^#kitap(?:-([a-z]+)(?:-(sorular))?)?$/.exec(h) || [];
    const k = KITAPLAR.find(x => x.id === m[1]);
    if (k && m[2]) sorular(k); else if (k) okuyucu(k, 0); else raf();
  },
});
window.KITAP = { KITAPLAR };
}
