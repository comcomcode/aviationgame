const questions = [
  { type: "○×", topic: "領空主権と許可制", question: "シカゴ条約では、各国は自国の上空に主権を持ち、他国が定期便を飛ばすには原則として許可や協定などの合意が必要である。", choices: ["○", "×"], answer: 0, explanation: "領空には領域国の主権が及び、国際定期航空業務には当該国の許可が必要です。" },
  { type: "4択", topic: "領空主権と許可制", question: "シカゴ条約における国の領空主権の考え方として正しいものはどれですか？", choices: ["自国の陸地や領水の上空に及ぶ", "海上はすべて自由空域で主権は及ばない", "高度1,000mまでしか主権はない", "隣接国と共有する"], answer: 0, explanation: "国は自国の領域上空に完全かつ排他的な主権を持ちます。領域には領土と領水が含まれます。" },
  { type: "○×", topic: "領空主権と許可制", question: "外国の航空会社が、日本国内の「東京—大阪」間だけを旅客輸送する権利（カボタージュ）は、条約上当然に認められる。", choices: ["○", "×"], answer: 1, explanation: "カボタージュは外国航空会社に当然に与えられる権利ではなく、各国が制限・管理できます。" },
  { type: "4択", topic: "空の五つの自由", question: "「着陸せずに他国の上空を通過する権利」は、空の五つの自由のうちどれですか？", choices: ["第1の自由", "第2の自由", "第3の自由", "第5の自由"], answer: 0, explanation: "第1の自由は、着陸を伴わない上空通過権です。" },
  { type: "4択", topic: "空の五つの自由", question: "燃料補給や機体整備など「旅客・貨物の乗降を目的としない着陸」はどの自由にあたりますか？", choices: ["第1の自由", "第2の自由", "第4の自由", "第5の自由"], answer: 1, explanation: "第2の自由は、商業輸送を目的としない技術着陸の権利です。" },
  { type: "○×", topic: "空の五つの自由", question: "第1の自由と第2の自由は、シカゴ条約とあわせて作られた国際航空業務通過協定の枠組みとも関係する権利である。", choices: ["○", "×"], answer: 0, explanation: "国際航空業務通過協定は、締約国間で上空通過と技術着陸の自由を認める枠組みです。権利の根拠は各国の協定関係にも左右されます。" },
  { type: "4択", topic: "空の五つの自由", question: "日本の航空会社が「日本から相手国へ旅客・貨物を運んで降ろす権利」はどれですか？", choices: ["第2の自由", "第3の自由", "第4の自由", "第5の自由"], answer: 1, explanation: "自国から相手国へ旅客・貨物を運ぶ権利が第3の自由です。" },
  { type: "4択", topic: "空の五つの自由", question: "日本の航空会社が「相手国から日本へ旅客・貨物を運んで持ち帰る権利」はどれですか？", choices: ["第1の自由", "第2の自由", "第4の自由", "第5の自由"], answer: 2, explanation: "相手国から自国へ旅客・貨物を運ぶ権利が第4の自由です。" },
  { type: "4択", topic: "空の五つの自由", question: "「東京→シンガポール→バンコク」のように、相手国を経由して第三国へ輸送する権利は何と呼ばれますか？", choices: ["カボタージュ", "第5の自由（以遠権）", "技術着陸権", "コードシェア"], answer: 1, explanation: "相手国を経由して第三国との間で輸送する権利が第5の自由（以遠権）です。実際の運航には関係国間の権利設定が必要です。" },
  { type: "○×", topic: "二国間協定とオープンスカイ", question: "オープンスカイ協定は、従来の制限的な枠組みと比べて、路線・便数・運賃などの制限を緩和・撤廃しやすくする考え方である。", choices: ["○", "×"], answer: 0, explanation: "路線、便数、運賃などの規制を緩和し、航空会社が運航を計画しやすくすることを目指します。" },
  { type: "4択", topic: "二国間協定とオープンスカイ", question: "オープンスカイ協定と対比される、従来の制限的な二国間航空協定で重視されがちだった要素はどれですか？", choices: ["路線・便数・運賃などの枠組みや調整", "領空主権の放棄", "国内線の完全開放", "空港使用料の廃止"], answer: 0, explanation: "従来の協定では、指定路線や便数・輸送力・運賃などを政府間で調整する方式が一般的でした。" },
  { type: "○×", topic: "二国間協定とオープンスカイ", question: "二国間協定からオープンスカイ協定へ自由化が進むと、路線展開の自由度が高まり、第5の自由（以遠権）を活用できる場合がある。", choices: ["○", "×"], answer: 0, explanation: "オープンスカイ協定は運航制限を緩和し、路線選択の自由度を高めます。第5の自由は、関係国間で権利が認められている場合に活用できます。" },
  { type: "○×", topic: "空港条件と航空会社提携", question: "シカゴ条約第15条の趣旨では、空港や航行施設の利用について、自国機と他国機の間で不当な差別をしない公正・合理的な扱いが重視される。", choices: ["○", "×"], answer: 0, explanation: "第15条は、締約国間の航空機に対する空港・施設利用条件や料金の公平な適用を定めています。" },
  { type: "4択", topic: "空港条件と航空会社提携", question: "条約上の原則があっても、実際の国際線展開でヒースロー空港や主要ハブなどでぶつかりやすい現実の壁は何ですか？", choices: ["発着枠（スロット）の混雑・制約", "地球の自転", "機体の色指定", "乗客数の上限10人"], answer: 0, explanation: "需要の高い空港では発着枠が限られ、希望する時間帯に運航できないことがあります。" },
  { type: "4択", topic: "空港条件と航空会社提携", question: "アライアンスの提携先とコードシェア（共同運航）を行う主な利点として最も近いものはどれですか？", choices: ["提携便名や接続網を活用してネットワーク競争力を高められる", "燃料代が必ず無料になる", "すべての国のビザが不要になる", "機体整備が不要になる"], answer: 0, explanation: "提携便との接続により、乗り継ぎの利便性や市場アクセスを高められます。" }
];

