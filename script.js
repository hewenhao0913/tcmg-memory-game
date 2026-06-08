const leaders = [
  { id: "chang-yu-mei", name: "張育美", role: "女性創辦人", label: "張", bg: "#f8b3e2", skin: "#e6a77f", hair: "#2f241f", suit: "#e83d8f", tie: "#f45e4e", smile: true, female: true, founderStyle: true },
  { id: "hsu-wan-hsing", name: "徐萬興", role: "總裁兼院長", label: "徐", bg: "#7ad9f4", skin: "#d99a71", hair: "#e5e2d8", suit: "#ffffff", tie: "#5bc7f1", glasses: true, smile: true },
  { id: "cheng-kuei-lin", name: "鄭貴麟", role: "院長", label: "鄭", bg: "#b9d9ff", skin: "#e3a982", hair: "#2d2420", suit: "#ffffff", tie: "#6cd8a8", glasses: true, smile: true },
  { id: "kao-shih-yi", name: "高時貽", role: "外科副院長", label: "高", bg: "#ffe082", skin: "#e0a579", hair: "#40302a", suit: "#ffffff", tie: "#f55768", smile: true },
  { id: "chiang-kun-chun", name: "江坤俊", role: "新創中心副院長", label: "江", bg: "#ffcfbd", skin: "#e2a57c", hair: "#26201d", suit: "#ffffff", tie: "#f45e4e", glasses: true, smile: true },
  { id: "chang-han-lung", name: "張漢隆", role: "資訊副院長", label: "漢", bg: "#bfe3ff", skin: "#d99a71", hair: "#211b19", suit: "#ffffff", tie: "#2f74f6", glasses: true, smile: true },
  { id: "huang-yao-kang", name: "黃耀康", role: "內科副院長", label: "黃", bg: "#a9ebd1", skin: "#d99b6e", hair: "#211b19", suit: "#ffffff", tie: "#78c7ff", glasses: true },
  { id: "weng-kuo-yi", name: "翁國益", role: "教學副院長", label: "翁", bg: "#d5ccff", skin: "#e7a97d", hair: "#6f5947", suit: "#ffffff", tie: "#ff768f", smile: true },
  { id: "chiu-tsan-wang", name: "邱讚旺", role: "內科部部長", label: "邱", bg: "#ffc58d", skin: "#d99a71", hair: "#2b2522", suit: "#ffffff", tie: "#ffd35c", smile: true },
  { id: "tang-chia-chun", name: "唐家駿", role: "內科部副部長", label: "唐", bg: "#c7f1aa", skin: "#e0a06f", hair: "#7b543f", suit: "#ffffff", tie: "#99e4ff" },
  { id: "cheng-chao-hsin", name: "鄭朝馨", role: "胸腔內科主任", label: "馨", bg: "#aef0ff", skin: "#e4ad83", hair: "#23201f", suit: "#ffffff", tie: "#b6e870", glasses: true },
  { id: "chung-ting-tien", name: "鐘頂天", role: "家醫科主任", label: "鐘", bg: "#f9dfa4", skin: "#d99b6e", hair: "#2d2420", suit: "#ffffff", tie: "#e85d68", smile: true },
  { id: "huang-nien-fu", name: "黃年富", role: "婦產科主任", label: "年", bg: "#ffd0d9", skin: "#e4ad82", hair: "#2f241f", suit: "#ffffff", tie: "#76d7f5" },
  { id: "huang-ping-hua", name: "黃炳華", role: "麻醉科主任", label: "炳", bg: "#b8f0ea", skin: "#e2a57c", hair: "#7b7a70", suit: "#ffffff", tie: "#fb7ba2", glasses: true, smile: true },
  { id: "chiu-ting-yu", name: "邱定宇", role: "心臟內科", label: "宇", bg: "#e7c6ff", skin: "#e6ae88", hair: "#40302a", suit: "#ffffff", tie: "#5fd1ea", smile: true },
  { id: "huang-hsin-kai", name: "黃信凱", role: "心臟內科", label: "信", bg: "#c8f0c2", skin: "#e0a57e", hair: "#211b19", suit: "#ffffff", tie: "#ffd35c" },
  { id: "hu-chao-kai", name: "胡詔凱", role: "胃腸肝膽科", label: "胡", bg: "#ffc5e1", skin: "#e6a77f", hair: "#805941", suit: "#ffffff", tie: "#62d6a3", smile: true },
  { id: "lee-chih-ming", name: "李志銘", role: "主治醫師", label: "李", bg: "#bce4ff", skin: "#e4ad83", hair: "#2d2420", suit: "#ffffff", tie: "#6ace78", glasses: true },
  { id: "yeh-min-sheng", name: "葉民生", role: "主治醫師", label: "葉", bg: "#d7f29a", skin: "#e8b08c", hair: "#6c4734", suit: "#ffffff", tie: "#ff7fac" },
  { id: "feng-hui-hsien", name: "馮輝賢", role: "外科部長", label: "馮", bg: "#ffb1b1", skin: "#e0a579", hair: "#2b2522", suit: "#ffffff", tie: "#e94f56", smile: true },
  { id: "chuang-huo-li", name: "莊活力", role: "神經外科主任", label: "莊", bg: "#badff6", skin: "#d99a71", hair: "#1f1917", suit: "#ffffff", tie: "#7ddf7b", glasses: true, smile: true },
  { id: "lai-yu-nung", name: "賴雨濃", role: "急診主任", label: "賴", bg: "#ffdfae", skin: "#e7a97d", hair: "#3f2b24", suit: "#ffffff", tie: "#78c7ff", smile: true },
  { id: "yu-ching-chun", name: "余清圳", role: "急診主治", label: "余", bg: "#c4e4ff", skin: "#d99b6e", hair: "#211b19", suit: "#ffffff", tie: "#f2c650" },
  { id: "chen-hsiao-kang", name: "陳孝綱", role: "安品中心副主任", label: "陳", bg: "#dbc7ff", skin: "#e0a06f", hair: "#2d2420", suit: "#ffffff", tie: "#62d6a3", glasses: true },
  { id: "fang-chih-hung", name: "方智鴻", role: "急診主治", label: "方", bg: "#ffe7a0", skin: "#e4ad82", hair: "#7b543f", suit: "#ffffff", tie: "#5fb7ff", smile: true },
  { id: "teng-shih-ta", name: "鄧世達", role: "急診主治", label: "鄧", bg: "#bdf1dc", skin: "#e2a57c", hair: "#23201f", suit: "#ffffff", tie: "#e85d68" }
];

