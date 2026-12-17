// Harf Bahçesi — 3. sınıf Hayat Bilgisi
{
const { coktan, bankaKonular, dersKaydet, rnd } = window.MOTOR;
const { sec, karistir } = window.HB.ortak;

const YONLER = ['Kuzey', 'Doğu', 'Güney', 'Batı'];
function pusula(yon) {
  const aci = YONLER.indexOf(yon) * 90;
  return `<svg class="pusula" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#1d2b4f" stroke-width="5"/>
    <text x="100" y="30" text-anchor="middle" class="pusula-yazi">K</text><text x="100" y="186" text-anchor="middle" class="pusula-yazi soluk">?</text>
    <text x="180" y="108" text-anchor="middle" class="pusula-yazi soluk">?</text><text x="20" y="108" text-anchor="middle" class="pusula-yazi soluk">?</text>
    <g transform="rotate(${aci} 100 100)"><path d="M100 40 L114 100 L100 92 L86 100Z" fill="#ef4444"/><path d="M100 160 L114 100 L100 108 L86 100Z" fill="#94a3b8"/></g><circle cx="100" cy="100" r="6" fill="#1d2b4f"/></svg>`;
}
const ISARET = {
  'Dur': '<svg class="isaret-l" viewBox="0 0 120 120"><polygon points="36,6 84,6 114,36 114,84 84,114 36,114 6,84 6,36" fill="#dc2626" stroke="#fff" stroke-width="5"/><text x="60" y="70" text-anchor="middle" class="isaret-yazi">DUR</text></svg>',
  'Yaya geçidi': '<svg class="isaret-l" viewBox="0 0 120 120"><rect x="6" y="6" width="108" height="108" rx="8" fill="#2563eb"/><polygon points="60,18 104,98 16,98" fill="#fff"/><circle cx="60" cy="48" r="6" fill="#111"/><path d="M60 56 L56 76 L48 90 M56 76 L66 90 M58 62 L70 70 M58 62 L48 70" stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M28 94 h64" stroke="#111" stroke-width="4" stroke-dasharray="8 6"/></svg>',
  'Okul geçidi': '<svg class="isaret-l" viewBox="0 0 120 120"><polygon points="60,8 114,108 6,108" fill="#fff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/><circle cx="48" cy="54" r="6" fill="#111"/><circle cx="74" cy="60" r="5" fill="#111"/><path d="M48 62 L46 82 L40 96 M46 82 L54 96 M74 67 L72 84 L68 96 M72 84 L78 96 M50 66 L70 70" stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"/></svg>',
  'Bisiklet yolu': '<svg class="isaret-l" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#2563eb"/><circle cx="38" cy="76" r="14" fill="none" stroke="#fff" stroke-width="5"/><circle cx="82" cy="76" r="14" fill="none" stroke="#fff" stroke-width="5"/><path d="M38 76 L52 52 L74 52 L82 76 M52 52 L60 76 L74 52 M48 44 h10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
  'Taşıt giremez': '<svg class="isaret-l" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#dc2626" stroke-width="12"/></svg>',
};

const UNITE = {
  okul: { ad: 'Okulumuzda Hayat', renk: '#2f80ed', simge: 'Okul', acik: 'Seçim, kurallar, ortak alanlar.',
    sorular: [
      ['Sınıf başkanını nasıl seçeriz?', 'Oy kullanarak', ['Kura çekmeden öğretmen seçer', 'En uzun boylu olan olur']],
      ['Seçimde oyumuzu nasıl kullanırız?', 'Gizli olarak', ['Herkese göstererek', 'Arkadaşımıza sorarak']],
      ['Okulda ortak kullanılan alan hangisidir?', 'Kütüphane', ['Kendi çantamız', 'Kalem kutumuz']],
      ['Okul kurallarına neden uyarız?', 'Düzen ve güvenlik için', ['Ceza almamak için sadece', 'Öğretmen kızmasın diye sadece']],
      ['Bir arkadaşımız kuralları çiğnerse ne yaparız?', 'Kibarca uyarırız', ['Onunla kavga ederiz', 'Biz de çiğneriz']],
      ['Sınıf kitaplığından aldığımız kitabı nasıl kullanırız?', 'Özenle ve zamanında geri vererek', ['Yırtarak', 'Hiç geri vermeyerek']],
      ['İstek ve önerilerimizi nasıl dile getiririz?', 'Saygılı bir şekilde', ['Bağırarak', 'Hiç söylemeyerek']],
      ['Okulda kimden yardım alabiliriz?', 'Öğretmen ve okul personelinden', ['Tanımadığımız kişilerden', 'Hiç kimseden']],
    ],
    dy: [['Seçimde herkesin oyu eşit değerdedir.', true], ['Sınıf başkanı istediği kuralı tek başına koyabilir.', false], ['Okulun eşyaları hepimizindir.', true], ['Kütüphanede yüksek sesle konuşabiliriz.', false], ['Farklı düşüncelere saygı göstermeliyiz.', true]] },
  ev: { ad: 'Evimizde Hayat', renk: '#16a34a', simge: 'Aile', acik: 'Akrabalık, ihtiyaç ve istek, bütçe.',
    sorular: [
      ['Ailemizin geçmişini gösteren şemaya ne denir?', 'Soy ağacı', ['Harita', 'Takvim']],
      ['Aile bütçesi nedir?', 'Ailenin gelir ve giderleri', ['Ailenin fotoğrafları', 'Evdeki eşyalar']],
      ['Hangisi bir ihtiyaçtır?', 'Barınma', ['Yeni oyun konsolu', 'Üçüncü bir ayakkabı']],
      ['Evde enerji tasarrufu için ne yaparız?', 'Gereksiz ışıkları kapatırız', ['Televizyonu açık bırakırız', 'Kapıları açık tutarız']],
      ['Aile içinde sorumluluklarımızı yerine getirmek neyi gösterir?', 'Ailemize destek olduğumuzu', ['Tembel olduğumuzu', 'Hiçbir şeyi']],
      ['Komşularımıza nasıl davranırız?', 'Saygılı ve yardımsever', ['Kaba', 'İlgisiz']],
    ],
    dy: [['İhtiyaçlar isteklerden önce karşılanmalıdır.', true], ['Bütçe yaparken gelirden fazla harcarız.', false], ['Aile büyüklerimizin anılarını dinlemek aile tarihimizi öğrenmemizi sağlar.', true], ['Evdeki işler yalnızca annenin görevidir.', false]],
    siniflar: [
      { id: 'akraba', ad: 'Akrabalarımız', acik: 'Akrabalık adlarını bil.', soru: 'kimdir?', secenekler: ['Amca', 'Dayı', 'Hala', 'Teyze'], liste: [['Babamın erkek kardeşi', 'Amca'], ['Annemin erkek kardeşi', 'Dayı'], ['Babamın kız kardeşi', 'Hala'], ['Annemin kız kardeşi', 'Teyze']] },
      { id: 'ihtiyac', ad: 'İhtiyaç mı, İstek mi?', acik: 'İhtiyaç ve istekleri ayır.', soru: 'ihtiyaç mı, istek mi?', secenekler: ['İhtiyaç', 'İstek'], liste: [['Su', 'İhtiyaç'], ['Ekmek', 'İhtiyaç'], ['Kışlık mont', 'İhtiyaç'], ['Okul çantası', 'İhtiyaç'], ['İlaç', 'İhtiyaç'], ['Yeni oyuncak araba', 'İstek'], ['Pahalı akıllı saat', 'İstek'], ['Beşinci renkli kalem seti', 'İstek'], ['Şekerleme', 'İstek'], ['Yeni bilgisayar oyunu', 'İstek']] },
    ] },
  saglik: { ad: 'Sağlıklı Hayat', renk: '#ef4444', simge: 'Sağlık', acik: 'Besin grupları, mevsime göre giyinme, ilk yardım.',
    sorular: [
      ['Süt, yoğurt ve peynir hangi besin grubundandır?', 'Süt ve süt ürünleri', ['Sebze ve meyveler', 'Tahıllar']],
      ['Ekmek, pirinç ve makarna hangi besin grubundandır?', 'Tahıllar', ['Et ürünleri', 'Süt ürünleri']],
      ['Kışın nasıl giyiniriz?', 'Kalın ve kat kat', ['İnce ve kısa kollu', 'Sandaletle']],
      ['Yazın güneşten korunmak için ne yaparız?', 'Şapka takarız', ['Kalın mont giyeriz', 'Güneşte uzun süre kalırız']],
      ['Burnumuz kanadığında başımızı nasıl tutarız?', 'Hafifçe öne eğeriz', ['Geriye yatırırız', 'Sallarız']],
      ['Sağlıklı beslenmek için ne yapmalıyız?', 'Her besin grubundan yeterince yemeliyiz', ['Sadece tatlı yemeliyiz', 'Öğün atlamalıyız']],
      ['Hangisi kişisel bir eşyadır, başkasıyla paylaşılmaz?', 'Diş fırçası', ['Kitap', 'Top']],
    ],
    dy: [['Mevsimine uygun meyve ve sebze tüketmeliyiz.', true], ['Kahvaltı yapmadan okula gitmek sağlıklıdır.', false], ['Düzenli egzersiz kaslarımızı güçlendirir.', true], ['Yemekten hemen sonra koşmak iyidir.', false]],
    siniflar: [{ id: 'besin', ad: 'Besin Grupları', acik: 'Besinleri gruplarına ayır.', soru: 'hangi besin grubundandır?', secenekler: ['Süt grubu', 'Et grubu', 'Sebze-meyve', 'Tahıllar'],
      liste: [['Yoğurt', 'Süt grubu'], ['Peynir', 'Süt grubu'], ['Yumurta', 'Et grubu'], ['Balık', 'Et grubu'], ['Mercimek', 'Et grubu'], ['Elma', 'Sebze-meyve'], ['Ispanak', 'Sebze-meyve'], ['Havuç', 'Sebze-meyve'], ['Bulgur', 'Tahıllar'], ['Ekmek', 'Tahıllar'], ['Pirinç', 'Tahıllar']] }] },
  guvenlik: { ad: 'Güvenli Hayat', renk: '#f59e0b', simge: 'Güvenlik', acik: 'Trafik işaretleri, acil durumlar, internet.',
    sorular: [
      ['Acil durumlarda hangi numarayı ararız?', '112', ['118', '100']],
      ['Deprem çantasında ne bulunmalıdır?', 'Su, el feneri ve ilk yardım malzemesi', ['Oyuncak ve şeker', 'Sadece kıyafet']],
      ['İnternette şifremizi kiminle paylaşırız?', 'Hiç kimseyle', ['Bütün arkadaşlarımızla', 'Tanımadığımız kişilerle']],
      ['Oyun alanında nelere dikkat ederiz?', 'Kırık ve tehlikeli oyuncaklara', ['Sadece eğlenmeye', 'Hiçbir şeye']],
      ['Toplu taşıma aracında nasıl davranırız?', 'Yaşlılara yer veririz', ['Yüksek sesle bağırırız', 'Kapıya yaslanırız']],
      ['Okul servisinden nasıl ineriz?', 'Araç tamamen durunca', ['Araç giderken', 'Pencereden']],
    ],
    dy: [['Tanımadığımız kişilerin internetteki mesajlarına cevap vermemeliyiz.', true], ['Trafik işaretleri sadece sürücüler içindir.', false], ['Kaldırımda yürümek güvenlidir.', true], ['Yangın anında asansör kullanırız.', false]],
    ek: [{ id: 'isaret', ad: 'Trafik İşaretleri', acik: 'İşaretin anlamını bul.', calis: (al, a) => { const l = karistir(Object.keys(ISARET)); coktan(al, a, l.length, i => ({ soru: 'Bu trafik işareti ne anlama gelir?', gorsel: ISARET[l[i]], dogru: l[i], secenekler: [l[i], ...karistir(Object.keys(ISARET).filter(x => x !== l[i])).slice(0, 2)], boyut: 'orta' })); } }] },
  ulke: { ad: 'Ülkemizde Hayat', renk: '#dc2626', simge: 'Yönler', acik: 'Yönler, yaşadığımız il, kültür.',
    sorular: [
      ['Güneş hangi yönden doğar?', 'Doğu', ['Batı', 'Kuzey']],
      ['Güneş hangi yönden batar?', 'Batı', ['Doğu', 'Güney']],
      ['Ana yönler kaç tanedir?', '4', ['2', '8']],
      ['Haritada kuzey genellikle hangi tarafı gösterir?', 'Üst', ['Alt', 'Sol']],
      ['Yaşadığımız ilin yönetiminden kim sorumludur?', 'Vali', ['Muhtar', 'Öğretmen']],
      ['Mahallenin yönetiminden kim sorumludur?', 'Muhtar', ['Vali', 'Doktor']],
      ['Halk oyunları, yöresel yemekler ve kıyafetler neyin parçasıdır?', 'Kültürümüzün', ['Sporun', 'Teknolojinin']],
      ['Türkiye Büyük Millet Meclisi hangi tarihte açıldı?', '23 Nisan 1920', ['29 Ekim 1923', '19 Mayıs 1919']],
    ],
    dy: [['Gölgemiz sabah batıya doğru uzanır.', true], ['Güneş batıdan doğar.', false], ['Her ilin kendine özgü yemekleri ve gelenekleri olabilir.', true], ['Vali bir okulun yöneticisidir.', false]],
    ek: [{ id: 'pusula', ad: 'Yön Bul', acik: 'Pusulada ok hangi yönü gösteriyor?', calis: (al, a) => coktan(al, a, 8, () => { const y = sec(YONLER); return { soru: 'Kırmızı ok hangi yönü gösteriyor? (K: Kuzey)', gorsel: pusula(y), dogru: y, secenekler: YONLER, boyut: 'orta' }; }) }] },
  doga: { ad: 'Doğada Hayat', renk: '#22a447', simge: 'Doğa', acik: 'Doğal ve yapay, kirlilik, afetler.',
    sorular: [
      ['Hangisi doğal bir unsurdur?', 'Dağ', ['Köprü', 'Bina']],
      ['Hangisi insan yapımı (yapay) bir unsurdur?', 'Baraj', ['Göl', 'Orman']],
      ['Çevre kirliliğini önlemek için ne yaparız?', 'Atıkları geri dönüşüme ayırırız', ['Çöpleri yere atarız', 'Suyu kirletiriz']],
      ['Deprem anında ne yaparız?', 'Çök, kapan, tutun', ['Balkona koşarız', 'Asansöre bineriz']],
      ['Ağaç dikmek doğaya nasıl katkı sağlar?', 'Havayı temizler', ['Havayı kirletir', 'Suyu azaltır']],
      ['Sel ve heyelan gibi olaylara ne denir?', 'Doğal afet', ['Bayram', 'Mevsim']],
    ],
    dy: [['Orman yangınlarının çoğu insan dikkatsizliğinden çıkar.', true], ['Musluğu açık bırakmak su tasarrufudur.', false], ['Bitkiler ve hayvanlar doğanın dengesini sağlar.', true], ['Pilleri toprağa gömmek çevreyi korur.', false]],
    siniflar: [{ id: 'dogalyapay', ad: 'Doğal mı, Yapay mı?', acik: 'Doğal ve insan yapımı unsurları ayır.', soru: 'doğal mı, yapay mı?', secenekler: ['Doğal', 'Yapay'],
      liste: [['Dağ', 'Doğal'], ['Irmak', 'Doğal'], ['Orman', 'Doğal'], ['Göl', 'Doğal'], ['Mağara', 'Doğal'], ['Köprü', 'Yapay'], ['Bina', 'Yapay'], ['Baraj', 'Yapay'], ['Yol', 'Yapay'], ['Park', 'Yapay']] }] },
};

dersKaydet(3, { on: 's3-hb', ad: 'Hayat Bilgisi', renk: '#16a34a', simge: 'Hayat', konular: bankaKonular(UNITE), acik: 'Okul, aile, sağlık, güvenlik, yönler, doğa', yazi: 'Okul, ev, sağlık, güvenlik, ülkemiz ve doğa.' });
}