const aircraft = [
  { id: "737", name: "Boeing 737-800", short: "737-800", unlockCorrect: 0, unlockCombo: 0, range: 5765, seats: 189, cargo: 20, cost: 0.12, photo: "738.jpeg" },
  { id: "767", name: "Boeing 767-300ER", short: "767-300ER", unlockCorrect: 3, unlockCombo: 2, range: 11070, seats: 269, cargo: 45, cost: 0.21, photo: "767.jpeg" },
  { id: "787", name: "Boeing 787-9", short: "787-9", unlockCorrect: 6, unlockCombo: 3, range: 14010, seats: 296, cargo: 45, cost: 0.24, photo: "787.jpeg" },
  { id: "a350", name: "Airbus A350-1000", short: "A350-1000", unlockCorrect: 9, unlockCombo: 4, range: 16100, seats: 350, cargo: 50, cost: 0.27, photo: "350.jpeg" },
  { id: "a380", name: "Airbus A380-800", short: "A380-800", unlockCorrect: 12, unlockCombo: 5, range: 15200, seats: 525, cargo: 85, cost: 0.44, photo: "380.jpeg" }
];

const routes = [
  { id: "osa", name: "東京 → 大阪", type: "domestic", cities: ["tokyo", "osaka"], km: 405, totalKm: 405, demand: 7800, cargoDemand: 115, fare: 14000, cargoYield: 160000, costFactor: 0.4 },
  { id: "cts", name: "東京 → 札幌", type: "domestic", cities: ["tokyo", "sapporo"], km: 831, totalKm: 831, demand: 4800, cargoDemand: 156, fare: 23000, cargoYield: 250000, costFactor: 0.45 },
  { id: "fuk", name: "東京 → 福岡", type: "domestic", cities: ["tokyo", "fukuoka"], km: 883, totalKm: 883, demand: 5850, cargoDemand: 138, fare: 20000, cargoYield: 220000, costFactor: 0.45 },
  { id: "oka", name: "東京 → 那覇", type: "domestic", cities: ["tokyo", "naha"], km: 1550, totalKm: 1550, demand: 3450, cargoDemand: 119, fare: 28000, cargoYield: 320000, costFactor: 0.55 },
  { id: "bkk", name: "東京 → バンコク", type: "international", cities: ["tokyo", "bangkok"], km: 4600, totalKm: 4600, demand: 1380, cargoDemand: 103, fare: 52000, cargoYield: 280000, costFactor: 1 },
  { id: "sin", name: "東京 → シンガポール", type: "international", cities: ["tokyo", "singapore"], km: 5300, totalKm: 5300, demand: 1650, cargoDemand: 150, fare: 68000, cargoYield: 390000, costFactor: 1 },
  { id: "syd", name: "東京 → シドニー", type: "international", cities: ["tokyo", "sydney"], km: 7800, totalKm: 7800, demand: 1140, cargoDemand: 119, fare: 88000, cargoYield: 430000, costFactor: 1.15 },
  { id: "sfo", name: "東京 → サンフランシスコ", type: "international", cities: ["tokyo", "sanFrancisco"], km: 8300, totalKm: 8300, demand: 1875, cargoDemand: 181, fare: 118000, cargoYield: 510000, costFactor: 1.2 },
  { id: "fra", name: "東京 → フランクフルト", type: "international", cities: ["tokyo", "frankfurt"], km: 9350, totalKm: 9350, demand: 1470, cargoDemand: 200, fare: 126000, cargoYield: 540000, costFactor: 1.25 },
  { id: "lhr", name: "東京 → ロンドン", type: "international", cities: ["tokyo", "london"], km: 9600, totalKm: 9600, demand: 1740, cargoDemand: 219, fare: 132000, cargoYield: 570000, costFactor: 1.25 },
  { id: "fifth-bkk", name: "東京 → シンガポール → バンコク（以遠権）", type: "fifth", cities: ["tokyo", "singapore", "bangkok"], km: 5300, totalKm: 6730, demand: 780, cargoDemand: 69, fare: 36000, cargoYield: 210000, costFactor: 1.35 },
  { id: "fifth-kul", name: "東京 → シンガポール → クアラルンプール（以遠権）", type: "fifth", cities: ["tokyo", "singapore", "kualaLumpur"], km: 5300, totalKm: 5600, demand: 660, cargoDemand: 60, fare: 24000, cargoYield: 165000, costFactor: 1.3 }
];

const mapCities = [
  { id: "sanFrancisco", name: "サンフランシスコ", lat: 37.6213, lng: -122.379 },
  { id: "london", name: "ロンドン", lat: 51.47, lng: -0.4543 },
  { id: "frankfurt", name: "フランクフルト", lat: 50.0379, lng: 8.5622 },
  { id: "bangkok", name: "バンコク", lat: 13.69, lng: 100.75 },
  { id: "singapore", name: "シンガポール", lat: 1.3644, lng: 103.9915 },
  { id: "kualaLumpur", name: "クアラルンプール", lat: 2.7456, lng: 101.7072 },
  { id: "sapporo", name: "札幌", lat: 42.7752, lng: 141.6923 },
  { id: "tokyo", name: "東京", lat: 35.5494, lng: 139.7798 },
  { id: "osaka", name: "大阪", lat: 34.4347, lng: 135.244 },
  { id: "fukuoka", name: "福岡", lat: 33.5859, lng: 130.451 },
  { id: "naha", name: "那覇", lat: 26.1958, lng: 127.6459 },
  { id: "sydney", name: "シドニー", lat: -33.9399, lng: 151.1753 }
];

