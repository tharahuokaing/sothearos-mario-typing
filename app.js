// ============================================================================
// សាលាបឋមសិក្សាសុធារស — Mario Typing Test (Khmer Unicode NiDA)
// ============================================================================

// 1. Web Audio API Arcade Sound Synthesizer (Button Clicks, Jump, Coin, Bump, Win)
class MarioSoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, delay = 0, volume = 0.14) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  // Crisp button/key click sound
  playClick() {
    this.playTone(620, "square", 0.055, 0, 0.1);
    this.playTone(880, "triangle", 0.05, 0.025, 0.08);
  }

  // Mario Jump sound
  playJump() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Classic Coin Ding!
  playCoin() {
    this.playTone(987.77, "square", 0.08, 0, 0.12);     // B5
    this.playTone(1318.51, "square", 0.26, 0.075, 0.12); // E6
  }

  // Wrong Key Bump
  playBump() {
    this.playTone(150, "sawtooth", 0.14, 0, 0.15);
    this.playTone(110, "sawtooth", 0.16, 0.07, 0.15);
  }

  // Stage Clear Fanfare
  playStageClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.45, 0.6];
    notes.forEach((n, idx) => {
      this.playTone(n, "square", 0.16, times[idx], 0.13);
    });
  }
}

const sound = new MarioSoundEngine();