const levels = [
  { rows: 2, cols: 2, time: 45, preview: 2800, maxMiss: 7 },
  { rows: 2, cols: 3, time: 55, preview: 2600, maxMiss: 10 },
  { rows: 3, cols: 4, time: 85, preview: 2400, maxMiss: 18 },
  { rows: 4, cols: 4, time: 105, preview: 2200, maxMiss: 24 },
  { rows: 4, cols: 5, time: 130, preview: 2000, maxMiss: 30 },
  { rows: 5, cols: 6, time: 170, preview: 1800, maxMiss: 42 },
  { rows: 6, cols: 6, time: 210, preview: 1600, maxMiss: 48 },
  { rows: 6, cols: 8, time: 270, preview: 1400, maxMiss: 65 }
];

const STORAGE_KEY = "tcmg-memory-progress-v1";

const state = {
  levelIndex: 0,
  score: 0,
  misses: 0,
  streak: 0,
  matchedPairs: 0,
  firstCard: null,
  secondCard: null,
  locked: true,
  paused: false,
  seconds: levels[0].time,
  timerId: null,
  completedLevels: new Set()
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return;

    const levelIndex = Number(saved.levelIndex);
    const score = Number(saved.score);
    const completedLevels = Array.isArray(saved.completedLevels) ? saved.completedLevels : [];

    if (Number.isInteger(levelIndex)) {
      state.levelIndex = Math.min(Math.max(levelIndex, 0), levels.length - 1);
    }

    if (Number.isFinite(score) && score >= 0) {
      state.score = score;
    }

    state.completedLevels = new Set(
      completedLevels
        .map((index) => Number(index))
        .filter((index) => Number.isInteger(index) && index >= 0 && index < levels.length)
    );
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveProgress(levelIndex = state.levelIndex) {
  const nextLevelIndex = Math.min(Math.max(levelIndex, 0), levels.length - 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    levelIndex: nextLevelIndex,
    score: state.score,
    completedLevels: [...state.completedLevels]
  }));
}

function clearProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

const els = {
  board: document.querySelector("#gameBoard"),
  levelText: document.querySelector("#levelText"),
  scoreText: document.querySelector("#scoreText"),
  timeText: document.querySelector("#timeText"),
  matchedText: document.querySelector("#matchedText"),
  missText: document.querySelector("#missText"),
  streakText: document.querySelector("#streakText"),
  roundText: document.querySelector("#roundText"),
  levelBadge: document.querySelector("#levelBadge"),
  levelGrid: document.querySelector("#levelGrid"),
  messageBar: document.querySelector("#messageBar"),
  modal: document.querySelector("#modal"),
  modalKicker: document.querySelector("#modalKicker"),
  modalTitle: document.querySelector("#modalTitle"),
  modalText: document.querySelector("#modalText"),
  continueButton: document.querySelector("#continueButton"),
  quitButton: document.querySelector("#quitButton"),
  newGameButton: document.querySelector("#newGameButton"),
  pauseButton: document.querySelector("#pauseButton")
};

function avatarSvg(leader) {
  const isFounder = Boolean(leader.founderStyle);
  const hairBack = isFounder
    ? `<path d="M36 68c-5-30 8-50 31-53 23-3 39 15 37 45-1 16-8 28-20 35 2-11 1-22-2-31H52c-3 10-3 21 0 31-9-5-14-14-16-27z" fill="${leader.hair}"/>`
    : "";
  const hair = isFounder
    ? `<path d="M39 46c7-25 35-36 56-17 7 7 10 17 9 29-9-14-27-17-46-10-9 3-15 4-19-2z" fill="${leader.hair}"/>
       <path d="M49 31c14-9 32-8 44 5-18-6-33-2-48 13-2-7-1-13 4-18z" fill="#4d3328" opacity="0.72"/>
       <path d="M84 39c10 7 15 17 14 29 5-8 6-20 1-29-4-7-10-10-15-10z" fill="#211917" opacity="0.72"/>`
    : leader.female
    ? `<path d="M34 72c-2-34 14-57 34-58 22-1 39 24 34 58-2 16-9 27-20 33 3-12 4-23 2-33H52c-2 10-1 21 2 33-11-6-18-17-20-33z" fill="${leader.hair}"/>
       <path d="M43 39c7-18 42-21 52 1-10-12-31-13-43-4-5 4-8 9-9 16z" fill="${leader.hair}"/>`
    : leader.hair === "none"
    ? ""
    : `<path d="M43 39c6-16 41-18 49 0 0-15-8-27-24-28-16 0-26 12-25 28z" fill="${leader.hair}"/>`;
  const beard = leader.beard
    ? `<path d="M48 73c7 14 32 14 40 0-4 22-36 22-40 0z" fill="${leader.hair === "none" ? "#6b4d3e" : leader.hair}"/>`
    : "";
  const glasses = leader.glasses
    ? `<g fill="none" stroke="#263647" stroke-width="3" stroke-linecap="round"><circle cx="55" cy="57" r="8"/><circle cx="80" cy="57" r="8"/><path d="M63 57h9"/></g>`
    : "";
  const mouth = leader.smile
    ? `<path d="M58 74c7 7 16 7 22 0" fill="none" stroke="#8b4b3c" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M59 76h20" fill="none" stroke="#8b4b3c" stroke-width="3" stroke-linecap="round"/>`;
  const body = isFounder
    ? `<path d="M25 143c7-31 23-46 43-46s36 15 43 46H25z" fill="${leader.suit}"/>
       <path d="M43 143c3-24 12-36 25-36s22 12 25 36H43z" fill="#ffffff"/>
       <path d="M55 111c10 11 18 20 25 32H65c-5-11-11-20-18-27z" fill="#244d9f"/>
       <path d="M64 108c9 8 18 19 26 35H77c-5-10-12-20-20-29z" fill="#f45e4e" opacity="0.9"/>
       <circle cx="48" cy="128" r="3" fill="#ffd66f"/>
       <circle cx="88" cy="128" r="3" fill="#ffd66f"/>`
    : `<path d="${leader.female ? "M28 143c7-27 21-42 40-42s33 15 40 42H28z" : "M31 143c5-28 19-42 37-42s32 14 37 42H31z"}" fill="${leader.suit}"/>
       <path d="${leader.female ? "M49 143l19-34 19 34H49z" : "M40 143c4-23 15-34 28-34s24 11 28 34H40z"}" fill="${leader.female ? "#ff7eb7" : "#e8f7ff"}" opacity="${leader.female || leader.suit === "#ffffff" ? "1" : "0.28"}"/>
       <path d="M60 104l8 18 9-18" fill="${leader.suit === "#ffffff" ? "#40516b" : "#ffffff"}"/>
       <path d="M67 116l7 25H61l6-25z" fill="${leader.tie}"/>`;
  const face = isFounder
    ? `<path d="M39 60c0-23 13-39 31-39 19 0 31 16 31 39 0 25-13 40-31 40-18 0-31-15-31-40z" fill="${leader.skin}"/>
       <circle cx="52" cy="67" r="6" fill="#ee917f" opacity="0.38"/>
       <circle cx="88" cy="67" r="6" fill="#ee917f" opacity="0.38"/>`
    : `<circle cx="68" cy="58" r="35" fill="${leader.skin}"/>`;

  return `
    <svg viewBox="0 0 136 150" aria-hidden="true">
      ${body}
      ${hairBack}
      ${face}
      ${hair}
      <circle cx="55" cy="59" r="3.5" fill="#2b2b2b"/>
      <circle cx="80" cy="59" r="3.5" fill="#2b2b2b"/>
      ${glasses}
      ${mouth}
      ${beard}
      <circle cx="37" cy="66" r="9" fill="${leader.skin}"/>
      <circle cx="99" cy="66" r="9" fill="${leader.skin}"/>
      <text x="68" y="133" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff" font-family="Arial Rounded MT Bold, Arial">${leader.label}</text>
    </svg>
  `;
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildDeck(level) {
  const pairCount = getPairCount(level);
  const chosen = shuffle(leaders).slice(0, pairCount);
  return shuffle(chosen.flatMap((leader) => [
    { ...leader, cardId: `${leader.id}-a` },
    { ...leader, cardId: `${leader.id}-b` }
  ]));
}

function getPairCount(level) {
  const requestedPairs = Math.floor((level.rows * level.cols) / 2);
  return Math.min(requestedPairs, leaders.length);
}

function renderLevels() {
  els.levelGrid.innerHTML = "";
  levels.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-chip";
    button.textContent = `${index + 1}｜${level.rows}x${level.cols}`;
    if (index === state.levelIndex) button.classList.add("active");
    if (state.completedLevels.has(index)) button.classList.add("done");
    button.disabled = true;
    els.levelGrid.append(button);
  });
}