const pilotNames = ["天才型", "熱血型", "知性型", "クール型", "元気型", "個性派型"];
const pilotColors = ["#3976a8", "#c15b38", "#555b83", "#317b78", "#c34870", "#7956a5"];
const airlineNameParts = ["Aozora", "Sakura", "Horizon", "Pacific", "Tsubasa", "Mirai", "Northstar", "Orion", "Seiran", "Eastwind", "Aurora", "Kizuna"];
const airlineSuffixes = ["Airlines", "Airways"];
const airlineColors = ["#167d8d", "#c15b38", "#3976a8", "#568442", "#9b5b79", "#b07b28"];
const $ = (id) => document.getElementById(id);
const state = {
  screen: "start", questionIndex: 0, score: 0, correct: 0, combo: 0, maxCombo: 0,
  selectedPilot: 0, airlineName: "", locked: false, timer: null, timeLeft: 30,
  pendingUnlock: null, airlineColor: airlineColors[0], isRollingAirline: false,
  week: 1, balance: 500, plans: {}, history: [], weeklyReports: [], activeRouteIds: [], audio: null, musicTimer: null,
  routeMap: null, routeLayer: null, cityLayer: null,
  bgVolume: 0.08, fxVolume: 0.12
};

function randomAirlineName() {
  const name = airlineNameParts[Math.floor(Math.random() * airlineNameParts.length)];
  const suffix = airlineSuffixes[Math.floor(Math.random() * airlineSuffixes.length)];
  return `${name} ${suffix}`;
}

function airlineLogoMarkup(name, color) {
  const initial = name.match(/[A-Za-z0-9]/)?.[0]?.toUpperCase() || "A";
  return `<svg viewBox="0 0 64 64" role="img" aria-label="${initial} airline logo"><circle cx="32" cy="32" r="30" fill="${color}"/><path d="M10 37 53 18 39 34 55 42 51 47 33 41 22 50 18 48 25 38Z" fill="#fff"/><text x="31" y="34" text-anchor="middle" fill="${color}" font-size="13" font-weight="800">${initial}</text></svg>`;
}

function updateAirlinePreview(name) {
  const previewName = name.trim() || "航空会社名を入力";
  $("airlinePreviewName").textContent = previewName;
  $("airlineLogoPreview").innerHTML = airlineLogoMarkup(previewName, state.airlineColor);
}

function setAirlineName(name, color) {
  state.airlineColor = color;
  $("airlineName").value = name;
  updateAirlinePreview(name);
}

function spinAirlineName() {
  if (state.isRollingAirline) return;
  state.isRollingAirline = true;
  $("generateAirline").disabled = true;
  $("startGame").disabled = true;
  $("generateAirline").textContent = "抽選中...";
  let step = 0;
  const roll = () => {
    const name = randomAirlineName();
    const color = airlineColors[Math.floor(Math.random() * airlineColors.length)];
    setAirlineName(name, color);
    step += 1;
    if (step === 16) {
      state.isRollingAirline = false;
      $("generateAirline").disabled = false;
      $("startGame").disabled = false;
      $("generateAirline").textContent = "もう一度ルーレット";
      return;
    }
    window.setTimeout(roll, 45 + step * 8);
  };
  roll();
}

function loadAudioSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem("aviationAudio") || "null");
    if (stored) {
      state.bgVolume = Math.max(0, Math.min(0.2, Number(stored.bg) || 0));
      state.fxVolume = Math.max(0, Math.min(0.2, Number(stored.fx) || 0));
    }
  } catch { /* Storage may be unavailable for local files. */ }
  $("bgVolume").value = state.bgVolume;
  $("fxVolume").value = state.fxVolume;
  $("bgVolumeOutput").value = `${Math.round(state.bgVolume * 100)}%`;
  $("fxVolumeOutput").value = `${Math.round(state.fxVolume * 100)}%`;
}

function setVolume(kind, value) {
  if (kind === "bg") state.bgVolume = Number(value);
  else state.fxVolume = Number(value);
  $(`${kind === "bg" ? "bg" : "fx"}VolumeOutput`).value = `${Math.round(Number(value) * 100)}%`;
  try { localStorage.setItem("aviationAudio", JSON.stringify({ bg: state.bgVolume, fx: state.fxVolume })); } catch { /* Ignore unavailable storage. */ }
}

function ensureAudio() {
  if (state.audio) {
    if (state.audio.state === "suspended") state.audio.resume();
    return;
  }
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  state.audio = new AudioContext();
  const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
  let step = 0;
  state.musicTimer = window.setInterval(() => {
    if (!state.audio || state.audio.state !== "running" || !state.bgVolume) return;
    const oscillator = state.audio.createOscillator();
    const gain = state.audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = notes[step++ % notes.length];
    gain.gain.setValueAtTime(0.0001, state.audio.currentTime);
    gain.gain.linearRampToValueAtTime(state.bgVolume * 0.12, state.audio.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, state.audio.currentTime + 0.45);
    oscillator.connect(gain).connect(state.audio.destination);
    oscillator.start();
    oscillator.stop(state.audio.currentTime + 0.48);
  }, 520);
}

