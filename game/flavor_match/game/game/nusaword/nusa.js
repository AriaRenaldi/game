// ================= DATABASE =================
const databaseKata = [
  // 1 ACEH
  "MIEACEH","KUAHPLIEKU","AYAMTANGKAP","SIEREUBOH","ROTICANE","MARTABAK","GULAIKAMBING","SAMBALGANJA","LEPATA","EUNGKOTPAYA",
  // 2 SUMATERA UTARA
  "NANIURA","MIEGOMAK","BABIPANGGANG","ARSIK","SAKSANG","DALINIHORBO","OMBUSOMBUS","MANUKNAPINADAR","SAYURTAUCO","TIPATIPA",
  // 3 SUMATERA BARAT
  "RENDANG","SATEPADANG","DENDENGBALADO","ASAMPADEH","SALA","LAMANG","KALIO","PANGEK","DENDENGBATOKOK","GULAI",
  // 4 RIAU
  "GULAI","ASAMPEDAS","MIESAGU","BOLUKEMOJO","LAKSE","IKANSELAIS","GULAITUNJANG","ROTIJALA","NASILEMAK","SAMBALEBI",
  // 5 JAMBI
  "NASIGEMUK","GULAI","DAGINGHITAM","IKANSALAI","TEMPOYAK","PADAMARAN","KUEGANDUS","DODOL","GULAITERJUN","IKANMASAK",
  // 6 SUMATERA SELATAN
  "PEMPEK","TEKWAN","MODEL","LAKSAN","CELIMPUNGAN","PINDANG","BURGO","KEMPLANG","MAKSUBA","MIECELOR",
  // 7 BANGKA BELITUNG
  "LEMPAH","OTAKOTAK","RUSIP","MIEBANGKA","PANTIAW","GANGANIKAN","KERICU","BONGLIPIANG","SATEIKAN","GETAS",
  // 8 BENGKULU
  "PENDAP","LEMEA","BAGARHIU","REBUNGASAM","GULAIKEMBANG","IKANPAIT","KUETAT","LEMPUKDURIAN","GULAIIKAN","TEMPOYAK",
  // 9 LAMPUNG
  "SERUIT","GULAITABOH","ENGKAKKETAN","IKANBAKAR","KERIPIKPISANG","SAMBALASAM","PINDANG","LEMPENG","GABING","GULAIIKAN",
  // 10 DKI JAKARTA
  "KERAKTELOR","SOTOBETAWI","GADOGADO","SEMURJENGKOL","ASINAN","NASIUDUK","KETOPRAK","LAKSA","SOTOTANGKAR","ROTIBUAYA",
  // 11 BANTEN
  "SATEBANDENG","RABEG","ANGEUNLADA","PECAKBANDENG","BALOKMENES","NASISUMSUM","EMPING","SAYURBESAN","KETAN","JOJORONG",
  // 12 JAWA BARAT
  "NASILIWET","KAREDOK","LOTEK","BATAGOR","SURABI","PEPESIKAN","SOTOBANDUNG","TAHUSUMEDANG","EMPALGEPUK","COMBRO",
  // 13 JAWA TENGAH
  "LUMPIA","SOTOKUDUS","TAHUGIMBAL","GARANGASEM","NASIGANDUL","TEMPEMENDOAN","WINGKOBABAT","GETUK","BREKECEK","NASIMEGONO",
  // 14 DI YOGYAKARTA
  "GUDEG","KRECEKMERCON","BAKPIA","SATEKLATHAK","MANGUTLELE","BRONGKOS","NASITIWUL","PEYEK","JADAHTEMPE","YANGKO",
  // 15 JAWA TIMUR
  "RAWON","RUJAKCINGUR","LONTONG","SOTOLAMONGAN","PECEL","TAHUTEK","SATEMADURA","NASIKRAWU","SEGOTEMPONG","BEBEKSINJAY",
  // 16 BALI
  "AYAMBETUTU","BABIGULING","LAWAR","SATELILIT","NASICAMPUR","TUMAYAM","SEROMBOTAN","TIPATCANTOK","JAJELAKLAK","SAMBALMATAH",
  // 17 NTB
  "AYAMTALIWANG","PLECINGKANGKUNG","BEBERUKTERONG","SATEBULAYAK","NASIBALAP","ARES","SATEREMBIGA","POTENGTUJAK","IKANBAKARNTB","KELAQBATIH",
  // 18 NTT
  "SEISAPI","JAGUNGBOSE","CATEMAKJAGUNG","DAGINGASAP","KOLOFLORES","SAMBALLUAT","RUMPURAMPE","JAGUNGTITI","LAWARNTT","UBINUABOSI",
  // 19 KALBAR
  "BUBURPEDAS","PENGKANG","CHAIKUE","SOTONGPANGKONG","ASAMPEDAS","KERUPUKBASAH","LEMANG","TEMPOYAK","KUESEMAT","IKANMASAK",
  // 20 KALTENG
  "JUHUSINGKAH","WADIIKAN","KALUMPE","IKANBAUBAR","GANGANHUMBUT","JUHUROTAN","PAISIKAN","SAMBALRIMBANG","LEMANGDAYAK","PANGANANROTAN",
  // 21 KALSEL
  "SOTOBANJAR","KETUPAT","LONTONGORARI","NASIITIK","AMPARANTATAK","BINGKA","GANGANASAM","WADAIIPAU","PAISHARUAN","IKANHARUAN",
  // 22 KALTIM
  "AMPLANG","NASIBEKAPOR","AYAMCINCANE","GENCERUAN","SAMBALRAJA","SATEPAYAU","NASIKUNING","PEPES","GEGICAK","IKANASIN",
  // 23 KALTARA
  "LAWAKALTARA","NASISUBUT","IKANASAPTARAKAN","SAMBALTEMBILANG","GULAIKAYAN","KERUPUKTARAKAN","PEPESUDANG","SAGUKALTARA","IKANBAKAR","IKANSALAI",
  // 24 SULAWESI UTARA
  "TINUTUAN","CAKALANGFUFU","IKANWOKU","RICAROA","PANIKI","DABUDABU","SATEKOLOMBI","IKANKUAHASAM","NASIJAHA","KLAPERTAART",
  // 25 GORONTALO
  "BINTEBILUHUTA","ILABULO","PUTUNGO","AYAMILONI","PERKEDELNIKE","BILENTHANGO","TUNAASAP","NASIJAHAGTLO","KUEKARAWO","MILUSIRAM",
  // 26 SULAWESI TENGAH
  "KALEDO","UTADADA","UTAKELO","PARAPE","LALAMPAPALU","DANGESAGU","NASIBUNGKUS","SUPIKANKAILI","SAMBALPARIA","SATEIKANTOLI",
  // 27 SULAWESI SELATAN
  "COTOMAKASSAR","SOPKONRO","PALLUBASA","SOPSAUDARA","BARONGKO","KAPURUNG","NASUPALEKKO","PARAPEMKS","JALANGKOTE","SONGKOLLO",
  // 28 SULAWESI BARAT
  "JEPA","BAUPEAPI","SAMBUSA","GOLLAKAMBU","PUPUMANDAR","TUMPITUMPI","LOKAANJOROI","NASIKUNING","KUEPASO","IKANASAP",
  // 29 SULAWESI TENGGARA
  "SINONGGI","KABUTO","IKANPARENDE","LAPALAPA","KASOAMI","KAMBUSE","IKANBAKAR","GOGOS","DANGE","SAMBALCOLO",
  // 30 MALUKU
  "PAPEDA","IKANKUAHKUNING","GOHUIKAN","KOHUKOHU","KASBI","IKANASAR","SAGULEMPENG","SAGUTUMBUK","SATETUNA","BAGEA",
  // 31 MALUKU UTARA
  "IKANKUAHPALA","GOHU","SAGUTUMANG","IKANASARTIDORE","SATEGURITA","NASIJAHATIDORE","KASBI","IKANBAKARPALA","SAGUGULUNG","BAGEA",
  // 32 PAPUA
  "UDANGSELINGKUH","AUNUSENEBRE","SAGUBAKAR", "IKANASAR","SAYURGANEMO","SAGULEMPENG","COLOCOLO","IKANBAKAR","SAGUTUMBUK","IKANKUAH",
  // 33 PAPUA BARAT
  "SAGULEMAK","IKANKUAHKUNING","AUNUIKAN","SAGUBOLA","IKANASAPARFAK","BUNGAPEPAYA","IKANBAKAR","KASBI","SAGUGORENG","SAMBAL",
  // 34 PAPUA BARAT DAYA
  "IKANBAKARMISOL","SAGUTUMBUK","IKANKUAH","SAGUBAKAR","UDANGBAKARLAUT","GANEMO","IKANASAP","KASBI","SAGULEMPENGSORONG","COLOCOLO",
  // 35 PAPUA TENGAH
  "IKANBAKAR","SAGUTUMBUK","IKANASAR","SAGUBAKAR","SAYURUMBI","IKANKUAH","SAGUKERING","IKANGORENG","KASBI","SAGULUNAK",
  // 36 PAPUA PEGUNUNGAN
  "BAKARBATU","UBIBAKAR","DAGINGASAPPEG","SAYURPAKIS","UBITUMBUK","JAGUNGBAKAR","DAUNSINGKONG","IKANASAPPEG","UBIREBUS","DAGINGBAKAR",
  // 37 PAPUA SELATAN
  "SAGUSEPAT","IKANASAR","UDANGBAKAR","SAGUTUMBUK","IKANBAKAR","GANEMO","KASBI","SAGUGORENG","IKANKUAHSELATAN","SAGUBAKARSELATAN",
  // 38 (CADANGAN / LEVEL BONUS NASIONAL)
  "NASIGORENG","SOTO","SATE","BAKSO","PECEL","KETUPAT","OPORAYAM","REMPAHNUSANTARA","JAJANNUSANTARA"
];