function renderDeck(deck) {
  const level = levels[state.levelIndex];
  const minCardWidth = level.cols >= 6 ? 108 : level.cols >= 4 ? 88 : 78;
  const maxCardWidth = level.cols >= 6 ? 126 : level.cols >= 4 ? 132 : 150;
  els.board.innerHTML = "";
  els.board.style.setProperty("--cols", level.cols);
  const mobileCols = deck.length >= 36 ? 6 : deck.length >= 30 ? 5 : Math.min(level.cols, 4);
  els.board.style.setProperty("--mobile-cols", mobileCols);
  els.board.style.setProperty("--board-min-width", `${Math.max(320, level.cols * minCardWidth + (level.cols - 1) * 10)}px`);
  els.board.style.setProperty("--board-max-width", `${Math.max(320, level.cols * maxCardWidth + (level.cols - 1) * 12)}px`);
  els.board.dataset.cardCount = String(deck.length);

  deck.forEach((card) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "card-button flipped";
    button.dataset.leaderId = card.id;
    button.dataset.cardId = card.cardId;
    button.setAttribute("aria-label", `${card.name} 卡片`);
    button.innerHTML = `
      <span class="card-inner">
        <span class="card-face card-back"></span>
        <span class="card-face card-front">
          <span class="leader-card" style="--leader-bg: ${card.bg}">
            <span class="portrait">${avatarSvg(card)}</span>
            <span class="leader-name">
              <strong>${card.name}</strong>
              <small>${card.role}</small>
            </span>
          </span>
        </span>
      </span>
    `;
    button.addEventListener("click", () => handleCardClick(button));
    els.board.append(button);
  });
}