function playTone(frequency = 660, duration = 0.12, volume = state.fxVolume) {
  if (!state.audio || state.audio.state !== "running" || volume <= 0) return;
  const oscillator = state.audio.createOscillator();
  const gain = state.audio.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, state.audio.currentTime);
  gain.gain.linearRampToValueAtTime(volume * 0.35, state.audio.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, state.audio.currentTime + duration);
  oscillator.connect(gain).connect(state.audio.destination);
  oscillator.start();
  oscillator.stop(state.audio.currentTime + duration + 0.02);
}

function playUnlockEffect() {
  [659.25, 880, 1174.66].forEach((frequency, index) => {
    window.setTimeout(() => playTone(frequency, 0.2), index * 110);
  });
}

function switchTab(tab) {
  document.querySelectorAll("[role=tab]").forEach((button) => {
    const active = button.dataset.tab === tab;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  $("gameTab").hidden = tab !== "game";
  $("settingsTab").hidden = tab !== "settings";
}

function showScreen(screen) {
  state.screen = screen;
  document.querySelectorAll(".screen").forEach((element) => {
    element.hidden = element.id !== `screen-${screen}`;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPilots() {
  const grid = $("pilotGrid");
  grid.innerHTML = "";
  pilotNames.forEach((name, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `pilot-choice${index === state.selectedPilot ? " selected" : ""}`;
    button.setAttribute("aria-pressed", String(index === state.selectedPilot));
    button.innerHTML = `${pilotMarkup(index, "normal")}<span>${name}</span>`;
    button.addEventListener("click", () => {
      state.selectedPilot = index;
      renderPilots();
    });
    grid.appendChild(button);
  });
}

function pilotMarkup(index, mood = "normal") {
  return `<span class="pilot ${mood}" style="--pilot-color:${pilotColors[index]};--pilot-tone:${index % 2 ? "#ad7658" : "#e2b28f"}" aria-hidden="true"><i class="pilot-cap"></i><i class="pilot-head"><b></b></i><i class="pilot-body"></i></span>`;
}

function startQuiz() {
  if (state.isRollingAirline) return;
  ensureAudio();
  state.airlineName = $("airlineName").value.trim() || randomAirlineName();
  if (!$("airlineName").value.trim()) setAirlineName(state.airlineName, airlineColors[Math.floor(Math.random() * airlineColors.length)]);
  state.questionIndex = 0;
  state.score = 0;
  state.correct = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.pendingUnlock = null;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[state.questionIndex];
  state.locked = false;
  state.pendingUnlock = null;
  state.timeLeft = 30;
  $("questionProgress").textContent = `問題 ${state.questionIndex + 1} / ${questions.length}`;
  $("questionTopic").textContent = question.topic;
  $("questionType").textContent = question.type;
  $("questionText").textContent = question.question;
  $("quizPilot").innerHTML = `${pilotMarkup(state.selectedPilot)}<span>${pilotNames[state.selectedPilot]}</span>`;
  $("quizFeedback").hidden = true;
  $("answerChoices").innerHTML = "";
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-choice";
    button.innerHTML = `<span class="choice-index">${String.fromCharCode(65 + index)}</span><span>${choice}</span>`;
    button.addEventListener("click", () => answerQuestion(index));
    $("answerChoices").appendChild(button);
  });
  renderQuizFleet();
  updateTimer();
  clearInterval(state.timer);
  state.timer = window.setInterval(() => {
    state.timeLeft -= 1;
    updateTimer();
    if (state.timeLeft <= 0) answerQuestion(-1);
  }, 1000);
}

function renderQuizFleet() {
  const unlocked = getUnlockedAircraft();
  const next = aircraft.find((plane) => !unlocked.includes(plane));
  $("quizFleetCount").textContent = `${unlocked.length} / ${aircraft.length}`;
  $("quizFleetList").innerHTML = unlocked.map((plane) => `
    <div class="quiz-fleet-item"><img src="${plane.photo}" alt=""><span>${plane.short}</span></div>
  `).join("");
  $("quizNextUnlock").textContent = next
    ? `次: ${next.short} ／ 正解${next.unlockCorrect}問・最大コンボ${next.unlockCombo}`
    : "全機材を解放済み";
}

function updateTimer() {
  $("timerText").textContent = `${state.timeLeft}秒`;
  $("timerFill").style.width = `${Math.max(0, state.timeLeft / 30 * 100)}%`;
  $("timerFill").classList.toggle("urgent", state.timeLeft <= 7);
}

function answerQuestion(selected) {
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timer);
  const question = questions[state.questionIndex];
  const correct = selected === question.answer;
  const previouslyUnlocked = new Set(getUnlockedAircraft().map((plane) => plane.id));
  document.querySelectorAll(".answer-choice").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === selected) button.classList.add("incorrect");
  });
  if (correct) {
    state.correct += 1;
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    state.score += 100 + Math.max(0, state.timeLeft * 2) + Math.max(0, state.combo - 1) * 10;
    playTone(740, 0.16);
    $("feedbackTitle").textContent = `正解！ ${state.combo}連続`;
    $("feedbackPilot").innerHTML = pilotMarkup(state.selectedPilot, "happy");
  } else {
    state.combo = 0;
    playTone(220, 0.22, state.fxVolume * 0.65);
    $("feedbackTitle").textContent = selected === -1 ? "時間切れ" : "不正解";
    $("feedbackPilot").innerHTML = pilotMarkup(state.selectedPilot, "sad");
  }
  state.pendingUnlock = correct
    ? getUnlockedAircraft().find((plane) => !previouslyUnlocked.has(plane.id)) || null
    : null;
  const unlockPanel = $("aircraftUnlock");
  unlockPanel.hidden = !state.pendingUnlock;
  if (state.pendingUnlock) {
    $("unlockAircraftImage").src = state.pendingUnlock.photo;
    $("unlockAircraftImage").alt = `${state.pendingUnlock.name}の写真`;
    $("unlockAircraftName").textContent = state.pendingUnlock.name;
    $("unlockAircraftSpecs").textContent = `${state.pendingUnlock.range.toLocaleString()} km航続 · ${state.pendingUnlock.seats}席 · 貨物${state.pendingUnlock.cargo} t`;
    playUnlockEffect();
  }
  renderQuizFleet();
  $("feedbackExplanation").textContent = question.explanation;
  $("feedbackScore").textContent = `正解 ${state.correct}問 ／ 最大コンボ ${state.maxCombo} ／ ${state.score} pt`;
  $("continueQuiz").textContent = state.pendingUnlock
    ? (state.questionIndex === questions.length - 1 ? "機材を獲得！運航計画へ" : "機材を獲得！次へ")
    : (state.questionIndex === questions.length - 1 ? "機材と運航計画へ" : "次の問題へ");
  $("quizFeedback").hidden = false;
}