// ===== LOADING SIMULATION =====
const loadingScreen = document.getElementById("loadingScreen");
const progressBar = document.getElementById("progress");

let kataTersisa = [...databaseKata];

// ================= WARNA CERAH =================
const colors = [
  "#34a853", "#fbbc05", "#ea4335", "#4285f4", "#f4b400",
  "#0f9d58", "#db4437", "#4285f4", "#f4b400", "#e37400"
];

// ================= GAME STATE =================
let level = 1;
let gridSize = 8;
let grid = [];
let words = [];
let foundWords = [];
let isDrag = false;
let selectedCells = [];
let direction = null;
let lives = 3;
let score = 0;
let lastCompletedLevel = 0; // default: belum ada level yang diselesaikan

// ================= ELEMENT =================
const gridDiv = document.getElementById("grid");
const wordListDiv = document.getElementById("wordList");
const levelText = document.getElementById("levelText");
const heartsDiv = document.getElementById("hearts");
const scoreDiv = document.getElementById("score");
const popup = document.getElementById("popup");
const levelSelect = document.getElementById("levelSelect");
const gamePanel = document.querySelector(".game-panel");
const nextLevelBtn = document.getElementById("nextLevelBtn");;
const backBtn = document.getElementById("backBtn");
const bgMusic = document.getElementById("bgMusic");
const audioToggle = document.getElementById("audioToggle");
const knob = audioToggle.querySelector(".knob");