function updateStats() {
  const level = levels[state.levelIndex];
  const pairCount = getPairCount(level);
  const playableCards = pairCount * 2;
  els.levelText.textContent = String(state.levelIndex + 1);
  els.scoreText.textContent = state.score.toLocaleString("en-US");
  els.timeText.textContent = String(state.seconds);
  els.matchedText.textContent = `${state.matchedPairs}/${pairCount}`;
  els.missText.textContent = String(state.misses);
  els.streakText.textContent = String(state.streak);
  els.roundText.textContent = `${level.rows} x ${level.cols} ｜ ${playableCards} 張 ｜ ${pairCount} 對 ｜ 失誤上限 ${level.maxMiss}`;
  els.levelBadge.textContent = `LEVEL ${state.levelIndex + 1}`;
  renderLevels();
}

function setMessage(text) {
  els.messageBar.textContent = text;
}

function startTimer() {
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    if (state.locked || state.paused) return;
    state.seconds -= 1;
    updateStats();
    if (state.seconds <= 0) {
      endGame("TIME UP", "時間到", `總分 ${state.score.toLocaleString("en-US")}`);
    }
  }, 1000);
}

function startLevel(levelIndex = state.levelIndex) {
  clearInterval(state.timerId);
  const level = levels[levelIndex];
  state.levelIndex = levelIndex;
  saveProgress(levelIndex);
  state.misses = 0;
  state.streak = 0;
  state.matchedPairs = 0;
  state.firstCard = null;
  state.secondCard = null;
  state.locked = true;
  state.paused = false;
  state.seconds = level.time;
  els.pauseButton.textContent = "Ⅱ";
  els.modal.classList.add("hidden");
  els.board.classList.add("locked");
  renderDeck(buildDeck(level));
  updateStats();
  setMessage(`預覽 ${Math.round(level.preview / 1000)} 秒`);

  window.setTimeout(() => {
    document.querySelectorAll(".card-button").forEach((button) => button.classList.remove("flipped"));
    state.locked = false;
    els.board.classList.remove("locked");
    setMessage("翻開兩張相同人物");
    startTimer();
  }, level.preview);
}

function handleCardClick(card) {
  if (state.locked || state.paused || card.classList.contains("flipped") || card.classList.contains("matched")) return;

  card.classList.add("flipped");

  if (!state.firstCard) {
    state.firstCard = card;
    return;
  }

  state.secondCard = card;
  state.locked = true;
  els.board.classList.add("locked");

  const isMatch = state.firstCard.dataset.leaderId === state.secondCard.dataset.leaderId;
  window.setTimeout(() => {
    if (isMatch) {
      completePair();
    } else {
      missPair();
    }
  }, 520);
}