function continueQuiz() {
  if (state.questionIndex < questions.length - 1) {
    state.questionIndex += 1;
    renderQuestion();
  } else {
    beginOperations();
  }
}

function getUnlockedAircraft() {
  return aircraft.filter((plane) => state.correct >= plane.unlockCorrect && state.maxCombo >= plane.unlockCombo);
}

function beginOperations() {
  state.week = 1;
  state.balance = 500;
  state.history = [];
  state.weeklyReports = [];
  state.activeRouteIds = [];
  state.plans = Object.fromEntries(getUnlockedAircraft().map((plane) => [plane.id, { destination: "", flights: 1, premiumShare: 20 }]));
  renderFleet();
  showScreen("operations");
  renderOperations();
}

function aircraftPhoto(plane, compact = false) {
  return `<span class="aircraft-photo-frame${compact ? " compact" : ""}"><img class="aircraft-photo" src="${plane.photo}" alt="${compact ? "" : `${plane.name}の写真`}" loading="lazy"><span class="photo-missing" hidden>${plane.photo} を同じフォルダーに配置してください</span></span>`;
}

function bindAircraftPhotos(container) {
  container.querySelectorAll(".aircraft-photo").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });
}

function renderFleet() {
  const unlocked = getUnlockedAircraft();
  $("fleetGrid").innerHTML = unlocked.map((plane) => `
    <article class="fleet-item">
      <div class="fleet-illustration">${aircraftPhoto(plane)}</div>
      <div><h3>${plane.name}</h3><p>${plane.range.toLocaleString()} km航続 · ${plane.seats}席 · 貨物${plane.cargo} t</p></div>
    </article>`).join("");
  bindAircraftPhotos($("fleetGrid"));
  const locked = aircraft.filter((plane) => !unlocked.includes(plane));
  $("lockedFleet").innerHTML = locked.length ? `<h3>未解放</h3>${locked.map((plane) => `<p>${plane.name}：正解${plane.unlockCorrect}問・最大${plane.unlockCombo}連続正解</p>`).join("")}` : "全機材を解放しました。";
  $("quizOutcome").textContent = `正解 ${state.correct} / ${questions.length} · 最大コンボ ${state.maxCombo} · クイズ ${state.score} pt`;
}