document.querySelectorAll(".level-card").forEach(card => {
  card.addEventListener("click", () => {
    if (card.classList.contains("locked")) {
      alert("Paket level ini masih terkunci! Selesaikan level sebelumnya dulu.");
      return;
    }

    const box = parseInt(card.dataset.box);
    const minLevel = (box - 1) * 5 + 1;

    // Cek apakah paket ini sudah 100% selesai
let completedInThisPack = 0;
for (let i = minLevel; i <= minLevel + 4; i++) {
  if (i <= lastCompletedLevel) {
    completedInThisPack++;
  }
}

// Jika paket sudah 100% selesai, mulai ulang dari awal paket DAN reset kataTersisa untuk paket ini
if (completedInThisPack === 5) {
  level = minLevel; // mulai dari awal paket

  // 🔁 RESET KATA UNTUK PAKET INI
  const startIdx = (box - 1) * 10; // karena setiap paket punya 10 kata (2 level x 5 kata)
  const endIdx = startIdx + 10;

  // Ambil ulang kata dari databaseKata untuk paket ini
  kataTersisa = databaseKata.slice(startIdx, endIdx);

  // Simpan ke localStorage agar bisa dilanjutkan nanti
  localStorage.setItem("savedKata", JSON.stringify(kataTersisa));

} else {
  // Cek apakah ada level yang sedang dikerjakan (belum selesai)
  const savedCurrentLevel = localStorage.getItem("currentLevel");
  if (savedCurrentLevel) {
    const current = parseInt(savedCurrentLevel);
    // Jika level yang disimpan ada di paket ini, lanjutkan dari sana
    if (current >= minLevel && current <= minLevel + 4) {
      level = current;
    } else {
      // Jika tidak, lanjutkan dari level pertama yang belum selesai
      level = lastCompletedLevel + 1;
      if (level < minLevel) level = minLevel;
      if (level > minLevel + 4) level = minLevel + 4;
    }
  } else {
    // Jika tidak ada level yang sedang dikerjakan, lanjutkan dari level setelah terakhir yang selesai
    level = lastCompletedLevel + 1;
    if (level < minLevel) level = minLevel;
    if (level > minLevel + 4) level = minLevel + 4;
  }

  // Muat kata yang tersisa
  const savedKata = localStorage.getItem("savedKata");
  if (savedKata) {
    kataTersisa = JSON.parse(savedKata);
  } else {
    // Jika tidak ada, ambil dari databaseKata untuk paket ini
    const startIdx = (box - 1) * 10;
    const endIdx = startIdx + 10;
    kataTersisa = databaseKata.slice(startIdx, endIdx);
  }
}

    // Reset state game
    score = parseInt(localStorage.getItem("savedScore")) || 0;
    scoreDiv.textContent = "Skor: " + score;
    
    // Muat kata yang tersisa
    const savedKata = localStorage.getItem("savedKata");
    if (savedKata) {
      kataTersisa = JSON.parse(savedKata);
    } else {
      kataTersisa = [...databaseKata];
    }

    isFirstGame = false; // karena mungkin lanjut dari tengah

    // 🔊 MAINKAN AUDIO OTOMATIS SAAT GAME DIMULAI (JIKA DIIZINKAN)
    if (musicOn) {
      bgMusic.play().catch(e => {
        console.warn("Gagal memutar audio otomatis:", e);
        // Opsional: tampilkan notifikasi kecil jika dibutuhkan
      });
    }

    // Tampilkan game
    levelSelect.style.display = "none";
    gamePanel.style.display = "block";
    backBtn.classList.add("show");
    audioToggle.style.display = "block";

    startLevel();
  });
});

