/**
 * app.js
 * ------
 * Controls all interactivity for Prompt Builder:
 * 1. App state (current step, language, rough idea, task type, answers)
 * 2. Live warning detector (vague words + too many things at once)
 * 3. One-question-at-a-time wizard navigation
 * 4. Prompt assembly + Copy to Clipboard
 * 5. English (LTR) <-> Arabic (RTL) switching
 */

(function () {
  "use strict";

  const DATA = window.PROMPT_BUILDER_DATA;

  // =========================================================================
  // 1. APP STATE — The single source of truth for everything on screen
  // =========================================================================
  const savedLang = safeGetStorage("promptBuilderLang");
  const initialLang = savedLang === "ar" ? "ar" : "en";
  const savedTheme = safeGetStorage("promptBuilderTheme");
  const validThemes = ["auto", "light", "dark"];
  const initialTheme = validThemes.indexOf(savedTheme) !== -1 ? savedTheme : "auto";
  const savedAccent = safeGetStorage("promptBuilderAccent");
  const validAccents = DATA.accents.map(function (a) { return a.id; });
  const initialAccent = validAccents.indexOf(savedAccent) !== -1 ? savedAccent : "blue";
  const savedSound = safeGetStorage("promptBuilderSound");
  const initialSound = savedSound === "off" ? false : true;
  const savedMotion = safeGetStorage("promptBuilderMotion");
  const validMotions = ["off", "slow", "normal", "fast"];
  const initialMotion = validMotions.indexOf(savedMotion) !== -1 ? savedMotion : "normal";
  const savedOrbSize = safeGetStorage("promptBuilderOrbSize");
  const validOrbSizes = ["tiny", "small", "medium", "large"];
  const initialOrbSize = validOrbSizes.indexOf(savedOrbSize) !== -1 ? savedOrbSize : "small";

  const state = {
    lang: initialLang,        // UI language: "en" or "ar"
    promptLang: initialLang,  // Output prompt language: "en" or "ar"
    promptLength: "short",    // "short" (default) | "detailed"
    theme: initialTheme,      // "auto" | "light" | "dark"
    accent: initialAccent,    // "blue" | "emerald" | "violet" | "coral" | "mono"
    motion: initialMotion,    // "off" | "slow" | "normal" | "fast"
    orbSize: initialOrbSize,  // "tiny" | "small" | "medium" | "large"
    soundOn: initialSound,    // Built-in Web Audio tactile sound effects
    step: "start",            // "start" | "question" | "result"
    idea: "",                 // User's rough idea
    preset: "auto",           // "auto" | "web" | "html5" | "unity" | "godot" | "roblox"
    gameFile: null,           // { name, size, isText, textContent }
    includeFileCode: true,    // Whether to include small text/code file contents in prompt
    taskType: "",             // "feature" | "bug" | "design"
    questionIndex: 0,         // Current question number (0-based)
    answers: {},              // Saved answers keyed by question id: { selected: [], customOpen: bool, customText: "" }
    previewOpenMobile: false, // Mobile collapsible drawer state for Live Prompt Preview
    historyTab: "all",        // "all" | "fav"
    history: loadHistory(),   // Saved prompts in localStorage
    loadedHistoryPrompt: null // When opening a saved prompt from History directly
  };

  let copyResetTimer = null;
  let audioCtx = null;

  // =========================================================================
  // 2. DOM REFERENCES — Grab HTML elements once so we can update them fast
  // =========================================================================
  const el = {
    html: document.documentElement,
    appShell: document.querySelector(".app-shell"),
    workspaceGrid: document.getElementById("workspace-grid"),
    appTitle: document.getElementById("app-title"),
    appTagline: document.getElementById("app-tagline"),
    shareBtn: document.getElementById("share-btn"),
    shareBtnText: document.getElementById("share-btn-text"),
    historyToggle: document.getElementById("history-toggle"),
    historyBtnText: document.getElementById("history-btn-text"),
    historyCount: document.getElementById("history-count"),
    soundToggle: document.getElementById("sound-toggle"),
    soundIconOn: document.getElementById("sound-icon-on"),
    soundIconOff: document.getElementById("sound-icon-off"),
    themeToggle: document.getElementById("theme-toggle"),
    themeToggleText: document.getElementById("theme-toggle-text"),
    themeIconAuto: document.getElementById("theme-icon-auto"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    langToggle: document.getElementById("lang-toggle"),
    langToggleText: document.getElementById("lang-toggle-text"),
    footerNote: document.getElementById("footer-note"),

    vibeText: document.getElementById("vibe-text"),
    motionLabel: document.getElementById("motion-label"),
    motionSpeeds: document.getElementById("motion-speeds"),
    orbSizeLabel: document.getElementById("orb-size-label"),
    orbSizes: document.getElementById("orb-sizes"),
    orbLayers: Array.from(document.querySelectorAll(".orb-layer")),
    accentLabel: document.getElementById("accent-label"),
    accentSwatches: document.getElementById("accent-swatches"),

    stepLabel: document.getElementById("step-label"),
    stepPercent: document.getElementById("step-percent"),
    stepperBar: document.getElementById("stepper-bar"),
    progressTrack: document.getElementById("progress-track"),
    progressFill: document.getElementById("progress-fill"),

    // Views
    viewStart: document.getElementById("view-start"),
    viewQuestion: document.getElementById("view-question"),
    viewResult: document.getElementById("view-result"),

    // Start screen
    ideaLabel: document.getElementById("idea-label"),
    ideaHint: document.getElementById("idea-hint"),
    ideaInput: document.getElementById("idea-input"),
    detectedTypeBar: document.getElementById("detected-type-bar"),
    detectedLabel: document.getElementById("detected-label"),
    detectedPill: document.getElementById("detected-pill"),
    ideaWarnings: document.getElementById("idea-warnings"),
    splitPanel: document.getElementById("split-panel"),
    splitPanelTitle: document.getElementById("split-panel-title"),
    splitPanelHint: document.getElementById("split-panel-hint"),
    splitCloseBtn: document.getElementById("split-close-btn"),
    splitCards: document.getElementById("split-cards"),
    tryExampleLabel: document.getElementById("try-example-label"),
    examplesList: document.getElementById("examples-list"),
    presetLabel: document.getElementById("preset-label"),
    presetHint: document.getElementById("preset-hint"),
    presetList: document.getElementById("preset-list"),
    uploadLabel: document.getElementById("upload-label"),
    uploadHint: document.getElementById("upload-hint"),
    uploadDropzone: document.getElementById("upload-dropzone"),
    gameFileInput: document.getElementById("game-file-input"),
    uploadDropText: document.getElementById("upload-drop-text"),
    uploadSubtext: document.getElementById("upload-subtext"),
    uploadedFileCard: document.getElementById("uploaded-file-card"),
    uploadedFileName: document.getElementById("uploaded-file-name"),
    uploadedFileSize: document.getElementById("uploaded-file-size"),
    removeFileBtn: document.getElementById("remove-file-btn"),
    includeCodeWrap: document.getElementById("include-code-wrap"),
    includeCodeCheckbox: document.getElementById("include-code-checkbox"),
    includeCodeLabel: document.getElementById("include-code-label"),
    startError: document.getElementById("start-error"),
    startBtn: document.getElementById("start-btn"),
    startBtnText: document.getElementById("start-btn-text"),

    // Question screen
    questionBadge: document.getElementById("question-badge"),
    questionTitle: document.getElementById("question-title"),
    questionHint: document.getElementById("question-hint"),
    choicesGrid: document.getElementById("choices-grid"),
    customAnswerWrap: document.getElementById("custom-answer-wrap"),
    customInputLabel: document.getElementById("custom-input-label"),
    answerInput: document.getElementById("answer-input"),
    keyboardHint: document.getElementById("keyboard-hint"),
    answerWarnings: document.getElementById("answer-warnings"),
    backBtn: document.getElementById("back-btn"),
    backBtnText: document.getElementById("back-btn-text"),
    skipBtn: document.getElementById("skip-btn"),
    skipBtnText: document.getElementById("skip-btn-text"),
    nextBtn: document.getElementById("next-btn"),
    nextBtnText: document.getElementById("next-btn-text"),

    // Result screen
    resultHeading: document.getElementById("result-heading"),
    resultSubheading: document.getElementById("result-subheading"),
    promptLangLabel: document.getElementById("prompt-lang-label"),
    promptLangBtns: Array.from(document.querySelectorAll(".segmented-btn[data-prompt-lang]")),
    promptLengthLabel: document.getElementById("prompt-length-label"),
    promptLengthBtns: Array.from(document.querySelectorAll(".segmented-btn[data-prompt-length]")),
    scoreCard: document.getElementById("score-card"),
    scoreLabel: document.getElementById("score-label"),
    scoreTier: document.getElementById("score-tier"),
    scoreValue: document.getElementById("score-value"),
    scoreFill: document.getElementById("score-fill"),
    scoreBreakdown: document.getElementById("score-breakdown"),
    scoreTips: document.getElementById("score-tips"),
    qualityBanner: document.getElementById("quality-banner"),
    resultWarnings: document.getElementById("result-warnings"),
    promptOutput: document.getElementById("prompt-output"),
    editAnswersBtn: document.getElementById("edit-answers-btn"),
    editAnswersText: document.getElementById("edit-answers-text"),
    startOverBtn: document.getElementById("start-over-btn"),
    startOverText: document.getElementById("start-over-text"),
    downloadBtn: document.getElementById("download-btn"),
    downloadBtnText: document.getElementById("download-btn-text"),
    copyBtn: document.getElementById("copy-btn"),
    copyBtnText: document.getElementById("copy-btn-text"),

    // Live Preview Panel (#1)
    livePreviewPanel: document.getElementById("live-preview-panel"),
    previewMobileToggle: document.getElementById("preview-mobile-toggle"),
    previewMobileToggleText: document.getElementById("preview-mobile-toggle-text"),
    previewMobileScore: document.getElementById("preview-mobile-score"),
    livePreviewTitle: document.getElementById("live-preview-title"),
    previewScorePill: document.getElementById("preview-score-pill"),
    previewCopyBtn: document.getElementById("preview-copy-btn"),
    livePreviewOutput: document.getElementById("live-preview-output"),

    // History & Favorites Drawer (#2)
    historyOverlay: document.getElementById("history-overlay"),
    historyTitle: document.getElementById("history-title"),
    historyCloseBtn: document.getElementById("history-close-btn"),
    historyTabAll: document.getElementById("history-tab-all"),
    historyTabFav: document.getElementById("history-tab-fav"),
    historyClearBtn: document.getElementById("history-clear-btn"),
    historyList: document.getElementById("history-list")
  };

  // =========================================================================
  // 3. AUTO-CLASSIFIER, TECHNICAL REWRITER & SCOPE CHECKER (Zero AI / API)
  // =========================================================================

  /**
   * Automatically detects the user's exact intent so questions match their idea (never random!):
   *  - "bug"          (Bug Fix)
   *  - "scratch"      (Building a brand-new app, website, or game from 0)
   *  - "animation"    (Animations, motion, transitions, floating orbs, parallax)
   *  - "gameMechanic" (Adding a specific gameplay/movement mechanic like wall running, dashing)
   *  - "design"       (Visual, color, typography, or layout change)
   *  - "feature"      (Adding a specific feature to an existing app/site)
   */
  function detectTaskType(rawText) {
    const text = (rawText || "").trim();
    if (!text) return "";

    const lower = text.toLowerCase();

    function scoreList(list, weight) {
      let total = 0;
      list.forEach(function (term) {
        const isLatin = /^[a-z0-9\s'-]+$/i.test(term);
        const re = isLatin
          ? new RegExp("\\b" + escapeRegex(term) + "\\b", "i")
          : new RegExp("(?:^|[\\s،,.;:!?()\\[\\]\"'«»\\-]و?)" + escapeRegex(term) + "(?=$|[\\s،,.;:!?()\\[\\]\"'«»\\-])");
        if (re.test(isLatin ? lower : text)) {
          total += weight;
        }
      });
      return total;
    }

    const bugScore = scoreList(DATA.classifier.bug, 2.4);
    const scratchScore = scoreList(DATA.classifier.scratch, 3.0);
    const animScore = scoreList(DATA.classifier.animation, 2.3);
    const designScore = scoreList(DATA.classifier.design, 1.5);
    const featureScore = scoreList(DATA.classifier.feature, 1.4);
    const gameScore = scoreList(DATA.classifier.gameKeywords, 1.8);

    // 1. Bug fixes take top priority when broken/crash/error is described
    if (bugScore > 0 && bugScore >= scratchScore && bugScore >= animScore && bugScore >= designScore) {
      return "bug";
    }
    // 2. Building an entire app/website/game from scratch (ONLY flow that asks "what features to include")
    if (scratchScore > 0) {
      return "scratch";
    }
    // 3. Realism upgrades (never ask trigger/button questions)
    if (wantsRealism() && !isMovementMechanic()) {
      return isGameProject() ? "gameMechanic" : "design";
    }
    // 4. Animations / motion / transitions (never asks unrelated page-redesign questions!)
    if (animScore > 0 && animScore >= designScore) {
      return "animation";
    }
    // 4. Specific gameplay/movement mechanic (wall running, dashing, jumping, combat)
    if (gameScore > 0 && designScore < gameScore) {
      return "gameMechanic";
    }
    // 5. Pure design / visual / layout change
    if (designScore > 0 && designScore > featureScore) {
      return "design";
    }
    // 6. Specific feature on an existing app/site
    return "feature";
  }

  /**
   * Detects whether the user's project is a game (from preset, uploaded file, or game keywords).
   */
  function isGameProject() {
    if (state.preset === "html5" || state.preset === "unity" || state.preset === "godot" || state.preset === "roblox") {
      return true;
    }
    if (state.preset === "web") {
      return false;
    }
    if (state.gameFile && /\.(cs|gd|tscn|lua|unity|glsl|hlsl)$/i.test(state.gameFile.name)) {
      return true;
    }
    const answerTexts = Object.values(state.answers).map(function (a) {
      return a && a.customText ? a.customText : "";
    });
    const allText = [state.idea].concat(answerTexts).join(" ").toLowerCase();
    return DATA.classifier.gameKeywords.some(function (kw) {
      return allText.indexOf(kw.toLowerCase()) !== -1;
    });
  }

  /**
   * Detects whether the user's game idea is specifically about player movement/physics.
   */
  function isMovementMechanic() {
    const text = (state.idea || "").toLowerCase();
    const movementWords = [
      "wall run", "wall running", "wallrun", "wall-run", "wall jump",
      "jump", "jumping", "double jump", "dash", "dashing", "sprint",
      "crouch", "slide", "sliding", "climb", "climbing", "grapple",
      "glide", "parkour", "movement", "fly", "swim", "dodge", "roll",
      "قفز", "جري على الجدار", "الجري على الجدران", "حركة", "اندفاع",
      "داش", "تزحلق", "انزلاق", "تسلق", "ركض", "باركور", "طيران"
    ];
    return movementWords.some(function (w) { return text.indexOf(w) !== -1; });
  }

  /**
   * Calculates an accurate 0–100 Prompt Strength Score across 5 transparent pillars (#5):
   *  1. Goal clarity & actionability (25 pts)
   *  2. Focused single-task scope (15 pts)
   *  3. Requirement depth & specificity (35 pts)
   *  4. Target engine / project context (15 pts)
   *  5. Verification & edge-case readiness (10 pts)
   */
  function calculatePromptScore() {
    const t = DATA.ui[state.lang];
    const idea = (state.idea || "").trim();
    const lowerIdea = idea.toLowerCase();
    const taskType = state.taskType || detectTaskType(idea) || "feature";
    const activeQuestions = getActiveQuestions(taskType);
    const tips = [];

    // 1. Goal clarity & actionability (25 pts)
    let goalScore = 0;
    if (idea) {
      const words = idea.split(/\s+/).filter(Boolean);
      const hasActionVerb =
        DATA.warnings.actionVerbsEn.some(function (v) {
          return new RegExp("\\b" + escapeRegex(v) + "\\b", "i").test(lowerIdea);
        }) ||
        DATA.warnings.actionVerbsAr.some(function (v) {
          return idea.indexOf(v) !== -1;
        }) ||
        /\b(make|want|need|show|let|allow|prevent|stop|improve)\b/i.test(lowerIdea);

      if (hasActionVerb) goalScore += 8;
      if (words.length >= 3) goalScore += 9;
      else if (words.length >= 2) goalScore += 5;

      const hasDetailSignal =
        idea.length >= 35 ||
        /\d/.test(idea) ||
        /\b(when|while|on|in|for|with|using|after|before|if)\b/i.test(lowerIdea) ||
        /(عند|في|مع|بعد|قبل|إذا|على)/.test(idea);
      if (hasDetailSignal) goalScore += 8;

      if (goalScore < 20) {
        tips.push(t.scoreTips.idea);
      }
    }

    // 2. Focused single-task scope (15 pts)
    const scopeCheck = runFullQualityCheck();
    let scopeScore = idea ? 15 : 0;
    if (scopeCheck.scopeReasonKey) {
      scopeScore = 4;
      tips.push(t.scoreTips.scope);
    }

    // 3. Requirement depth & specificity (35 pts)
    let answeredCount = 0;
    let totalSelections = 0;
    let hasCustomSpecifics = false;
    activeQuestions.forEach(function (q) {
      const rec = state.answers[q.id];
      if (!rec) return;
      const selCount = rec.selected ? rec.selected.length : 0;
      const hasCustom = Boolean(rec.customText && rec.customText.trim().length >= 8);
      if (selCount > 0 || hasCustom) {
        answeredCount += 1;
        totalSelections += selCount;
        if (hasCustom) hasCustomSpecifics = true;
      }
    });

    const baseRatio = activeQuestions.length > 0 ? answeredCount / activeQuestions.length : 0;
    let specsScore = Math.round(baseRatio * 25);
    if (totalSelections >= 2) specsScore += 5;
    if (hasCustomSpecifics || (activeQuestions.length > 0 && answeredCount === activeQuestions.length)) {
      specsScore += 5;
    }
    specsScore = Math.min(35, specsScore);

    if (answeredCount < activeQuestions.length) {
      tips.push(t.scoreTips.answers);
    }

    // 4. Target engine / project context (15 pts)
    let stackScore = 0;
    if (idea) {
      if (state.preset !== "auto") stackScore += 10;
      else stackScore += 5;

      if (state.gameFile) {
        stackScore += 5;
      } else if (state.preset !== "auto" && answeredCount >= Math.max(2, activeQuestions.length - 1)) {
        // Don't unfairly cap a complete spec when no existing file needs uploading
        stackScore += 5;
      }
    }
    stackScore = Math.min(15, stackScore);

    if (state.preset === "auto") {
      tips.push(t.scoreTips.preset);
    } else if (!state.gameFile && stackScore < 15) {
      tips.push(t.scoreTips.file);
    }

    // 5. Verification & edge-case readiness (10 pts)
    const testIds = ["done", "expected", "mobile", "bugPolish"];
    let testsScore = 0;
    const hasVerification = activeQuestions.some(function (q) {
      if (testIds.indexOf(q.id) === -1) return false;
      const rec = state.answers[q.id];
      return rec && ((rec.selected && rec.selected.length > 0) || (rec.customText && rec.customText.trim()));
    });
    if (hasVerification) {
      testsScore = 10;
    } else if (idea) {
      tips.push(t.scoreTips.tests);
    }

    const total = Math.min(100, goalScore + scopeScore + specsScore + stackScore + testsScore);
    let tierKey = "weak";
    if (total >= 88) tierKey = "pro";
    else if (total >= 70) tierKey = "strong";
    else if (total >= 45) tierKey = "good";

    return {
      score: total,
      tierKey: tierKey,
      tierLabel: t.scoreTiers[tierKey],
      pillars: [
        { key: "goal", label: t.scorePillars.goal, value: goalScore, max: 25 },
        { key: "scope", label: t.scorePillars.scope, value: scopeScore, max: 15 },
        { key: "specs", label: t.scorePillars.specs, value: specsScore, max: 35 },
        { key: "stack", label: t.scorePillars.stack, value: stackScore, max: 15 },
        { key: "tests", label: t.scorePillars.tests, value: testsScore, max: 10 }
      ],
      tips: tips.slice(0, 2)
    };
  }

  /**
   * Detects whether the user explicitly asked for UI / design changes in their idea.
   * Used so gameplay-only game features (e.g. "add wall running") skip UI/design questions.
   */
  function wantsUiQuestions() {
    if (!isGameProject()) return true;
    const taskType = state.taskType || detectTaskType(state.idea) || "feature";
    if (taskType === "design") return true;
    const text = (state.idea || "").toLowerCase();
    return DATA.classifier.uiKeywords.some(function (kw) {
      const isLatin = /^[a-z0-9\s'-]+$/i.test(kw);
      if (isLatin) {
        return new RegExp("\\b" + escapeRegex(kw) + "\\b", "i").test(text);
      }
      return text.indexOf(kw) !== -1;
    });
  }

  /**
   * Detects passive / always-on / automatic features that don't need a manual trigger button
   * (e.g., auto-save, day/night cycle, weather, grass, ambient wind, lighting, shadows, FPS counter, enemy AI).
   */
  function isPassiveOrAutoFeature(rawText) {
    const text = (rawText || "").trim();
    const lower = text.toLowerCase();
    return /\b(auto|automatic|automatically|always[\s-]?on|passive|background|ambient|day[\s/-]?night|weather|rain|snow|wind|fog|sky|grass|foliage|trees|lighting|shadows|shaders|music|fps\s*counter|regen|regeneration|auto[\s-]?save|enemy\s*ai|ai\s*patrol|gravity|textures|graphics|environment)\b/i.test(lower) ||
      /(تلقائي|تلقائياً|دائماً|في\s+الخلفية|طقس|مطر|رياح|ضباب|سماء|عشب|إضاءة|ظلال|موسيقى|حفظ\s+تلقائي|بيئة)/.test(text);
  }

  /**
   * Checks whether a question was already answered or doesn't apply to the user's idea,
   * so the wizard skips redundant or irrelevant trigger questions automatically.
   */
  function isQuestionAlreadyAnswered(q) {
    const idea = (state.idea || "").trim();
    const lower = idea.toLowerCase();
    const taskType = state.taskType || detectTaskType(idea) || "feature";

    if (q.id === "gameEngine") {
      if (state.preset !== "auto") return true;
      if (/\b(unity|godot|roblox|unreal|html5|canvas|phaser|gamemaker|pygame|love2d|c#|gdscript|lua|luau)\b/i.test(lower)) {
        return true;
      }
      if (state.gameFile && /\.(cs|gd|tscn|lua|unity)$/i.test(state.gameFile.name)) {
        return true;
      }
      return false;
    }

    if (q.id === "gameDimension") {
      return /\b(2d|3d|2\.5d)\b/i.test(lower) || /(ثنائي|ثلاثي)\s*الأبعاد/.test(idea);
    }

    if (q.id === "gameButton") {
      // Never ask "which button triggers it" for realism/design changes or automatic/passive features
      if (taskType === "design" || (wantsRealism() && !isMovementMechanic()) || (isPassiveOrAutoFeature(idea) && !isMovementMechanic())) {
        return true;
      }
      return /\b(spacebar|space\s*bar|space\s*key|press\s+\w+|hold\s+\w+|with\s+(?:shift|space|ctrl|alt|tab|e|f|q|r|w|a|s|d)|left\s*click|right\s*click|touch\s*button|joystick)\b/i.test(lower) ||
        /(زر\s+(?:المسافة|shift|space|القفز)|عند\s+الضغط\s+على\s+\S+)/i.test(idea);
    }

    if (q.id === "animTrigger") {
      // Skip trigger question for realism/design or automatic/background animations
      if (taskType === "design" || wantsRealism() || isPassiveOrAutoFeature(idea)) {
        return true;
      }
      return /\b(on\s+scroll|when\s+scrolling|on\s+hover|on\s+click|on\s+tap|always|continuously|looping)\b/i.test(lower) ||
        /(عند\s+التمرير|عند\s+الضغط|باستمرار|تلقائياً)/.test(idea);
    }

    return false;
  }

  /**
   * Returns the exact intent-matched question list for the user's idea,
   * adding engine & 2D/3D questions for game tasks and skipping anything already answered.
   */
  function getActiveQuestions(taskTypeOverride) {
    const taskType = taskTypeOverride || state.taskType || detectTaskType(state.idea) || "feature";
    let list = (DATA.questions[taskType] || DATA.questions.feature).slice();

    // For non-gameMechanic game projects (e.g. building a game from scratch or fixing a game bug),
    // also ask for engine and 2D/3D if not already answered.
    if (taskType !== "gameMechanic" && isGameProject()) {
      const gmQuestions = DATA.questions.gameMechanic || [];
      const engineQ = gmQuestions.find(function (q) { return q.id === "gameEngine"; });
      const dimQ = gmQuestions.find(function (q) { return q.id === "gameDimension"; });
      const prefix = [];
      if (engineQ) prefix.push(engineQ);
      if (dimQ) prefix.push(dimQ);
      list = prefix.concat(list);
    }

    return list.filter(function (q) {
      return !isQuestionAlreadyAnswered(q);
    });
  }

  /**
   * Returns the saved answer object for a question id, creating a clean default if needed.
   */
  function getAnswerRecord(qId) {
    if (!state.answers[qId]) {
      state.answers[qId] = {
        selected: [],
        customOpen: false,
        customText: ""
      };
    }
    return state.answers[qId];
  }

  /**
   * Returns the right choices array for a question (uses gameChoices for game projects when available).
   */
  function getChoicesForQuestion(q, lang) {
    const qLang = q[lang] || q.en;
    if (q.gameAware && isGameProject() && qLang.gameChoices) {
      return qLang.gameChoices;
    }
    return qLang.choices || [];
  }

  /**
   * Infers a clean technical stack label from an uploaded file's extension.
   */
  function detectFileStack(filename) {
    const ext = (filename.split(".").pop() || "").toLowerCase();
    const map = {
      js: "JavaScript (Web / HTML5 Game)",
      ts: "TypeScript",
      cs: "C# (Unity / Godot)",
      gd: "GDScript (Godot Engine)",
      tscn: "Godot Scene File",
      lua: "Lua (Roblox / LÖVE2D)",
      py: "Python (Pygame / Scripting)",
      html: "HTML5",
      css: "CSS3",
      json: "JSON Configuration / Data",
      glsl: "GLSL Shader",
      hlsl: "HLSL Shader",
      unity: "Unity Scene"
    };
    return map[ext] || (ext ? ext.toUpperCase() + " Project Asset" : "Project File");
  }

  /**
   * Rewrites casual/beginner words (including good, better, nice, broken, phone, etc.)
   * into concise, technical software/game engineering phrasing.
   */
  function technicalize(rawText, targetLang) {
    let text = (rawText || "").trim();
    if (!text) return "";

    // Strip casual filler prefixes like "I want to ", "Please ", "Can you ", "أريد أن "
    text = text
      .replace(/^(?:please\s+|can\s+you\s+|could\s+you\s+|i\s+want\s+to\s+|i\s+need\s+to\s+|help\s+me\s+)/i, "")
      .replace(/^(?:من\s+فضلك\s+|أريد\s+أن\s+|أريد\s+|ابغى\s+|أبغى\s+|ممكن\s+)/, "");

    const rules = DATA.technicalRules[targetLang] || DATA.technicalRules.en;
    rules.forEach(function (pair) {
      text = text.replace(pair[0], pair[1]);
    });

    // Clean up extra whitespace & capitalize first English letter
    text = text.replace(/\s{2,}/g, " ").trim();
    if (targetLang === "en" && text.length > 0) {
      text = text.charAt(0).toUpperCase() + text.slice(1);
    }
    if (text && !/[.!?؟]$/.test(text)) {
      text += ".";
    }
    return text;
  }

  /**
   * Checks a piece of text for scope overload ("too many things at once").
   * Casual words like "good", "better", and "nice" are allowed and automatically
   * upgraded into technical language in the generated prompt.
   */
  function analyzeText(rawText, options) {
    const opts = options || {};
    const text = (rawText || "").trim();
    const result = {
      scopeReasonKey: null
    };

    if (!text) return result;

    if (!opts.skipScopeCheck) {
      result.scopeReasonKey = detectScopeOverload(text, opts);
    }

    return result;
  }

  /**
   * Looks for clear signs that the user packed multiple separate tasks into one prompt.
   */
  function detectScopeOverload(text, opts) {
    const lower = text.toLowerCase();

    // 1. Multi-item bullet or numbered list (skipped on "steps to reproduce" questions)
    if (!opts.allowList) {
      const lines = text.split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean);
      const listLines = lines.filter(function (l) {
        return /^([-*•]|\d+[.)])\s+/.test(l);
      });
      if (listLines.length >= 3) {
        return "list";
      }
    }

    // 2. Explicit multi-task connectors ("and also", "plus", "وكمان", "وأيضاً", etc.)
    let connectorHits = 0;
    DATA.warnings.scopeConnectorsEn.forEach(function (phrase) {
      const re = new RegExp("\\b" + escapeRegex(phrase) + "\\b", "gi");
      const matches = lower.match(re);
      if (matches) connectorHits += matches.length;
    });
    DATA.warnings.scopeConnectorsAr.forEach(function (phrase) {
      const re = new RegExp(escapeRegex(phrase), "g");
      const matches = text.match(re);
      if (matches) connectorHits += matches.length;
    });

    // Count commas / "and" / Arabic "و" joins
    const andMatches = (lower.match(/\band\b/g) || []).length;
    const commaMatches = (text.match(/[,،]/g) || []).length;

    if (connectorHits >= 2 || (connectorHits >= 1 && (andMatches >= 1 || commaMatches >= 2))) {
      return "connectors";
    }
    if (opts.isRoughIdea && (andMatches >= 3 || commaMatches >= 3)) {
      return "connectors";
    }

    // 3. Multiple distinct action verbs in one request (e.g. "add ... fix ... redesign ...")
    const foundVerbs = new Set();
    DATA.warnings.actionVerbsEn.forEach(function (verb) {
      if (new RegExp("\\b" + escapeRegex(verb) + "\\b", "i").test(lower)) {
        foundVerbs.add(verb);
      }
    });
    const arStart = "(?:^|[\\s،,.;:!?()\\[\\]\"'«»\\-]و?)";
    const arEnd = "(?=$|[\\s،,.;:!?()\\[\\]\"'«»\\-])";
    DATA.warnings.actionVerbsAr.forEach(function (verb) {
      if (new RegExp(arStart + escapeRegex(verb) + arEnd).test(text)) {
        foundVerbs.add(verb);
      }
    });

    if (foundVerbs.size >= 3) {
      return "multiVerbs";
    }

    // 4. Very long rough idea with 3+ sentences
    if (opts.isRoughIdea && text.length > 240) {
      const sentences = text.split(/[.!?؟\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (sentences.length >= 3) {
        return "tooLong";
      }
    }

    return null;
  }

  /**
   * Renders warning boxes into a target container element.
   */
  function renderWarnings(container, analysis, options) {
    const opts = options || {};
    container.innerHTML = "";
    const t = DATA.ui[state.lang];

    if (analysis.scopeReasonKey) {
      const reasonText = t.scopeReasons[analysis.scopeReasonKey] || "";
      const bodyHtml = escapeHtml(t.scopeBody.replace("{reason}", reasonText));
      const box = createWarningBox(t.scopeTitle, bodyHtml);

      if (opts.allowSplit) {
        const splitBtn = document.createElement("button");
        splitBtn.type = "button";
        splitBtn.className = "warning-action-btn";
        splitBtn.textContent = t.splitBtn;
        splitBtn.addEventListener("click", function () {
          playSound("tap");
          renderSplitPanel();
        });
        box.querySelector("div").appendChild(splitBtn);
      }

      container.appendChild(box);
    } else if (opts.allowSplit && el.splitPanel) {
      el.splitPanel.hidden = true;
    }
  }

  /**
   * Splits a multi-task rough idea into separate focused subtasks (v1.1).
   */
  function splitIntoSubtasks(rawText) {
    const text = (rawText || "").trim();
    if (!text) return [];

    // Normalize list markers, commas, & multi-task connectors into a single delimiter
    const normalized = text
      .replace(/\r\n/g, "\n")
      .replace(/\n\s*(?:[-*•]|\d+[.)])\s+/g, " ||| ")
      .replace(/^(?:[-*•]|\d+[.)])\s+/, "")
      .replace(/\b(?:and\s+also|as\s+well\s+as|on\s+top\s+of\s+that|another\s+thing|while\s+you're\s+at\s+it|in\s+addition)\b/gi, " ||| ")
      .replace(/(?:,\s*and\s+|\s+also\s+|\s+plus\s+|;\s*|\n+)/gi, " ||| ")
      .replace(/(?:،\s*و|وكمان|وأيضاً|وأيضا|بالإضافة|بالاضافة|وبعدين|وغير\s+كذا|؛\s*)/g, " ||| ")
      .replace(/[,،]+\s*/g, " ||| ");

    const parts = normalized
      .split("|||")
      .map(function (s) {
        return s.replace(/^(?:and|و)\s+/i, "").replace(/^[,،.\s]+|[,،.\s]+$/g, "").trim();
      })
      .filter(function (s) { return s.length >= 5; });

    // Deduplicate & cap at 6 focused prompts
    return Array.from(new Set(parts)).slice(0, 6);
  }

  /**
   * Builds a standalone technical prompt for a single split subtask.
   */
  function buildStandalonePromptForTask(subtaskText) {
    const prevIdea = state.idea;
    const prevType = state.taskType;
    const prevAnswers = state.answers;
    const prevLoaded = state.loadedHistoryPrompt;

    state.idea = subtaskText;
    state.taskType = detectTaskType(subtaskText) || "feature";
    state.answers = {};
    state.loadedHistoryPrompt = null;
    const generated = buildPrompt();

    state.idea = prevIdea;
    state.taskType = prevType;
    state.answers = prevAnswers;
    state.loadedHistoryPrompt = prevLoaded;
    return generated;
  }

  function renderSplitPanel() {
    const t = DATA.ui[state.lang];
    const subtasks = splitIntoSubtasks(state.idea);
    if (subtasks.length < 2) {
      el.splitPanel.hidden = true;
      return;
    }

    el.splitPanel.hidden = false;
    el.splitPanelTitle.textContent = t.splitPanelTitle;
    el.splitPanelHint.textContent = t.splitPanelHint;
    el.splitCloseBtn.textContent = t.splitCloseBtn;
    el.splitCards.innerHTML = "";

    subtasks.forEach(function (subtask, idx) {
      const detected = detectTaskType(subtask) || "feature";
      const typeLabel = t.types[detected] ? t.types[detected].title : detected;

      const card = document.createElement("div");
      card.className = "split-card";
      card.innerHTML =
        '<div class="split-card-top">' +
        '<span class="split-card-num">#' + (idx + 1) + "</span>" +
        '<span class="detected-pill detected-pill--' + escapeHtml(detected) + '">' + escapeHtml(typeLabel) + "</span>" +
        "</div>" +
        '<p class="split-card-text">' + escapeHtml(subtask) + "</p>" +
        '<div class="split-card-actions">' +
        '<button type="button" class="history-action-btn" data-split-action="copy">' + escapeHtml(t.historyCopyBtn) + "</button>" +
        '<button type="button" class="history-action-btn" data-split-action="use">' + escapeHtml(t.splitUseBtn) + "</button>" +
        "</div>";

      const copyBtn = card.querySelector('[data-split-action="copy"]');
      copyBtn.addEventListener("click", function () {
        const promptText = buildStandalonePromptForTask(subtask);
        copyToClipboard(promptText).then(function () {
          copyBtn.textContent = t.historyCopiedBtn;
          playSound("copy");
          setTimeout(function () {
            copyBtn.textContent = DATA.ui[state.lang].historyCopyBtn;
          }, 1500);
        });
      });

      card.querySelector('[data-split-action="use"]').addEventListener("click", function () {
        state.idea = subtask;
        state.taskType = detected;
        el.ideaInput.value = subtask;
        el.splitPanel.hidden = true;
        playSound("step");
        render();
      });

      el.splitCards.appendChild(card);
    });
  }

  function createWarningBox(title, bodyHtml) {
    const box = document.createElement("div");
    box.className = "warning-box";
    box.innerHTML =
      '<span class="warning-icon" aria-hidden="true">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
      '<line x1="12" y1="9" x2="12" y2="13"></line>' +
      '<line x1="12" y1="17" x2="12.01" y2="17"></line>' +
      "</svg></span>" +
      '<div><strong class="warning-title">' + escapeHtml(title) + "</strong>" + bodyHtml + "</div>";
    return box;
  }

  /**
   * Removes duplicate or near-duplicate requirements so the same rule is never repeated.
   */
  function dedupeLines(lines, alreadySeen) {
    const seen = alreadySeen || new Set();
    const out = [];

    function normalizeKey(s) {
      return String(s || "")
        .toLowerCase()
        .replace(/\*\*[^*]+:\*\*\s*/g, "")
        .replace(/[^a-z0-9\u0600-\u06FF\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    lines.forEach(function (line) {
      const key = normalizeKey(line);
      if (!key) return;
      // Check exact duplicate or substantial substring overlap
      let duplicate = false;
      seen.forEach(function (existing) {
        if (existing === key || (key.length > 18 && existing.indexOf(key) !== -1) || (existing.length > 18 && key.indexOf(existing) !== -1)) {
          duplicate = true;
        }
      });
      if (!duplicate) {
        seen.add(key);
        out.push(line);
      }
    });

    return out;
  }

  /**
   * Detects if the user is asking to make their game/app more "realistic".
   */
  function wantsRealism() {
    const text = (state.idea || "").toLowerCase();
    return /\b(realistic|realism|photorealistic|lifelike|look\s+real|more\s+real)\b/i.test(text) ||
      /(واقعي|واقعية|حقيقي|حقيقية)/.test(state.idea || "");
  }

  /**
   * Inspects the uploaded app/game file (name + contents) to guess the least realistic area
   * when the user asks to "make it realistic".
   */
  function detectLeastRealisticAreaFromFile(file) {
    if (!file) return null;
    const sample = (file.name + "\n" + (file.textContent || "")).toLowerCase();

    // Score which subsystem the uploaded file is mostly about
    const scores = {
      animations: 0,
      lighting: 0,
      environment: 0,
      physics: 0
    };

    const patterns = {
      animations: /\b(anim|animator|animation|walk|run|jump|idle|move|movement|player|character|controller|sprint|crouch|blend|lerp|transform\.position)\b/g,
      lighting: /\b(light|lighting|shadow|material|meshbasicmaterial|shader|fillstyle|color|ambient|roughness|metallic|emissive|canvas)\b/g,
      environment: /\b(terrain|ground|grass|foliage|tree|sky|fog|world|map|environment|scene|biome|chunk|water|plane)\b/g,
      physics: /\b(rigidbody|gravity|velocity|collision|raycast|physics|force|impulse|friction|wheel|car|particle)\b/g
    };

    Object.keys(patterns).forEach(function (key) {
      const matches = sample.match(patterns[key]);
      if (matches) scores[key] = matches.length;
    });

    // Pick highest-scoring subsystem; fall back to generic file inspection if binary/empty
    let bestKey = "generic";
    let bestScore = 0;
    Object.keys(scores).forEach(function (key) {
      if (scores[key] > bestScore) {
        bestScore = scores[key];
        bestKey = key;
      }
    });

    return bestScore > 0 ? bestKey : "generic";
  }

  /**
   * Detects the effective engine preset (from Start preset OR wizard gameEngine choice OR idea text).
   */
  function getEffectivePresetId() {
    if (state.preset && state.preset !== "auto") return state.preset;
    const engRec = state.answers.gameEngine;
    if (engRec && engRec.selected && engRec.selected.length > 0) {
      const sel = engRec.selected[0];
      if (["unity", "godot", "roblox", "html5", "web"].indexOf(sel) !== -1) return sel;
    }
    const lower = (state.idea || "").toLowerCase();
    if (/\bunity\b|\bc#\b/.test(lower)) return "unity";
    if (/\bgodot\b|\bgdscript\b/.test(lower)) return "godot";
    if (/\broblox\b|\bluau?\b/.test(lower)) return "roblox";
    if (/\bhtml5\b|\bcanvas\b/.test(lower)) return "html5";
    return "auto";
  }

  // =========================================================================
  // 4. TECHNICAL PROMPT GENERATOR — Clean Short (default) & Detailed modes
  //    Zero unrelated filler, zero duplicate requirements.
  // =========================================================================
  function buildPrompt() {
    if (state.loadedHistoryPrompt) {
      return state.loadedHistoryPrompt;
    }

    const pLang = state.promptLang;
    const p = DATA.ui[pLang].prompt;
    const taskType = state.taskType || detectTaskType(state.idea) || "feature";
    const questions = getActiveQuestions(taskType);
    const effectivePreset = getEffectivePresetId();
    const presetObj = DATA.presets.find(function (pr) { return pr.id === effectivePreset; }) || DATA.presets[0];
    const presetInfo = presetObj[pLang] || presetObj.en;
    const isDetailed = state.promptLength === "detailed";
    const seen = new Set();

    const lines = [];

    // 1. Goal
    const techIdea = technicalize(state.idea, pLang);
    lines.push("## " + (isDetailed ? p.objective : (pLang === "ar" ? "الهدف" : "Goal")));
    lines.push(techIdea);
    lines.push("");

    // 2. Requirements — ONLY what the user asked for or answered (zero leftover filler!)
    const reqItems = [];
    const testItems = [];
    const testQuestionIds = ["done", "mobile"];

    // Include engine platform convention ONLY when a specific engine was chosen or mentioned
    if (effectivePreset !== "auto" && presetInfo.conventions && presetInfo.conventions.length > 0) {
      reqItems.push(presetInfo.label + ": " + presetInfo.conventions[0]);
      if (isDetailed && presetInfo.conventions[1]) {
        reqItems.push(presetInfo.conventions[1]);
      }
    }

    // Smart "Make it realistic" expansion:
    // - If a file is uploaded, inspect it and target the least realistic area detected in that file.
    // - If no file is uploaded, target environment, grass, and animations.
    if (wantsRealism()) {
      if (state.gameFile) {
        const weakArea = detectLeastRealisticAreaFromFile(state.gameFile);
        const areaLine = (p.realismByFileArea && p.realismByFileArea[weakArea]) || p.realismByFileArea.generic;
        reqItems.push(areaLine);
      } else if (p.realismNoFile) {
        p.realismNoFile.forEach(function (line) {
          reqItems.push(line);
        });
      }
    }

    // Collect answers from the wizard (routing test answers to How to Test, others to Requirements)
    questions.forEach(function (q) {
      const rec = state.answers[q.id];
      if (!rec) return;

      const choices = getChoicesForQuestion(q, pLang);
      const parts = [];

      (rec.selected || []).forEach(function (choiceId) {
        // Avoid repeating the engine name when its platform convention bullet is already included
        if (q.id === "gameEngine" && choiceId === effectivePreset && effectivePreset !== "auto") {
          return;
        }
        const found = choices.find(function (c) { return c.id === choiceId; });
        if (found) {
          parts.push(found.tech);
        }
      });

      const customTrimmed = (rec.customText || "").trim();
      if (customTrimmed) {
        parts.push(technicalize(customTrimmed, pLang));
      }

      if (parts.length > 0) {
        const isTestQ = testQuestionIds.indexOf(q.id) !== -1;
        parts.forEach(function (part) {
          const clean = /[.!?؟]$/.test(part) ? part : part + ".";
          if (isTestQ) {
            testItems.push(clean);
          } else {
            reqItems.push("**" + q[pLang].promptLabel + ":** " + clean);
          }
        });
      }
    });

    // Attached game / project file (only if user uploaded one)
    if (state.gameFile) {
      reqItems.push("**" + p.attachedFileName + ":** `" + state.gameFile.name + "` (" + detectFileStack(state.gameFile.name) + ", " + formatBytes(state.gameFile.size) + ")");
    }

    // Deduplicate all requirements so nothing is ever repeated
    const uniqueReqs = dedupeLines(reqItems, seen);
    if (uniqueReqs.length > 0) {
      lines.push("## " + p.details);
      uniqueReqs.forEach(function (item) {
        lines.push("- " + item);
      });
      lines.push("");
    }

    // Inline code snippet if user attached a small text/code file and checked Include
    if (state.gameFile && state.gameFile.isText && state.includeFileCode && state.gameFile.textContent) {
      lines.push("### " + p.attachedFileContent);
      lines.push("```");
      lines.push(state.gameFile.textContent);
      lines.push("```");
      lines.push("");
    }

    // 3. Do Not Change (concise, focused scope guard — never duplicates Requirements)
    const doNotChangeLine = (p.defaultDoNotChange && p.defaultDoNotChange[taskType]) || p.defaultDoNotChange.feature;
    const uniqueDoNotChange = dedupeLines([doNotChangeLine], seen);
    if (uniqueDoNotChange.length > 0) {
      lines.push("## " + p.doNotChange);
      uniqueDoNotChange.forEach(function (item) {
        lines.push("- " + item);
      });
      lines.push("");
    }

    // 4. How to Test (user's test answers, or 1 clean task-matched default test if none selected)
    const fallbackTest = (p.defaultTests && p.defaultTests[taskType]) || p.defaultTests.feature;
    const rawTests = testItems.length > 0 ? testItems : [fallbackTest];
    const uniqueTests = dedupeLines(rawTests, seen);
    if (uniqueTests.length > 0) {
      lines.push("## " + p.howToTest);
      uniqueTests.forEach(function (item) {
        lines.push("- " + item);
      });
    }

    // Detailed mode only: add Execution Plan & Deliverable Contract (zero unrelated filler!)
    if (isDetailed) {
      lines.push("");
      lines.push("## " + p.executionSection);
      p.executionSteps.forEach(function (step, idx) {
        lines.push((idx + 1) + ". " + step);
      });
      lines.push("");
      lines.push("## " + p.deliverableSection);
      dedupeLines(p.deliverableRules, seen).forEach(function (rule) {
        lines.push("- " + rule);
      });
    }

    return lines.join("\n").trim();
  }

  // =========================================================================
  // 5. RENDERING — Updates the UI whenever state changes
  // =========================================================================
  /**
   * Resolves the active visual theme ("light" or "dark").
   * In "auto" mode: 6:00 AM – 6:59 PM is Light, 7:00 PM – 5:59 AM is Dark.
   */
  function getEffectiveTheme() {
    if (state.theme === "dark" || state.theme === "light") {
      return state.theme;
    }
    const hour = new Date().getHours();
    return (hour >= 19 || hour < 6) ? "dark" : "light";
  }

  function render() {
    const t = DATA.ui[state.lang];
    const effectiveTheme = getEffectiveTheme();

    // Update page language, direction (LTR/RTL), theme (light/dark), accent, motion speed, and orb size
    el.html.lang = state.lang;
    el.html.dir = state.lang === "ar" ? "rtl" : "ltr";
    el.html.setAttribute("data-theme", effectiveTheme);
    el.html.setAttribute("data-accent", state.accent);
    el.html.setAttribute("data-motion", state.motion);
    el.html.setAttribute("data-orb-size", state.orbSize);
    document.title = t.appName + " — " + (state.lang === "ar" ? "أوامر واضحة للبرمجة" : "Clear Prompts for Vibecoders");

    // Top bar & footer
    el.appTitle.textContent = t.appName;
    el.appTagline.textContent = t.tagline;
    el.shareBtnText.textContent = t.shareBtn;
    el.historyBtnText.textContent = t.historyBtn;
    updateHistoryCountBadge();

    // Sound toggle state
    el.soundToggle.setAttribute("aria-pressed", state.soundOn ? "true" : "false");
    el.soundToggle.setAttribute("aria-label", state.soundOn ? t.soundOnLabel : t.soundOffLabel);
    el.soundToggle.title = state.soundOn ? t.soundOnLabel : t.soundOffLabel;
    el.soundIconOn.style.display = state.soundOn ? "block" : "none";
    el.soundIconOff.style.display = state.soundOn ? "none" : "block";

    // Studio Vibe Bar (Glow motion speed + Orb size + Accent swatches + witty micro-copy)
    renderMotionControls();
    renderOrbSizeControls();
    renderAccentSwatches();
    updateVibeStatus();

    // Theme button: Auto (6 AM–7 PM Light, 7 PM–6 AM Dark) -> Dark -> Light -> Auto
    const isAuto = state.theme === "auto";
    const isDark = state.theme === "dark";
    el.themeToggleText.textContent = isAuto ? t.themeAuto : isDark ? t.themeDark : t.themeLight;
    const themeAria = isAuto ? t.themeToggleAutoAria : isDark ? t.themeToggleToLightAria : t.themeToggleToDarkAria;
    el.themeToggle.setAttribute("aria-label", themeAria);
    el.themeToggle.title = themeAria;
    el.themeIconAuto.style.display = isAuto ? "block" : "none";
    el.themeIconMoon.style.display = isDark ? "block" : "none";
    el.themeIconSun.style.display = (!isAuto && !isDark) ? "block" : "none";
    el.langToggleText.textContent = t.langToggle;
    el.langToggle.setAttribute("aria-label", t.langToggleAria);
    el.footerNote.textContent = t.footerNote;

    // Show only the active view
    el.viewStart.hidden = state.step !== "start";
    el.viewQuestion.hidden = state.step !== "question";
    el.viewResult.hidden = state.step !== "result";

    // Split-screen Live Preview is active during Start & Questions, hidden on Result
    const showSplit = state.step !== "result";
    el.livePreviewPanel.hidden = !showSplit;
    el.workspaceGrid.classList.toggle("is-split", showSplit);
    el.appShell.classList.toggle("has-split", showSplit);

    // Update progress bar & interactive stepper
    updateProgress();
    renderStepper();

    // Render the active view's content
    if (state.step === "start") {
      renderStartView();
    } else if (state.step === "question") {
      renderQuestionView();
    } else if (state.step === "result") {
      renderResultView();
    }

    if (showSplit) {
      updateLivePreview();
    }
    if (!el.historyOverlay.hidden) {
      renderHistoryDrawer();
    }
  }

  function updateProgress() {
    const t = DATA.ui[state.lang];
    let percent = 0;
    let label = t.stepLabelStart;

    if (state.step === "start") {
      percent = 10;
      label = t.stepLabelStart;
    } else if (state.step === "question") {
      const questions = getActiveQuestions();
      const total = questions.length || 1;
      const current = state.questionIndex + 1;
      percent = Math.round((current / (total + 1)) * 100);
      label = t.stepLabelQuestion
        .replace("{current}", String(current))
        .replace("{total}", String(total));
    } else if (state.step === "result") {
      percent = 100;
      label = t.stepLabelResult;
    }

    el.stepLabel.textContent = label;
    el.stepPercent.textContent = percent + "%";
    el.progressFill.style.width = percent + "%";
    el.progressTrack.setAttribute("aria-valuenow", String(percent));
  }

  function renderStartView() {
    const t = DATA.ui[state.lang];

    el.ideaLabel.textContent = t.ideaLabel;
    el.ideaHint.textContent = t.ideaHint;
    el.ideaInput.placeholder = t.ideaPlaceholder;
    if (el.ideaInput.value !== state.idea) {
      el.ideaInput.value = state.idea;
    }
    el.tryExampleLabel.textContent = t.tryExampleLabel;
    el.presetLabel.textContent = t.presetLabel;
    el.presetHint.textContent = t.presetHint;
    el.uploadLabel.textContent = t.uploadLabel;
    el.uploadHint.textContent = t.uploadHint;
    el.uploadDropText.textContent = t.uploadDropText;
    el.uploadSubtext.textContent = t.uploadSubtext;
    el.removeFileBtn.textContent = t.uploadRemoveBtn;
    el.includeCodeLabel.textContent = t.uploadIncludeCodeLabel;
    el.startBtnText.textContent = t.startBtn;

    // Render Engine / Tool Preset pills (#3)
    el.presetList.innerHTML = "";
    DATA.presets.forEach(function (pr) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-pill";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state.preset === pr.id ? "true" : "false");
      btn.textContent = pr[state.lang].label;
      btn.addEventListener("click", function () {
        state.preset = pr.id;
        playSound("tap");
        renderStartView();
        updateLivePreview();
        updateVibeStatus();
      });
      el.presetList.appendChild(btn);
    });

    // Auto-detect task type from the user's description
    state.taskType = detectTaskType(state.idea);
    updateDetectedBadge();

    // Show or hide the attached game file card
    if (state.gameFile) {
      el.uploadedFileCard.hidden = false;
      el.uploadedFileName.textContent = state.gameFile.name;
      el.uploadedFileSize.textContent = formatBytes(state.gameFile.size);
      el.includeCodeWrap.hidden = !state.gameFile.isText;
      el.includeCodeCheckbox.checked = state.includeFileCode;
    } else {
      el.uploadedFileCard.hidden = true;
    }

    // Render quick example chips
    el.examplesList.innerHTML = "";
    DATA.examples[state.lang].forEach(function (ex) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "example-chip";
      chip.textContent = ex.label;
      chip.addEventListener("click", function () {
        state.idea = ex.idea;
        state.taskType = detectTaskType(ex.idea);
        el.ideaInput.value = ex.idea;
        hideStartError();
        playSound("tap");
        renderStartView();
        renderStepper();
        updateLivePreview();
        updateVibeStatus();
      });
      el.examplesList.appendChild(chip);
    });

    // Live scope warnings on rough idea (with one-click Split button)
    const analysis = analyzeText(state.idea, { isRoughIdea: true });
    renderWarnings(el.ideaWarnings, analysis, { allowSplit: true });
  }

  function updateDetectedBadge() {
    const t = DATA.ui[state.lang];
    if (!state.taskType) {
      el.detectedTypeBar.hidden = true;
      return;
    }
    el.detectedTypeBar.hidden = false;
    el.detectedLabel.textContent = t.detectedLabel;
    el.detectedPill.textContent = t.types[state.taskType].title;
    el.detectedPill.className = "detected-pill detected-pill--" + state.taskType;
  }

  function renderQuestionView() {
    const t = DATA.ui[state.lang];
    const questions = getActiveQuestions();
    if (state.questionIndex >= questions.length) {
      state.questionIndex = Math.max(0, questions.length - 1);
    }
    const q = questions[state.questionIndex];
    if (!q) return;

    const qText = q[state.lang];
    const rec = getAnswerRecord(q.id);
    const choices = getChoicesForQuestion(q, state.lang);
    const isLast = state.questionIndex === questions.length - 1;

    el.questionBadge.hidden = !q.optional;
    el.questionBadge.textContent = t.optionalBadge;
    el.questionTitle.textContent = qText.question;
    el.questionHint.textContent = qText.hint;
    el.customInputLabel.textContent = t.customInputLabel;
    el.answerInput.placeholder = qText.placeholder;
    el.answerInput.value = rec.customText || "";
    el.keyboardHint.textContent = t.keyboardHint;

    el.backBtnText.textContent = t.backBtn;
    el.skipBtn.hidden = !q.optional;
    el.skipBtnText.textContent = t.skipBtn;
    el.nextBtnText.textContent = isLast ? t.buildBtn : t.nextBtn;

    // Render multiple-choice buttons
    el.choicesGrid.innerHTML = "";
    choices.forEach(function (choice) {
      const isSelected = rec.selected.indexOf(choice.id) !== -1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn" + (isSelected ? " is-selected" : "");
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      btn.innerHTML =
        "<span>" + escapeHtml(choice.label) + "</span>" +
        '<span class="choice-check" aria-hidden="true">' +
        (isSelected
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
          : "") +
        "</span>";

      btn.addEventListener("click", function () {
        if (q.multi) {
          const idx = rec.selected.indexOf(choice.id);
          if (idx === -1) {
            rec.selected.push(choice.id);
          } else {
            rec.selected.splice(idx, 1);
          }
        } else {
          // Single-select: toggle or replace
          rec.selected = isSelected ? [] : [choice.id];
        }
        playSound("tap");
        renderQuestionView();
        updateLivePreview();
      });

      el.choicesGrid.appendChild(btn);
    });

    // Render "Custom — Type my own" button
    const customBtn = document.createElement("button");
    customBtn.type = "button";
    const isCustomActive = rec.customOpen || Boolean((rec.customText || "").trim());
    customBtn.className = "choice-btn choice-btn--custom" + (isCustomActive ? " is-selected" : "");
    customBtn.setAttribute("aria-pressed", isCustomActive ? "true" : "false");
    customBtn.innerHTML =
      "<span>" + escapeHtml(t.customChoiceLabel) + "</span>" +
      '<span class="choice-check" aria-hidden="true">' +
      (isCustomActive
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>') +
      "</span>";

    customBtn.addEventListener("click", function () {
      rec.customOpen = !isCustomActive;
      playSound("tap");
      renderQuestionView();
      if (rec.customOpen) {
        el.answerInput.focus();
      }
    });
    el.choicesGrid.appendChild(customBtn);

    // Show or hide custom answer textarea
    el.customAnswerWrap.hidden = !isCustomActive;

    // Live scope warnings on custom answer
    const allowList = q.id === "repro" || q.id === "steps";
    const analysis = analyzeText(el.answerInput.value, { allowList: allowList });
    renderWarnings(el.answerWarnings, analysis);
  }

  function renderResultView() {
    const t = DATA.ui[state.lang];

    el.resultHeading.textContent = t.resultHeading;
    el.resultSubheading.textContent = t.resultSubheading;
    el.promptLengthLabel.textContent = t.promptLengthLabel;
    el.promptLangLabel.textContent = t.promptLangLabel;
    el.editAnswersText.textContent = t.editAnswersBtn;
    el.startOverText.textContent = t.startOverBtn;
    el.downloadBtnText.textContent = t.downloadBtn;
    el.copyBtnText.textContent = t.copyBtn;
    el.copyBtn.classList.remove("btn--copied");

    // Highlight active Short / Detailed format button
    el.promptLengthBtns.forEach(function (btn) {
      const len = btn.getAttribute("data-prompt-length");
      btn.textContent = len === "short" ? t.promptLengthShort : t.promptLengthDetailed;
      btn.classList.toggle("is-active", len === state.promptLength);
      btn.setAttribute("aria-pressed", len === state.promptLength ? "true" : "false");
    });

    // Highlight active prompt output language button and update labels for current UI language
    el.promptLangBtns.forEach(function (btn) {
      const btnLang = btn.getAttribute("data-prompt-lang");
      btn.textContent = btnLang === "en" ? t.promptLangEn : t.promptLangAr;
      btn.classList.toggle("is-active", btnLang === state.promptLang);
      btn.setAttribute("aria-pressed", btnLang === state.promptLang ? "true" : "false");
    });

    // Build and display prompt
    const promptText = buildPrompt();
    el.promptOutput.textContent = promptText;
    el.promptOutput.dir = state.promptLang === "ar" ? "rtl" : "ltr";

    // Render Prompt Strength Score Card (#5)
    renderScoreCard();

    // Run combined scope check across the idea + all answers
    const combinedAnalysis = runFullQualityCheck();
    const hasIssues = Boolean(combinedAnalysis.scopeReasonKey);

    el.qualityBanner.className = "quality-banner " + (hasIssues ? "quality-banner--warn" : "quality-banner--ok");
    el.qualityBanner.innerHTML =
      "<div><strong>" +
      escapeHtml(hasIssues ? t.qualityWarnTitle : t.qualityGoodTitle) +
      "</strong><div>" +
      escapeHtml(hasIssues ? t.qualityWarnBody : t.qualityGoodBody) +
      "</div></div>";

    renderWarnings(el.resultWarnings, combinedAnalysis);
  }

  /**
   * Updates the Prompt Strength Score card on the Result screen (#5).
   */
  function renderScoreCard() {
    const t = DATA.ui[state.lang];
    const scoreData = calculatePromptScore();

    el.scoreLabel.textContent = t.scoreLabel;
    el.scoreTier.textContent = scoreData.tierLabel;
    el.scoreTier.className = "score-tier" + (scoreData.tierKey === "pro" ? " score-tier--pro" : scoreData.tierKey === "weak" ? " score-tier--weak" : "");
    el.scoreValue.textContent = scoreData.score + " / 100";
    el.scoreFill.style.width = scoreData.score + "%";
    el.scoreFill.className = "score-fill" + (scoreData.tierKey === "pro" ? " score-fill--pro" : scoreData.tierKey === "weak" ? " score-fill--weak" : "");

    // Render 5-pillar score breakdown pills
    el.scoreBreakdown.innerHTML = "";
    if (!state.loadedHistoryPrompt && scoreData.pillars) {
      scoreData.pillars.forEach(function (pil) {
        const pill = document.createElement("span");
        pill.className = "score-pillar" + (pil.value >= pil.max ? " is-max" : "");
        pill.innerHTML =
          escapeHtml(pil.label) +
          ' <span class="score-pillar-num">' +
          pil.value + "/" + pil.max +
          "</span>";
        el.scoreBreakdown.appendChild(pill);
      });
    }

    el.scoreTips.innerHTML = "";
    if (!state.loadedHistoryPrompt) {
      scoreData.tips.forEach(function (tip) {
        const li = document.createElement("li");
        li.textContent = tip;
        el.scoreTips.appendChild(li);
      });
    }
  }

  /**
   * Updates the Live Prompt Preview panel (#1) on Start & Question screens.
   */
  function updateLivePreview() {
    const t = DATA.ui[state.lang];
    const scoreData = calculatePromptScore();

    el.livePreviewTitle.textContent = t.livePreviewTitle;
    el.previewMobileToggleText.textContent = state.previewOpenMobile ? t.livePreviewToggleHide : t.livePreviewToggleShow;
    el.previewMobileToggle.setAttribute("aria-expanded", state.previewOpenMobile ? "true" : "false");
    el.livePreviewPanel.classList.toggle("is-open", state.previewOpenMobile);

    const scoreText = scoreData.score + "/100";
    el.previewScorePill.textContent = scoreText;
    el.previewMobileScore.textContent = scoreText;
    el.previewCopyBtn.textContent = t.historyCopyBtn;

    if (!state.idea.trim()) {
      el.livePreviewOutput.textContent = t.livePreviewEmpty;
      el.livePreviewOutput.dir = state.lang === "ar" ? "rtl" : "ltr";
      return;
    }

    el.livePreviewOutput.textContent = buildPrompt();
    el.livePreviewOutput.dir = state.promptLang === "ar" ? "rtl" : "ltr";
  }

  // =========================================================================
  // 5B. HISTORY & FAVORITES STORAGE (#2)
  // =========================================================================
  function loadHistory() {
    try {
      const raw = window.localStorage.getItem("promptBuilderHistory");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory() {
    try {
      window.localStorage.setItem("promptBuilderHistory", JSON.stringify(state.history));
    } catch (e) {
      // Ignore storage quota errors
    }
    updateHistoryCountBadge();
  }

  function updateHistoryCountBadge() {
    const count = state.history.length;
    el.historyCount.textContent = String(count);
    el.historyCount.hidden = count === 0;
  }

  function addCurrentPromptToHistory() {
    const promptText = buildPrompt();
    const idea = (state.idea || "").trim();
    if (!idea || !promptText) return;

    // Avoid duplicate consecutive entries
    if (state.history.length > 0 && state.history[0].prompt === promptText) {
      return;
    }

    const scoreData = calculatePromptScore();
    const entry = {
      id: "p_" + Date.now(),
      idea: idea,
      taskType: state.taskType || detectTaskType(idea) || "feature",
      preset: state.preset,
      score: scoreData.score,
      promptLang: state.promptLang,
      prompt: promptText,
      favorite: false,
      createdAt: Date.now()
    };

    state.history.unshift(entry);
    // Keep all favorites plus up to 25 recent non-favorites
    const favs = state.history.filter(function (item) { return item.favorite; });
    const nonFavs = state.history.filter(function (item) { return !item.favorite; }).slice(0, 25);
    state.history = favs.concat(nonFavs).sort(function (a, b) { return b.createdAt - a.createdAt; });
    saveHistory();
  }

  function renderHistoryDrawer() {
    const t = DATA.ui[state.lang];
    el.historyTitle.textContent = t.historyTitle;
    el.historyTabAll.textContent = t.historyTabAll;
    el.historyTabFav.textContent = t.historyTabFav;
    el.historyClearBtn.textContent = t.historyClearBtn;

    el.historyTabAll.classList.toggle("is-active", state.historyTab === "all");
    el.historyTabFav.classList.toggle("is-active", state.historyTab === "fav");
    el.historyTabAll.setAttribute("aria-selected", state.historyTab === "all" ? "true" : "false");
    el.historyTabFav.setAttribute("aria-selected", state.historyTab === "fav" ? "true" : "false");

    const items = state.historyTab === "fav"
      ? state.history.filter(function (item) { return item.favorite; })
      : state.history;

    el.historyClearBtn.hidden = state.history.length === 0;
    el.historyList.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      empty.textContent = state.historyTab === "fav" ? t.historyEmptyFav : t.historyEmpty;
      el.historyList.appendChild(empty);
      return;
    }

    items.forEach(function (item) {
      const card = document.createElement("div");
      card.className = "history-item";

      const presetObj = DATA.presets.find(function (pr) { return pr.id === item.preset; });
      const presetLabel = presetObj ? presetObj[state.lang].label : item.preset;
      const typeLabel = t.types[item.taskType] ? t.types[item.taskType].title : item.taskType;

      card.innerHTML =
        '<div class="history-item-top">' +
        '<div class="history-item-idea">' + escapeHtml(item.idea) + "</div>" +
        '<button type="button" class="star-btn' + (item.favorite ? " is-fav" : "") + '" aria-label="Toggle favorite">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="' + (item.favorite ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>' +
        "</svg></button></div>" +
        '<div class="history-item-meta">' +
        '<span class="detected-pill detected-pill--' + escapeHtml(item.taskType) + '">' + escapeHtml(typeLabel) + "</span>" +
        "<span>" + escapeHtml(presetLabel) + "</span>" +
        "<span>· " + escapeHtml(String(item.score)) + "/100</span>" +
        "</div>" +
        '<div class="history-item-actions">' +
        '<button type="button" class="history-action-btn" data-action="open">' + escapeHtml(t.historyLoadBtn) + "</button>" +
        '<button type="button" class="history-action-btn" data-action="copy">' + escapeHtml(t.historyCopyBtn) + "</button>" +
        '<button type="button" class="history-action-btn" data-action="delete">' + escapeHtml(t.historyDeleteBtn) + "</button>" +
        "</div>";

      card.querySelector(".star-btn").addEventListener("click", function () {
        item.favorite = !item.favorite;
        saveHistory();
        renderHistoryDrawer();
      });

      card.querySelector('[data-action="open"]').addEventListener("click", function () {
        state.idea = item.idea;
        state.taskType = item.taskType;
        state.preset = item.preset || "auto";
        state.promptLang = item.promptLang || state.lang;
        state.loadedHistoryPrompt = item.prompt;
        state.step = "result";
        el.historyOverlay.hidden = true;
        render();
      });

      const copyActionBtn = card.querySelector('[data-action="copy"]');
      copyActionBtn.addEventListener("click", function () {
        copyToClipboard(item.prompt).then(function () {
          copyActionBtn.textContent = t.historyCopiedBtn;
          setTimeout(function () {
            copyActionBtn.textContent = DATA.ui[state.lang].historyCopyBtn;
          }, 1500);
        });
      });

      card.querySelector('[data-action="delete"]').addEventListener("click", function () {
        state.history = state.history.filter(function (h) { return h.id !== item.id; });
        saveHistory();
        renderHistoryDrawer();
      });

      el.historyList.appendChild(card);
    });
  }

  function runFullQualityCheck() {
    const ideaCheck = analyzeText(state.idea, { isRoughIdea: true });
    let scopeReasonKey = ideaCheck.scopeReasonKey;

    const questions = getActiveQuestions();
    questions.forEach(function (q) {
      const rec = state.answers[q.id];
      const ans = rec && rec.customText ? rec.customText : "";
      const allowList = q.id === "repro" || q.id === "steps";
      const check = analyzeText(ans, { allowList: allowList });
      if (!scopeReasonKey && check.scopeReasonKey) {
        scopeReasonKey = check.scopeReasonKey;
      }
    });

    return {
      scopeReasonKey: scopeReasonKey
    };
  }

  // =========================================================================
  // 5C. PERSONALITY LAYER — Glow Speed, Accents, Stepper, Vibe, Audio & Sparks
  // =========================================================================
  function renderMotionControls() {
    const t = DATA.ui[state.lang];
    el.motionLabel.textContent = t.motionLabel;
    el.motionSpeeds.innerHTML = "";

    ["off", "slow", "normal", "fast"].forEach(function (speedKey) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "motion-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state.motion === speedKey ? "true" : "false");
      btn.textContent = t.motionSpeeds[speedKey];
      btn.addEventListener("click", function () {
        state.motion = speedKey;
        safeSetStorage("promptBuilderMotion", speedKey);
        el.html.setAttribute("data-motion", speedKey);
        playSound("tap");
        renderMotionControls();
      });
      el.motionSpeeds.appendChild(btn);
    });
  }

  function renderOrbSizeControls() {
    const t = DATA.ui[state.lang];
    el.orbSizeLabel.textContent = t.orbSizeLabel;
    el.orbSizes.innerHTML = "";

    ["tiny", "small", "medium", "large"].forEach(function (sizeKey) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "motion-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state.orbSize === sizeKey ? "true" : "false");
      btn.textContent = t.orbSizes[sizeKey];
      btn.addEventListener("click", function () {
        state.orbSize = sizeKey;
        safeSetStorage("promptBuilderOrbSize", sizeKey);
        el.html.setAttribute("data-orb-size", sizeKey);
        playSound("tap");
        renderOrbSizeControls();
      });
      el.orbSizes.appendChild(btn);
    });
  }

  // Smooth scroll-reactive parallax for the 10 background orbs
  let scrollTicking = false;
  function updateOrbParallax() {
    scrollTicking = false;
    if (state.motion === "off") return;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    el.orbLayers.forEach(function (layer) {
      const depth = parseFloat(layer.getAttribute("data-depth") || "0.2");
      const drift = parseFloat(layer.getAttribute("data-drift") || "0.08");
      const ty = Math.round(scrollY * depth * -1);
      const tx = Math.round(Math.sin(scrollY * 0.008) * 38 * (drift * 10));
      layer.style.transform = "translate3d(" + tx + "px, " + ty + "px, 0)";
    });
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOrbParallax);
    }
  }, { passive: true });

  function renderAccentSwatches() {
    const t = DATA.ui[state.lang];
    el.accentLabel.textContent = t.accentLabel;
    el.accentSwatches.innerHTML = "";

    DATA.accents.forEach(function (acc) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "accent-swatch";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state.accent === acc.id ? "true" : "false");
      btn.setAttribute("aria-label", acc[state.lang]);
      btn.title = acc[state.lang];
      // Show a crisp white dot in dark mode for the Monochrome swatch so it stays visible
      btn.style.backgroundColor = acc.id === "mono" && getEffectiveTheme() === "dark" ? "#f4f4f5" : acc.swatch;
      btn.addEventListener("click", function () {
        state.accent = acc.id;
        safeSetStorage("promptBuilderAccent", acc.id);
        playSound("tap");
        render();
      });
      el.accentSwatches.appendChild(btn);
    });
  }

  function renderStepper() {
    const t = DATA.ui[state.lang];
    const taskType = state.taskType || detectTaskType(state.idea) || "feature";
    const questions = getActiveQuestions(taskType);
    const hasIdea = Boolean((state.idea || "").trim());

    el.stepperBar.innerHTML = "";

    // Pill 0: Idea
    const startPill = document.createElement("button");
    startPill.type = "button";
    startPill.className = "step-pill" + (state.step === "start" ? " is-active" : " is-done");
    startPill.textContent = "00 · " + t.stepperStart;
    startPill.addEventListener("click", function () {
      if (state.step !== "start") {
        state.step = "start";
        playSound("step");
        render();
        animateActiveView();
      }
    });
    el.stepperBar.appendChild(startPill);

    // Question pills: 01, 02, 03, 04
    questions.forEach(function (q, idx) {
      const pill = document.createElement("button");
      pill.type = "button";
      const isActive = state.step === "question" && state.questionIndex === idx;
      const isDone = state.step === "result" || (state.step === "question" && idx < state.questionIndex);
      pill.className = "step-pill" + (isActive ? " is-active" : isDone ? " is-done" : "");
      pill.textContent = "0" + (idx + 1);
      pill.disabled = !hasIdea;
      pill.addEventListener("click", function () {
        if (!hasIdea) return;
        state.taskType = detectTaskType(state.idea) || "feature";
        state.step = "question";
        state.questionIndex = idx;
        playSound("step");
        render();
        animateActiveView();
      });
      el.stepperBar.appendChild(pill);
    });

    // Final pill: Prompt
    const resultPill = document.createElement("button");
    resultPill.type = "button";
    resultPill.className = "step-pill" + (state.step === "result" ? " is-active" : "");
    resultPill.textContent = "✓ " + t.stepperReady;
    resultPill.disabled = !hasIdea;
    resultPill.addEventListener("click", function () {
      if (!hasIdea) return;
      state.taskType = detectTaskType(state.idea) || "feature";
      state.loadedHistoryPrompt = null;
      state.step = "result";
      addCurrentPromptToHistory();
      playSound("build");
      render();
      animateActiveView();
    });
    el.stepperBar.appendChild(resultPill);
  }

  function updateVibeStatus(overrideMsg) {
    const t = DATA.ui[state.lang];
    if (overrideMsg) {
      el.vibeText.textContent = overrideMsg;
      return;
    }

    if (state.step === "result") {
      const scoreData = calculatePromptScore();
      el.vibeText.textContent = scoreData.score >= 85 ? t.vibe.resultPro : t.vibe.resultGood;
      return;
    }
    if (state.step === "question") {
      el.vibeText.textContent = t.vibe.questioning;
      return;
    }
    if (state.gameFile) {
      el.vibeText.textContent = t.vibe.fileAttached;
      return;
    }
    if (state.preset !== "auto") {
      const pr = DATA.presets.find(function (p) { return p.id === state.preset; });
      const label = pr ? pr[state.lang].label : state.preset;
      el.vibeText.textContent = t.vibe.presetPicked.replace("{preset}", label);
      return;
    }
    if (state.idea.trim()) {
      el.vibeText.textContent = t.vibe.cleanIdea;
      return;
    }
    el.vibeText.textContent = t.vibe.empty;
  }

  function animateActiveView() {
    const active = state.step === "start" ? el.viewStart : state.step === "question" ? el.viewQuestion : el.viewResult;
    if (!active) return;
    active.classList.remove("is-entering");
    void active.offsetWidth;
    active.classList.add("is-entering");
  }

  /**
   * Subtle, zero-asset Web Audio API tactile sounds (respects Sound On/Off toggle).
   */
  function playSound(kind) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      function tone(freq, startOffset, duration, gainPeak) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      }

      if (kind === "tap") {
        tone(560, 0, 0.055, 0.035);
      } else if (kind === "step") {
        tone(440, 0, 0.06, 0.035);
        tone(587, 0.04, 0.07, 0.03);
      } else if (kind === "build") {
        tone(523.25, 0, 0.14, 0.04);
        tone(659.25, 0.07, 0.15, 0.04);
        tone(783.99, 0.14, 0.22, 0.045);
      } else if (kind === "copy") {
        tone(783.99, 0, 0.09, 0.038);
        tone(1046.5, 0.06, 0.14, 0.04);
      }
    } catch (e) {
      // Silently ignore audio errors in restricted environments
    }
  }

  /**
   * Minimal, celebratory spark burst from a target button (respects reduced motion).
   */
  function launchConfetti(originEl) {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2563eb";
      const colors = [accentColor, "#10b981", "#f59e0b", "#38bdf8", "#a855f7"];

      for (let i = 0; i < 22; i++) {
        const spark = document.createElement("span");
        spark.className = "confetti-spark";
        spark.style.left = cx + "px";
        spark.style.top = cy + "px";
        spark.style.backgroundColor = colors[i % colors.length];
        document.body.appendChild(spark);

        const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.4;
        const velocity = 45 + Math.random() * 85;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 35;
        const rot = (Math.random() - 0.5) * 360;

        if (typeof spark.animate === "function") {
          const anim = spark.animate(
            [
              { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
              { transform: "translate(calc(-50% + " + dx.toFixed(1) + "px), calc(-50% + " + (dy + 45).toFixed(1) + "px)) scale(0.4) rotate(" + rot.toFixed(0) + "deg)", opacity: 0 }
            ],
            { duration: 620 + Math.random() * 240, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
          );
          anim.onfinish = function () {
            spark.remove();
          };
        } else {
          spark.remove();
        }
      }
    } catch (e) {
      // Ignore animation errors on unsupported browsers
    }
  }

  // =========================================================================
  // 6. EVENT LISTENERS — Wire up buttons, typing, and keyboard shortcuts
  // =========================================================================

  // Share Prompt Builder button (v1.1)
  el.shareBtn.addEventListener("click", function () {
    const t = DATA.ui[state.lang];
    const shareUrl = window.location.protocol.startsWith("http") && window.location.hostname !== "localhost"
      ? window.location.href
      : "https://prompt-builder-vibe.web.app";

    function copyShareFallback() {
      copyToClipboard(shareUrl).then(function () {
        el.shareBtnText.textContent = t.shareCopied;
        playSound("copy");
        setTimeout(function () {
          el.shareBtnText.textContent = DATA.ui[state.lang].shareBtn;
        }, 2000);
      });
    }

    if (navigator.share) {
      navigator.share({
        title: t.appName,
        text: t.tagline,
        url: shareUrl
      }).catch(function (err) {
        if (!err || err.name !== "AbortError") {
          copyShareFallback();
        }
      });
      return;
    }

    copyShareFallback();
  });

  // Hide Split Panel button
  el.splitCloseBtn.addEventListener("click", function () {
    el.splitPanel.hidden = true;
  });

  // History drawer controls (#2)
  el.historyToggle.addEventListener("click", function () {
    el.historyOverlay.hidden = false;
    renderHistoryDrawer();
  });

  el.historyCloseBtn.addEventListener("click", function () {
    el.historyOverlay.hidden = true;
  });

  el.historyOverlay.addEventListener("click", function (event) {
    if (event.target === el.historyOverlay) {
      el.historyOverlay.hidden = true;
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !el.historyOverlay.hidden) {
      el.historyOverlay.hidden = true;
    }
  });

  el.historyTabAll.addEventListener("click", function () {
    state.historyTab = "all";
    renderHistoryDrawer();
  });

  el.historyTabFav.addEventListener("click", function () {
    state.historyTab = "fav";
    renderHistoryDrawer();
  });

  el.historyClearBtn.addEventListener("click", function () {
    state.history = [];
    saveHistory();
    renderHistoryDrawer();
  });

  // Live Preview mobile toggle & mini copy button (#1)
  el.previewMobileToggle.addEventListener("click", function () {
    state.previewOpenMobile = !state.previewOpenMobile;
    updateLivePreview();
  });

  el.previewCopyBtn.addEventListener("click", function () {
    if (!state.idea.trim()) return;
    copyToClipboard(buildPrompt()).then(function () {
      el.previewCopyBtn.textContent = DATA.ui[state.lang].historyCopiedBtn;
      setTimeout(function () {
        el.previewCopyBtn.textContent = DATA.ui[state.lang].historyCopyBtn;
      }, 1500);
    });
  });

  // Sound effects toggle
  el.soundToggle.addEventListener("click", function () {
    state.soundOn = !state.soundOn;
    safeSetStorage("promptBuilderSound", state.soundOn ? "on" : "off");
    if (state.soundOn) playSound("tap");
    render();
  });

  // Theme toggle: cycles Auto (6 AM–7 PM Light / 7 PM–6 AM Dark) -> Dark -> Light -> Auto
  el.themeToggle.addEventListener("click", function () {
    const order = ["auto", "dark", "light"];
    const nextIdx = (order.indexOf(state.theme) + 1) % order.length;
    state.theme = order[nextIdx];
    safeSetStorage("promptBuilderTheme", state.theme);
    playSound("tap");
    render();
  });

  // Live clock check every minute so Auto mode switches right at 6 AM and 7 PM
  setInterval(function () {
    if (state.theme === "auto") {
      const currentAttr = el.html.getAttribute("data-theme");
      const targetTheme = getEffectiveTheme();
      if (currentAttr !== targetTheme) {
        render();
      }
    }
  }, 60000);

  // Game file uploader (click, keyboard, and drag & drop)
  el.uploadDropzone.addEventListener("click", function () {
    el.gameFileInput.click();
  });

  el.uploadDropzone.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      el.gameFileInput.click();
    }
  });

  el.uploadDropzone.addEventListener("dragover", function (event) {
    event.preventDefault();
    el.uploadDropzone.classList.add("is-dragover");
  });

  el.uploadDropzone.addEventListener("dragleave", function () {
    el.uploadDropzone.classList.remove("is-dragover");
  });

  el.uploadDropzone.addEventListener("drop", function (event) {
    event.preventDefault();
    el.uploadDropzone.classList.remove("is-dragover");
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) handleGameFile(file);
  });

  el.gameFileInput.addEventListener("change", function () {
    const file = el.gameFileInput.files && el.gameFileInput.files[0];
    if (file) handleGameFile(file);
  });

  el.removeFileBtn.addEventListener("click", function () {
    state.gameFile = null;
    el.gameFileInput.value = "";
    renderStartView();
    updateLivePreview();
  });

  el.includeCodeCheckbox.addEventListener("change", function () {
    state.includeFileCode = el.includeCodeCheckbox.checked;
    updateLivePreview();
  });

  function handleGameFile(file) {
    const textExt = /\.(js|ts|jsx|tsx|py|cs|gd|lua|html|css|json|txt|md|xml|yaml|yml|cfg|ini|tscn|tres|shader|glsl|hlsl)$/i;
    const isText = (file.type && file.type.startsWith("text/")) || textExt.test(file.name);
    const maxInlineBytes = 50 * 1024; // 50 KB max to keep prompts clean

    state.gameFile = {
      name: file.name,
      size: file.size,
      isText: isText && file.size <= maxInlineBytes,
      textContent: ""
    };

    // Auto-pick matching engine preset when user uploads a recognizable game script
    if (state.preset === "auto") {
      const ext = (file.name.split(".").pop() || "").toLowerCase();
      if (ext === "cs") state.preset = "unity";
      else if (ext === "gd" || ext === "tscn") state.preset = "godot";
      else if (ext === "lua") state.preset = "roblox";
    }

    if (state.gameFile.isText) {
      const reader = new FileReader();
      reader.onload = function () {
        if (state.gameFile && state.gameFile.name === file.name) {
          state.gameFile.textContent = String(reader.result || "").trim();
          renderStartView();
          updateLivePreview();
        }
      };
      reader.readAsText(file);
    }

    renderStartView();
    updateLivePreview();
  }

  // Language toggle (EN <-> AR)
  el.langToggle.addEventListener("click", function () {
    const prevLang = state.lang;
    const nextLang = prevLang === "en" ? "ar" : "en";

    // If the user loaded one of the built-in examples, switch it to the matching example in the new language
    const prevExampleIndex = DATA.examples[prevLang].findIndex(function (ex) {
      return ex.idea === state.idea;
    });
    if (prevExampleIndex !== -1 && DATA.examples[nextLang][prevExampleIndex]) {
      state.idea = DATA.examples[nextLang][prevExampleIndex].idea;
    }

    state.lang = nextLang;
    state.promptLang = nextLang;
    safeSetStorage("promptBuilderLang", state.lang);
    render();
  });

  // Typing in rough idea box — auto-detects task type & updates Live Preview
  el.ideaInput.addEventListener("input", function () {
    state.idea = el.ideaInput.value;
    state.loadedHistoryPrompt = null;
    state.taskType = detectTaskType(state.idea);
    hideStartError();
    updateDetectedBadge();
    const analysis = analyzeText(state.idea, { isRoughIdea: true });
    renderWarnings(el.ideaWarnings, analysis, { allowSplit: true });
    updateLivePreview();
    renderStepper();
    updateVibeStatus();
  });

  // Start Questions button
  el.startBtn.addEventListener("click", function () {
    const t = DATA.ui[state.lang];
    if (!state.idea.trim()) {
      showStartError(t.validationNeedIdea);
      el.ideaInput.focus();
      return;
    }

    state.loadedHistoryPrompt = null;
    state.taskType = detectTaskType(state.idea) || "feature";
    hideStartError();
    state.step = "question";
    state.questionIndex = 0;
    playSound("step");
    render();
    animateActiveView();
  });

  // Typing in current question's custom answer box
  el.answerInput.addEventListener("input", function () {
    const questions = getActiveQuestions();
    const q = questions[state.questionIndex];
    if (!q) return;

    const rec = getAnswerRecord(q.id);
    rec.customText = el.answerInput.value;
    rec.customOpen = true;
    const allowList = q.id === "repro" || q.id === "steps";
    const analysis = analyzeText(el.answerInput.value, { allowList: allowList });
    renderWarnings(el.answerWarnings, analysis);
    updateLivePreview();
  });

  // Keyboard shortcut: Ctrl+Enter or Cmd+Enter to go to next question
  el.answerInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      goNextQuestion();
    }
  });

  // Back button
  el.backBtn.addEventListener("click", function () {
    if (state.questionIndex > 0) {
      state.questionIndex -= 1;
    } else {
      state.step = "start";
    }
    playSound("step");
    render();
    animateActiveView();
  });

  // Skip button (for optional questions)
  el.skipBtn.addEventListener("click", function () {
    const questions = getActiveQuestions();
    const q = questions[state.questionIndex];
    if (q) {
      state.answers[q.id] = { selected: [], customOpen: false, customText: "" };
    }
    goNextQuestion();
  });

  // Next / Build Prompt button
  el.nextBtn.addEventListener("click", goNextQuestion);

  function goNextQuestion() {
    const questions = getActiveQuestions();
    if (state.questionIndex < questions.length - 1) {
      state.questionIndex += 1;
      playSound("step");
      render();
      animateActiveView();
    } else {
      state.loadedHistoryPrompt = null;
      state.step = "result";
      addCurrentPromptToHistory();
      playSound("build");
      render();
      animateActiveView();
      launchConfetti(el.copyBtn);
    }
  }

  // Prompt format toggle (Short default <-> Detailed)
  el.promptLengthBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.loadedHistoryPrompt = null;
      state.promptLength = btn.getAttribute("data-prompt-length");
      playSound("tap");
      renderResultView();
    });
  });

  // Prompt output language toggle on Result screen
  el.promptLangBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.loadedHistoryPrompt = null;
      state.promptLang = btn.getAttribute("data-prompt-lang");
      renderResultView();
    });
  });

  // Download .md button (v1.1)
  el.downloadBtn.addEventListener("click", function () {
    const text = buildPrompt();
    const taskType = state.taskType || detectTaskType(state.idea) || "prompt";
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "prompt-builder-" + taskType + ".md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    playSound("copy");
  });

  // Copy Prompt button
  el.copyBtn.addEventListener("click", function () {
    const text = buildPrompt();
    const t = DATA.ui[state.lang];
    copyToClipboard(text).then(function () {
      el.copyBtnText.textContent = t.copiedBtn;
      el.copyBtn.classList.add("btn--copied");
      updateVibeStatus(t.vibe.copied);
      playSound("copy");
      launchConfetti(el.copyBtn);

      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(function () {
        el.copyBtnText.textContent = DATA.ui[state.lang].copyBtn;
        el.copyBtn.classList.remove("btn--copied");
        updateVibeStatus();
      }, 2500);
    });
  });

  // Edit Answers button (jumps back to the last question)
  el.editAnswersBtn.addEventListener("click", function () {
    const questions = getActiveQuestions();
    state.loadedHistoryPrompt = null;
    state.step = "question";
    state.questionIndex = Math.max(0, questions.length - 1);
    render();
  });

  // Start Over button (clears idea, uploaded file, and answers)
  el.startOverBtn.addEventListener("click", function () {
    state.step = "start";
    state.idea = "";
    state.preset = "auto";
    state.gameFile = null;
    state.taskType = "";
    state.questionIndex = 0;
    state.answers = {};
    state.loadedHistoryPrompt = null;
    el.ideaInput.value = "";
    el.gameFileInput.value = "";
    hideStartError();
    render();
    el.ideaInput.focus();
  });

  // =========================================================================
  // 7. SMALL HELPER FUNCTIONS
  // =========================================================================
  function showStartError(msg) {
    el.startError.textContent = msg;
    el.startError.hidden = false;
  }

  function hideStartError() {
    el.startError.textContent = "";
    el.startError.hidden = true;
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        // Ignore if browser blocks execCommand
      }
      document.body.removeChild(temp);
      resolve();
    });
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }

  // Initial render when page loads
  render();
})();