function renderOperations() {
  $("airlineHeading").textContent = "";
  const airlineLogo = document.createElement("span");
  airlineLogo.className = "airline-heading-logo";
  airlineLogo.innerHTML = airlineLogoMarkup(state.airlineName, state.airlineColor);
  $("airlineHeading").append(airlineLogo, document.createTextNode(state.airlineName));
  $("weekHeading").textContent = `運航週 ${state.week} / 4`;
  $("balanceValue").textContent = `${state.balance.toFixed(1)} 億円`;
  $("rampPassAirline").textContent = state.airlineName;
  $("rampPassWeek").textContent = `WEEK ${String(state.week).padStart(2, "0")} / 04`;
  $("operationPilot").innerHTML = `${pilotMarkup(state.selectedPilot)}<span>${pilotNames[state.selectedPilot]}</span>`;
  const unlocked = getUnlockedAircraft();
  $("operationFleet").innerHTML = unlocked.map((plane) => {
    const plan = state.plans[plane.id] || { destination: "", flights: 1, premiumShare: 20 };
    const optionGroups = [
      { type: "domestic", label: "国内線（カボタージュ）" },
      { type: "international", label: "国際直行便" },
      { type: "fifth", label: "以遠権（第5の自由）" }
    ];
    const options = optionGroups.map((group) => `<optgroup label="${group.label}">${routes.filter((route) => route.type === group.type).map((route) => {
      const disabled = route.km > plane.range ? "disabled" : "";
      const label = `${route.name} · 週需要 ${route.demand.toLocaleString()}人 / 貨物${route.cargoDemand}t`;
      return `<option value="${route.id}" ${plan.destination === route.id ? "selected" : ""} ${disabled}>${label}${disabled ? "（航続距離外）" : ""}</option>`;
    }).join("")}</optgroup>`).join("");
    return `<article class="operation-row" data-plane="${plane.id}">
      <div class="operation-aircraft">${aircraftPhoto(plane, true)}<div><small>FLIGHT DISPATCH / WEEK ${String(state.week).padStart(2, "0")}</small><strong>${plane.name}</strong><small>${plane.range.toLocaleString()} km · ${plane.seats}席 · 貨物${plane.cargo} t</small></div></div>
      <label>路線<select class="route-select" aria-label="${plane.name}の就航先"><option value="">待機</option>${options}</select></label>
      <label>週便数<select class="flight-select" aria-label="${plane.name}の週便数">${Array.from({ length: 7 }, (_, i) => `<option value="${i + 1}" ${Number(plan.flights) === i + 1 ? "selected" : ""}>${i + 1}便</option>`).join("")}</select></label>
      <label class="cabin-mix-control"><span>プレミアム座席比率 <strong class="cabin-mix-value">${plan.premiumShare}%</strong></span><input class="cabin-mix-slider" type="range" min="0" max="50" step="5" value="${plan.premiumShare}" aria-label="${plane.name}のプレミアム座席比率"><small class="cabin-mix-breakdown">エコノミー ${100 - plan.premiumShare}% · プレミアム ${plan.premiumShare}%</small></label>
      <div class="route-status" aria-live="polite">行先と便数を設定</div>
    </article>`;
  }).join("");
  bindAircraftPhotos($("operationFleet"));
  document.querySelectorAll(".operation-row").forEach((row) => {
    const planeId = row.dataset.plane;
    row.querySelector(".route-select").addEventListener("change", (event) => {
      state.plans[planeId].destination = event.target.value;
      updateRoutePreview(row, planeId);
    });
    row.querySelector(".flight-select").addEventListener("change", (event) => {
      state.plans[planeId].flights = Number(event.target.value);
      updateRoutePreview(row, planeId);
    });
    row.querySelector(".cabin-mix-slider").addEventListener("input", (event) => {
      const premiumShare = Number(event.target.value);
      state.plans[planeId].premiumShare = premiumShare;
      row.querySelector(".cabin-mix-value").textContent = `${premiumShare}%`;
      row.querySelector(".cabin-mix-breakdown").textContent = `エコノミー ${100 - premiumShare}% · プレミアム ${premiumShare}%`;
      updateRoutePreview(row, planeId);
    });
    updateRoutePreview(row, planeId);
  });
  $("flightLog").innerHTML = state.history.length ? state.history.map((entry) => `<li>${entry}</li>`).join("") : "<li>運航実績はまだありません。</li>";
  $("operateWeek").textContent = state.week === 4 ? "最終週を運航して決算" : `運航週 ${state.week} を実行`;
  $("operateWeek").disabled = state.week > 4;
  renderRouteMap();
  renderWeeklyDashboard();
}

function estimateRoute(plane, destination, flights, allocatedDemand = {}, premiumShare = 0) {
  if (!destination || destination.km > plane.range) return null;
  const usedFlights = Number(flights);
  const paxCapacity = plane.seats * usedFlights;
  const cargoCapacity = plane.cargo * usedFlights;
  const remainingPax = Math.max(0, destination.demand - (allocatedDemand.pax || 0));
  const remainingCargo = Math.max(0, destination.cargoDemand - (allocatedDemand.cargo || 0));
  const passengers = Math.min(paxCapacity, remainingPax);
  const cargo = Math.min(cargoCapacity, remainingCargo);
  const normalizedPremiumShare = Number(premiumShare) / 50;
  const cabinFareMultiplier = 1 + Number(premiumShare) / 100 * 0.65;
  const revenue = passengers * destination.fare * cabinFareMultiplier / 1e8 + cargo * destination.cargoYield / 1e8;
  const operatingCost = plane.cost * usedFlights * destination.costFactor;
  const premiumCabinCost = plane.cost * usedFlights * normalizedPremiumShare * normalizedPremiumShare * 0.5;
  const cost = operatingCost + premiumCabinCost;
  return { passengers, cargo, revenue, cost, profit: revenue - cost };
}

function updateRoutePreview(row, planeId) {
  const plane = aircraft.find((item) => item.id === planeId);
  const plan = state.plans[planeId];
  const destination = routes.find((item) => item.id === plan.destination);
  const preview = row.querySelector(".route-status");
  if (!destination) {
    preview.textContent = "待機中";
    return;
  }
  const allocatedDemand = getPlannedDemand(destination.id, planeId);
  const estimate = estimateRoute(plane, destination, plan.flights, allocatedDemand, plan.premiumShare);
  preview.textContent = estimate
    ? `${routeTypeLabel(destination.type)} · 週需要 ${destination.demand.toLocaleString()}人 / 貨物${destination.cargoDemand}t · 予測搭載 ${estimate.passengers}人 / ${estimate.cargo.toFixed(1)}t · 利益 ${estimate.profit.toFixed(2)}億円/週`
    : "航続距離が不足しています";
}

function routeTypeLabel(type) {
  return ({ domestic: "国内線", international: "国際直行", fifth: "以遠権" })[type] || "路線";
}

function getPlannedDemand(routeId, excludedPlaneId) {
  return getUnlockedAircraft().reduce((allocated, plane) => {
    if (plane.id === excludedPlaneId) return allocated;
    const plan = state.plans[plane.id];
    if (plan?.destination !== routeId) return allocated;
    allocated.pax += plane.seats * Number(plan.flights);
    allocated.cargo += plane.cargo * Number(plan.flights);
    return allocated;
  }, { pax: 0, cargo: 0 });
}