// ===== SET AWAL UI (PAKSA SEMBUNYI) =====
backBtn.classList.remove("show");
audioToggle.style.display = "none";

let musicOn = true;

function updateAudioUI() {
  audioToggle.classList.toggle("off", !musicOn);
  knob.textContent = musicOn ? "🔊" : "🔇";
}

audioToggle.onclick = () => {
  musicOn = !musicOn;
  updateAudioUI();

  if (musicOn) {
    bgMusic.play().catch(() => {});
  } else {
    bgMusic.pause();
  }
};

// set awal
updateAudioUI();


// ================= FUNCTIONS =================
let isFirstGame = true;

function startLevel(){
  gridSize = 8 + Math.floor(level / 2);
  const jumlahKata = Math.min(3 + level, kataTersisa.length);
  foundWords = [];
  grid = Array(gridSize * gridSize).fill("");

  // ✅ PERBAIKAN UTAMA: RESET LIVES KE 3 SETIAP KALI LEVEL DIMULAI
  // Karena "Main Lagi" berarti mulai ulang level dari awal
  lives = 3;

  levelText.textContent = "Level " + level;

  // 🔹 Tambahkan kelas responsif ke game-panel berdasarkan level
  gamePanel.className = "game-panel"; // reset class
  if (level >= 10) {
    gamePanel.classList.add("wide-mode");
    if (level >= 20) {
      gamePanel.classList.add("level-20-plus");
    }
  } else {
    gamePanel.classList.remove("wide-mode", "level-20-plus");
  }

  if (kataTersisa.length === 0) {
    const box = Math.ceil(level / 5);
    const startIdx = (box - 1) * 10;
    const endIdx = startIdx + 10;
    kataTersisa = databaseKata.slice(startIdx, endIdx);
    localStorage.setItem("savedKata", JSON.stringify(kataTersisa));
  }

  words = [];
  let tries = 0;
  while(words.length < jumlahKata && tries < 1000){
    tries++;
    if(kataTersisa.length === 0) break;
    const idx = Math.floor(Math.random() * kataTersisa.length);
    const word = kataTersisa[idx];
    if (!words.includes(word) && canPlaceWord(word)) {
      words.push(word);
      kataTersisa.splice(idx, 1);
    }
  }

  isiHurufAcak();
  renderGrid();
  renderWords();

  // ✅ PANGGIL renderHearts() DI AKHIR
  renderHearts();
}

