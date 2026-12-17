// Harf Bahçesi — 3. sınıf İngilizce
{
const { enKonular, dersKaydet } = window.MOTOR;

const KELIME = {
  aile: { ad: 'My Family', renk: '#db2777', simge: 'Family', acik: 'Anne, baba, kardeş, dede…', l: [['mother', 'anne'], ['father', 'baba'], ['sister', 'kız kardeş'], ['brother', 'erkek kardeş'], ['grandmother', 'büyükanne'], ['grandfather', 'büyükbaba'], ['uncle', 'amca / dayı'], ['aunt', 'hala / teyze'], ['baby', 'bebek'], ['cousin', 'kuzen']],
    cumle: [['This is my mother.', 'Bu benim annem.', ['Bu benim babam.', 'Annem evde.']], ['I have a brother.', 'Bir erkek kardeşim var.', ['Bir kız kardeşim var.', 'Kardeşim yok.']], ['My grandfather is old.', 'Büyükbabam yaşlı.', ['Büyükbabam genç.', 'Büyükannem yaşlı.']]] },
  duygu: { ad: 'Feelings', renk: '#f59e0b', simge: 'Happy', acik: 'Mutlu, üzgün, kızgın…', l: [['happy', 'mutlu'], ['sad', 'üzgün'], ['angry', 'kızgın'], ['tired', 'yorgun'], ['hungry', 'aç'], ['thirsty', 'susamış'], ['scared', 'korkmuş'], ['bored', 'sıkılmış'], ['sleepy', 'uykulu'], ['excited', 'heyecanlı']],
    cumle: [['I am happy.', 'Ben mutluyum.', ['Ben üzgünüm.', 'O mutlu.']], ['Are you hungry?', 'Aç mısın?', ['Yorgun musun?', 'Ben açım.']], ['She is tired.', 'O yorgun.', ['Ben yorgunum.', 'O mutlu.']]] },
  oyuncak: { ad: 'Toys and Games', renk: '#ff5d5d', simge: 'Toys', acik: 'Top, bebek, uçurtma…', l: [['ball', 'top'], ['doll', 'oyuncak bebek'], ['teddy bear', 'oyuncak ayı'], ['kite', 'uçurtma'], ['car', 'araba'], ['train', 'tren'], ['puzzle', 'yapboz'], ['robot', 'robot'], ['balloon', 'balon'], ['blocks', 'bloklar']],
    cumle: [['I have a red ball.', 'Kırmızı bir topum var.', ['Mavi bir topum var.', 'Kırmızı bir uçurtmam var.']], ['Let’s play with the kite.', 'Hadi uçurtmayla oynayalım.', ['Hadi topla oynayalım.', 'Uçurtmam yok.']]] },
  ev: { ad: 'My House', renk: '#16a34a', simge: 'House', acik: 'Mutfak, yatak odası, banyo…', l: [['kitchen', 'mutfak'], ['bedroom', 'yatak odası'], ['bathroom', 'banyo'], ['living room', 'oturma odası'], ['garden', 'bahçe'], ['bed', 'yatak'], ['table', 'masa'], ['sofa', 'kanepe'], ['door', 'kapı'], ['window', 'pencere']],
    cumle: [['The cat is in the kitchen.', 'Kedi mutfakta.', ['Kedi bahçede.', 'Köpek mutfakta.']], ['My bed is big.', 'Yatağım büyük.', ['Yatağım küçük.', 'Masam büyük.']]] },
  sehir: { ad: 'In My City', renk: '#2f80ed', simge: 'City', acik: 'Okul, hastane, park…', l: [['school', 'okul'], ['hospital', 'hastane'], ['park', 'park'], ['bank', 'banka'], ['zoo', 'hayvanat bahçesi'], ['library', 'kütüphane'], ['market', 'market'], ['cinema', 'sinema'], ['museum', 'müze'], ['bakery', 'fırın']],
    cumle: [['Where is the hospital?', 'Hastane nerede?', ['Okul nerede?', 'Hastane burada.']], ['The park is next to the school.', 'Park okulun yanında.', ['Okul parkın içinde.', 'Park çok büyük.']]] },
  ulasim: { ad: 'Transportation', renk: '#0e7490', simge: 'Bus', acik: 'Otobüs, tren, uçak…', l: [['bus', 'otobüs'], ['car', 'araba'], ['train', 'tren'], ['plane', 'uçak'], ['ship', 'gemi'], ['bike', 'bisiklet'], ['taxi', 'taksi'], ['helicopter', 'helikopter'], ['boat', 'kayık'], ['motorbike', 'motosiklet']],
    cumle: [['I go to school by bus.', 'Okula otobüsle giderim.', ['Okula yürüyerek giderim.', 'Okula arabayla giderim.']], ['The plane is fast.', 'Uçak hızlıdır.', ['Uçak yavaştır.', 'Tren hızlıdır.']]] },
  hava: { ad: 'Weather', renk: '#64748b', simge: 'Sunny', acik: 'Güneşli, yağmurlu, karlı…', l: [['sunny', 'güneşli'], ['rainy', 'yağmurlu'], ['snowy', 'karlı'], ['cloudy', 'bulutlu'], ['windy', 'rüzgârlı'], ['hot', 'sıcak'], ['cold', 'soğuk'], ['warm', 'ılık'], ['stormy', 'fırtınalı'], ['foggy', 'sisli']],
    cumle: [['It is sunny today.', 'Bugün hava güneşli.', ['Bugün hava yağmurlu.', 'Yarın hava güneşli.']], ['How is the weather?', 'Hava nasıl?', ['Hava sıcak.', 'Nasılsın?']]] },
};

dersKaydet(3, { on: 's3-en', ad: 'İngilizce', renk: '#8b5cf6', simge: 'ABC', konular: enKonular(KELIME), acik: 'Aile, duygular, ev, şehir, ulaşım, hava', yazi: 'Kelime ve kısa cümleler. İngilizce sesle okunur.' });
}
