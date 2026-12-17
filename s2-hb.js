// Harf Bahçesi — 2. sınıf Hayat Bilgisi
{
const { coktan, yaris, bolum } = window.MOTOR;
const { karistir, sec, esc } = window.HB.ortak;

// Her ünite: çoktan seçmeli sorular [soru, doğru, [yanlışlar]] ve doğru/yanlış cümleler [cümle, doğru mu]
const UNITE = {
  okul: { ad: 'Okulumuzda Hayat', renk: '#2f80ed', simge: 'Okul', acik: 'Okul kuralları, arkadaşlık, sınıf.',
    sorular: [
      ['Sınıfta söz almak istediğimizde ne yaparız?', 'Parmak kaldırırız', ['Bağırırız', 'Sırayı beklemeden konuşuruz']],
      ['Okulda sağlık sorunu yaşayınca önce kime haber veririz?', 'Öğretmenimize', ['Hiç kimseye', 'Okul bahçesindeki çocuklara']],
      ['Okul kütüphanesinde nasıl davranırız?', 'Sessiz oluruz', ['Koşarız', 'Yüksek sesle konuşuruz']],
      ['Arkadaşımız düştüğünde ne yaparız?', 'Yardım ederiz', ['Güleriz', 'Görmezden geliriz']],
      ['Okula gidiş ve dönüşte neye dikkat ederiz?', 'Trafik kurallarına', ['Hızlı koşmaya', 'Yabancılarla konuşmaya']],
      ['Okulun eşyalarını nasıl kullanırız?', 'Özenle', ['Kırarak', 'Üzerine yazı yazarak']],
      ['Bir arkadaşımızla anlaşamadığımızda ne yaparız?', 'Konuşarak çözeriz', ['Kavga ederiz', 'Küseriz']],
      ['Teneffüste neyi yapmamalıyız?', 'Merdivenlerde koşmak', ['Bahçede oynamak', 'Su içmek']],
    ],
    dy: [['Okulda herkese saygılı davranırız.', true], ['Sınıfta çöplerimizi yere atarız.', false], ['Öğretmenimiz konuşurken onu dinleriz.', true], ['Okul eşyaları yalnızca bizimdir, istediğimiz gibi kullanırız.', false], ['Farklı özelliklerdeki arkadaşlarımızla da oyun oynarız.', true], ['Ders zili çalınca sınıfa gireriz.', true]] },
  ev: { ad: 'Evimizde Hayat', renk: '#16a34a', simge: 'Ev', acik: 'Aile, ev görevleri, tasarruf.',
    sorular: [
      ['Dişlerimizi fırçalarken suyu ne yapmalıyız?', 'Kapatmalıyız', ['Açık bırakmalıyız', 'Sıcak yapmalıyız']],
      ['Odadan çıkarken ışığı ne yapmalıyız?', 'Kapatmalıyız', ['Açık bırakmalıyız', 'Yanıp söndürmeliyiz']],
      ['Evde aile büyüklerimize nasıl davranırız?', 'Saygılı', ['Kaba', 'İlgisiz']],
      ['Hangisi evde yapabileceğimiz bir görevdir?', 'Odamızı toplamak', ['Faturayı ödemek', 'Araba kullanmak']],
      ['Evde yangın gibi bir tehlike olursa hangi numarayı ararız?', '112', ['155', '118']],
      ['Bir şey istediğimizde hangi sözü kullanırız?', 'Lütfen', ['Hemen', 'Çabuk']],
      ['İhtiyacımız olmayan bir oyuncak için ne yapmalıyız?', 'Almamalıyız', ['Hemen almalıyız', 'Ağlamalıyız']],
      ['Aile içinde bir karar alırken ne yaparız?', 'Birlikte konuşuruz', ['Kimseye sormayız', 'Kavga ederiz']],
    ],
    dy: [['Aile bireyleri birbirine yardım eder.', true], ['Suyu ve elektriği boşa harcamalıyız.', false], ['Evde herkesin bir görevi olabilir.', true], ['Prizlerle oynamak tehlikeli değildir.', false], ['Kumbarada para biriktirmek tasarruf etmektir.', true], ['Bütün isteklerimiz hemen alınmalıdır.', false]] },
  saglik: { ad: 'Sağlıklı Hayat', renk: '#ef4444', simge: 'Sağlık', acik: 'Beslenme, temizlik, uyku, hareket.',
    sorular: [
      ['Yemekten önce ve sonra ne yaparız?', 'Ellerimizi yıkarız', ['Uyuruz', 'Koşarız']],
      ['Dişlerimizi günde en az kaç kez fırçalamalıyız?', '2', ['1', 'Hiç']],
      ['Hangisi sağlıklı bir ara öğündür?', 'Meyve', ['Cips', 'Gazlı içecek']],
      ['Güne nasıl başlamalıyız?', 'Kahvaltı yaparak', ['Aç kalarak', 'Şeker yiyerek']],
      ['Sağlıklı olmak için ne yapmalıyız?', 'Spor yapmalıyız', ['Hep ekran izlemeliyiz', 'Geç yatmalıyız']],
      ['Hasta olduğumuzda ne yaparız?', 'Doktora gideriz', ['Okula gideriz', 'Kendimiz ilaç alırız']],
      ['Meyve ve sebzeleri yemeden önce ne yaparız?', 'Yıkarız', ['Boyarız', 'Güneşte bekletiriz']],
      ['Çocuklar her gece ne kadar uyumalıdır?', 'Yeterince', ['Çok az', 'Hiç']],
    ],
    dy: [['Her gün bol su içmeliyiz.', true], ['Abur cubur sağlıklı bir besindir.', false], ['Hapşırırken ağzımızı kapatırız.', true], ['Başkasının diş fırçasını kullanabiliriz.', false], ['Düzenli uyumak sağlığımız için önemlidir.', true], ['Her yemekten sonra tatlı yemeliyiz.', false]],
    sinif: { soru: 'Bu besin sağlıklı mı?', a: 'Sağlıklı', b: 'Az tüketmeliyiz', liste: [['elma', 'a'], ['süt', 'a'], ['yoğurt', 'a'], ['havuç', 'a'], ['mercimek çorbası', 'a'], ['ceviz', 'a'], ['peynir', 'a'], ['muz', 'a'], ['cips', 'b'], ['gazlı içecek', 'b'], ['şeker', 'b'], ['hazır kek', 'b'], ['kızartma', 'b'], ['çikolata', 'b']] } },
  guvenlik: { ad: 'Güvenli Hayat', renk: '#f59e0b', simge: 'Trafik', acik: 'Trafik, acil durumlar, güvenli oyun.',
    sorular: [
      ['Kırmızı ışık yandığında yayalar ne yapar?', 'Bekler', ['Karşıya geçer', 'Koşar']],
      ['Yeşil ışık yandığında yayalar ne yapar?', 'Bakarak karşıya geçer', ['Bekler', 'Geri döner']],
      ['Karşıdan karşıya nereden geçeriz?', 'Yaya geçidinden', ['Araçların arasından', 'Virajdan']],
      ['Acil durumlarda hangi numarayı ararız?', '112', ['123', '100']],
      ['Arabada nereye otururuz?', 'Arka koltuğa', ['Ön koltuğa', 'Bagaja']],
      ['Arabada ne takarız?', 'Emniyet kemeri', ['Kask', 'Şapka']],
      ['Bisiklete binerken ne takarız?', 'Kask', ['Gözlük', 'Atkı']],
      ['Tanımadığımız biri bizi bir yere çağırırsa ne yaparız?', 'Gitmeyiz, büyüklerimize söyleriz', ['Hemen gideriz', 'Hediye isteriz']],
      ['Deprem anında ne yaparız?', 'Çök, kapan, tutun', ['Merdivenden koşarız', 'Pencereye gideriz']],
    ],
    dy: [['Yolda top oynamak tehlikelidir.', true], ['Kırmızı ışıkta karşıya geçebiliriz.', false], ['Tanımadığımız kişilerden hediye almamalıyız.', true], ['Prize çatal sokmak güvenlidir.', false], ['Servis aracında ayakta durmamalıyız.', true], ['Asansörde zıplamak eğlenceli ve güvenlidir.', false]] },
  ulke: { ad: 'Ülkemizde Hayat', renk: '#dc2626', simge: 'Türkiye', acik: 'Bayrak, millî bayramlar, Atatürk.',
    sorular: [
      ['Türkiye’nin başkenti neresidir?', 'Ankara', ['İstanbul', 'İzmir']],
      ['Bayrağımızın renkleri nelerdir?', 'Kırmızı ve beyaz', ['Mavi ve beyaz', 'Yeşil ve kırmızı']],
      ['Millî marşımızın adı nedir?', 'İstiklal Marşı', ['Onuncu Yıl Marşı', 'Çanakkale Türküsü']],
      ['İstiklal Marşı’nı kim yazdı?', 'Mehmet Akif Ersoy', ['Atatürk', 'Yunus Emre']],
      ['Cumhuriyetimizin kurucusu kimdir?', 'Mustafa Kemal Atatürk', ['Mehmet Akif Ersoy', 'Fatih Sultan Mehmet']],
      ['23 Nisan hangi bayramdır?', 'Ulusal Egemenlik ve Çocuk Bayramı', ['Cumhuriyet Bayramı', 'Zafer Bayramı']],
      ['29 Ekim hangi bayramdır?', 'Cumhuriyet Bayramı', ['Zafer Bayramı', 'Gençlik ve Spor Bayramı']],
      ['19 Mayıs hangi bayramdır?', 'Atatürk’ü Anma, Gençlik ve Spor Bayramı', ['Cumhuriyet Bayramı', 'Zafer Bayramı']],
      ['30 Ağustos hangi bayramdır?', 'Zafer Bayramı', ['Cumhuriyet Bayramı', 'Çocuk Bayramı']],
      ['İstiklal Marşı okunurken nasıl dururuz?', 'Saygı duruşunda', ['Oturarak', 'Konuşarak']],
    ],
    dy: [['Bayrağımızda ay ve yıldız vardır.', true], ['Atatürk Selanik’te doğdu.', true], ['Türkiye’nin başkenti İstanbul’dur.', false], ['23 Nisan’ı Atatürk çocuklara armağan etti.', true], ['Bayrağımızı yere atabiliriz.', false], ['Cumhuriyet 29 Ekim 1923’te ilan edildi.', true]] },
  doga: { ad: 'Doğada Hayat', renk: '#22a447', simge: 'Doğa', acik: 'Mevsimler, canlılar, geri dönüşüm.',
    sorular: [
      ['Kar en çok hangi mevsimde yağar?', 'Kış', ['Yaz', 'İlkbahar']],
      ['Ağaçların yaprakları hangi mevsimde dökülür?', 'Sonbahar', ['Yaz', 'İlkbahar']],
      ['Çiçekler en çok hangi mevsimde açar?', 'İlkbahar', ['Kış', 'Sonbahar']],
      ['Bir yılda kaç mevsim vardır?', '4', ['2', '12']],
      ['Bitkiler büyümek için neye ihtiyaç duyar?', 'Su ve güneşe', ['Karanlığa', 'Plastiğe']],
      ['Kâğıt atıklarını hangi renk kutuya atarız?', 'Mavi', ['Sarı', 'Yeşil']],
      ['Plastik atıkları hangi renk kutuya atarız?', 'Sarı', ['Mavi', 'Yeşil']],
      ['Cam şişeleri hangi renk kutuya atarız?', 'Yeşil', ['Mavi', 'Sarı']],
      ['Hangisi bir canlıdır?', 'Ağaç', ['Taş', 'Masa']],
      ['Sokak hayvanları için kışın ne yapabiliriz?', 'Su ve mama bırakırız', ['Onları korkuturuz', 'Taş atarız']],
    ],
    dy: [['Hayvanlar da canlıdır ve korunmalıdır.', true], ['Ağaçlara zarar vermek doğru bir davranıştır.', false], ['Geri dönüşüm doğayı korur.', true], ['Pil gibi atıkları çöpe atmalıyız.', false], ['Güneş Dünya’yı ısıtır.', true], ['Yazın havalar soğuktur.', false]],
    sinif: { soru: 'Bu atık hangi geri dönüşüm kutusuna atılır?', ab: true, liste: [['gazete', 'Mavi (kâğıt)'], ['karton kutu', 'Mavi (kâğıt)'], ['eski defter', 'Mavi (kâğıt)'], ['su şişesi (plastik)', 'Sarı (plastik)'], ['yoğurt kabı', 'Sarı (plastik)'], ['plastik poşet', 'Sarı (plastik)'], ['reçel kavanozu (cam)', 'Yeşil (cam)'], ['cam şişe', 'Yeşil (cam)'], ['konserve kutusu', 'Gri (metal)'], ['içecek kutusu (metal)', 'Gri (metal)']] } },
};

function trafikIsigi(renk) {
  const ac = { 'kırmızı': '#ef4444', 'sarı': '#facc15', 'yeşil': '#22c55e' }, k = ['kırmızı', 'sarı', 'yeşil'];
  return `<svg class="trafik" viewBox="0 0 80 200"><rect x="10" y="5" width="60" height="180" rx="14" fill="#1f2937"/>${k.map((r, i) => `<circle cx="40" cy="${40 + i * 55}" r="20" fill="${r === renk ? ac[r] : '#4b5563'}"/>`).join('')}</svg>`;
}

const KONULAR = Object.entries(UNITE).map(([id, u]) => {
  const oyunlar = [
    { id: 'sorular', ad: 'Sorular', acik: 'Soruları oku ve doğru cevabı seç.', calis: (al, a) => { const l = karistir(u.sorular); coktan(al, a, Math.min(8, l.length), i => { const [s, d, y] = l[i]; return { soru: esc(s), oku: s, dogru: d, secenekler: [d, ...y], boyut: Math.max(...[d, ...y].map(x => x.length)) > 12 ? 'uzun' : 'orta' }; }); } },
    { id: 'dy', ad: 'Doğru mu, Yanlış mı?', acik: 'Cümle doğru mu?', calis: (al, a) => { const l = karistir(u.dy); coktan(al, a, l.length, i => ({ soru: 'Bu cümle doğru mu, yanlış mı?', gorsel: `<div class="metin">${esc(l[i][0])}</div>`, oku: l[i][0], dogru: l[i][1] ? 'Doğru' : 'Yanlış', secenekler: ['Doğru', 'Yanlış'], boyut: 'orta' })); } },
  ];
  if (u.sinif && !u.sinif.ab) oyunlar.push({ id: 'sinifla', ad: 'Sağlıklı mı?', acik: 'Besinleri sınıflandır.', calis: (al, a) => { const l = karistir(u.sinif.liste); coktan(al, a, 10, i => ({ soru: `<b>${esc(l[i][0])}</b>: ${u.sinif.soru}`, oku: l[i][0], dogru: l[i][1] === 'a' ? u.sinif.a : u.sinif.b, secenekler: [u.sinif.a, u.sinif.b], boyut: 'orta' })); } });
  if (u.sinif && u.sinif.ab) oyunlar.push({ id: 'atik', ad: 'Geri Dönüşüm', acik: 'Atığı doğru kutuya at.', calis: (al, a) => { const l = karistir(u.sinif.liste); coktan(al, a, l.length, i => ({ soru: `<b>${esc(l[i][0])}</b>: ${u.sinif.soru}`, oku: l[i][0], dogru: l[i][1], secenekler: ['Mavi (kâğıt)', 'Sarı (plastik)', 'Yeşil (cam)', 'Gri (metal)'], boyut: 'orta' })); } });
  if (id === 'guvenlik') oyunlar.push({ id: 'isik', ad: 'Trafik Işıkları', acik: 'Işığa göre ne yaparız?', calis: (al, a) => coktan(al, a, 8, () => { const r = sec(['kırmızı', 'sarı', 'yeşil']); return { soru: 'Yaya olarak bu ışıkta ne yaparız?', gorsel: trafikIsigi(r), dogru: { 'kırmızı': 'Dururuz', 'sarı': 'Hazırlanırız', 'yeşil': 'Bakarak geçeriz' }[r], secenekler: ['Dururuz', 'Hazırlanırız', 'Bakarak geçeriz'], boyut: 'orta' }; }) });
  oyunlar.push({ id: 'yaris', ad: 'Bilgi Yarışması', acik: 'İki takım yarışır.', calis: (al, a) => {
    // En kısa cevaplı sorular yarışmaya daha uygun
    const uzunluk = s => Math.max(s[1].length, ...s[2].map(x => x.length));
    const l = karistir([...u.sorular].sort((x, y) => uzunluk(x) - uzunluk(y)).slice(0, 6)); let i = 0;
    yaris(al, a, () => { const s = l[i++ % l.length], [q, d, y] = s; return { soru: q, dogru: d, secenekler: [d, ...y], oku: q, boyut: uzunluk(s) > 14 ? 'uzun' : 'orta' }; });
  } });
  return { id, ad: u.ad, renk: u.renk, simge: u.simge, acik: u.acik, oyunlar };
});

bolum({ on: 's2-hb', baslik: '2. Sınıf Hayat Bilgisi', yazi: 'Okul, ev, sağlık, güvenlik, ülkemiz ve doğa.', konular: KONULAR });
(window.SINIF2 = window.SINIF2 || []).push({ on: 's2-hb', ad: 'Hayat Bilgisi', renk: '#16a34a', simge: 'Hayat', konular: KONULAR, acik: 'Okul, ev, sağlık, güvenlik, doğa' });
}