function canPlaceWord(word){
  const directions = [{x:1,y:0},{x:0,y:1},{x:1,y:1},{x:1,y:-1}];
  let placed = false;
  let attempts = 0;
  while(!placed && attempts < 1000){
    attempts++;
    const dir = directions[Math.floor(Math.random() * directions.length)];
    let x = Math.floor(Math.random() * gridSize);
    let y = Math.floor(Math.random() * gridSize);
    let posisi = [];
    let valid = true;
    for(let i = 0; i < word.length; i++){
      let nx = x + dir.x * i;
      let ny = y + dir.y * i;
      if(nx < 0 || ny < 0 || nx >= gridSize || ny >= gridSize){
        valid = false;
        break;
      }
      let idx = ny * gridSize + nx;
      if(grid[idx] && grid[idx] !== word[i]){
        valid = false;
        break;
      }
      posisi.push({x: nx, y: ny});
    }
    if(valid){
      for(let p of posisi){
        for(let dy = -1; dy <= 1; dy++){
          for(let dx = -1; dx <= 1; dx++){
            let cx = p.x + dx;
            let cy = p.y + dy;
            if(cx < 0 || cy < 0 || cx >= gridSize || cy >= gridSize) continue;
            let cidx = cy * gridSize + cx;
            if(grid[cidx] && !posisi.some(pp => pp.x === cx && pp.y === cy)){
              valid = false;
            }
          }
        }
      }
    }
    if(valid){
      posisi.forEach((p,i)=>{
        grid[p.y * gridSize + p.x] = word[i];
      });
      placed = true;
    }
  }
  return placed;
}

// ======== HEARTS ========
function renderHearts(){
  heartsDiv.innerHTML = " ";
  for(let i = 0; i < lives; i++){
    const span = document.createElement("span");
    span.textContent = "❤️";
    heartsDiv.appendChild(span);
  }
}

function crackHeart(){
  const spans = heartsDiv.querySelectorAll("span");
  if(spans.length > 0){
    const last = spans[spans.length - 1];
    last.classList.add("crack");
    setTimeout(() => last.remove(), 300);
  }
}

function gameOver(){
  // Simpan progres sebelumnya
  localStorage.setItem("currentLevel", level);
  localStorage.setItem("savedScore", score);
  localStorage.setItem("savedKata", JSON.stringify(kataTersisa));
  localStorage.setItem("justGameOver", "true");

  // Sembunyikan game panel
  gamePanel.style.display = "none";

  // Tampilkan pop-up game over
  document.getElementById("gameOverPopup").style.display = "flex";

  // Hentikan musik (opsional)
  if (musicOn) {
    bgMusic.pause();
  }
}

// ======== ISI HURUF ACAK ========
function isiHurufAcak(){
  const huruf = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  grid = grid.map(c => c || huruf[Math.floor(Math.random() * huruf.length)]);
}

// ======== RENDER GRID ========
function renderGrid(){
  gridDiv.innerHTML = "";
  // Gunakan ukuran cell yang sesuai dengan mode
  const cellSize = gamePanel.classList.contains("level-20-plus") ? 32 :
                   gamePanel.classList.contains("wide-mode") ? 36 : 40;
  gridDiv.style.gridTemplateColumns = `repeat(${gridSize}, 40px)`;
  grid.forEach((l, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = l;
    cell.dataset.index = i;
    cell.onmousedown = () => startSelect(cell);
    cell.onmouseover = () => dragSelect(cell);
    gridDiv.appendChild(cell);
  });
  document.onmouseup = endSelect;
  // 🔹 SETEL LEBAR TOPBAR SESUAI GRID
  setTimeout(() => {
    const gridWidth = gridDiv.offsetWidth;
    const topBar = document.getElementById("topBar");
    topBar.style.width = `${gridWidth}px`;
  }, 10); // delay kecil agar DOM sudah render
}

// ======== RENDER WORDS AS CARDS (ACAK) ========
function renderWords(){
  wordListDiv.innerHTML = "";
  const shuffledWords = [...words].sort(() => Math.random() - 0.5);
  // Tentukan gap berdasarkan level
  let gap = "10px";
  if (gamePanel.classList.contains("level-20-plus")) {
    gap = "8px";
  } else if (gamePanel.classList.contains("wide-mode")) {
    gap = "12px";
  }

  wordListDiv.style.gap = gap;
  shuffledWords.forEach((w, i) => {
    const p = document.createElement("div");
    p.textContent = w;
    p.id = w;
    p.className = "word-card";
    wordListDiv.appendChild(p);
  });
}