function completePair() {
  state.firstCard.classList.add("matched");
  state.secondCard.classList.add("matched");
  state.matchedPairs += 1;
  state.streak += 1;
  const bonus = state.streak >= 3 ? 1000 : state.streak === 2 ? 500 : 0;
  state.score += 1000 + bonus;
  saveProgress(state.levelIndex);
  setMessage(bonus > 0 ? `連擊成功 +${1000 + bonus}` : "配對成功 +1000");
  clearSelection();
  updateStats();

  const level = levels[state.levelIndex];
  const pairCount = getPairCount(level);
  if (state.matchedPairs === pairCount) {
    state.completedLevels.add(state.levelIndex);
    const timeBonus = state.seconds * 20;
    state.score += timeBonus;
    saveProgress(Math.min(state.levelIndex + 1, levels.length - 1));
    updateStats();
    showLevelWin(timeBonus);
  }
}

function missPair() {
  state.firstCard.classList.remove("flipped");
  state.secondCard.classList.remove("flipped");
  state.misses += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 100);
  saveProgress(state.levelIndex);
  const level = levels[state.levelIndex];
  setMessage(`翻錯 -100 ｜ 剩餘失誤 ${Math.max(0, level.maxMiss - state.misses)}`);
  clearSelection();
  updateStats();

  if (state.misses >= level.maxMiss) {
    endGame("GAME OVER", "失誤太多", `到達第 ${state.levelIndex + 1} 關，總分 ${state.score.toLocaleString("en-US")}`);
  }
}

function clearSelection() {
  state.firstCard = null;
  state.secondCard = null;
  if (!els.modal.classList.contains("hidden")) return;
  state.locked = false;
  els.board.classList.remove("locked");
}

function showLevelWin(timeBonus) {
  clearInterval(state.timerId);
  state.locked = true;
  els.board.classList.add("locked");
  els.modalKicker.textContent = "LEVEL WIN";
  els.modalTitle.textContent = `第 ${state.levelIndex + 1} 關完成`;
  const isLast = state.levelIndex === levels.length - 1;
  els.modalText.textContent = `時間獎勵 +${timeBonus.toLocaleString("en-US")} ｜ 總分 ${state.score.toLocaleString("en-US")}`;
  els.continueButton.textContent = isLast ? "✓ 重新挑戰" : "✓ 下一關";
  els.modal.classList.remove("hidden");
}

function endGame(kicker, title, text) {
  clearInterval(state.timerId);
  state.locked = true;
  els.board.classList.add("locked");
  saveProgress(state.levelIndex);
  els.modalKicker.textContent = kicker;
  els.modalTitle.textContent = title;
  els.modalText.textContent = text;
  els.continueButton.textContent = "✓ 重新開始";
  els.modal.classList.remove("hidden");
}

function resetGame() {
  clearProgress();
  state.score = 0;
  state.completedLevels.clear();
  startLevel(0);
}

els.continueButton.addEventListener("click", () => {
  const completedLast = state.levelIndex === levels.length - 1 && state.completedLevels.has(state.levelIndex);
  if (els.continueButton.textContent.includes("重新")) {
    startLevel(state.levelIndex);
    return;
  }
  if (completedLast) {
    resetGame();
    return;
  }
  startLevel(Math.min(state.levelIndex + 1, levels.length - 1));
});

els.quitButton.addEventListener("click", resetGame);
els.newGameButton.addEventListener("click", resetGame);

els.pauseButton.addEventListener("click", () => {
  if (state.locked && !state.paused) return;
  state.paused = !state.paused;
  els.pauseButton.textContent = state.paused ? "▶" : "Ⅱ";
  setMessage(state.paused ? "PAUSED" : "繼續翻牌");
});

loadProgress();
startLevel(state.levelIndex);
