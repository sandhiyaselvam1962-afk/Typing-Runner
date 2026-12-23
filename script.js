/* ==========================================================================
   G0394 – TYPING RUNNER (EDUCATIONAL) 2D GAME
   Complete Vanilla JavaScript Engine:
   - Canvas 2D Cartoon Endless Runner & Parallax Environment
   - Real-Time Typing Detection (Desktop + Mobile Virtual Keyboard)
   - Educational Vocabulary Deck with Meanings & Performance Summary
   - Web Audio API Sound Effects & Background Music
   - Single requestAnimationFrame Loop, Tab Visibility Pause & localStorage
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. EDUCATIONAL WORD BANK (Beginner, Intermediate, Advanced)
  // --------------------------------------------------------------------------
  const WORD_BANK = {
    easy: [
      { word: "cat", pos: "noun", meaning: "A small, furry pet that purrs and meows." },
      { word: "sun", pos: "noun", meaning: "The bright star that gives Earth light and warmth." },
      { word: "book", pos: "noun", meaning: "Pages bound together for reading and learning." },
      { word: "tree", pos: "noun", meaning: "A tall plant with a wooden trunk and branches." },
      { word: "jump", pos: "verb", meaning: "To push yourself off the ground into the air." },
      { word: "play", pos: "verb", meaning: "To take part in a fun game or activity." },
      { word: "rain", pos: "noun", meaning: "Water droplets that fall from clouds in the sky." },
      { word: "star", pos: "noun", meaning: "A glowing ball of light shining in the night sky." },
      { word: "bird", pos: "noun", meaning: "An animal with feathers and wings that can often fly." },
      { word: "blue", pos: "adj.", meaning: "The calm color of a clear daytime sky." },
      { word: "fish", pos: "noun", meaning: "An animal that lives in water and breathes with gills." },
      { word: "home", pos: "noun", meaning: "The cozy place where you live with family." },
      { word: "leaf", pos: "noun", meaning: "A flat green part growing on a plant or tree." },
      { word: "moon", pos: "noun", meaning: "Earth's natural neighbor that glows at night." },
      { word: "park", pos: "noun", meaning: "A grassy outdoor space for walking and games." },
      { word: "read", pos: "verb", meaning: "To look at written words and understand them." },
      { word: "ship", pos: "noun", meaning: "A large boat that travels across the ocean." },
      { word: "snow", pos: "noun", meaning: "Soft white ice crystals falling in cold weather." },
      { word: "time", pos: "noun", meaning: "The ongoing flow of seconds, minutes, and hours." },
      { word: "wind", pos: "noun", meaning: "Moving air that makes leaves rustle and kites fly." },
      { word: "desk", pos: "noun", meaning: "A table used for studying, writing, or typing." },
      { word: "frog", pos: "noun", meaning: "A small green amphibian that leaps and croaks." },
      { word: "gift", pos: "noun", meaning: "Something kind you give to make someone smile." },
      { word: "hand", pos: "noun", meaning: "The part at the end of your arm with five fingers." },
      { word: "kite", pos: "noun", meaning: "A light frame flown in the breeze on a string." },
      { word: "lamp", pos: "noun", meaning: "A device that gives off light indoors." },
      { word: "milk", pos: "noun", meaning: "A nutritious white drink rich in calcium." },
      { word: "nest", pos: "noun", meaning: "A cozy home built by birds to hold eggs." },
      { word: "road", pos: "noun", meaning: "A smooth path built for travel from place to place." },
      { word: "seed", pos: "noun", meaning: "A tiny part of a plant that grows into a new one." },
      { word: "song", pos: "noun", meaning: "A short piece of music with words to sing." },
      { word: "tent", pos: "noun", meaning: "A portable cloth shelter used for camping." },
      { word: "wave", pos: "noun", meaning: "A moving ridge of water on the sea." },
      { word: "bell", pos: "noun", meaning: "A hollow metal object that rings when struck." },
      { word: "glow", pos: "verb", meaning: "To shine softly with steady light." },
      { word: "fast", pos: "adj.", meaning: "Moving or happening at high speed." },
      { word: "kind", pos: "adj.", meaning: "Friendly, caring, and helpful to others." },
      { word: "team", pos: "noun", meaning: "A group working together toward one goal." },
      { word: "math", pos: "noun", meaning: "The study of numbers, shapes, and patterns." },
      { word: "word", pos: "noun", meaning: "A unit of language that carries meaning." }
    ],
    medium: [
      { word: "planet", pos: "noun", meaning: "A large round world that orbits around a star." },
      { word: "bridge", pos: "noun", meaning: "A structure built to cross over water or roads." },
      { word: "garden", pos: "noun", meaning: "A plot of land for growing flowers or vegetables." },
      { word: "pencil", pos: "noun", meaning: "A wooden writing tool with graphite inside." },
      { word: "silver", pos: "noun", meaning: "A shiny gray-white precious metal." },
      { word: "energy", pos: "noun", meaning: "The power needed to move, work, or grow." },
      { word: "forest", pos: "noun", meaning: "A large area filled with many tall trees." },
      { word: "bright", pos: "adj.", meaning: "Shining with lots of light, or quick to learn." },
      { word: "launch", pos: "verb", meaning: "To send a rocket or project into motion." },
      { word: "puzzle", pos: "noun", meaning: "A fun problem that tests clever thinking." },
      { word: "rocket", pos: "noun", meaning: "A spacecraft propelled upward by engines." },
      { word: "stream", pos: "noun", meaning: "A small, narrow river flowing steadily." },
      { word: "travel", pos: "verb", meaning: "To journey from one place to another." },
      { word: "wonder", pos: "noun", meaning: "A feeling of amazement and curiosity." },
      { word: "breeze", pos: "noun", meaning: "A gentle, refreshing flow of wind." },
      { word: "castle", pos: "noun", meaning: "A strong historic stone fortress with towers." },
      { word: "desert", pos: "noun", meaning: "A dry region that receives very little rain." },
      { word: "effort", pos: "noun", meaning: "Hard work put into achieving something." },
      { word: "flight", pos: "noun", meaning: "The act of moving smoothly through the air." },
      { word: "gentle", pos: "adj.", meaning: "Calm, soft, and careful in manner." },
      { word: "harbor", pos: "noun", meaning: "A sheltered coastal port where ships dock." },
      { word: "island", pos: "noun", meaning: "A piece of land completely surrounded by water." },
      { word: "joyful", pos: "adj.", meaning: "Feeling or expressing great happiness." },
      { word: "ladder", pos: "noun", meaning: "Steps between two rails used for climbing." },
      { word: "magnet", pos: "noun", meaning: "An object that attracts iron and steel." },
      { word: "nature", pos: "noun", meaning: "The living outdoor world of plants, animals, and sky." },
      { word: "orange", pos: "noun", meaning: "A sweet citrus fruit and a warm bright color." },
      { word: "palace", pos: "noun", meaning: "A grand residence of a ruler or monarch." },
      { word: "rhythm", pos: "noun", meaning: "A regular, repeating beat in music or typing." },
      { word: "shadow", pos: "noun", meaning: "A dark shape formed when an object blocks light." },
      { word: "talent", pos: "noun", meaning: "A natural ability to do something very well." },
      { word: "unique", pos: "adj.", meaning: "One of a kind; unlike anything else." },
      { word: "valley", pos: "noun", meaning: "Low land nestled between hills or mountains." },
      { word: "window", pos: "noun", meaning: "A glass opening in a wall that lets light in." },
      { word: "anchor", pos: "noun", meaning: "A heavy hook dropped to hold a ship in place." },
      { word: "beacon", pos: "noun", meaning: "A guiding light or signal for travelers." },
      { word: "canyon", pos: "noun", meaning: "A deep gorge carved out by a flowing river." },
      { word: "detail", pos: "noun", meaning: "A small, specific part of a larger whole." },
      { word: "embark", pos: "verb", meaning: "To begin a journey or an exciting task." },
      { word: "fluent", pos: "adj.", meaning: "Able to speak, write, or type smoothly." },
      { word: "galaxy", pos: "noun", meaning: "A vast system of billions of stars in space." },
      { word: "honest", pos: "adj.", meaning: "Truthful, fair, and trustworthy." }
    ],
    hard: [
      { word: "adventure", pos: "noun", meaning: "An exciting, daring experience or journey." },
      { word: "knowledge", pos: "noun", meaning: "Facts and skills gained through learning." },
      { word: "butterfly", pos: "noun", meaning: "An insect with colorful wings that flies by day." },
      { word: "challenge", pos: "noun", meaning: "A demanding task that tests your skill." },
      { word: "discovery", pos: "noun", meaning: "Finding or learning something new for the first time." },
      { word: "education", pos: "noun", meaning: "The process of teaching and gaining knowledge." },
      { word: "fantastic", pos: "adj.", meaning: "Extraordinarily good or imaginative." },
      { word: "gratitude", pos: "noun", meaning: "A warm feeling of thankfulness." },
      { word: "happiness", pos: "noun", meaning: "A state of joy and contentment." },
      { word: "imaginary", pos: "adj.", meaning: "Existing vividly inside the mind." },
      { word: "jellyfish", pos: "noun", meaning: "A translucent sea creature with trailing tentacles." },
      { word: "labyrinth", pos: "noun", meaning: "A complex network of winding paths or a maze." },
      { word: "navigation", pos: "noun", meaning: "Planning and steering a course from place to place." },
      { word: "persistence", pos: "noun", meaning: "Continuing steadily even when a task is tough." },
      { word: "question", pos: "noun", meaning: "A sentence asked to seek information." },
      { word: "resilient", pos: "adj.", meaning: "Able to bounce back quickly from setbacks." },
      { word: "silhouette", pos: "noun", meaning: "The dark outline of a shape against bright light." },
      { word: "telescope", pos: "noun", meaning: "An instrument for viewing distant stars and planets." },
      { word: "umbrella", pos: "noun", meaning: "A folding canopy held up to shield from rain." },
      { word: "velocity", pos: "noun", meaning: "The speed of something in a given direction." },
      { word: "celebrate", pos: "verb", meaning: "To honor a happy event or achievement." },
      { word: "brilliant", pos: "adj.", meaning: "Very bright, clever, or impressive." },
      { word: "curiosity", pos: "noun", meaning: "A strong desire to explore and learn how things work." },
      { word: "determined", pos: "adj.", meaning: "Firmly decided not to give up." },
      { word: "ecosystem", pos: "noun", meaning: "A community of living things and their environment." },
      { word: "foundation", pos: "noun", meaning: "The strong base that supports everything above it." },
      { word: "generation", pos: "noun", meaning: "People born and living around the same era." },
      { word: "harmonious", pos: "adj.", meaning: "Working or sounding together in pleasant balance." },
      { word: "illuminate", pos: "verb", meaning: "To light up or make an idea crystal clear." },
      { word: "journalist", pos: "noun", meaning: "A writer who investigates and reports news." },
      { word: "keyboard", pos: "noun", meaning: "A panel of keys used to type on a computer." },
      { word: "lighthouse", pos: "noun", meaning: "A tall coastal tower whose beam guides ships." },
      { word: "milestone", pos: "noun", meaning: "An important point of progress along a journey." },
      { word: "nutrition", pos: "noun", meaning: "Getting healthy food needed for growth and energy." },
      { word: "optimistic", pos: "adj.", meaning: "Hopeful and confident about the future." },
      { word: "photograph", pos: "noun", meaning: "An image captured with a camera." },
      { word: "reflection", pos: "noun", meaning: "Light bouncing back, or calm thoughtful thinking." },
      { word: "technology", pos: "noun", meaning: "Tools and science applied to solve real problems." },
      { word: "understand", pos: "verb", meaning: "To grasp the full meaning of something." },
      { word: "vocabulary", pos: "noun", meaning: "All the words known and used by a person." }
    ]
  };

  const DIFFICULTY_CONFIG = {
    easy: {
      label: "EASY",
      lives: 5,
      baseTravelSec: 8.2,
      minTravelSec: 4.0,
      spawnDelayBase: 2.8,
      spawnDelayMin: 1.5,
      speedScale: 0.0028,
      runnerSpeedBase: 210
    },
    medium: {
      label: "MEDIUM",
      lives: 3,
      baseTravelSec: 6.4,
      minTravelSec: 3.0,
      spawnDelayBase: 2.4,
      spawnDelayMin: 1.25,
      speedScale: 0.0036,
      runnerSpeedBase: 250
    },
    hard: {
      label: "HARD",
      lives: 2,
      baseTravelSec: 5.2,
      minTravelSec: 2.35,
      spawnDelayBase: 2.15,
      spawnDelayMin: 1.05,
      speedScale: 0.0044,
      runnerSpeedBase: 290
    }
  };

   

  const OBSTACLE_THEMES = ["crate", "hurdle", "books", "barrel", "cone"];
  const STORAGE_KEY_BEST = "g0394_typing_runner_best_score";
  const STORAGE_KEY_SOUND = "g0394_typing_runner_sound";

   # web audio
  // --------------------------------------------------------------------------
  // 2. WEB AUDIO API SOUND & BACKGROUND MUSIC ENGINE
  // --------------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.musicTimer = null;
      this.musicPlaying = false;
      this.noteStep = 0;

      // Cheerful C-major pentatonic educational melody (MIDI-like frequencies)
      this.melodyNotes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.00];
      this.bassNotes = [261.63, 261.63, 196.00, 196.00, 220.00, 220.00, 196.00, 196.00];
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) {
        this.stopMusic();
      }
    }

    playTone(freq, duration, type = "sine", volume = 0.08, slideTo = null) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playCorrectKey(stepIndex = 0) {
      const pitch = 520 + Math.min(stepIndex, 10) * 28;
      this.playTone(pitch, 0.075, "triangle", 0.07, pitch * 1.08);
    }

    playWrongKey() {
      this.playTone(165, 0.14, "sawtooth", 0.06, 120);
    }

    playWordCleared() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((n, idx) => {
        setTimeout(() => {
          this.playTone(n, 0.14, "triangle", 0.09, n * 1.04);
        }, idx * 55);
      });
    }

    playHitObstacle() {
      this.playTone(260, 0.28, "sawtooth", 0.09, 95);
    }

    playGameOver() {
      if (!this.enabled) return;
      const notes = [392.0, 349.23, 329.63, 261.63];
      notes.forEach((n, idx) => {
        setTimeout(() => {
          this.playTone(n, 0.24, "triangle", 0.09, n * 0.92);
        }, idx * 140);
      });
    }

    startMusic() {
      if (!this.enabled || this.musicPlaying) return;
      this.init();
      if (!this.ctx) return;

      this.musicPlaying = true;
      this.musicTimer = window.setInterval(() => {
        if (!this.enabled || !this.musicPlaying || !this.ctx || this.ctx.state !== "running") {
          return;
        }
        const i = this.noteStep % this.melodyNotes.length;
        this.playTone(this.melodyNotes[i], 0.18, "sine", 0.025);
        if (i % 2 === 0) {
          this.playTone(this.bassNotes[i], 0.28, "triangle", 0.022);
        }
        this.noteStep += 1;
      }, 340);
    }

    stopMusic() {
      this.musicPlaying = false;
      if (this.musicTimer !== null) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. SHUFFLED WORD DECK
  // --------------------------------------------------------------------------
  class WordDeck {
    constructor(difficulty) {
      this.difficulty = difficulty;
      this.pool = [];
      this.lastWord = "";
      this.refill();
    }

    refill() {
      const source = WORD_BANK[this.difficulty] || WORD_BANK.easy;
      this.pool = source.slice();
      for (let i = this.pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = this.pool[i];
        this.pool[i] = this.pool[j];
        this.pool[j] = tmp;
      }
      // Prevent back-to-back identical word across deck boundaries
      if (this.pool.length > 1 && this.pool[this.pool.length - 1].word === this.lastWord) {
        const swapIdx = 0;
        const tmp = this.pool[swapIdx];
        this.pool[swapIdx] = this.pool[this.pool.length - 1];
        this.pool[this.pool.length - 1] = tmp;
      }
    }

    next() {
      if (this.pool.length === 0) {
        this.refill();
      }
      const item = this.pool.pop();
      this.lastWord = item.word;
      return item;
    }
  }

  // --------------------------------------------------------------------------
  // 4. DOM REFERENCES
  // --------------------------------------------------------------------------
  const dom = {
    menuScreen: document.getElementById("menuScreen"),
    gameScreen: document.getElementById("gameScreen"),
    menuBestScore: document.getElementById("menuBestScore"),
    menuSoundBtn: document.getElementById("menuSoundBtn"),
    diffCards: Array.from(document.querySelectorAll(".diff-card")),
    playBtn: document.getElementById("playBtn"),
    howToPlayBtn: document.getElementById("howToPlayBtn"),
    howToPlayModal: document.getElementById("howToPlayModal"),
    closeHowToBtn: document.getElementById("closeHowToBtn"),
    gotItBtn: document.getElementById("gotItBtn"),

    hudScore: document.getElementById("hudScore"),
    hudBest: document.getElementById("hudBest"),
    hudAccuracy: document.getElementById("hudAccuracy"),
    hudWords: document.getElementById("hudWords"),
    hudLives: document.getElementById("hudLives"),
    hudDifficultyBadge: document.getElementById("hudDifficultyBadge"),
    hudPauseBtn: document.getElementById("hudPauseBtn"),
    hudRestartBtn: document.getElementById("hudRestartBtn"),
    hudSoundBtn: document.getElementById("hudSoundBtn"),
    hudMenuBtn: document.getElementById("hudMenuBtn"),

    canvasStage: document.getElementById("canvasStage"),
    canvas: document.getElementById("gameCanvas"),
    meaningToast: document.getElementById("meaningToast"),
    meaningWord: document.getElementById("meaningWord"),
    meaningText: document.getElementById("meaningText"),

    pauseOverlay: document.getElementById("pauseOverlay"),
    resumeBtn: document.getElementById("resumeBtn"),
    pauseRestartBtn: document.getElementById("pauseRestartBtn"),
    pauseSoundBtn: document.getElementById("pauseSoundBtn"),
    pauseMenuBtn: document.getElementById("pauseMenuBtn"),

    gameOverOverlay: document.getElementById("gameOverOverlay"),
    newRecordBadge: document.getElementById("newRecordBadge"),
    motivationalMsg: document.getElementById("motivationalMsg"),
    finalScore: document.getElementById("finalScore"),
    finalBestScore: document.getElementById("finalBestScore"),
    finalAccuracy: document.getElementById("finalAccuracy"),
    finalWords: document.getElementById("finalWords"),
    finalMistakes: document.getElementById("finalMistakes"),
    finalStreak: document.getElementById("finalStreak"),
    learnedWordsSection: document.getElementById("learnedWordsSection"),
    learnedWordsList: document.getElementById("learnedWordsList"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    gameOverMenuBtn: document.getElementById("gameOverMenuBtn"),

    targetWordDisplay: document.getElementById("targetWordDisplay"),
    streakBadge: document.getElementById("streakBadge"),
    speedBadge: document.getElementById("speedBadge"),
    typingInputWrap: document.getElementById("typingInputWrap"),
    typingInput: document.getElementById("typingInput"),
    typingFeedbackBadge: document.getElementById("typingFeedbackBadge")
  };

  const ctx = dom.canvas.getContext("2d");
  const sound = new SoundEngine();

  // --------------------------------------------------------------------------
  // 5. GAME STATE
  // --------------------------------------------------------------------------
  const game = {
    state: "MENU", // MENU | PLAYING | PAUSED | GAMEOVER
    difficulty: "easy",
    bestScore: 0,
    score: 0,
    lives: 5,
    maxLives: 5,
    wordsCompleted: 0,
    streak: 0,
    bestStreak: 0,
    correctKeystrokes: 0,
    incorrectKeystrokes: 0,
    missedObstacles: 0,
    mistakes: 0,
    speedMultiplier: 1.0,
    learnedWords: [],

    deck: null,
    obstacles: [],
    particles: [],
    popups: [],
    dustPuffs: [],
    clouds: [],
    trees: [],
    spawnTimer: 0,
    meaningTimer: 0,
    worldScroll: 0,
    runCycle: 0,
    hurtFlash: 0,
    errorShake: 0,

    runner: {
      x: 110,
      y: 0,
      vy: 0,
      jumpOffset: 0,
      jumpVel: 0,
      hurtTimer: 0
    },

    prevTyped: "",
    rafId: null,
    lastFrameTime: 0,

    viewWidth: 800,
    viewHeight: 400,
    groundY: 310
  };

  // --------------------------------------------------------------------------
  // 6. STORAGE & VIEWPORT HELPERS
  // --------------------------------------------------------------------------
  function loadStorage() {
    try {
      const savedBest = parseInt(localStorage.getItem(STORAGE_KEY_BEST) || "0", 10);
      game.bestScore = Number.isFinite(savedBest) && savedBest >= 0 ? savedBest : 0;
      const savedSound = localStorage.getItem(STORAGE_KEY_SOUND);
      const soundOn = savedSound === null ? true : savedSound === "true";
      sound.setEnabled(soundOn);
    } catch (_) {
      game.bestScore = 0;
      sound.setEnabled(true);
    }
    syncSoundButtons();
    dom.menuBestScore.textContent = String(game.bestScore);
    dom.hudBest.textContent = String(game.bestScore);
  }

  function saveBestScore(score) {
    try {
      localStorage.setItem(STORAGE_KEY_BEST, String(score));
    } catch (_) {
      // Ignore private mode storage errors
    }
  }

  function saveSoundSetting(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY_SOUND, String(enabled));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function updateViewportHeight() {
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty("--app-height", `${Math.round(vh)}px`);
    resizeCanvas();
  }

  function resizeCanvas() {
    if (!dom.canvasStage || dom.gameScreen.hidden) return;
    const rect = dom.canvasStage.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width));
    const height = Math.max(150, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    dom.canvas.width = Math.floor(width * dpr);
    dom.canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prevGround = game.groundY;
    game.viewWidth = width;
    game.viewHeight = height;
    game.groundY = Math.round(height * 0.76);
    game.runner.x = Math.max(54, Math.min(140, Math.round(width * 0.16)));

    // Keep existing obstacles aligned cleanly after resize
    if (prevGround > 0 && game.obstacles.length > 0) {
      for (const obs of game.obstacles) {
        obs.x = Math.min(width - 40, Math.max(game.runner.x + 20, obs.x));
      }
    }
  }

  // --------------------------------------------------------------------------
  // 7. SCENERY INITIALIZATION
  // --------------------------------------------------------------------------
  function initScenery() {
    game.clouds = [
      { x: 120, y: 0.16, scale: 0.9, speed: 18 },
      { x: 420, y: 0.25, scale: 1.15, speed: 13 },
      { x: 740, y: 0.13, scale: 0.78, speed: 22 },
      { x: 1050, y: 0.22, scale: 1.0, speed: 16 }
    ];

    game.trees = [];
    const treeColors = ["#16a34a", "#15803d", "#22c55e"];
    for (let i = 0; i < 9; i++) {
      game.trees.push({
        x: i * 165 + Math.random() * 60,
        size: 0.78 + Math.random() * 0.45,
        color: treeColors[i % treeColors.length],
        type: i % 3 === 0 ? "pine" : "round"
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. UI SYNC HELPERS
  // --------------------------------------------------------------------------
  function syncSoundButtons() {
    const on = sound.enabled;
    dom.menuSoundBtn.setAttribute("aria-pressed", String(on));
    dom.menuSoundBtn.innerHTML = `<span class="sound-icon">${on ? "🔊" : "🔇"}</span><span class="sound-label">Sound: ${on ? "ON" : "OFF"}</span>`;

    dom.hudSoundBtn.setAttribute("aria-pressed", String(on));
    dom.hudSoundBtn.textContent = on ? "🔊" : "🔇";

    dom.pauseSoundBtn.textContent = on ? "🔊 Sound: ON" : "🔇 Sound: OFF";
  }

  function toggleSound() {
    sound.setEnabled(!sound.enabled);
    saveSoundSetting(sound.enabled);
    syncSoundButtons();
    if (sound.enabled && game.state === "PLAYING") {
      sound.startMusic();
    }
  }

  function computeAccuracy() {
    const total = game.correctKeystrokes + game.incorrectKeystrokes + game.missedObstacles;
    if (total === 0) return 100;
    return Math.max(0, Math.min(100, Math.round((game.correctKeystrokes / total) * 100)));
  }

  function updateHud() {
    dom.hudScore.textContent = String(game.score);
    dom.hudBest.textContent = String(Math.max(game.bestScore, game.score));
    dom.hudAccuracy.textContent = `${computeAccuracy()}%`;
    dom.hudWords.textContent = String(game.wordsCompleted);

    const hearts = "❤️".repeat(Math.max(0, game.lives)) + "🤍".repeat(Math.max(0, game.maxLives - game.lives));
    dom.hudLives.textContent = hearts;

    dom.streakBadge.textContent = `🔥 Streak: ${game.streak}`;
    dom.speedBadge.textContent = `⚡ ${game.speedMultiplier.toFixed(1)}x`;
  }

  function getActiveObstacle() {
    if (game.obstacles.length === 0) return null;
    // Active target is the closest obstacle ahead of (or approaching) the runner
    let best = game.obstacles[0];
    for (let i = 1; i < game.obstacles.length; i++) {
      if (game.obstacles[i].x < best.x) {
        best = game.obstacles[i];
      }
    }
    return best;
  }

  function renderTypingPreview() {
    const active = getActiveObstacle();
    const typed = game.prevTyped;

    if (!active) {
      dom.targetWordDisplay.innerHTML = `<span class="letter-rest">NEXT WORD COMING...</span>`;
      dom.typingInputWrap.classList.remove("state-correct", "state-error");
      setFeedbackBadge("neutral", "READY");
      return;
    }

    const target = active.word;
    const matchLen = getMatchingPrefixLength(typed, target);
    const hasMismatch = typed.length > matchLen;

    let html = "";
    for (let i = 0; i < target.length; i++) {
      const ch = escapeHtml(target[i].toUpperCase());
      if (i < matchLen) {
        html += `<span class="letter-ok">${ch}</span>`;
      } else if (i === matchLen && hasMismatch) {
        html += `<span class="letter-bad">${ch}</span>`;
      } else if (i === matchLen) {
        html += `<span class="letter-next">${ch}</span>`;
      } else {
        html += `<span class="letter-rest">${ch}</span>`;
      }
    }

    if (hasMismatch) {
      const extra = escapeHtml(typed.slice(matchLen).toUpperCase());
      html += `<span class="letter-bad" title="Press Backspace">(${extra})</span>`;
      dom.typingInputWrap.classList.remove("state-correct");
      dom.typingInputWrap.classList.add("state-error");
      setFeedbackBadge("bad", "FIX TYPO ⌫");
    } else if (matchLen > 0) {
      dom.typingInputWrap.classList.remove("state-error");
      dom.typingInputWrap.classList.add("state-correct");
      setFeedbackBadge("good", `${matchLen}/${target.length}`);
    } else {
      dom.typingInputWrap.classList.remove("state-correct", "state-error");
      setFeedbackBadge("neutral", "TYPE");
    }

    dom.targetWordDisplay.innerHTML = html;
  }

  function setFeedbackBadge(kind, text) {
    dom.typingFeedbackBadge.className = `feedback-badge ${kind}`;
    dom.typingFeedbackBadge.textContent = text;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showMeaningToast(entry) {
    dom.meaningWord.textContent = `${entry.word.toUpperCase()} (${entry.pos})`;
    dom.meaningText.textContent = entry.meaning;
    dom.meaningToast.hidden = false;
    game.meaningTimer = 4.2;
  }

  // --------------------------------------------------------------------------
  // 9. TYPING SYSTEM
  // --------------------------------------------------------------------------
  function getMatchingPrefixLength(typed, target) {
    const a = typed.toLowerCase();
    const b = target.toLowerCase();
    const len = Math.min(a.length, b.length);
    let i = 0;
    while (i < len && a[i] === b[i]) {
      i++;
    }
    return i;
  }

  function handleTypingInput() {
    if (game.state !== "PLAYING") return;

    // Strip spaces cleanly so accidental spacebars don't block typing
    const raw = dom.typingInput.value;
    const clean = raw.replace(/\s+/g, "");
    if (clean !== raw) {
      dom.typingInput.value = clean;
    }

    const active = getActiveObstacle();
    if (!active) {
      dom.typingInput.value = "";
      game.prevTyped = "";
      renderTypingPreview();
      return;
    }

    // Cap length slightly past target so errors remain obvious without runaway strings
    const maxLen = active.word.length + 4;
    const bounded = clean.length > maxLen ? clean.slice(0, maxLen) : clean;
    if (bounded !== clean) {
      dom.typingInput.value = bounded;
    }

    const prev = game.prevTyped;
    const target = active.word;
    const matchLen = getMatchingPrefixLength(bounded, target);

    // Score keystroke accuracy only on newly entered characters (not Backspace)
    if (bounded.length > prev.length) {
      const addedCount = bounded.length - prev.length;
      const prevMatchLen = getMatchingPrefixLength(prev, target);

      if (bounded.length === matchLen && matchLen > prevMatchLen) {
        game.correctKeystrokes += addedCount;
        sound.playCorrectKey(matchLen);
      } else {
        game.incorrectKeystrokes += addedCount;
        game.mistakes += addedCount;
        game.errorShake = 0.25;
        sound.playWrongKey();
      }
    }

    game.prevTyped = bounded;

    // Check full word completion
    if (matchLen === target.length && bounded.length === target.length) {
      completeObstacle(active);
      return;
    }

    updateHud();
    renderTypingPreview();
  }

  function completeObstacle(obstacle) {
    // Clear input immediately while keeping focus for mobile virtual keyboard
    dom.typingInput.value = "";
    game.prevTyped = "";

    // Scoring: +10 base + consecutive streak bonus
    game.streak += 1;
    if (game.streak > game.bestStreak) {
      game.bestStreak = game.streak;
    }
    const streakBonus = Math.min(20, (game.streak - 1) * 2);
    const points = 10 + streakBonus;

    game.score += points;
    game.wordsCompleted += 1;

    // Increase game speed gradually as score increases
    const cfg = DIFFICULTY_CONFIG[game.difficulty];
    game.speedMultiplier = Math.min(2.35, 1 + game.score * cfg.speedScale);

    // Update best score live
    if (game.score > game.bestScore) {
      game.bestScore = game.score;
      saveBestScore(game.bestScore);
      dom.menuBestScore.textContent = String(game.bestScore);
    }

    // Educational log & meaning display
    if (!game.learnedWords.some((item) => item.word === obstacle.word)) {
      game.learnedWords.push({
        word: obstacle.word,
        pos: obstacle.pos,
        meaning: obstacle.meaning
      });
    }
    showMeaningToast(obstacle);

    // Visual effects: runner celebration hop + particle burst + floating popup
    game.runner.jumpVel = 240;
    spawnClearParticles(obstacle.x, game.groundY - 28);
    game.popups.push({
      x: obstacle.x,
      y: game.groundY - 76,
      text: streakBonus > 0 ? `+${points} (${game.streak}x!)` : `+${points}`,
      color: "#16a34a",
      life: 1.05,
      maxLife: 1.05
    });

    // Remove obstacle from active list
    const idx = game.obstacles.indexOf(obstacle);
    if (idx !== -1) {
      game.obstacles.splice(idx, 1);
    }

    sound.playWordCleared();
    updateHud();
    renderTypingPreview();

    // Ensure steady action if screen became empty
    if (game.obstacles.length === 0 && game.spawnTimer > 0.55) {
      game.spawnTimer = 0.55;
    }
  }

  // --------------------------------------------------------------------------
  // 10. OBSTACLE & PARTICLE SPAWNING
  // --------------------------------------------------------------------------
  function spawnObstacle() {
    const entry = game.deck.next();
    const theme = OBSTACLE_THEMES[Math.floor(Math.random() * OBSTACLE_THEMES.length)];
    const startX = game.viewWidth + 56;

    game.obstacles.push({
      word: entry.word,
      pos: entry.pos,
      meaning: entry.meaning,
      x: startX,
      theme,
      popScale: 0.25,
      bobPhase: Math.random() * Math.PI * 2
    });

    renderTypingPreview();
  }

  function spawnClearParticles(x, y) {
    const colors = ["#22c55e", "#facc15", "#38bdf8", "#f97316", "#ec4899"];
    for (let i = 0; i < 18; i++) {
      const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
      const speed = 75 + Math.random() * 170;
      game.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 60,
        size: 4 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 0.65 + Math.random() * 0.3,
        maxLife: 0.95
      });
    }
  }

  function spawnHitParticles(x, y) {
    const colors = ["#ef4444", "#f97316", "#fca5a5"];
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 130;
      game.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 4 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8
      });
    }
  }

  // --------------------------------------------------------------------------
  // 11. GAME LIFECYCLE (START, PAUSE, RESUME, RESTART, GAME OVER)
  // --------------------------------------------------------------------------
  function startGame() {
    const cfg = DIFFICULTY_CONFIG[game.difficulty];

    game.state = "PLAYING";
    game.score = 0;
    game.lives = cfg.lives;
    game.maxLives = cfg.lives;
    game.wordsCompleted = 0;
    game.streak = 0;
    game.bestStreak = 0;
    game.correctKeystrokes = 0;
    game.incorrectKeystrokes = 0;
    game.missedObstacles = 0;
    game.mistakes = 0;
    game.speedMultiplier = 1.0;
    game.learnedWords = [];

    game.deck = new WordDeck(game.difficulty);
    game.obstacles = [];
    game.particles = [];
    game.popups = [];
    game.dustPuffs = [];
    game.spawnTimer = 0.35;
    game.meaningTimer = 0;
    game.hurtFlash = 0;
    game.errorShake = 0;
    game.runner.jumpOffset = 0;
    game.runner.jumpVel = 0;
    game.runner.hurtTimer = 0;
    game.prevTyped = "";

    dom.menuScreen.classList.remove("active");
    dom.menuScreen.hidden = true;
    dom.gameScreen.hidden = false;
    dom.gameScreen.classList.add("active");
    dom.pauseOverlay.hidden = true;
    dom.gameOverOverlay.hidden = true;
    dom.meaningToast.hidden = true;

    dom.hudDifficultyBadge.textContent = cfg.label;
    dom.hudDifficultyBadge.className = `hud-diff-pill ${game.difficulty}`;
    dom.hudPauseBtn.innerHTML = `⏸ <span class="btn-text">Pause</span>`;
    dom.typingInput.value = "";

    initScenery();
    updateViewportHeight();
    updateHud();
    renderTypingPreview();

    sound.init();
    if (sound.enabled) {
      sound.startMusic();
    }

    focusTypingInput();
    startLoop();
  }

  function pauseGame() {
    if (game.state !== "PLAYING") return;
    game.state = "PAUSED";
    sound.stopMusic();
    dom.pauseOverlay.hidden = false;
    dom.hudPauseBtn.innerHTML = `▶ <span class="btn-text">Resume</span>`;
  }

  function resumeGame() {
    if (game.state !== "PAUSED") return;
    game.state = "PLAYING";
    dom.pauseOverlay.hidden = true;
    dom.hudPauseBtn.innerHTML = `⏸ <span class="btn-text">Pause</span>`;
    game.lastFrameTime = performance.now();
    if (sound.enabled) {
      sound.startMusic();
    }
    focusTypingInput();
  }

  function togglePause() {
    if (game.state === "PLAYING") {
      pauseGame();
    } else if (game.state === "PAUSED") {
      resumeGame();
    }
  }

  function triggerGameOver() {
    game.state = "GAMEOVER";
    sound.stopMusic();
    sound.playGameOver();

    const isNewRecord = game.score > 0 && game.score >= game.bestScore;
    if (game.score > game.bestScore) {
      game.bestScore = game.score;
      saveBestScore(game.bestScore);
      dom.menuBestScore.textContent = String(game.bestScore);
    }

    const accuracy = computeAccuracy();
    dom.finalScore.textContent = String(game.score);
    dom.finalBestScore.textContent = String(game.bestScore);
    dom.finalAccuracy.textContent = `${accuracy}%`;
    dom.finalWords.textContent = String(game.wordsCompleted);
    dom.finalMistakes.textContent = String(game.mistakes);
    dom.finalStreak.textContent = String(game.bestStreak);
    dom.newRecordBadge.hidden = !isNewRecord;

    dom.motivationalMsg.textContent = getMotivationalMessage(game.score, accuracy, game.wordsCompleted);

    if (game.learnedWords.length > 0) {
      dom.learnedWordsSection.hidden = false;
      dom.learnedWordsList.innerHTML = game.learnedWords
        .slice(0, 18)
        .map((item) => `<span class="learned-chip" title="${escapeHtml(item.meaning)}">${escapeHtml(item.word)}</span>`)
        .join("");
    } else {
      dom.learnedWordsSection.hidden = true;
    }

    dom.gameOverOverlay.hidden = false;
    dom.typingInput.blur();
  }

  function getMotivationalMessage(score, accuracy, words) {
    if (words === 0) {
      return "Warm-up run complete! Focus on the first letters and try Easy mode to build rhythm.";
    }
    if (accuracy >= 95 && words >= 12) {
      return "Typing Champion! Blazing speed paired with awesome spelling accuracy!";
    }
    if (accuracy >= 85 && score >= 80) {
      return "Great job! Your fingers and vocabulary are getting sharper every run!";
    }
    if (accuracy >= 75) {
      return "Nice progress! Keep your eyes on the next obstacle and aim for steady streaks.";
    }
    return "Good practice! Slow down slightly for accuracy—speed naturally follows!";
  }

  function returnToMenu() {
    game.state = "MENU";
    sound.stopMusic();
    stopLoop();

    dom.pauseOverlay.hidden = true;
    dom.gameOverOverlay.hidden = true;
    dom.gameScreen.classList.remove("active");
    dom.gameScreen.hidden = true;
    dom.menuScreen.hidden = false;
    dom.menuScreen.classList.add("active");
    dom.menuBestScore.textContent = String(game.bestScore);
    dom.hudPauseBtn.innerHTML = `⏸ <span class="btn-text">Pause</span>`;
  }

  function focusTypingInput() {
    if (game.state !== "PLAYING") return;
    // Slight timeout helps mobile browsers & post-click focus reliably
    window.setTimeout(() => {
      if (game.state === "PLAYING") {
        dom.typingInput.focus({ preventScroll: true });
      }
    }, 30);
  }

  // --------------------------------------------------------------------------
  // 12. GAME LOOP (SINGLE requestAnimationFrame)
  // --------------------------------------------------------------------------
  function startLoop() {
    stopLoop();
    game.lastFrameTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - game.lastFrameTime) / 1000));
      game.lastFrameTime = now;

      if (game.state === "PLAYING") {
        updateGame(dt);
      }
      if (game.state === "PLAYING" || game.state === "PAUSED" || game.state === "GAMEOVER") {
        renderScene();
      }

      game.rafId = window.requestAnimationFrame(tick);
    };
    game.rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (game.rafId !== null) {
      window.cancelAnimationFrame(game.rafId);
      game.rafId = null;
    }
  }

  function updateGame(dt) {
    const cfg = DIFFICULTY_CONFIG[game.difficulty];

    // World scrolling & runner leg animation
    const scrollRate = cfg.runnerSpeedBase * game.speedMultiplier;
    game.worldScroll += scrollRate * dt;
    game.runCycle += dt * (7.5 + game.speedMultiplier * 3.5);

    // Clouds drift
    for (const c of game.clouds) {
      c.x -= (c.speed + game.speedMultiplier * 6) * dt;
      if (c.x < -160) {
        c.x = game.viewWidth + 140;
      }
    }

    // Midground trees scroll
    for (const t of game.trees) {
      t.x -= scrollRate * 0.45 * dt;
      if (t.x < -90) {
        t.x = game.viewWidth + 80 + Math.random() * 90;
      }
    }

    // Runner dust puffs while on ground
    if (game.runner.jumpOffset <= 2 && Math.random() < dt * 11) {
      game.dustPuffs.push({
        x: game.runner.x - 14,
        y: game.groundY - 4 - Math.random() * 5,
        r: 4 + Math.random() * 4,
        vx: -65 - Math.random() * 35,
        vy: -14 - Math.random() * 18,
        life: 0.4,
        maxLife: 0.4
      });
    }

    // Runner jump physics (celebration hop)
    if (game.runner.jumpOffset > 0 || game.runner.jumpVel !== 0) {
      game.runner.jumpOffset += game.runner.jumpVel * dt;
      game.runner.jumpVel -= 780 * dt;
      if (game.runner.jumpOffset <= 0) {
        game.runner.jumpOffset = 0;
        game.runner.jumpVel = 0;
      }
    }

    // Timers
    if (game.hurtFlash > 0) game.hurtFlash = Math.max(0, game.hurtFlash - dt);
    if (game.errorShake > 0) game.errorShake = Math.max(0, game.errorShake - dt);
    if (game.runner.hurtTimer > 0) game.runner.hurtTimer = Math.max(0, game.runner.hurtTimer - dt);

    if (game.meaningTimer > 0) {
      game.meaningTimer -= dt;
      if (game.meaningTimer <= 0) {
        dom.meaningToast.hidden = true;
      }
    }

    // Spawn timer (responsive gap check so obstacles never stack on top of each other)
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      const rightmostX = game.obstacles.reduce((max, o) => Math.max(max, o.x), 0);
      const minSpacing = Math.max(150, game.viewWidth * 0.34);
      if (game.obstacles.length === 0 || (game.viewWidth + 56 - rightmostX) >= minSpacing) {
        spawnObstacle();
        const delay = Math.max(
          cfg.spawnDelayMin,
          cfg.spawnDelayBase / Math.sqrt(game.speedMultiplier)
        );
        game.spawnTimer = delay;
      } else {
        game.spawnTimer = 0.2;
      }
    }

    // Responsive obstacle velocity based on track distance & difficulty travel time
    const trackDistance = Math.max(220, game.viewWidth - game.runner.x);
    const currentTravelSec = Math.max(
      cfg.minTravelSec,
      cfg.baseTravelSec / game.speedMultiplier
    );
    const obstacleSpeed = trackDistance / currentTravelSec;
    const hitX = game.runner.x + 28;

    // Move obstacles & check collisions
    for (let i = game.obstacles.length - 1; i >= 0; i--) {
      const obs = game.obstacles[i];
      obs.x -= obstacleSpeed * dt;
      obs.popScale = Math.min(1, obs.popScale + dt * 5.2);
      obs.bobPhase += dt * 4.5;

      if (obs.x <= hitX) {
        handleObstacleCollision(i);
        if (game.state !== "PLAYING") return;
      }
    }

    // Update particles
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 340 * dt;
      p.life -= dt;
      if (p.life <= 0) {
        game.particles.splice(i, 1);
      }
    }

    // Update dust puffs
    for (let i = game.dustPuffs.length - 1; i >= 0; i--) {
      const d = game.dustPuffs[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.r += 7 * dt;
      d.life -= dt;
      if (d.life <= 0) {
        game.dustPuffs.splice(i, 1);
      }
    }

    // Update floating score popups
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pop = game.popups[i];
      pop.y -= 42 * dt;
      pop.life -= dt;
      if (pop.life <= 0) {
        game.popups.splice(i, 1);
      }
    }
  }

  function handleObstacleCollision(index) {
    const missed = game.obstacles[index];
    game.obstacles.splice(index, 1);

    game.lives -= 1;
    game.streak = 0;
    game.missedObstacles += 1;
    game.mistakes += 1;
    game.hurtFlash = 0.45;
    game.runner.hurtTimer = 0.65;

    // Reset current typed text since the missed target is gone
    dom.typingInput.value = "";
    game.prevTyped = "";

    spawnHitParticles(game.runner.x + 22, game.groundY - 26);
    game.popups.push({
      x: game.runner.x + 12,
      y: game.groundY - 82,
      text: `MISSED "${missed.word.toUpperCase()}" -1 ❤️`,
      color: "#ef4444",
      life: 1.25,
      maxLife: 1.25
    });

    dom.hudLives.classList.remove("hurt-pulse");
    void dom.hudLives.offsetWidth;
    dom.hudLives.classList.add("hurt-pulse");

    sound.playHitObstacle();
    updateHud();
    renderTypingPreview();

    if (game.lives <= 0) {
      triggerGameOver();
    }
  }

  // --------------------------------------------------------------------------
  // 13. CANVAS 2D RENDERING
  // --------------------------------------------------------------------------
  function renderScene() {
    const w = game.viewWidth;
    const h = game.viewHeight;
    const gY = game.groundY;

    ctx.clearRect(0, 0, w, h);

    // 1) Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, gY);
    skyGrad.addColorStop(0, "#38bdf8");
    skyGrad.addColorStop(0.65, "#bae6fd");
    skyGrad.addColorStop(1, "#e0f2fe");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, gY);

    // 2) Cheerful Sun
    const sunX = Math.max(w - 75, w * 0.85);
    const sunY = Math.max(46, h * 0.16);
    ctx.save();
    ctx.fillStyle = "rgba(253, 224, 71, 0.28)";
    ctx.beginPath();
    ctx.arc(sunX, sunY, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(sunX, sunY, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3) Parallax Clouds
    for (const c of game.clouds) {
      drawCloud(c.x, h * c.y, c.scale);
    }

    // 4) Rolling Distant Hills
    drawHills(w, gY);

    // 5) Scenery Trees & Bushes
    for (const t of game.trees) {
      drawTree(t.x, gY, t.size, t.color, t.type);
    }

    // 6) Road & Grass Curb
    drawRoad(w, h, gY);

    // 7) Dust Puffs
    for (const d of game.dustPuffs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, d.life / d.maxLife) * 0.55;
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 8) Cartoon Running Character
    drawRunner(game.runner.x, gY - game.runner.jumpOffset);

    // 9) Obstacles + Clear Floating Word Badges
    const activeObs = getActiveObstacle();
    for (const obs of game.obstacles) {
      const isActive = obs === activeObs;
      drawObstacle(obs, gY, isActive);
    }

    // 10) Particles
    for (const p of game.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 11) Floating Score Popups
    for (const pop of game.popups) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      ctx.font = "800 17px Fredoka, Nunito, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffffff";
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    // 12) Subtle Red Hit Vignette
    if (game.hurtFlash > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(239, 68, 68, ${game.hurtFlash * 0.35})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  function drawCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.arc(22, -7, 24, 0, Math.PI * 2);
    ctx.arc(46, 0, 19, 0, Math.PI * 2);
    ctx.arc(22, 8, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHills(w, gY) {
    const shift = (game.worldScroll * 0.18) % 360;
    ctx.save();
    ctx.fillStyle = "#86efac";
    ctx.beginPath();
    ctx.moveTo(0, gY);
    for (let x = -360; x <= w + 360; x += 180) {
      ctx.quadraticCurveTo(x + 90 - shift, gY - 78, x + 180 - shift, gY);
    }
    ctx.lineTo(w, gY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTree(x, gY, size, color, type) {
    ctx.save();
    ctx.translate(x, gY);
    ctx.scale(size, size);

    // Trunk
    ctx.fillStyle = "#92400e";
    ctx.fillRect(-6, -34, 12, 34);

    ctx.fillStyle = color;
    if (type === "pine") {
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.lineTo(-26, -42);
      ctx.lineTo(26, -42);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(-30, -24);
      ctx.lineTo(30, -24);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, -52, 26, 0, Math.PI * 2);
      ctx.arc(-16, -40, 18, 0, Math.PI * 2);
      ctx.arc(16, -40, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRoad(w, h, gY) {
    // Grass shoulder
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(0, gY - 6, w, 14);
    ctx.fillStyle = "#16a34a";
    ctx.fillRect(0, gY + 6, w, 4);

    // Asphalt road
    const roadGrad = ctx.createLinearGradient(0, gY + 10, 0, h);
    roadGrad.addColorStop(0, "#64748b");
    roadGrad.addColorStop(1, "#334155");
    ctx.fillStyle = roadGrad;
    ctx.fillRect(0, gY + 10, w, h - (gY + 10));

    // Scrolling dashed road line
    const dashStep = 72;
    const offset = game.worldScroll % dashStep;
    const lineY = gY + Math.min(34, (h - gY) * 0.48);

    ctx.fillStyle = "#fde047";
    for (let x = -offset; x < w + dashStep; x += dashStep) {
      roundRect(ctx, x, lineY, 36, 6, 3);
      ctx.fill();
    }
  }

  function drawRunner(x, groundFootY) {
    const scale = Math.max(0.78, Math.min(1.12, game.viewHeight / 340));
    const bounce = game.runner.jumpOffset > 0 ? 0 : Math.abs(Math.sin(game.runCycle)) * 4;
    const legSwing = Math.sin(game.runCycle) * 0.65;
    const armSwing = -legSwing * 0.8;
    const hurtBlink = game.runner.hurtTimer > 0 && Math.floor(game.runner.hurtTimer * 18) % 2 === 0;

    ctx.save();
    ctx.translate(x, groundFootY - bounce);
    ctx.scale(scale, scale);

    // Ground shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.2)";
    ctx.beginPath();
    ctx.ellipse(0, bounce + 3, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (hurtBlink) {
      ctx.globalAlpha = 0.65;
    }

    // Back Leg
    drawLimb(-3, -24, legSwing * -1, 18, "#1e3a8a", "#f97316");
    // Back Arm
    drawArm(2, -44, armSwing * -1, "#1d4ed8", "#fed7aa");

    // Cute Backpack
    ctx.fillStyle = "#f59e0b";
    roundRect(ctx, -20, -50, 13, 24, 5);
    ctx.fill();
    ctx.fillStyle = "#d97706";
    roundRect(ctx, -20, -41, 10, 8, 3);
    ctx.fill();

    // Torso (Bright Blue Hoodie)
    ctx.fillStyle = "#2563eb";
    roundRect(ctx, -11, -52, 24, 29, 9);
    ctx.fill();

    // Front Leg
    drawLimb(3, -24, legSwing, 18, "#1e40af", "#fb923c");

    // Head
    ctx.fillStyle = "#fed7aa";
    ctx.beginPath();
    ctx.arc(2, -66, 15, 0, Math.PI * 2);
    ctx.fill();

    // Sporty Cap
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(1, -69, 15.5, Math.PI, 0);
    ctx.fill();
    // Cap visor
    roundRect(ctx, 2, -71, 19, 5, 2.5);
    ctx.fill();

    // Eye & Smile
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(9, -65, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(9.8, -65.8, 0.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#9a3412";
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (game.runner.hurtTimer > 0) {
      ctx.arc(9, -58, 3, Math.PI, 0);
    } else {
      ctx.arc(8, -60, 4, 0.1 * Math.PI, 0.85 * Math.PI);
    }
    ctx.stroke();

    // Front Arm
    drawArm(4, -44, armSwing, "#3b82f6", "#fed7aa");

    ctx.restore();
  }

  function drawLimb(x, y, angle, length, pantColor, shoeColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = pantColor;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, length);
    ctx.stroke();

    // Sneaker
    ctx.fillStyle = shoeColor;
    roundRect(ctx, -4, length - 2, 13, 7, 3.5);
    ctx.fill();
    ctx.restore();
  }

  function drawArm(x, y, angle, sleeveColor, handColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = sleeveColor;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 15);
    ctx.stroke();

    ctx.fillStyle = handColor;
    ctx.beginPath();
    ctx.arc(0, 16, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawObstacle(obs, gY, isActive) {
    const bob = Math.sin(obs.bobPhase) * 2;
    const shakeX = isActive && game.errorShake > 0 ? Math.sin(game.errorShake * 65) * 5 : 0;
    const drawX = obs.x + shakeX;

    ctx.save();
    ctx.translate(drawX, gY + bob);
    ctx.scale(obs.popScale, obs.popScale);

    // Shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.2)";
    ctx.beginPath();
    ctx.ellipse(0, 4 - bob, 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cartoon obstacle body by theme
    if (obs.theme === "crate") {
      ctx.fillStyle = "#d97706";
      roundRect(ctx, -22, -44, 44, 44, 8);
      ctx.fill();
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 3;
      ctx.strokeRect(-16, -38, 32, 32);
      ctx.beginPath();
      ctx.moveTo(-16, -38);
      ctx.lineTo(16, -6);
      ctx.stroke();
    } else if (obs.theme === "hurdle") {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(-19, -40, 6, 40);
      ctx.fillRect(13, -40, 6, 40);
      ctx.fillStyle = "#ef4444";
      roundRect(ctx, -24, -44, 48, 14, 5);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-12, -44, 8, 14);
      ctx.fillRect(4, -44, 8, 14);
    } else if (obs.theme === "books") {
      ctx.fillStyle = "#3b82f6";
      roundRect(ctx, -23, -15, 46, 15, 4);
      ctx.fill();
      ctx.fillStyle = "#22c55e";
      roundRect(ctx, -20, -30, 40, 14, 4);
      ctx.fill();
      ctx.fillStyle = "#f97316";
      roundRect(ctx, -18, -44, 36, 13, 4);
      ctx.fill();
    } else if (obs.theme === "barrel") {
      ctx.fillStyle = "#8b5cf6";
      roundRect(ctx, -20, -45, 40, 45, 10);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.fillRect(-20, -33, 40, 6);
      ctx.fillRect(-20, -16, 40, 6);
    } else {
      // Traffic / Rocket cone
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.lineTo(-22, 0);
      ctx.lineTo(22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.lineTo(10, -24);
      ctx.lineTo(14, -14);
      ctx.lineTo(-14, -14);
      ctx.closePath();
      ctx.fill();
    }

    // Floating Word Tag above Obstacle
    drawWordBadge(obs, isActive);

    ctx.restore();
  }

  function drawWordBadge(obs, isActive) {
    const word = obs.word.toUpperCase();
    const fontSize = game.viewWidth < 460 ? 17 : 20;
    ctx.font = `800 ${fontSize}px Consolas, "Courier New", monospace`;

    const charWidths = [];
    let textWidth = 0;
    for (let i = 0; i < word.length; i++) {
      const cw = ctx.measureText(word[i]).width;
      charWidths.push(cw);
      textWidth += cw;
    }

    const padX = 14;
    const badgeW = Math.max(66, textWidth + padX * 2);
    const badgeH = fontSize + 16;
    const badgeY = -58 - badgeH;

    // Keep badge inside horizontal canvas bounds slightly for readability
    const maxRightOffset = Math.max(0, (obs.x + badgeW / 2) - (game.viewWidth - 8));
    const minLeftOffset = Math.min(0, (obs.x - badgeW / 2) - 8);
    const badgeX = -badgeW / 2 - maxRightOffset - minLeftOffset;

    // Badge Background & Active Highlight Border
    ctx.save();
    ctx.shadowColor = isActive ? "rgba(37, 99, 235, 0.35)" : "rgba(15, 23, 42, 0.2)";
    ctx.shadowBlur = isActive ? 12 : 6;
    ctx.shadowOffsetY = 3;

    ctx.fillStyle = isActive ? "#ffffff" : "rgba(255, 255, 255, 0.9)";
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.strokeStyle = isActive
      ? (game.errorShake > 0 ? "#ef4444" : "#2563eb")
      : "#94a3b8";
    ctx.stroke();

    // Pointer triangle (clamped to badge bounds so it stays attached near screen edges)
    const ptrX = Math.max(badgeX + 14, Math.min(badgeX + badgeW - 14, 0));
    ctx.fillStyle = isActive ? "#2563eb" : "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(ptrX - 6, badgeY + badgeH);
    ctx.lineTo(ptrX + 6, badgeY + badgeH);
    ctx.lineTo(ptrX, badgeY + badgeH + 7);
    ctx.closePath();
    ctx.fill();

    // Character-by-character typing feedback on active obstacle
    let cursorX = badgeX + (badgeW - textWidth) / 2;
    const textY = badgeY + badgeH / 2 + fontSize * 0.34;

    if (isActive) {
      const typed = game.prevTyped;
      const matchLen = getMatchingPrefixLength(typed, obs.word);
      const hasMismatch = typed.length > matchLen;

      for (let i = 0; i < word.length; i++) {
        if (i < matchLen) {
          ctx.fillStyle = "#16a34a"; // Green for correctly typed letters
        } else if (i === matchLen && hasMismatch) {
          ctx.fillStyle = "#ef4444"; // Red for mismatch
        } else {
          ctx.fillStyle = "#0f172a";
        }
        ctx.fillText(word[i], cursorX, textY);

        // Underline next expected character
        if (i === matchLen && !hasMismatch) {
          ctx.fillStyle = "#2563eb";
          ctx.fillRect(cursorX, textY + 3, charWidths[i], 2.5);
        }
        cursorX += charWidths[i];
      }
    } else {
      ctx.fillStyle = "#475569";
      for (let i = 0; i < word.length; i++) {
        ctx.fillText(word[i], cursorX, textY);
        cursorX += charWidths[i];
      }
    }

    ctx.restore();
  }

  function roundRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  // --------------------------------------------------------------------------
  // 14. EVENT LISTENERS
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Difficulty selection
    dom.diffCards.forEach((card) => {
      card.addEventListener("click", () => {
        const diff = card.dataset.difficulty;
        if (!DIFFICULTY_CONFIG[diff]) return;
        game.difficulty = diff;
        dom.diffCards.forEach((c) => {
          const selected = c === card;
          c.classList.toggle("selected", selected);
          c.setAttribute("aria-pressed", String(selected));
        });
        sound.playCorrectKey(2);
      });
    });

    // Main Menu buttons
    dom.playBtn.addEventListener("click", startGame);
    dom.menuSoundBtn.addEventListener("click", toggleSound);

    // How to Play modal
    dom.howToPlayBtn.addEventListener("click", () => {
      dom.howToPlayModal.hidden = false;
    });
    dom.closeHowToBtn.addEventListener("click", () => {
      dom.howToPlayModal.hidden = true;
    });
    dom.gotItBtn.addEventListener("click", () => {
      dom.howToPlayModal.hidden = true;
    });
    dom.howToPlayModal.addEventListener("click", (e) => {
      if (e.target === dom.howToPlayModal) {
        dom.howToPlayModal.hidden = true;
      }
    });

    // HUD buttons (blur button after click so Space/Enter typing never re-triggers them)
    dom.hudPauseBtn.addEventListener("click", () => {
      dom.hudPauseBtn.blur();
      togglePause();
    });
    dom.hudRestartBtn.addEventListener("click", () => {
      dom.hudRestartBtn.blur();
      startGame();
    });
    dom.hudSoundBtn.addEventListener("click", () => {
      dom.hudSoundBtn.blur();
      toggleSound();
      focusTypingInput();
    });
    dom.hudMenuBtn.addEventListener("click", () => {
      dom.hudMenuBtn.blur();
      returnToMenu();
    });

    // Pause overlay buttons
    dom.resumeBtn.addEventListener("click", resumeGame);
    dom.pauseRestartBtn.addEventListener("click", startGame);
    dom.pauseSoundBtn.addEventListener("click", toggleSound);
    dom.pauseMenuBtn.addEventListener("click", returnToMenu);

    // Game Over overlay buttons
    dom.playAgainBtn.addEventListener("click", startGame);
    dom.gameOverMenuBtn.addEventListener("click", returnToMenu);

    // Real-time typing input
    dom.typingInput.addEventListener("input", handleTypingInput);
    dom.typingInputWrap.addEventListener("click", focusTypingInput);
    dom.canvas.addEventListener("click", focusTypingInput);
    document.getElementById("typingDock").addEventListener("click", focusTypingInput);

    // Prevent Enter/Form quirks and keep keyboard input locked smoothly to typing
    window.addEventListener("keydown", (e) => {
      if (!dom.howToPlayModal.hidden) {
        if (e.key === "Escape") {
          dom.howToPlayModal.hidden = true;
        }
        return;
      }

      if (e.key === "Escape") {
        if (game.state === "PLAYING" || game.state === "PAUSED") {
          e.preventDefault();
          togglePause();
        }
        return;
      }

      if (game.state === "PLAYING") {
        // Ignore browser shortcut combos
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        // Prevent Space or Enter on focused buttons from interfering with typing
        if (document.activeElement && document.activeElement !== dom.typingInput) {
          if (e.key === " " || e.key === "Enter" || e.key.length === 1 || e.key === "Backspace") {
            if (document.activeElement.tagName === "BUTTON") {
              document.activeElement.blur();
            }
            dom.typingInput.focus({ preventScroll: true });
          }
        }
      }
    });

    // Auto-pause when browser tab becomes inactive
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && game.state === "PLAYING") {
        pauseGame();
      }
    });

    // Responsive resizing & mobile virtual keyboard adjustment
    window.addEventListener("resize", updateViewportHeight);
    window.addEventListener("orientationchange", () => {
      window.setTimeout(updateViewportHeight, 120);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", updateViewportHeight);
    }
  }

  // --------------------------------------------------------------------------
  // 15. INITIALIZATION
  // --------------------------------------------------------------------------
  loadStorage();
  initScenery();
  bindEvents();
  updateViewportHeight();
})();