// ======== DRAG SELECTION SYSTEM ========
function startSelect(cell){
  clearSelect();
  isDrag = true;
  direction = null;
  select(cell);
}
function dragSelect(cell){
  if(!isDrag || selectedCells.includes(cell)) return;
  const last = selectedCells[selectedCells.length - 1];
  const d = getDirection(last, cell);
  if(selectedCells.length === 1) direction = d;
  if(!direction || d.x !== direction.x || d.y !== direction.y) return;
  select(cell);
}
function endSelect(){
  if(!isDrag) return;
  isDrag = false;

  const word = selectedCells.map(c => c.textContent).join("");
  const reverse = word.split("").reverse().join("");

  if(words.includes(word) || words.includes(reverse)){
    const w = words.includes(word) ? word : reverse;
    if(!foundWords.includes(w)) foundWords.push(w);
    const wordElem = document.getElementById(w);

    const color = colors[Math.floor(Math.random() * colors.length)];
    wordElem.classList.add("found-word");
    wordElem.style.color = color;
    selectedCells.forEach(c => {
  // hapus status seleksi
  c.classList.remove("selected");

  // reset animasi supaya selalu jalan
  c.classList.remove("found");
  void c.offsetWidth; // ⚠️ JANGAN DIHAPUS

  // tambahkan animasi found
  c.classList.add("found");
  c.style.backgroundColor = color;
  c.style.color = "#fff";
  c.style.fontWeight = "bold";
});
  } else {
    selectedCells.forEach(c => c.classList.remove("selected"));
    lives--;
    crackHeart();
    if(lives <= 0){
      gameOver();
    }
  }
  clearSelect();

  if(foundWords.length === words.length){
    setTimeout(() => {
      popup.style.display = "flex";
    }, 400);
  }
}

// ======== HELPERS ========
function getDirection(a, b){
  const ai = +a.dataset.index;
  const bi = +b.dataset.index;
  return {
    x: Math.sign((bi % gridSize) - (ai % gridSize)),
    y: Math.sign(Math.floor(bi / gridSize) - Math.floor(ai / gridSize))
  };
}
function select(cell){
  cell.classList.add("selected");
  selectedCells.push(cell);
}
function clearSelect(){
  selectedCells.forEach(c => c.classList.remove("selected"));
  selectedCells = [];
}

function updateLevelCards() {
  document.querySelectorAll(".level-card").forEach(card => {
    const box = parseInt(card.dataset.box);
    let minLevel = (box - 1) * 5 + 1;
    let maxLevel = box * 5;

    if (box === 1) {
      card.classList.remove("locked");
      card.style.opacity = "1";
      card.style.cursor = "pointer";
      card.style.filter = "none";
    } else {
      if (lastCompletedLevel >= minLevel - 1) {
        card.classList.remove("locked");
        card.style.opacity = "1";
        card.style.cursor = "pointer";
        card.style.filter = "none";
      } else {
        card.classList.add("locked");
        card.style.opacity = "0.5";
        card.style.cursor = "not-allowed";
        card.style.filter = "grayscale(100%)";
      }
    }

    // Buat atau ambil progress bar & teks
    const progressBar = card.querySelector(".progress-bar") || createProgressBar(card);
    const progressText = card.querySelector(".progress-text") || createProgressText(card);

    // Hitung progres
    let completedInThisPack = 0;
    for (let i = minLevel; i <= maxLevel; i++) {
      if (i <= lastCompletedLevel) {
        completedInThisPack++;
      }
    }

    const percent = (completedInThisPack / 5) * 100;
    progressBar.style.width = `${percent}%`;

    progressText.textContent = completedInThisPack > 0 
      ? `${completedInThisPack} level diselesaikan` 
      : "Paket level terkunci";
  });
}

function createProgressBar(card) {
  const barContainer = document.createElement("div");
  barContainer.className = "progress-container";
  barContainer.innerHTML = `
    <div class="progress-bar" style="width: 0%; background: #ff9e00;"></div>
  `;
  card.appendChild(barContainer);
  return barContainer.querySelector(".progress-bar");
}

function createProgressText(card) {
  const text = document.createElement("div");
  text.className = "progress-text";
  text.style.fontSize = "14px";
  text.style.marginTop = "8px";
  text.style.textAlign = "center";
  card.appendChild(text);
  return text;
}

