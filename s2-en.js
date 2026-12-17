// Harf Bahçesi — 2. sınıf İngilizce
{
const { coktan, yaris, bolum } = window.MOTOR;
const { karistir, sec, esc } = window.HB.ortak;
const EN = 'en-US';

const KELIME = {
  selam: { ad: 'Selamlaşma', renk: '#12a39a', simge: 'Hello!', acik: 'Merhaba, günaydın, teşekkürler.', l: [['Hello', 'Merhaba'], ['Goodbye', 'Hoşça kal'], ['Good morning', 'Günaydın'], ['Good night', 'İyi geceler'], ['Thank you', 'Teşekkür ederim'], ['How are you?', 'Nasılsın?'], ['I am fine', 'İyiyim'], ['What is your name?', 'Adın ne?'], ['Nice to meet you', 'Tanıştığıma memnun oldum'], ['See you', 'Görüşürüz']] },
  sayilar: { ad: 'Numbers', renk: '#ff5d5d', simge: '1 2 3', acik: 'One, two, three… ten.', sayi: true, l: [['one', '1'], ['two', '2'], ['three', '3'], ['four', '4'], ['five', '5'], ['six', '6'], ['seven', '7'], ['eight', '8'], ['nine', '9'], ['ten', '10']] },
  renkler: { ad: 'Colors', renk: '#8b5cf6', simge: 'Red', acik: 'Red, blue, yellow…', renkMi: true, l: [['red', 'kırmızı', '#ef4444'], ['blue', 'mavi', '#3b82f6'], ['yellow', 'sarı', '#facc15'], ['green', 'yeşil', '#22c55e'], ['orange', 'turuncu', '#f97316'], ['purple', 'mor', '#8b5cf6'], ['pink', 'pembe', '#f472b6'], ['black', 'siyah', '#111827'], ['white', 'beyaz', '#ffffff'], ['brown', 'kahverengi', '#92400e']] },
  sinif: { ad: 'In the Classroom', renk: '#2f80ed', simge: 'Pen', acik: 'Kalem, kitap, sıra; komutlar.', l: [['pen', 'tükenmez kalem'], ['pencil', 'kurşun kalem'], ['book', 'kitap'], ['bag', 'çanta'], ['eraser', 'silgi'], ['ruler', 'cetvel'], ['desk', 'sıra'], ['chair', 'sandalye'], ['board', 'tahta'], ['notebook', 'defter'], ['Sit down', 'Otur'], ['Stand up', 'Ayağa kalk'], ['Open the door', 'Kapıyı aç'], ['Close the window', 'Pencereyi kapat']] },
  vucut: { ad: 'Body Parts', renk: '#f59e0b', simge: 'Eye', acik: 'Baş, göz, kulak, el…', l: [['head', 'baş'], ['eye', 'göz'], ['ear', 'kulak'], ['nose', 'burun'], ['mouth', 'ağız'], ['hand', 'el'], ['arm', 'kol'], ['leg', 'bacak'], ['foot', 'ayak'], ['hair', 'saç']] },
  hayvan: { ad: 'Animals', renk: '#16a34a', simge: 'Cat', acik: 'Kedi, köpek, kuş…', l: [['cat', 'kedi'], ['dog', 'köpek'], ['bird', 'kuş'], ['fish', 'balık'], ['rabbit', 'tavşan'], ['horse', 'at'], ['cow', 'inek'], ['lion', 'aslan'], ['elephant', 'fil'], ['monkey', 'maymun'], ['duck', 'ördek'], ['turtle', 'kaplumbağa']] },
  meyve: { ad: 'Fruit', renk: '#db2777', simge: 'Apple', acik: 'Elma, muz, çilek…', l: [['apple', 'elma'], ['banana', 'muz'], ['orange', 'portakal'], ['strawberry', 'çilek'], ['grapes', 'üzüm'], ['watermelon', 'karpuz'], ['pear', 'armut'], ['cherry', 'kiraz'], ['lemon', 'limon'], ['peach', 'şeftali']] },
};
const kutuRenk = r => `<span class="renk-kutu" style="background:${r}"></span>`;

const KONULAR = Object.entries(KELIME).map(([id, k]) => {
  const l = k.l;
  const yanlis = (dogru, i) => karistir(l.filter(x => x[i] !== dogru).map(x => x[i])).slice(0, 2);
  const oyunlar = [
    { id: 'dinle', ad: 'Listen and Choose', acik: 'Dinle, doğru cevabı seç.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => {
      const x = s[i];
      if (k.renkMi) return { soru: 'Dinle ve doğru rengi seç.', oku: x[0], dil: EN, hiz: 0.8, dogru: x[0], secenekler: [x[0], ...yanlis(x[0], 0)], etiket: v => kutuRenk(l.find(y => y[0] === v)[2]), sonra: null };
      if (k.sayi) return { soru: 'Dinle ve sayıyı seç.', oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1), ...yanlis(x[1], 1)].slice(0, 4) };
      return { soru: 'Dinle. Türkçesi hangisi?', oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: x[1].length > 12 ? 'uzun' : 'orta' };
    }); } },
    { id: 'turkce', ad: 'Türkçesi Ne?', acik: 'İngilizce kelimenin anlamını bul.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => { const x = s[i]; return { soru: `<b lang="en">${esc(x[0])}</b> ne demek?`, oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: x[1].length > 12 ? 'uzun' : 'orta' }; }); } },
    { id: 'ingilizce', ad: 'İngilizcesi Ne?', acik: 'Türkçe kelimenin İngilizcesini bul.', calis: (al, a) => { const s = karistir(l); coktan(al, a, Math.min(8, s.length), i => { const x = s[i]; return { soru: `<b>${esc(x[1])}</b> İngilizcede nasıl söylenir?`, dogru: x[0], secenekler: [x[0], ...yanlis(x[0], 0)], boyut: x[0].length > 12 ? 'uzun' : 'orta' }; }); } },
    { id: 'yaris', ad: 'Word Race', acik: 'Duyduğun kelimenin Türkçesini ilk bulan takım çeker.', calis: (al, a) => { const s = karistir(l.filter(x => x[1].length <= 12)); let i = 0; yaris(al, a, () => { const x = s[i++ % s.length]; return { soru: 'Listen! Türkçesi ne?', oku: x[0], dil: EN, hiz: 0.8, dogru: x[1], secenekler: [x[1], ...yanlis(x[1], 1)], boyut: 'orta' }; }); } },
  ];
  return { id, ad: k.ad, renk: k.renk, simge: k.simge, acik: k.acik, oyunlar };
});

bolum({ on: 's2-en', baslik: '2. Sınıf İngilizce', yazi: 'Dinle, tekrar et, eşleştir. Kelimeler İngilizce sesle okunur.', konular: KONULAR });
(window.SINIF2 = window.SINIF2 || []).push({ on: 's2-en', ad: 'İngilizce', renk: '#8b5cf6', simge: 'ABC', konular: KONULAR, acik: 'Renkler, sayılar, hayvanlar, meyveler' });
}
