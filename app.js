/**
 * 1. AÇIK VERİ SETİ (Open GeoJSON Dataset - WGS84 / EPSG:4326)
 * Türkiye'nin coğrafi, tarihi ve mühendislik noktalarını içeren GeoJSON FeatureCollection
 */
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
                clue: "Fırat Nehri üzerinde kurulu, Türkiye'nin en büyük dolgu hacmine sahip hidroelektrik barajıdır. Adıyaman ve Şanlıurfa sınırları arasında yer alır."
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
                clue: "Başkent Ankara'nın Çankaya ilçesinde, adını geçmişte üzerinde bulunan gözlem istasyonundan alan Rasattepe'de konumlanan anıt mezardır."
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
                clue: "İzmir'in Selçuk ilçesinde bulunan, Celsus Kütüphanesi ve antik tiyatrosuyla ünlü liman kentidir."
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
                clue: "Ankara, Konya ve Aksaray illerinin kesişiminde yer alan, kapalı havza özelliğindeki tektonik göldür."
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
                clue: "Erciyes ve Hasan Dağı'nın püskürttüğü tüflerin erozyonuyla oluşan peribacaları ve kaya kiliseleriyle ünlü vadidir."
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
                clue: "Denizli'de termal suların çökelttiği kalsiyum karbonat terasları ve hemen üzerindeki Hierapolis antik kentiyle bilinir."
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
                clue: "Trabzon'un Maçka ilçesinde, Altındere Vadisi'ne hakim Karadağ'ın sarp kayalıklarına inşa edilmiş manastırdır."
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
                clue: "Ağrı'nın Doğubayazıt ilçesinde, Ağrı Dağı eteklerine hakim bir tepede kurulu Osmanlı dönemi saray kompleksidir."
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
                name: "Akdamar Adası (Van Gölü)",
                category: "Hidrografya & Tarih",
                difficulty: "Zor",
                elevation: "1.650 m",
                region: "Doğu Anadolu",
                clue: "Türkiye'nin en büyük sodalı gölünün güneyinde, Gevaş açıklarında bulunan ve 10. yüzyıl kilisesiyle tanınan adadır."
            }
        }
    ]
};

/**
 * 2. CLOSURE (KAPANIS) YAPISI İLE OYUN DURUM YÖNETİCİSİ
 * Skor, can ve süre değişkenlerini dış müdahaleye karşı lexical scope içinde korur.
 */
function createGameStateController(totalRounds = 8, initialTime = 75, initialLives = 3) {
    let score = 0;
    let lives = initialLives;
    let timeLeft = initialTime;
    let currentIndex = 0;
    let questions = [];
    let roundLogs = [];
    let roundStartTime = 0;
    let highScore = Number(localStorage.getItem("geoturkiye_highscore")) || 0;

    return {
        initSession(datasetFeatures) {
            score = 0;
            lives = initialLives;
            timeLeft = initialTime;
            currentIndex = 0;
            roundLogs = [];
            // Veri setini karıştır ve 8 soru seç
            questions = [...datasetFeatures]
                .sort(() => Math.random() - 0.5)
                .slice(0, totalRounds);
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

            // Turf.js ile iki WGS84 noktası arasındaki jeodezik mesafe (km) ve azimut açısı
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

            // Hızlı cevap bonusu (15 saniye altında)
            if (elapsedSec < 15 && roundPoints > 200) {
                roundPoints += (15 - elapsedSec) * 10;
            }

            // 250 km üzeri sapmada 1 can kaybı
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

// Global Değişkenler ve Harita Katmanları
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

// DOM Referansları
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

// Leaflet Haritasını Başlat
function initMap() {
    map = L.map("map", {
        center: [39.0, 35.2],
        zoom: 6,
        minZoom: 5,
        maxZoom: 14
    });

    // Oyun sırasında şehir isimlerini gizleyen harita altlığı
    baseNoLabelsLayer = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png",
        { attribution: "&copy; OpenStreetMap &copy; CARTO" }
    ).addTo(map);

    // Tahmin sonrası açılan etiket katmanı
    labelsRevealLayer = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}{r}.png"
    );

    // EVENT HANDLER 1: Haritaya tıklama olayı (Tahmin pini yerleştirme)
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

// Azimut açısını pusula yönüne çevir
function bearingToCardinal(deg) {
    const normalized = (deg + 360) % 360;
    const dirs = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
    return dirs[Math.round(normalized / 45) % 8];
}

// DOM Arayüzünü Güncelle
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

    // Gerçek konumu ve jeodezik hata çizgisini haritada göster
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

    // Geri bildirim kartını DOM'a yaz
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

// Chart.js ile Oyun Sonu Mekansal Performans Analizi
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

// EVENT HANDLER 2: Buton Tıklama Olayları
dom.startBtn.addEventListener("click", startNewGame);
dom.restartBtn.addEventListener("click", startNewGame);
dom.confirmBtn.addEventListener("click", handleConfirmGuess);
dom.nextBtn.addEventListener("click", handleNextRound);
dom.resetViewBtn.addEventListener("click", () => map.flyTo([39.0, 35.2], 6));

// EVENT HANDLER 3: Klavye Kısayolları (Enter & R)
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

// Başlangıçta rekoru göster ve haritayı kur
dom.highscoreDisplay.textContent = localStorage.getItem("geoturkiye_highscore") || "0";
initMap();