# GeoTürkiye: Spatial & Geodetic Guessing Game (GMT458 - Assignment 2)

**Live Application:** [https://onurdurmaz17.github.io/gmt458-geogame/](https://onurdurmaz17.github.io/gmt458-geogame/)  
**GitHub Repository:** [https://github.com/OnurDurmaz17/gmt458-geogame](https://github.com/OnurDurmaz17/gmt458-geogame)

---

## 1. Game Design & Functional Requirements

### 1.1 Game Description & Functional Requirements
I designed and developed **GeoTürkiye**, a browser-based spatial guessing game inspired by Geomatics Engineering principles. In each session, I challenge the player to locate significant geodetic extremes, hydrographic formations, archaeological sites, and civil engineering structures across Türkiye on an unlabeled satellite map within a strict countdown timer.

To make the gameplay both educational and technically meaningful, I defined the following core functional requirements:
* **Label-Free Spatial Navigation:** During the active guessing phase, I render a pure satellite basemap without city names, borders, or road labels so the player must rely on terrain morphology, coastlines, river networks, and regional knowledge.
* **Geodetic Distance & Azimuth Computation:** Using WGS84 (`EPSG:4326`) coordinates, I compute the exact spherical distance (in kilometers) and forward azimuth bearing (in degrees and Turkish cardinal directions) between the player's marker and the true target location.
* **Interactive Post-Guess Visualization:** Immediately after a guess is submitted, I overlay administrative labels onto the map, draw a dashed geodesic error line connecting both points, render an accuracy circle scaled to the error radius, and present a color-coded spatial feedback card.
* **Persistent High Scores & Performance Analytics:** I persist the player's all-time best score in `localStorage` and generate a dual-axis statistical chart at the end of the session comparing spatial error (`km`) against decision time (`seconds`) for every round.

### 1.2 Frontend Layout Wireframe
Before writing the HTML and CSS, I sketched a responsive two-column grid layout paired with a top Heads-Up Display (HUD) so all spatial clues, controls, and map interactions fit inside a single `100vh` viewport without scrolling:

```text
+-----------------------------------------------------------------------------------+
| [GMT458] GeoTürkiye          | TUR: 1/8 | SÜRE: 75s | CAN: ❤️❤️❤️ | SKOR | REKOR |
+------------------------------+----------------------------------------------------+
| [Category]       [Difficulty]|                                                    |
|                              |                                                    |
| Target Location Name         |                                                    |
| +------------+-------------+ |                                                    |
| | Elevation  | Region      | |           Interactive Leaflet Map Viewport         |
| +------------+-------------+ |        (Esri World Imagery - Labels Hidden)        |
| | Geodetic & Engineering   | |                                                    |
| | Clue Description Box     | |                [Click to Place Pin]                |
| +--------------------------+ |                                                    |
| | Post-Guess Feedback Card | |                                                    |
| | (Distance, Azimuth, Pts) | |                                                    |
| +--------------------------+ |                                                    |
|                              |                                                    |
| [   Confirm Guess (Enter)  ] |                                                    |
| [ Reset Turkey Extent (R)  ] |      [Hint: Click map, press Enter to confirm]     |
+------------------------------+----------------------------------------------------+
```

### 1.3 Game Progression, Number of Questions, Lives & Temporal Component
* **Number of Questions & Non-Repeating Progression:** Each game session consists of **8 rounds** sampled dynamically from my **40-feature GeoJSON dataset** spanning all 7 geographical regions of Türkiye. To avoid repetitive rounds when the player clicks *Tekrar Oyna* (Play Again), I track previously played feature names in a `Set` and apply a **Fisher-Yates shuffle** that prioritizes unseen locations first.
* **Difficulty Tiers:** Each location in my dataset is tagged with a difficulty level (*Kolay*, *Orta*, or *Zor*) alongside its mean elevation and geographical region to guide the player's spatial deduction.
* **Number of Lives:** The player begins every session with **3 lives** (`❤️❤️❤️`). Any guess with a geodetic error exceeding **250 km** deducts 1 life. Losing all 3 lives ends the session early.
* **Temporal Component:**
  * The entire 8-round session runs against a global **75-second countdown timer**.
  * **Precision Time Reward:** Locating a target within **15 km** awards a **+5 second** time extension to the global clock.
  * **Speed Score Multiplier:** Confirming an accurate guess (`> 200` base points) in under **15 seconds** grants `(15 - elapsedSec) * 10` bonus points.
  * **Urgency Feedback:** Once remaining time drops to `15 seconds` or less, the HUD timer box activates a red pulsing border warning. When the timer reaches `0s`, the game ends immediately and opens the analytics summary.

### 1.4 Scoring & High-Score Mechanism
* **Scoring Formula:**
  * For a direct hit ($\le 15\text{ km}$): **$1000\text{ points}$** + **$5\text{ seconds}$** time bonus.
  * For guesses beyond $15\text{ km}$, I implemented an exponential distance-decay formula so closer spatial approximations are rewarded smoothly:
    $$\text{Points} = \max\left(0, \text{round}\left(1000 \cdot e^{-d / 180}\right)\right)$$
    where $d$ represents the Turf.js geodetic distance in kilometers.
* **High-Score Persistence:** Whenever the current session score surpasses the stored record, I update `localStorage` under the key `geoturkiye_highscore` and immediately reflect the new record in both the HUD and the Game Over modal.

### 1.5 JavaScript Libraries & Open Datasets
* **Leaflet.js (v1.9.4):** Used as the core WebGIS mapping engine to manage tile layers, interactive click coordinates, markers, geodesic polylines, accuracy circles, and animated camera transitions (`flyTo` and `fitBounds`).
* **Turf.js (v6):** Integrated for spatial analysis on the client side—specifically `turf.point()`, `turf.distance()` for kilometer error calculation, and `turf.bearing()` for computing the forward azimuth angle from the user's pin to the target.
* **Chart.js (v4):** Used in the Game Over modal to render a responsive dual-axis combo chart plotting **Jeodezik Sapma (km)** as a bar dataset on the left Y-axis and **Karar Süresi (sn)** as a line dataset on the right Y-axis.
* **Open Datasets:**
  1. **Curated Türkiye Geomatics GeoJSON (`TURKEY_GEOJSON_DATASET`):** A structured `FeatureCollection` in `EPSG:4326` containing 40 verified coordinates, elevations, regions, and descriptive clues across Türkiye.
  2. **Esri ArcGIS Online Open Map Services:** `World_Imagery` for the unlabeled satellite basemap and `Reference/World_Boundaries_and_Places` for the post-guess administrative label reveal.

---

## 2. Implementation Details

### 2.1 Three Event Handlers Implemented
1. **Leaflet Map Click Handler (`map.on("click", handleMapClick)`):** Listens for user clicks on the map viewport, extracts `e.latlng`, places or repositions the guess marker, and enables the confirmation button.
2. **UI Button Click Listeners (`addEventListener("click", ...)`):** Attached to `#start-btn`, `#confirm-btn`, `#next-btn`, `#reset-view-btn`, and `#restart-btn` to manage session startup, guess evaluation, round progression, and resetting the camera extent back to Türkiye (`[39.0, 35.2]`, zoom `6`).
3. **Global Keyboard Shortcut Handler (`document.addEventListener("keydown", ...)`):** Improves playability by allowing the player to press `Enter` to confirm a selected location or advance to the next round, and `R` to reset the map view to Türkiye's center at any time.

### 2.2 Use of Closures
To keep core game state variables (`score`, `lives`, `timeLeft`, `currentIndex`, `questions`, `roundLogs`, and `lastSessionNames`) encapsulated and protected from direct modification in the global scope, I implemented **`createGameStateController`** as a closure-based factory function:

```javascript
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
        initSession(datasetFeatures) { /* initializes private state & shuffles pool */ },
        decrementTimer() {
            timeLeft = Math.max(0, timeLeft - 1);
            return timeLeft;
        },
        evaluateGuess(guessLatLng) { /* updates private score, lives, timeLeft & logs */ },
        getSnapshot() {
            return { score, lives, timeLeft, roundNumber: currentIndex + 1, highScore, roundLogs };
        }
    };
}
```
Because the returned object's methods retain lexical access to the outer function's local variables after `createGameStateController` finishes executing, external UI functions can only read state snapshots via `getSnapshot()` or trigger controlled state transitions.

### 2.3 DOM Interaction
I cached all required HTML elements inside a centralized `dom` reference object at startup (`document.getElementById`) so the 1-second timer loop and round transitions execute cleanly without repeated DOM lookups:
* **Live HUD Updates:** Inside `updateHUD()`, I dynamically update `textContent` for the round counter, remaining seconds, heart icons (`❤️`/`🖤`), current score, and high score.
* **Dynamic Styling & Modal States:** I use `classList.add()` and `classList.remove()` to toggle the `.hidden` state on modals and buttons, trigger the `.timer-danger` CSS animation when time is low, and style the post-guess feedback panel (`.feedback-good`, `.feedback-mid`, `.feedback-bad`) according to distance accuracy.
* **Dynamic Chart Rendering:** At the end of a game, `renderAnalyticsChart()` accesses the `<canvas id="results-chart">` 2D context, destroys any previous Chart.js instance, and renders a fresh performance chart for the completed session.

---