// ======== NEXT LEVEL BUTTON ========
nextLevelBtn.onclick = () => {
  level++;
  score += 5;
  scoreDiv.textContent = "Skor: " + score;

  // Simpan sebagai level terakhir yang diselesaikan
  lastCompletedLevel = level;
  localStorage.setItem("lastCompletedLevel", level);

  // 🔹 HAPUS currentLevel karena level sekarang sudah selesai
  localStorage.removeItem("currentLevel");

  popup.style.display = "none";
  startLevel();

  setTimeout(updateLevelCards, 100);
};

// ======== BACK BUTTON (POJOK KIRI ATAS) — RESET STATE
backBtn.onclick = () => {
  // Simpan progres (opsional)
  localStorage.setItem("savedLevel", level);
  localStorage.setItem("savedScore", score);
  localStorage.setItem("savedKata", JSON.stringify(kataTersisa));

  // Kembali ke level select
  gamePanel.style.display = "none";
  levelSelect.style.display = "block";
  backBtn.classList.remove("show");
  audioToggle.style.display = "none";

  // Reset state agar level baru dimulai dari awal saat pilih paket lagi
  level = 1;
  score = 0;
  kataTersisa = [...databaseKata];
  isFirstGame = true;
};

window.onload = () => {
  document.querySelector(".game-panel").style.display = "none";
  backBtn.classList.remove("show");
  audioToggle.style.display = "none";

  // 🔍 Cek apakah game baru saja berakhir karena game over
  const justGameOver = localStorage.getItem("justGameOver") === "true";

  // Jika bukan game over, dan musicOn = true, maka coba play
  if (musicOn && !justGameOver) {
    bgMusic.play().catch(() => {});
  }

  // 🔁 Hapus flag setelah digunakan (agar tidak berlaku selamanya)
  if (justGameOver) {
    localStorage.removeItem("justGameOver");
  }

  // 🔹 BACA PROGRES DARI LOCALSTORAGE
  const savedLevel = localStorage.getItem("lastCompletedLevel");
  if (savedLevel) {
    lastCompletedLevel = parseInt(savedLevel);
  }

  loadingScreen.style.display = "flex";

  let progress = 0;
  progressBar.style.width = "0%";

  const loadingInterval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(loadingInterval);
      loadingScreen.style.display = "none";

      // 🔹 TAMPILKAN LEVEL SELECT
      levelSelect.style.display = "block"; // gunakan "block" karena CSS .level-page pakai display: none/block
      gamePanel.style.display = "none";
      backBtn.classList.remove("show");
      audioToggle.style.display = "none";

      // 🔹 UPDATE TAMPILAN LEVEL CARD BERDASARKAN PROGRES
      updateLevelCards();
    }
  }, 200);

  // ===== EVENT LISTENER UNTUK POPUP GAME OVER =====
  // Ditempatkan di sini agar elemen sudah tersedia di DOM
  const retryBtn = document.getElementById("retryBtn");
  const quitBtn = document.getElementById("quitBtn");
  const gameOverPopup = document.getElementById("gameOverPopup");

  if (retryBtn && quitBtn && gameOverPopup) {
    retryBtn.addEventListener("click", () => {
  // 🔁 RESET KATA UNTUK PAKET LEVEL SAAT INI
  const box = Math.ceil(level / 5); // cari box berdasarkan level saat ini
  const startIdx = (box - 1) * 10;
  const endIdx = startIdx + 10;

  // Ambil ulang kata dari databaseKata untuk paket ini
  kataTersisa = databaseKata.slice(startIdx, endIdx);

  // Simpan ke localStorage agar bisa dilanjutkan nanti
  localStorage.setItem("savedKata", JSON.stringify(kataTersisa));

  // Tutup pop-up
  gameOverPopup.style.display = "none";

  // Tampilkan game panel
  gamePanel.style.display = "block";

  // Mulai ulang level yang sama
  startLevel();
});

    quitBtn.addEventListener("click", () => {
  // Hapus semua data sementara
  localStorage.removeItem("currentLevel");
  localStorage.removeItem("savedKata");

  // Kembali ke menu level select
  gameOverPopup.style.display = "none";
  gamePanel.style.display = "none";
  levelSelect.style.display = "block";
  backBtn.classList.remove("show");
  audioToggle.style.display = "none";

  // Optional: reset state jika ingin benar-benar mulai dari awal
  // level = 1;
  // score = 0;
  // kataTersisa = [...databaseKata];
  // isFirstGame = true;
});
  }
};