function operateWeek() {
  if (state.week > 4) return;
  const allocated = {};
  const report = { week: state.week, revenue: 0, cost: 0, profit: 0, passengers: 0, cargo: 0, details: [] };
  const reports = [];
  getUnlockedAircraft().forEach((plane) => {
    const plan = state.plans[plane.id];
    const destination = routes.find((item) => item.id === plan.destination);
    if (!destination) return;
    const used = allocated[destination.id] || { pax: 0, cargo: 0 };
    const outcome = estimateRoute(plane, destination, plan.flights, used, plan.premiumShare);
    if (!outcome) return;
    allocated[destination.id] = { pax: used.pax + outcome.passengers, cargo: used.cargo + outcome.cargo };
    report.revenue += outcome.revenue;
    report.cost += outcome.cost;
    report.profit += outcome.profit;
    report.passengers += outcome.passengers;
    report.cargo += outcome.cargo;
    report.details.push({
      aircraft: plane.short,
      route: destination.name,
      type: destination.type,
      flights: Number(plan.flights),
      demand: destination.demand,
      cargoDemand: destination.cargoDemand,
      passengers: outcome.passengers,
      cargo: outcome.cargo,
      revenue: outcome.revenue,
      cost: outcome.cost,
      profit: outcome.profit
    });
    if (!state.activeRouteIds.includes(destination.id)) state.activeRouteIds.push(destination.id);
    reports.push(`${plane.short} → ${destination.name}: ${outcome.passengers}人・貨物${outcome.cargo.toFixed(1)}t、売上${outcome.revenue.toFixed(1)}億円、運航費${outcome.cost.toFixed(1)}億円`);
  });
  state.balance += report.profit;
  state.weeklyReports.push(report);
  state.history.unshift(`第${state.week}週: ${reports.length ? reports.join(" / ") : "全機待機"}。週間損益 ${report.profit >= 0 ? "+" : ""}${report.profit.toFixed(2)}億円。`);
  if (state.history.length > 4) state.history.pop();
  state.week += 1;
  renderOperations();
  if (state.week === 5) showResults();
}