// 2. Khmer Unicode (NiDA) Key & Finger Map
const NIDA_KEY_MAP = {
  "ក": { key: "K", finger: "ដៃស្តាំ - ម្រាមកណ្តាល" },
  "ខ": { key: "X", finger: "ដៃឆ្វេង - នាងដៃ" },
  "គ": { key: "Shift + K", finger: "ដៃស្តាំ - ម្រាមកណ្តាល" },
  "ឃ": { key: "Shift + X", finger: "ដៃឆ្វេង - នាងដៃ" },
  "ង": { key: "G", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ច": { key: "C", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "ឆ": { key: "Shift + C", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "ជ": { key: "Shift + J", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ញ": { key: "Shift + N", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ដ": { key: "D", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "ត": { key: "T", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ថ": { key: "Shift + T", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ទ": { key: "Shift + D", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "ន": { key: "N", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ប": { key: "B", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ផ": { key: "P", finger: "ដៃស្តាំ - កូនដៃ" },
  "ព": { key: "Shift + P", finger: "ដៃស្តាំ - កូនដៃ" },
  "ភ": { key: "Shift + B", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ម": { key: "M", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "យ": { key: "Y", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "រ": { key: "R", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ល": { key: "L", finger: "ដៃស្តាំ - នាងដៃ" },
  "វ": { key: "V", finger: "ដៃឆ្វេង - ចង្អុលដៃ" },
  "ស": { key: "S", finger: "ដៃឆ្វេង - នាងដៃ" },
  "ហ": { key: "H", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ឡ": { key: "Shift + L", finger: "ដៃស្តាំ - នាងដៃ" },
  "អ": { key: "Shift + Q", finger: "ដៃឆ្វេង - កូនដៃ" },
  // Dependent Vowels
  "ា": { key: "A", finger: "ដៃឆ្វេង - កូនដៃ" },
  "ិ": { key: "I", finger: "ដៃស្តាំ - ម្រាមកណ្តាល" },
  "ី": { key: "Shift + I", finger: "ដៃស្តាំ - ម្រាមកណ្តាល" },
  "ឹ": { key: "W", finger: "ដៃឆ្វេង - នាងដៃ" },
  "ឺ": { key: "Shift + W", finger: "ដៃឆ្វេង - នាងដៃ" },
  "ុ": { key: "U", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ូ": { key: "Shift + U", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ួ": { key: "Shift + Y", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ើ": { key: ";", finger: "ដៃស្តាំ - កូនដៃ" },
  "ឿ": { key: "Shift + E", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "ៀ": { key: "E", finger: "ដៃឆ្វេង - ម្រាមកណ្តាល" },
  "េ": { key: "E (ឬ [ )", finger: "ដៃស្តាំ - កូនដៃ" },
  "ែ": { key: "Shift + [", finger: "ដៃស្តាំ - កូនដៃ" },
  "ៃ": { key: "Shift + S", finger: "ដៃឆ្វេង - នាងដៃ" },
  "ោ": { key: "O", finger: "ដៃស្តាំ - នាងដៃ" },
  "ៅ": { key: "Shift + O", finger: "ដៃស្តាំ - នាងដៃ" },
  "ំ": { key: "Shift + M", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "ះ": { key: "Shift + H", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  "្": { key: "J (ជើងអក្សរ)", finger: "ដៃស្តាំ - ចង្អុលដៃ" },
  " ": { key: "Spacebar", finger: "មេដៃ" }
};

// Visual Keyboard Rows (NiDA Standard Layout)
const KEYBOARD_ROWS = [
  [
    { en: "Q", kh: "ឆ", shift: "ឈ", finger: "f-pinky" },
    { en: "W", kh: "ឹ", shift: "ឺ", finger: "f-ring" },
    { en: "E", kh: "េ", shift: "ែ", finger: "f-middle" },
    { en: "R", kh: "រ", shift: "ឬ", finger: "f-index-l" },
    { en: "T", kh: "ត", shift: "ថ", finger: "f-index-l" },
    { en: "Y", kh: "យ", shift: "ួ", finger: "f-index-r" },
    { en: "U", kh: "ុ", shift: "ូ", finger: "f-index-r" },
    { en: "I", kh: "ិ", shift: "ី", finger: "f-middle" },
    { en: "O", kh: "ោ", shift: "ៅ", finger: "f-ring" },
    { en: "P", kh: "ផ", shift: "ព", finger: "f-pinky" }
  ],
  [
    { en: "A", kh: "ា", shift: "ាំ", finger: "f-pinky" },
    { en: "S", kh: "ស", shift: "ៃ", finger: "f-ring" },
    { en: "D", kh: "ដ", shift: "ទ", finger: "f-middle" },
    { en: "F", kh: "ថ", shift: "ធ", finger: "f-index-l" },
    { en: "G", kh: "ង", shift: "អ", finger: "f-index-l" },
    { en: "H", kh: "ហ", shift: "ះ", finger: "f-index-r" },
    { en: "J", kh: "្", shift: "ជ", finger: "f-index-r" },
    { en: "K", kh: "ក", shift: "គ", finger: "f-middle" },
    { en: "L", kh: "ល", shift: "ឡ", finger: "f-ring" },
    { en: ";", kh: "ើ", shift: "ោះ", finger: "f-pinky" }
  ],
  [
    { en: "Z", kh: "ឋ", shift: "ឍ", finger: "f-pinky" },
    { en: "X", kh: "ខ", shift: "ឃ", finger: "f-ring" },
    { en: "C", kh: "ច", shift: "ឆ", finger: "f-middle" },
    { en: "V", kh: "វ", shift: "ឍ", finger: "f-index-l" },
    { en: "B", kh: "ប", shift: "ភ", finger: "f-index-l" },
    { en: "N", kh: "ន", shift: "ញ", finger: "f-index-r" },
    { en: "M", kh: "ម", shift: "ំ", finger: "f-index-r" }
  ],
  [
    { en: "SPACE", kh: "ដកឃ្លា (Spacebar)", shift: "", finger: "f-thumb", isSpace: true }
  ]
];

// 3. 4-Stage Curriculum Tailored for Sothearos Primary School Beginners
const STAGES = [
  {
    world: "1-1",
    desc: "វគ្គទី ១៖ ហាត់វាយព្យញ្ជនៈមូលដ្ឋាន (Core Consonants)",
    items: ["ក", "ខ", "ង", "ច", "ដ", "ត", "ន", "ប", "ម", "យ", "រ", "ល", "វ", "ស", "ហ"]
  },
  {
    world: "1-2",
    desc: "វគ្គទី ២៖ ព្យញ្ជនៈផ្សំស្រៈនិស្ស័យ (Consonant + Vowels)",
    items: ["កា", "កិ", "កី", "កុ", "កូ", "កេ", "កោ", "មា", "នា", "សា", "បា", "តា"]
  },
  {
    world: "1-3",
    desc: "វគ្គទី ៣៖ ការប្រើប្រាស់គ្រាប់ចុច J ដើម្បីដាក់ជើងអក្សរ (Coeng)",
    items: ["ក្ដ", "ខ្ម", "ស្វ", "ក្រ", "ប្រ", "ត្រ", "ស្ល", "ផ្ល", "ឆ្ម", "ថ្ម"]
  },
  {
    world: "1-4",
    desc: "វគ្គទី ៤៖ ពាក្យខ្លីៗសម្រាប់សិស្សសាលាបឋមសិក្សាសុធារស",
    items: ["កុក", "ចាប", "សាលា", "សៀវភៅ", "ខ្មែរ", "គ្រូ", "សិស្ស", "រៀន", "អាន", "សុធារស"]
  }
];

// 4. Game State
const state = {
  stageIndex: 0,
  itemIndex: 0,
  coins: 0,
  score: 0,
  totalKeystrokes: 0,
  correctKeystrokes: 0,
  startTime: null,
  slowMode: true,
  teacherMode: false,
  showKeyboard: true
};

// DOM References
const el = {
  coinCount: document.getElementById("coinCount"),
  scoreCount: document.getElementById("scoreCount"),
  accuracyCount: document.getElementById("accuracyCount"),
  wpmCount: document.getElementById("wpmCount"),
  worldNum: document.getElementById("worldNum"),
  stageDescription: document.getElementById("stageDescription"),
  targetChars: document.getElementById("targetChars"),
  keyHintText: document.getElementById("keyHintText"),
  fingerHintText: document.getElementById("fingerHintText"),
  typingInput: document.getElementById("typingInput"),
  feedbackMsg: document.getElementById("feedbackMsg"),
  marioActor: document.getElementById("marioActor"),
  questionBlock: document.getElementById("questionBlock"),
  floatingScore: document.getElementById("floatingScore"),
  virtualKeyboard: document.getElementById("virtualKeyboard"),
  keyboardSection: document.getElementById("keyboardSection"),
  stageModal: document.getElementById("stageModal"),
  finalScore: document.getElementById("finalScore"),
  finalCoins: document.getElementById("finalCoins"),
  finalAccuracy: document.getElementById("finalAccuracy"),
  btnSlowMode: document.getElementById("btnSlowMode"),
  btnTeacherMode: document.getElementById("btnTeacherMode"),
  btnTeacherSkip: document.getElementById("btnTeacherSkip"),
  btnKeyboardToggle: document.getElementById("btnKeyboardToggle"),
  btnSoundToggle: document.getElementById("btnSoundToggle"),
  btnReset: document.getElementById("btnReset"),
  btnReplayStage: document.getElementById("btnReplayStage"),
  btnNextStage: document.getElementById("btnNextStage")
};

// 5. Render Visual NiDA Keyboard
function renderKeyboard() {
  el.virtualKeyboard.innerHTML = "";
  KEYBOARD_ROWS.forEach((row) => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "kb-row";

    row.forEach((keyObj) => {
      const keyDiv = document.createElement("div");
      keyDiv.className = `kb-key ${keyObj.finger} ${keyObj.isSpace ? "space-key" : ""}`;
      keyDiv.dataset.en = keyObj.en;
      keyDiv.dataset.kh = keyObj.kh;
      keyDiv.dataset.shift = keyObj.shift;

      if (keyObj.isSpace) {
        keyDiv.innerHTML = `<span class="kb-kh-main" style="font-size:0.85rem;">${keyObj.kh}</span>`;
      } else {
        keyDiv.innerHTML = `
          <div class="kb-top">
            <span>${keyObj.en}</span>
            <span class="kb-kh-shift">${keyObj.shift}</span>
          </div>
          <div class="kb-kh-main">${keyObj.kh}</div>
        `;
      }

      // Play click sound when user clicks on-screen key
      keyDiv.addEventListener("click", () => {
        sound.playClick();
        el.typingInput.focus();
      });

      rowDiv.appendChild(keyDiv);
    });

    el.virtualKeyboard.appendChild(rowDiv);
  });
}

function highlightTargetKey(nextChar) {
  document.querySelectorAll(".kb-key").forEach((k) => k.classList.remove("target-key"));
  if (!nextChar) return;

  const info = NIDA_KEY_MAP[nextChar];
  if (info) {
    el.keyHintText.textContent = info.key;
    el.fingerHintText.textContent = info.finger;

    const baseLetter = info.key.replace("Shift + ", "").split(" ")[0].toUpperCase();
    const targetKeyEl = document.querySelector(`.kb-key[data-en="${baseLetter}"]`);
    if (targetKeyEl) {
      targetKeyEl.classList.add("target-key");
    }
  } else {
    el.keyHintText.textContent = nextChar;
    el.fingerHintText.textContent = "ក្តារចុច Khmer Unicode";
  }
}

// 6. Update Prompt & HUD
function loadCurrentItem() {
  const stage = STAGES[state.stageIndex];
  const targetWord = stage.items[state.itemIndex];
  const typedSoFar = el.typingInput.value;

  el.worldNum.textContent = stage.world;
  el.stageDescription.textContent = stage.desc;

  // Render character-by-character progress
  let html = "";
  for (let i = 0; i < targetWord.length; i++) {
    if (i < typedSoFar.length && typedSoFar[i] === targetWord[i]) {
      html += `<span class="char-done">${targetWord[i]}</span>`;
    } else if (i === typedSoFar.length) {
      html += `<span class="char-current">${targetWord[i]}</span>`;
    } else {
      html += `<span>${targetWord[i]}</span>`;
    }
  }
  el.targetChars.innerHTML = html;

  const nextChar = targetWord[typedSoFar.length] || targetWord[0];
  highlightTargetKey(nextChar);

  // Move Mario along the track
  const progressPercent = 4 + (state.itemIndex / stage.items.length) * 82;
  el.marioActor.style.left = `${progressPercent}%`;
}

function updateHUD() {
  el.coinCount.textContent = String(state.coins).padStart(2, "0");
  el.scoreCount.textContent = String(state.score).padStart(4, "0");

  const acc =
    state.totalKeystrokes === 0
      ? 100
      : Math.max(0, Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100));
  el.accuracyCount.textContent = `${acc}%`;

  if (state.startTime && state.correctKeystrokes > 0) {
    const minutes = (Date.now() - state.startTime) / 60000;
    const wpm = minutes > 0.02 ? Math.round(state.correctKeystrokes / 5 / minutes) : 0;
    el.wpmCount.textContent = wpm;
  } else {
    el.wpmCount.textContent = "0";
  }
}

function triggerMarioReward(points = 100) {
  sound.playJump();
  setTimeout(() => sound.playCoin(), 90);

  el.marioActor.classList.remove("jump");
  void el.marioActor.offsetWidth;
  el.marioActor.classList.add("jump");

  el.questionBlock.classList.remove("hit");
  void el.questionBlock.offsetWidth;
  el.questionBlock.classList.add("hit");

  el.floatingScore.textContent = `+${points}`;
  el.floatingScore.classList.remove("show");
  void el.floatingScore.offsetWidth;
  el.floatingScore.classList.add("show");
}

function triggerMarioBump() {
  sound.playBump();
  el.marioActor.classList.remove("bump");
  void el.marioActor.offsetWidth;
  el.marioActor.classList.add("bump");
}

// 7. Handle Typing Input
el.typingInput.addEventListener("input", () => {
  if (!state.startTime) {
    state.startTime = Date.now();
  }

  const stage = STAGES[state.stageIndex];
  const targetWord = stage.items[state.itemIndex];
  const currentVal = el.typingInput.value;

  if (!currentVal) {
    loadCurrentItem();
    return;
  }

  state.totalKeystrokes++;

  // Check if typed prefix matches targetWord
  if (targetWord.startsWith(currentVal)) {
    state.correctKeystrokes++;
    sound.playClick();
    el.feedbackMsg.className = "feedback-msg success";
    el.feedbackMsg.textContent = "ល្អណាស់! បន្តវាយតួអក្សរបន្ទាប់...";

    if (currentVal === targetWord) {
      // Completed word/character!
      const bonus = state.slowMode ? 100 : 150;
      state.coins += 1;
      state.score += bonus;
      triggerMarioReward(bonus);

      el.typingInput.value = "";
      state.itemIndex++;

      if (state.itemIndex >= stage.items.length) {
        // Stage Completed!
        el.marioActor.style.left = "88%";
        updateHUD();
        setTimeout(() => {
          sound.playStageClear();
          showStageClearModal();
        }, 420);
        return;
      }
    }
  } else {
    // Mistake made
    triggerMarioBump();
    el.feedbackMsg.className = "feedback-msg error";
    el.feedbackMsg.textContent = `ខុសបន្តិចហើយ! សូមពិនិត្យគ្រាប់ចុច៖ ${el.keyHintText.textContent}`;

    // In Gentle/Slow mode, automatically remove the wrong character so beginners don't get stuck
    if (state.slowMode) {
      el.typingInput.value = currentVal.slice(0, -1);
    }
  }

  updateHUD();
  loadCurrentItem();
});

// 8. Stage Clear & Navigation Controls
function showStageClearModal() {
  el.finalScore.textContent = state.score;
  el.finalCoins.textContent = state.coins;
  el.finalAccuracy.textContent = el.accuracyCount.textContent;
  el.stageModal.classList.remove("hidden");
}

function selectStage(idx) {
  sound.playClick();
  state.stageIndex = idx;
  state.itemIndex = 0;
  el.typingInput.value = "";
  el.stageModal.classList.add("hidden");

  document.querySelectorAll(".stage-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === idx);
  });

  el.feedbackMsg.className = "feedback-msg";
  el.feedbackMsg.innerHTML = 'សូមប្តូរក្តារចុចទៅជា <strong>Khmer Unicode (NiDA)</strong> រួចវាយអក្សរខាងលើ!';
  loadCurrentItem();
  el.typingInput.focus();
}

// Attach click sound + handlers to all buttons
document.querySelectorAll(".stage-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectStage(Number(btn.dataset.stage));
  });
});

el.btnSlowMode.addEventListener("click", () => {
  sound.playClick();
  state.slowMode = !state.slowMode;
  el.btnSlowMode.classList.toggle("active", state.slowMode);
  el.btnSlowMode.textContent = state.slowMode ? "🐢 ល្បឿនយឺត (Gentle)" : "🐇 ល្បឿនធម្មតា (Normal)";
  el.typingInput.focus();
});

el.btnTeacherMode.addEventListener("click", () => {
  sound.playClick();
  state.teacherMode = !state.teacherMode;
  el.btnTeacherMode.classList.toggle("active", state.teacherMode);
  el.btnTeacherSkip.classList.toggle("hidden", !state.teacherMode);
  el.typingInput.focus();
});

el.btnTeacherSkip.addEventListener("click", () => {
  sound.playClick();
  const stage = STAGES[state.stageIndex];
  el.typingInput.value = "";
  state.itemIndex = (state.itemIndex + 1) % stage.items.length;
  loadCurrentItem();
  el.typingInput.focus();
});

el.btnKeyboardToggle.addEventListener("click", () => {
  sound.playClick();
  state.showKeyboard = !state.showKeyboard;
  el.btnKeyboardToggle.classList.toggle("active", state.showKeyboard);
  el.keyboardSection.classList.toggle("hidden", !state.showKeyboard);
  el.typingInput.focus();
});

el.btnSoundToggle.addEventListener("click", () => {
  state.enabled = !sound.enabled;
  sound.enabled = !sound.enabled;
  if (sound.enabled) sound.playClick();
  el.btnSoundToggle.classList.toggle("active", sound.enabled);
  el.btnSoundToggle.textContent = sound.enabled ? "🔊 សំឡេង: បើក" : "🔇 សំឡេង: បិទ";
  el.typingInput.focus();
});

el.btnReset.addEventListener("click", () => {
  sound.playClick();
  state.itemIndex = 0;
  state.coins = 0;
  state.score = 0;
  state.totalKeystrokes = 0;
  state.correctKeystrokes = 0;
  state.startTime = null;
  el.typingInput.value = "";
  updateHUD();
  loadCurrentItem();
  el.typingInput.focus();
});

el.btnReplayStage.addEventListener("click", () => {
  selectStage(state.stageIndex);
});

el.btnNextStage.addEventListener("click", () => {
  const nextIdx = (state.stageIndex + 1) % STAGES.length;
  selectStage(nextIdx);
});

// Initialize on load
renderKeyboard();
updateHUD();
loadCurrentItem();
