const TURKEY_GEOJSON_DATASET = {
    type: "FeatureCollection",
    features: [
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [38.3167, 37.4819] },
            properties: {
                name: "Atatürk Barajı",
                category: "Mühendislik & Enerji",
                difficulty: "Orta",
                elevation: "542 m",
                region: "Güneydoğu Anadolu",
                clue: "Fırat Nehri üzerinde kurulu, Türkiye'nin en büyük dolgu hacmine sahip hidroelektrik barajıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [38.9225, 37.2231] },
            properties: {
                name: "Göbeklitepe Arkeolojik Alanı",
                category: "Tarih & Kültür",
                difficulty: "Kolay",
                elevation: "760 m",
                region: "Güneydoğu Anadolu",
                clue: "Günümüzden yaklaşık 12.000 yıl öncesine tarihlenen, T biçimli dikilitaşlarıyla bilinen dünyanın en eski tapınak yerleşkesidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [32.8369, 39.9250] },
            properties: {
                name: "Anıtkabir (Rasattepe)",
                category: "Anıt & Kent",
                difficulty: "Kolay",
                elevation: "906 m",
                region: "İç Anadolu",
                clue: "Adını geçmişte üzerinde bulunan gözlem istasyonundan alan Rasattepe'de konumlanan anıt mezardır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [27.3414, 37.9411] },
            properties: {
                name: "Efes Antik Kenti",
                category: "Antik Kent",
                difficulty: "Kolay",
                elevation: "25 m",
                region: "Ege Bölgesi",
                clue: "Celsus Kütüphanesi ve 25.000 kişilik antik tiyatrosuyla ünlü, alüvyonlarla denizden uzaklaşmış antik liman kentidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [38.7408, 37.9806] },
            properties: {
                name: "Nemrut Dağı Tümülüsü",
                category: "Jeomorfoloji & Tarih",
                difficulty: "Orta",
                elevation: "2.150 m",
                region: "Güneydoğu Anadolu",
                clue: "Kommagene Kralı I. Antiochos tarafından yaptırılan devasa kireçtaşı heykellere ev sahipliği yapan zirvedir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [33.3833, 38.7500] },
            properties: {
                name: "Tuz Gölü",
                category: "Hidrografya",
                difficulty: "Kolay",
                elevation: "905 m",
                region: "İç Anadolu",
                clue: "Üç ilin sınırlarının kesişiminde yer alan, kapalı havza özelliğindeki sığ tektonik göldür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [34.8289, 38.6431] },
            properties: {
                name: "Göreme Açık Hava Müzesi",
                category: "Jeolojik Oluşum",
                difficulty: "Kolay",
                elevation: "1.120 m",
                region: "İç Anadolu",
                clue: "Volkanik tüflerin akarsu ve rüzgar erozyonuyla aşınması sonucu oluşan peribacaları ve kaya kiliseleriyle ünlü vadidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.1208, 37.9250] },
            properties: {
                name: "Pamukkale Travertenleri",
                category: "Jeomorfoloji",
                difficulty: "Kolay",
                elevation: "365 m",
                region: "Ege Bölgesi",
                clue: "Termal kaynak sularının çökelttiği beyaz kalsiyum karbonat terasları ve hemen üzerindeki Hierapolis antik kentiyle bilinir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [39.6583, 40.6900] },
            properties: {
                name: "Sümela Manastırı",
                category: "Tarihi Yapı",
                difficulty: "Orta",
                elevation: "1.150 m",
                region: "Karadeniz Bölgesi",
                clue: "Altındere Vadisi'ne hakim sarp bir kaya yamacına inşa edilmiş tarihi Rum Ortodoks manastır kompleksidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [44.1292, 39.5203] },
            properties: {
                name: "İshak Paşa Sarayı",
                category: "Tarihi Yapı",
                difficulty: "Zor",
                elevation: "1.950 m",
                region: "Doğu Anadolu",
                clue: "Doğubayazıt ovasına hakim yüksek bir tepe üzerinde kurulu, merkezi ısıtma sistemine sahip Osmanlı sarayıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [26.2186, 40.0503] },
            properties: {
                name: "Çanakkale Şehitler Abidesi",
                category: "Anıt & Coğrafya",
                difficulty: "Orta",
                elevation: "45 m",
                region: "Marmara Bölgesi",
                clue: "Gelibolu Yarımadası'nın en güney ucunda, Morto Koyu önündeki Hisarlık Tepe üzerinde yükselen anıttır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [42.9522, 38.3414] },
            properties: {
                name: "Akdamar Adası",
                category: "Hidrografya & Tarih",
                difficulty: "Zor",
                elevation: "1.650 m",
                region: "Doğu Anadolu",
                clue: "Türkiye'nin en büyük sodalı gölünün güney kıyısına yakın konumlanan ve 10. yüzyıl taş kabartmalı kilisesiyle tanınan adadır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [44.2983, 39.7025] },
            properties: {
                name: "Ağrı Dağı Zirvesi",
                category: "Jeodezi & Zirve",
                difficulty: "Kolay",
                elevation: "5.137 m",
                region: "Doğu Anadolu",
                clue: "Üzerinde kalıcı takke buzulu bulunduran, Türkiye'nin en yüksek rakımlı volkanik dağıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [35.4469, 38.5319] },
            properties: {
                name: "Erciyes Dağı Zirvesi",
                category: "Jeodezi & Zirve",
                difficulty: "Orta",
                elevation: "3.917 m",
                region: "İç Anadolu",
                clue: "İç Anadolu Bölgesi'nin en yüksek dağı olan ve Kapadokya tüf tabakalarının oluşumunda rol oynayan sönmüş stratovolkandır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.2219, 40.0703] },
            properties: {
                name: "Uludağ Zirvesi",
                category: "Jeodezi & Zirve",
                difficulty: "Orta",
                elevation: "2.543 m",
                region: "Marmara Bölgesi",
                clue: "Antik çağda Mysia Olympos'u olarak bilinen, Marmara Bölgesi'nin en yüksek kütlesidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [41.1614, 40.8364] },
            properties: {
                name: "Kaçkar Dağı Zirvesi",
                category: "Jeodezi & Zirve",
                difficulty: "Zor",
                elevation: "3.937 m",
                region: "Karadeniz Bölgesi",
                clue: "Doğu Karadeniz sıradağlarının en yüksek noktasıdır; buzul vadileri ve sirk gölleriyle karakteristik bir jeomorfoloji sunar."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.6789, 37.5514] },
            properties: {
                name: "Salda Gölü",
                category: "Hidrografya",
                difficulty: "Orta",
                elevation: "1.140 m",
                region: "Akdeniz Bölgesi",
                clue: "Beyaz hidromanyezit kumsalları ve Mars'taki Jezero Krateri ile benzer mineral yapısıyla tanınan derin tektonik göldür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [31.5167, 37.7667] },
            properties: {
                name: "Beyşehir Gölü",
                category: "Hidrografya",
                difficulty: "Orta",
                elevation: "1.123 m",
                region: "Akdeniz Bölgesi",
                clue: "Göller Yöresi'nde yer alan, içerisindeki çok sayıda adacıkla dikkat çeken Türkiye'nin en büyük tatlı su gölüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [43.2500, 41.0500] },
            properties: {
                name: "Çıldır Gölü",
                category: "Hidrografya",
                difficulty: "Zor",
                elevation: "1.959 m",
                region: "Doğu Anadolu",
                clue: "Kış aylarında yüzeyi tamamen kalın bir buz tabakasıyla kaplanan yüksek platodaki tektonik set gölüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [40.2936, 40.6194] },
            properties: {
                name: "Uzungöl",
                category: "Jeomorfoloji",
                difficulty: "Orta",
                elevation: "1.090 m",
                region: "Karadeniz Bölgesi",
                clue: "Haldizen Deresi vadisinde yamaçlardan düşen kayaların dere önünü kapatmasıyla oluşmuş heyelan set gölüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [27.4583, 37.5000] },
            properties: {
                name: "Bafa Gölü",
                category: "Hidrografya",
                difficulty: "Zor",
                elevation: "2 m",
                region: "Ege Bölgesi",
                clue: "Büyük Menderes Nehri'nin taşıdığı alüvyonların eski Latmos Körfezi'nin önünü kapatmasıyla oluşmuş alüvyal set gölüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [38.7556, 38.8069] },
            properties: {
                name: "Keban Barajı",
                category: "Mühendislik & Enerji",
                difficulty: "Zor",
                elevation: "845 m",
                region: "Doğu Anadolu",
                clue: "Karasu ve Murat nehirlerinin birleştiği derin boğazda inşa edilen Türkiye'nin ilk dev hidroelektrik santrallerindendir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [41.5225, 40.8181] },
            properties: {
                name: "Yusufeli Barajı",
                category: "Mühendislik & Enerji",
                difficulty: "Zor",
                elevation: "710 m",
                region: "Karadeniz Bölgesi",
                clue: "Çoruh Nehri üzerinde 275 metre gövde yüksekliğiyle inşa edilen, Türkiye'nin en yüksek çift eğrilikli beton kemer barajıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [26.6367, 40.3408] },
            properties: {
                name: "1915 Çanakkale Köprüsü",
                category: "Ulaşım & Mühendislik",
                difficulty: "Orta",
                elevation: "334 m (Kule)",
                region: "Marmara Bölgesi",
                clue: "2.023 metrelik orta açıklığı ile dünyanın en uzun orta açıklıklı asma köprüsü unvanına sahip boğaz geçişidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.5153, 40.7550] },
            properties: {
                name: "Osmangazi Köprüsü",
                category: "Ulaşım & Mühendislik",
                difficulty: "Orta",
                elevation: "252 m (Kule)",
                region: "Marmara Bölgesi",
                clue: "İzmit Körfezi'nin en dar noktası olan Dil Burnu ile Hersek Burnu arasında inşa edilmiş asma köprüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.1114, 41.2028] },
            properties: {
                name: "Yavuz Sultan Selim Köprüsü",
                category: "Ulaşım & Mühendislik",
                difficulty: "Orta",
                elevation: "322 m (Kule)",
                region: "Marmara Bölgesi",
                clue: "İstanbul Boğazı'nın Karadeniz çıkışına yakın konumda yer alan, karayolu ve demiryolunu aynı tabliyede taşıyan hibrit köprüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [39.4036, 40.6656] },
            properties: {
                name: "Yeni Zigana Tüneli",
                category: "Ulaşım & Mühendislik",
                difficulty: "Zor",
                elevation: "1.250 m",
                region: "Karadeniz Bölgesi",
                clue: "14,5 kilometrelik çift tüp uzunluğuyla Doğu Karadeniz kıyısını iç kesimlere bağlayan Türkiye'nin en uzun karayolu tünelidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [34.9431, 42.0986] },
            properties: {
                name: "İnceburun (En Kuzey Nokta)",
                category: "Jeodezi & Uç Nokta",
                difficulty: "Orta",
                elevation: "15 m",
                region: "Karadeniz Bölgesi",
                clue: "42° 06' Kuzey enlemiyle Anadolu yarımadasının en kuzey ucunu oluşturan volkanik burundur."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [26.0639, 39.4792] },
            properties: {
                name: "Baba Burnu (En Batı Nokta)",
                category: "Jeodezi & Uç Nokta",
                difficulty: "Zor",
                elevation: "20 m",
                region: "Ege Bölgesi",
                clue: "26° 04' Doğu boylamıyla hem Türkiye anakarasının hem de Asya kıtasının en batı ucunu oluşturan noktadır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [44.8050, 39.6542] },
            properties: {
                name: "Dilucu (En Doğu Uç)",
                category: "Jeodezi & Uç Nokta",
                difficulty: "Zor",
                elevation: "815 m",
                region: "Doğu Anadolu",
                clue: "44° 48' Doğu boylamında, Aras Nehri koridorunda Türkiye'nin en doğu ucunu oluşturan sınır noktasıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [29.1153, 36.5494] },
            properties: {
                name: "Ölüdeniz Lagünü",
                category: "Kıyı Jeomorfolojisi",
                difficulty: "Kolay",
                elevation: "0 m",
                region: "Akdeniz Bölgesi",
                clue: "Babadağ eteklerinde kıyı okunun bir koyun önünü kapatmasıyla oluşmuş durgun deniz kulağıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [31.4547, 36.8131] },
            properties: {
                name: "Manavgat Şelalesi",
                category: "Hidrografya",
                difficulty: "Orta",
                elevation: "35 m",
                region: "Akdeniz Bölgesi",
                clue: "Karstik yeraltı kaynaklarıyla beslenen nehrin, konglomera tabakaları üzerinden geniş bir cepheyle döküldüğü şelaledir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [31.1722, 36.9389] },
            properties: {
                name: "Aspendos Antik Tiyatrosu",
                category: "Antik Kent",
                difficulty: "Orta",
                elevation: "40 m",
                region: "Akdeniz Bölgesi",
                clue: "Akdeniz havzasında sahne binasıyla birlikte günümüze en sağlam ulaşmış Roma dönemi açık hava tiyatrosudur."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [34.6153, 40.0197] },
            properties: {
                name: "Hattuşa Antik Kenti",
                category: "Antik Kent",
                difficulty: "Orta",
                elevation: "1.050 m",
                region: "Karadeniz Bölgesi",
                clue: "Aslanlı Kapı, Yer Kapı ve çivi yazılı tablet arşivleriyle bilinen Hitit İmparatorluğu'nun başkentidir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [43.5728, 40.5075] },
            properties: {
                name: "Ani Arkeolojik Alanı",
                category: "Tarih & Kültür",
                difficulty: "Zor",
                elevation: "1.460 m",
                region: "Doğu Anadolu",
                clue: "Arpaçay kanyonunun batı platosunda, sınır hattı üzerinde yer alan Orta Çağ ticaret kenti kalıntılarıdır."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [26.2389, 39.9575] },
            properties: {
                name: "Troya (Truva) Antik Kenti",
                category: "Antik Kent",
                difficulty: "Orta",
                elevation: "30 m",
                region: "Marmara Bölgesi",
                clue: "Çanakkale Boğazı'nın Ege girişine hakim Hisarlık Tepesi'nde 9 farklı yerleşim katmanından oluşan höyüktür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [32.6942, 41.2508] },
            properties: {
                name: "Safranbolu Tarihi Evleri",
                category: "Kültürel Miras",
                difficulty: "Orta",
                elevation: "480 m",
                region: "Karadeniz Bölgesi",
                clue: "Kanyon vadiler içinde birbirinin manzarasını kapatmayacak şekilde konumlanan geleneksel Osmanlı ahşap karkas evleriyle ünlüdür."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [34.3036, 38.2533] },
            properties: {
                name: "Ihlara Vadisi",
                category: "Jeomorfoloji",
                difficulty: "Zor",
                elevation: "1.180 m",
                region: "İç Anadolu",
                clue: "Hasan Dağı'ndan çıkan volkanik kayaçların Melendiz Çayı tarafından 14 kilometre boyunca derince aşındırılmasıyla oluşmuş kanyondur."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [37.8661, 37.0586] },
            properties: {
                name: "Zeugma Antik Kenti",
                category: "Antik Kent",
                difficulty: "Zor",
                elevation: "380 m",
                region: "Güneydoğu Anadolu",
                clue: "Fırat Nehri kıyısında Roma döneminin önemli sınır garnizonu olan ve Çingene Kızı mozaiğiyle tanınan antik kenttir."
            }
        },
        {
            type: "Feature",
            geometry: { type: "Point", coordinates: [41.4125, 37.7117] },
            properties: {
                name: "Hasankeyf Tarihi Yerleşimi",
                category: "Tarih & Hidrografya",
                difficulty: "Zor",
                elevation: "520 m",
                region: "Güneydoğu Anadolu",
                clue: "Dicle Nehri kıyısındaki kalker kayalıklara oyulmuş mağara yerleşimleri ve tarihi köprü ayaklarıyla bilinen antik yerleşkedir."
            }
        }
    ]
};

function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function createGameStateController(totalRounds = 8, initialTime = 75, initialLives = 3) {
    let score = 0;
    let lives = initialLives;
    let timeLeft = initialTime;
    let currentIndex = 0;
    let questions = [];
    let roundLogs = [];
    let roundStartTime = 0;
    let lastSessionNames = new Set();
    let highScore = Number(localStorage.getItem("geoturkiye_highscore")) || 0;

    return {
        initSession(datasetFeatures) {
            score = 0;
            lives = initialLives;
            timeLeft = initialTime;
            currentIndex = 0;
            roundLogs = [];

            const unseen = datasetFeatures.filter(f => !lastSessionNames.has(f.properties.name));
            const seen = datasetFeatures.filter(f => lastSessionNames.has(f.properties.name));
            const pool = [...shuffleArray(unseen), ...shuffleArray(seen)];

            questions = shuffleArray(pool.slice(0, totalRounds));
            lastSessionNames = new Set(questions.map(q => q.properties.name));
            roundStartTime = Date.now();
        },
        getCurrentQuestion() {
            return questions[currentIndex] || null;
        },
        decrementTimer() {
            timeLeft = Math.max(0, timeLeft - 1);
            return timeLeft;
        },
        evaluateGuess(guessLatLng) {
            const target = questions[currentIndex];
            const [targetLon, targetLat] = target.geometry.coordinates;

            const fromPt = turf.point([guessLatLng.lng, guessLatLng.lat]);
            const toPt = turf.point([targetLon, targetLat]);
            const distanceKm = turf.distance(fromPt, toPt, { units: "kilometers" });
            const bearingDeg = turf.bearing(fromPt, toPt);

            const elapsedSec = Math.max(1, Math.round((Date.now() - roundStartTime) / 1000));
            let roundPoints = 0;
            let timeBonus = 0;
            let lifeLost = false;

            if (distanceKm <= 15) {
                roundPoints = 1000;
                timeBonus = 5;
                timeLeft += timeBonus;
            } else {
                roundPoints = Math.max(0, Math.round(1000 * Math.exp(-distanceKm / 180)));
            }

            if (elapsedSec < 15 && roundPoints > 200) {
                roundPoints += (15 - elapsedSec) * 10;
            }

            if (distanceKm > 250) {
                lives = Math.max(0, lives - 1);
                lifeLost = true;
            }

            score += roundPoints;
            if (score > highScore) {
                highScore = score;
                localStorage.setItem("geoturkiye_highscore", String(highScore));
            }

            roundLogs.push({
                name: target.properties.name,
                distanceKm: Number(distanceKm.toFixed(1)),
                elapsedSec,
                points: roundPoints
            });

            return {
                targetLatLng: [targetLat, targetLon],
                targetProps: target.properties,
                distanceKm,
                bearingDeg,
                roundPoints,
                timeBonus,
                lifeLost
            };
        },
        advanceRound() {
            currentIndex += 1;
            roundStartTime = Date.now();
            return currentIndex < questions.length && lives > 0 && timeLeft > 0;
        },
        getSnapshot() {
            return {
                score,
                lives,
                timeLeft,
                roundNumber: currentIndex + 1,
                totalRounds: questions.length,
                highScore,
                roundLogs
            };
        }
    };
}

const gameState = createGameStateController(8, 75, 3);
let map;
let baseNoLabelsLayer;
let labelsRevealLayer;
let guessMarker = null;
let targetMarker = null;
let connectionLine = null;
let accuracyCircle = null;
let selectedLatLng = null;
let isAwaitingNext = false;
let timerInterval = null;
let resultsChart = null;

const dom = {
    roundDisplay: document.getElementById("round-display"),
    timerDisplay: document.getElementById("timer-display"),
    timerContainer: document.getElementById("timer-container"),
    livesDisplay: document.getElementById("lives-display"),
    scoreDisplay: document.getElementById("score-display"),
    highscoreDisplay: document.getElementById("highscore-display"),
    clueCategory: document.getElementById("clue-category"),
    clueDifficulty: document.getElementById("clue-difficulty"),
    clueTitle: document.getElementById("clue-title"),
    clueElevation: document.getElementById("clue-elevation"),
    clueRegion: document.getElementById("clue-region"),
    clueText: document.getElementById("clue-text"),
    feedbackPanel: document.getElementById("feedback-panel"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackDistance: document.getElementById("feedback-distance"),
    feedbackBearing: document.getElementById("feedback-bearing"),
    feedbackPoints: document.getElementById("feedback-points"),
    confirmBtn: document.getElementById("confirm-btn"),
    nextBtn: document.getElementById("next-btn"),
    resetViewBtn: document.getElementById("reset-view-btn"),
    startModal: document.getElementById("start-modal"),
    startBtn: document.getElementById("start-btn"),
    gameoverModal: document.getElementById("gameover-modal"),
    restartBtn: document.getElementById("restart-btn"),
    finalScore: document.getElementById("final-score"),
    finalAvgError: document.getElementById("final-avg-error"),
    finalHighscore: document.getElementById("final-highscore")
};

function initMap() {
    map = L.map("map", {
        center: [39.0, 35.2],
        zoom: 6,
        minZoom: 5,
        maxZoom: 16
    });

    baseNoLabelsLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics" }
    ).addTo(map);

    labelsRevealLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Labels &copy; Esri" }
    );

    map.on("click", handleMapClick);
}

function handleMapClick(e) {
    if (isAwaitingNext) return;

    selectedLatLng = e.latlng;
    if (guessMarker) {
        guessMarker.setLatLng(selectedLatLng);
    } else {
        guessMarker = L.marker(selectedLatLng).addTo(map);
    }

    dom.confirmBtn.disabled = false;
    dom.confirmBtn.textContent = "Tahmini Onayla (Enter)";
}

function bearingToCardinal(deg) {
    const normalized = (deg + 360) % 360;
    const dirs = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
    return dirs[Math.round(normalized / 45) % 8];
}

function updateHUD() {
    const snap = gameState.getSnapshot();
    dom.roundDisplay.textContent = `${snap.roundNumber} / ${snap.totalRounds}`;
    dom.timerDisplay.textContent = `${snap.timeLeft}s`;
    dom.livesDisplay.textContent = "❤️".repeat(snap.lives) + "🖤".repeat(3 - snap.lives);
    dom.scoreDisplay.textContent = snap.score;
    dom.highscoreDisplay.textContent = snap.highScore;

    if (snap.timeLeft <= 15) {
        dom.timerContainer.classList.add("timer-danger");
    } else {
        dom.timerContainer.classList.remove("timer-danger");
    }
}

function loadCurrentRoundUI() {
    isAwaitingNext = false;
    selectedLatLng = null;

    if (guessMarker) { map.removeLayer(guessMarker); guessMarker = null; }
    if (targetMarker) { map.removeLayer(targetMarker); targetMarker = null; }
    if (connectionLine) { map.removeLayer(connectionLine); connectionLine = null; }
    if (accuracyCircle) { map.removeLayer(accuracyCircle); accuracyCircle = null; }
    if (map.hasLayer(labelsRevealLayer)) { map.removeLayer(labelsRevealLayer); }

    const q = gameState.getCurrentQuestion();
    dom.clueCategory.textContent = q.properties.category;
    dom.clueDifficulty.textContent = `Seviye: ${q.properties.difficulty}`;
    dom.clueTitle.textContent = q.properties.name;
    dom.clueElevation.textContent = q.properties.elevation;
    dom.clueRegion.textContent = q.properties.region;
    dom.clueText.textContent = q.properties.clue;

    dom.feedbackPanel.className = "feedback-panel hidden";
    dom.confirmBtn.classList.remove("hidden");
    dom.confirmBtn.disabled = true;
    dom.confirmBtn.textContent = "Haritadan Konum Seçin";
    dom.nextBtn.classList.add("hidden");

    map.flyTo([39.0, 35.2], 6, { duration: 0.7 });
    updateHUD();
}

function handleConfirmGuess() {
    if (!selectedLatLng || isAwaitingNext) return;
    isAwaitingNext = true;

    const result = gameState.evaluateGuess(selectedLatLng);
    labelsRevealLayer.addTo(map);

    targetMarker = L.circleMarker(result.targetLatLng, {
        radius: 9,
        fillColor: "#22c55e",
        color: "#ffffff",
        weight: 2,
        fillOpacity: 1
    }).addTo(map).bindPopup(`<strong>${result.targetProps.name}</strong>`).openPopup();

    connectionLine = L.polyline([selectedLatLng, result.targetLatLng], {
        color: "#f59e0b",
        weight: 3,
        dashArray: "6, 8"
    }).addTo(map);

    accuracyCircle = L.circle(result.targetLatLng, {
        radius: result.distanceKm * 1000,
        color: "#38bdf8",
        fillOpacity: 0.08,
        weight: 1
    }).addTo(map);

    map.fitBounds(connectionLine.getBounds(), { padding: [60, 60], maxZoom: 9 });

    const cardinal = bearingToCardinal(result.bearingDeg);
    dom.feedbackPanel.classList.remove("hidden");

    if (result.distanceKm <= 35) {
        dom.feedbackPanel.classList.add("feedback-good");
        dom.feedbackTitle.textContent = "Mükemmel Mekansal İsabet!";
    } else if (result.distanceKm <= 150) {
        dom.feedbackPanel.classList.add("feedback-mid");
        dom.feedbackTitle.textContent = "Yakın Tahmin!";
    } else {
        dom.feedbackPanel.classList.add("feedback-bad");
        dom.feedbackTitle.textContent = result.lifeLost ? "Çok Uzak! (-1 Can)" : "Uzak Tahmin";
    }

    dom.feedbackDistance.textContent = `Jeodezik Sapma: ${result.distanceKm.toFixed(1)} km`;
    dom.feedbackBearing.textContent = `Hedef Yönü: Tahmininizin ${cardinal} yönünde (${Math.round((result.bearingDeg + 360) % 360)}°)`;
    dom.feedbackPoints.textContent = `Kazanılan Puan: +${result.roundPoints} ${result.timeBonus > 0 ? `(+${result.timeBonus}s Bonus!)` : ""}`;

    dom.confirmBtn.classList.add("hidden");
    dom.nextBtn.classList.remove("hidden");
    updateHUD();

    const snap = gameState.getSnapshot();
    if (snap.lives <= 0) {
        setTimeout(() => endGame("Can Hakkınız Bitti!"), 1400);
    }
}

function handleNextRound() {
    const hasMore = gameState.advanceRound();
    if (hasMore) {
        loadCurrentRoundUI();
    } else {
        endGame("Tüm Turlar Tamamlandı!");
    }
}

function startNewGame() {
    dom.startModal.classList.add("hidden");
    dom.gameoverModal.classList.add("hidden");
    map.invalidateSize();

    gameState.initSession(TURKEY_GEOJSON_DATASET.features);
    loadCurrentRoundUI();

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        const remaining = gameState.decrementTimer();
        updateHUD();
        if (remaining <= 0) {
            endGame("Süre Doldu!");
        }
    }, 1000);
}

function endGame(reasonTitle) {
    clearInterval(timerInterval);
    const snap = gameState.getSnapshot();

    document.getElementById("gameover-title").textContent = reasonTitle;
    dom.finalScore.textContent = snap.score;
    dom.finalHighscore.textContent = snap.highScore;

    const totalErr = snap.roundLogs.reduce((acc, item) => acc + item.distanceKm, 0);
    const avgErr = snap.roundLogs.length > 0 ? (totalErr / snap.roundLogs.length).toFixed(1) : 0;
    dom.finalAvgError.textContent = `${avgErr} km`;

    dom.gameoverModal.classList.remove("hidden");
    renderAnalyticsChart(snap.roundLogs);
}

function renderAnalyticsChart(logs) {
    const ctx = document.getElementById("results-chart").getContext("2d");
    if (resultsChart) {
        resultsChart.destroy();
    }

    resultsChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: logs.map(l => l.name.split(" ")[0]),
            datasets: [
                {
                    label: "Jeodezik Sapma (km)",
                    data: logs.map(l => l.distanceKm),
                    backgroundColor: "rgba(56, 189, 248, 0.7)",
                    borderColor: "#38bdf8",
                    borderWidth: 1,
                    yAxisID: "y"
                },
                {
                    label: "Karar Süresi (sn)",
                    data: logs.map(l => l.elapsedSec),
                    type: "line",
                    borderColor: "#f59e0b",
                    backgroundColor: "#f59e0b",
                    tension: 0.3,
                    yAxisID: "y1"
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#f8fafc" } }
            },
            scales: {
                x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148,163,184,0.1)" } },
                y: {
                    type: "linear",
                    position: "left",
                    title: { display: true, text: "Sapma (km)", color: "#38bdf8" },
                    ticks: { color: "#94a3b8" }
                },
                y1: {
                    type: "linear",
                    position: "right",
                    title: { display: true, text: "Süre (sn)", color: "#f59e0b" },
                    ticks: { color: "#94a3b8" },
                    grid: { drawOnChartArea: false }
                }
            }
        }
    });
}

dom.startBtn.addEventListener("click", startNewGame);
dom.restartBtn.addEventListener("click", startNewGame);
dom.confirmBtn.addEventListener("click", handleConfirmGuess);
dom.nextBtn.addEventListener("click", handleNextRound);
dom.resetViewBtn.addEventListener("click", () => map.flyTo([39.0, 35.2], 6));

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        if (!isAwaitingNext && !dom.confirmBtn.disabled) {
            handleConfirmGuess();
        } else if (isAwaitingNext && !dom.nextBtn.classList.contains("hidden")) {
            handleNextRound();
        }
    } else if (event.key.toLowerCase() === "r") {
        map.flyTo([39.0, 35.2], 6);
    }
});

dom.highscoreDisplay.textContent = localStorage.getItem("geoturkiye_highscore") || "0";
initMap();