function renderRouteMap() {
  const map = $("routeMap");
  if (!window.L) {
    $("routeMapStatus").textContent = "地図を読み込めません。インターネット接続を確認してください。";
    return;
  }
  const activeRoutes = routes.filter((route) => state.activeRouteIds.includes(route.id));
  const activeCityIds = new Set(activeRoutes.flatMap((route) => route.cities));
  const cityById = Object.fromEntries(mapCities.map((city) => [city.id, city]));
  if (!state.routeMap) {
    const initialZoom = map.clientWidth < 480 ? 0.5 : 2;
    state.routeMap = L.map(map, { scrollWheelZoom: false, worldCopyJump: true, zoomSnap: 0.25 }).setView([36, 138], initialZoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(state.routeMap);
    state.routeLayer = L.layerGroup().addTo(state.routeMap);
    state.cityLayer = L.layerGroup().addTo(state.routeMap);
  }
  state.routeLayer.clearLayers();
  state.cityLayer.clearLayers();
  const longitudeNear = (longitude, reference) => {
    let adjusted = longitude;
    while (adjusted - reference > 180) adjusted -= 360;
    while (adjusted - reference < -180) adjusted += 360;
    return adjusted;
  };
  activeRoutes.forEach((route) => {
    let previousLongitude = longitudeNear(mapCities.find((city) => city.id === route.cities[0]).lng, 138);
    const points = route.cities.map((cityId, index) => {
      const city = cityById[cityId];
      const longitude = index === 0 ? previousLongitude : longitudeNear(city.lng, previousLongitude);
      previousLongitude = longitude;
      return [city.lat, longitude];
    });
    const colors = { domestic: "#a4cf58", international: "#2395b2", fifth: "#d87842" };
    L.polyline(points, {
      color: colors[route.type],
      weight: 3,
      opacity: 0.9,
      dashArray: route.type === "fifth" ? "7 6" : null
    }).bindPopup(route.name).addTo(state.routeLayer);
  });
  mapCities.forEach((city) => {
    const active = activeCityIds.has(city.id);
    L.circleMarker([city.lat, longitudeNear(city.lng, 138)], {
      radius: active ? 6 : 4,
      color: active ? "#f4f3e8" : "#263b43",
      weight: 2,
      fillColor: active ? "#e68143" : "#65777b",
      fillOpacity: 1
    }).bindTooltip(city.name).addTo(state.cityLayer);
  });
  state.routeMap.invalidateSize();
  $("routeMapStatus").textContent = activeRoutes.length
    ? `運航済み ${activeRoutes.length} 路線 ／ ${activeRoutes.map((route) => routeTypeLabel(route.type)).filter((type, index, list) => list.indexOf(type) === index).join("・")}`
    : "週次運航後に就航路線を表示";
}

function renderWeekChart(container, reports) {
  if (!reports.length) {
    container.innerHTML = `<p class="chart-empty">運航を実行すると、売上・費用・利益を週ごとに表示します。</p>`;
    return;
  }
  const maxAmount = Math.max(0.01, ...reports.flatMap((report) => [report.revenue, report.cost]));
  container.innerHTML = reports.map((report) => `
    <div class="week-chart-row">
      <strong>第${report.week}週</strong>
      <div class="week-chart-bars">
        <div class="week-bar-line"><span>売上</span><i><b class="revenue-bar" style="width:${Math.max(1, report.revenue / maxAmount * 100)}%"></b></i><strong>${report.revenue.toFixed(2)}億</strong></div>
        <div class="week-bar-line"><span>費用</span><i><b class="cost-bar" style="width:${Math.max(1, report.cost / maxAmount * 100)}%"></b></i><strong>${report.cost.toFixed(2)}億</strong></div>
      </div>
      <strong class="week-net ${report.profit >= 0 ? "positive" : "negative"}">${report.profit >= 0 ? "+" : ""}${report.profit.toFixed(2)}億</strong>
    </div>`).join("");
}

function renderWeeklyTable(container, reports, latestOnly = false) {
  const rows = latestOnly ? reports.slice(-1) : reports;
  if (!rows.length || !rows.some((report) => report.details.length)) {
    container.innerHTML = `<p class="chart-empty">この期間の運航実績はありません。</p>`;
    return;
  }
  container.innerHTML = `<div class="table-scroll"><table class="performance-table"><thead><tr><th>週</th><th>路線 / 機材</th><th>予測需要</th><th>輸送実績</th><th>売上</th><th>運航費</th><th>損益</th></tr></thead><tbody>${rows.flatMap((report) => report.details.map((detail) => `
    <tr><td>第${report.week}週</td><td>${detail.route}<small>${detail.aircraft} · ${routeTypeLabel(detail.type)} · ${detail.flights}便</small></td><td>${detail.demand.toLocaleString()}人 / ${detail.cargoDemand}t</td><td>${detail.passengers.toLocaleString()}人 / ${detail.cargo.toFixed(1)}t</td><td>${detail.revenue.toFixed(2)}億</td><td>${detail.cost.toFixed(2)}億</td><td class="${detail.profit >= 0 ? "positive" : "negative"}">${detail.profit >= 0 ? "+" : ""}${detail.profit.toFixed(2)}億</td>
  `)).join("")}</tbody></table></div>`;
}

function renderWeeklyDashboard() {
  const reports = state.weeklyReports;
  const latest = reports.at(-1);
  $("weeklyResultLabel").textContent = latest ? `第${latest.week}週の運航決算` : "最初の運航後に決算を表示";
  $("weeklyKpis").innerHTML = latest ? `
    <div><span>週間売上</span><strong>${latest.revenue.toFixed(2)}億円</strong></div>
    <div><span>運航費</span><strong>${latest.cost.toFixed(2)}億円</strong></div>
    <div class="${latest.profit >= 0 ? "positive" : "negative"}"><span>週間利益</span><strong>${latest.profit >= 0 ? "+" : ""}${latest.profit.toFixed(2)}億円</strong></div>
    <div><span>旅客 / 貨物</span><strong>${latest.passengers.toLocaleString()}人 / ${latest.cargo.toFixed(1)}t</strong></div>`
    : `<p class="chart-empty">週次決算はまだありません。路線と便数を設定して運航してください。</p>`;
  renderWeekChart($("weeklyChart"), reports);
  renderWeeklyTable($("weeklyDetails"), reports, true);
}

function showResults() {
  showScreen("results");
  const total = state.balance - 500;
  $("resultHeadline").textContent = total >= 0 ? "運航期間を黒字で完了" : "運航計画を見直しましょう";
  $("resultSummary").textContent = `${state.airlineName}の4週間の損益は ${total >= 0 ? "+" : ""}${total.toFixed(1)} 億円。最終残高 ${state.balance.toFixed(1)} 億円。`;
  $("resultFleet").innerHTML = getUnlockedAircraft().map((plane) => `<span>${plane.name}</span>`).join("");
  const totals = state.weeklyReports.reduce((sum, report) => ({
    revenue: sum.revenue + report.revenue,
    cost: sum.cost + report.cost,
    passengers: sum.passengers + report.passengers,
    cargo: sum.cargo + report.cargo
  }), { revenue: 0, cost: 0, passengers: 0, cargo: 0 });
  $("finalWeeklyKpis").innerHTML = `
    <div><span>4週売上</span><strong>${totals.revenue.toFixed(2)}億円</strong></div>
    <div><span>4週運航費</span><strong>${totals.cost.toFixed(2)}億円</strong></div>
    <div class="${total >= 0 ? "positive" : "negative"}"><span>4週損益</span><strong>${total >= 0 ? "+" : ""}${total.toFixed(2)}億円</strong></div>
    <div><span>輸送実績</span><strong>${totals.passengers.toLocaleString()}人 / ${totals.cargo.toFixed(1)}t</strong></div>`;
  renderWeekChart($("finalWeeklyChart"), state.weeklyReports);
  renderWeeklyTable($("finalWeeklyTable"), state.weeklyReports);
  $("resultLog").innerHTML = state.history.map((entry) => `<li>${entry}</li>`).join("");
}

function init() {
  renderPilots();
  setAirlineName(randomAirlineName(), airlineColors[Math.floor(Math.random() * airlineColors.length)]);
  $("generateAirline").addEventListener("click", spinAirlineName);
  $("airlineName").addEventListener("input", (event) => updateAirlinePreview(event.target.value));
  loadAudioSettings();
  document.querySelectorAll("[role=tab]").forEach((button) => button.addEventListener("click", () => switchTab(button.dataset.tab)));
  $("startGame").addEventListener("click", startQuiz);
  $("continueQuiz").addEventListener("click", continueQuiz);
  $("operateWeek").addEventListener("click", operateWeek);
  $("playAgain").addEventListener("click", () => showScreen("start"));
  $("bgVolume").addEventListener("input", (event) => setVolume("bg", event.target.value));
  $("fxVolume").addEventListener("input", (event) => setVolume("fx", event.target.value));
  $("startGame").addEventListener("pointerdown", ensureAudio, { once: true });
}

document.addEventListener("DOMContentLoaded", init);
