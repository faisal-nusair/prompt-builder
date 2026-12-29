/**
 * data.js
 * -------
 * All text, questions, examples, and warning rules live in this file.
 * Separating "data" from "logic" (app.js) makes it easy to edit wording,
 * add new questions, or add more vague words without touching the app code.
 */

window.PROMPT_BUILDER_DATA = {
  // UI text in English (en) and Arabic (ar)
  ui: {
    en: {
      appName: "Prompt Builder",
      tagline: "Turn a rough idea into a clear prompt for vibecoding — no AI, no API.",
      langToggle: "Arabic",
      langToggleAria: "Switch language to Arabic",
      themeAuto: "Auto",
      themeDark: "Dark",
      themeLight: "Light",
      themeToggleAutoAria: "Theme: Auto (Light 6 AM–7 PM, Dark 7 PM–6 AM). Click to switch to Dark.",
      themeToggleToDarkAria: "Theme: Light. Click to switch to Auto.",
      themeToggleToLightAria: "Theme: Dark. Click to switch to Light.",
      soundOnLabel: "Sound on",
      soundOffLabel: "Sound muted",
      accentLabel: "Accent",
      motionLabel: "Glow",
      motionSpeeds: {
        off: "Off",
        slow: "Slow",
        normal: "Normal",
        fast: "Fast"
      },
      orbSizeLabel: "Orbs",
      orbSizes: {
        tiny: "Tiny",
        small: "Small",
        medium: "Medium",
        large: "Large"
      },
      shareBtn: "Share",
      shareCopied: "Link copied!",
      downloadBtn: "Download .md",
      splitBtn: "Split into separate prompts",
      splitPanelTitle: "Split into focused prompts",
      splitPanelHint: "Run these one at a time for cleaner, bug-free results.",
      splitUseBtn: "Use This One",
      splitCloseBtn: "Hide",
      stepperStart: "Idea",
      stepperReady: "Prompt",
      vibe: {
        empty: "Drop a rough idea — messy notes are welcome.",
        cleanIdea: "Nice — focused on one clear task.",
        presetPicked: "{preset} mode locked in.",
        fileAttached: "File context attached — your prompt just got sharper.",
        questioning: "Shaping your spec — tap what fits, or write your own.",
        resultPro: "Pro spec unlocked — ready to paste and ship!",
        resultGood: "Clean prompt ready — attach a file or preset to hit 100.",
        copied: "Copied to clipboard — go build something great!"
      },
      historyBtn: "History",
      historyTitle: "Saved Prompts",
      historyTabAll: "All",
      historyTabFav: "Favorites",
      historyEmpty: "No saved prompts yet. Build a prompt and it will appear here automatically.",
      historyEmptyFav: "No favorite prompts yet. Tap the star on any saved prompt to pin it here.",
      historyLoadBtn: "Open",
      historyCopyBtn: "Copy",
      historyCopiedBtn: "Copied!",
      historyDeleteBtn: "Delete",
      historyClearBtn: "Clear All",
      presetLabel: "2. Target tool / game engine",
      presetHint: "Pick your engine or platform so the prompt uses its exact technical terms.",
      uploadLabel: "3. Upload an app file (optional)",
      livePreviewTitle: "Live Prompt Preview",
      livePreviewToggleShow: "Show Live Preview",
      livePreviewToggleHide: "Hide Live Preview",
      livePreviewEmpty: "Start typing your idea to watch your technical prompt build itself live...",
      scoreLabel: "Prompt Strength",
      scorePillars: {
        goal: "Goal",
        scope: "Scope",
        specs: "Specs",
        stack: "Context",
        tests: "Tests"
      },
      scoreTiers: {
        weak: "Needs Details",
        good: "Solid Prompt",
        strong: "Strong Spec",
        pro: "Pro Engineering Spec"
      },
      scoreTips: {
        idea: "Make your goal more specific — include an action verb and the exact thing to change.",
        scope: "Focus on one task at a time to avoid messy, half-finished edits.",
        answers: "Answer the remaining wizard questions to lock down exact requirements.",
        preset: "Pick a Target Engine/Tool preset (like Unity, Godot, Roblox, or Web) for tailored code.",
        file: "Attach an app file if you want the prompt to reference your exact code.",
        tests: "Select or write at least one verification check on the final question."
      },
      stepLabelStart: "Step 1: Rough Idea",
      stepLabelQuestion: "Question {current} of {total}",
      stepLabelResult: "Your Prompt is Ready",

      // Step 0: Start screen
      ideaLabel: "1. Describe what you want to do",
      ideaHint: "Write in your own words — casual words like 'good', 'better', or 'nice' are totally fine. We'll auto-detect the task type and turn it into a technical prompt.",
      ideaPlaceholder: "Example: Make the player jump feel better and fix the score not updating when collecting coins...",
      tryExampleLabel: "Try an example:",
      detectedLabel: "Auto-detected:",
      uploadHint: "Attach a script, page, config, or asset from your app. It stays 100% on your device.",
      uploadDropText: "Click to choose a file or drag and drop it here",
      uploadSubtext: "Supports code (.js, .html, .css, .py, .cs, .gd, .lua, .json) or any app file",
      uploadRemoveBtn: "Remove",
      uploadIncludeCodeLabel: "Include file code inside the prompt",
      startBtn: "Start Questions",
      validationNeedIdea: "Please describe what you want to do first.",

      // Task types (auto-detected intents)
      types: {
        scratch: {
          title: "New Project (From Scratch)",
          desc: "Build a brand new app, website, or game from zero."
        },
        animation: {
          title: "Animation & Motion",
          desc: "Add smooth movement, transitions, or animated effects."
        },
        gameMechanic: {
          title: "Game Mechanic",
          desc: "Add or tune a specific gameplay or movement mechanic."
        },
        feature: {
          title: "New Feature",
          desc: "Add a specific feature to an existing project."
        },
        bug: {
          title: "Bug Fix",
          desc: "Something is broken or acting unexpectedly."
        },
        design: {
          title: "Design Change",
          desc: "Change colors, layout, spacing, or visual style."
        }
      },

      // Wizard buttons
      backBtn: "Back",
      nextBtn: "Next",
      skipBtn: "Skip",
      buildBtn: "Build My Prompt",
      optionalBadge: "Optional",
      multiSelectHint: "Pick one or more choices, or choose Custom to type your own.",
      customChoiceLabel: "Custom — Type my own",
      customInputLabel: "Your custom answer",
      keyboardHint: "Tip: Press Ctrl/⌘ + Enter to continue",

      // Result screen
      resultHeading: "Ready-to-paste prompt",
      resultSubheading: "Copy this and paste it into your coding assistant.",
      promptLangLabel: "Prompt language:",
      promptLangEn: "EN",
      promptLangAr: "AR",
      promptLengthLabel: "Format:",
      promptLengthShort: "Short",
      promptLengthDetailed: "Detailed",
      copyBtn: "Copy Prompt",
      copiedBtn: "Copied!",
      editAnswersBtn: "Edit Answers",
      startOverBtn: "Start Over",
      qualityGoodTitle: "Focused technical prompt ready!",
      qualityGoodBody: "Your rough notes have been translated into structured engineering instructions.",
      qualityWarnTitle: "Heads up: multiple tasks detected",
      qualityWarnBody: "Splitting separate tasks into smaller prompts usually produces cleaner, more reliable code.",

      // Warnings
      vagueTitle: "Vague words detected",
      vagueBody: "Words like {words} mean different things to different people. Replace them with specifics (exact colors, sizes, or actions).",
      scopeTitle: "Too many things at once",
      scopeBody: "It looks like you're asking for multiple changes together ({reason}). Split this into smaller prompts — one task at a time gives much cleaner results.",
      scopeReasons: {
        connectors: "multiple joining words like 'and', 'also', or 'plus'",
        list: "a multi-item list",
        multiVerbs: "several different actions in one idea",
        tooLong: "a very long description with several sentences"
      },

      // Footer
      footerNote: "100% local in your browser · Zero AI · Zero API",

      // Generated technical prompt section headings & templates
      prompt: {
        titles: {
          scratch: "Engineering Task Specification — New Project From Scratch",
          animation: "Engineering Task Specification — Animation & Motion System",
          gameMechanic: "Engineering Task Specification — Gameplay Mechanic Implementation",
          feature: "Engineering Task Specification — Feature Implementation",
          bug: "Engineering Task Specification — Bug Investigation & Fix",
          design: "Engineering Task Specification — UI/UX & Visual Refinement"
        },
        roleGame: "Act as a senior game developer and software engineer. Deliver a clean, maintainable implementation for the following {taskType}.",
        roleWeb: "Act as a senior frontend and software engineer. Deliver a clean, maintainable implementation for the following {taskType}.",
        objective: "Technical Objective",
        objectiveLead: {
          scratch: "Architect and build the complete initial version (v1) from scratch: {summary}",
          animation: "Engineer a smooth, 60fps animation and motion system: {summary}",
          gameMechanic: "Architect and implement the requested gameplay mechanic with responsive game feel: {summary}",
          feature: "Architect and implement the requested functionality: {summary}",
          bug: "Diagnose the root cause and ship a targeted fix for the reported defect: {summary}",
          design: "Execute a focused UI/UX and visual polish pass: {summary}"
        },
        attachedFile: "Attached App File",
        attachedFileName: "Source File",
        attachedFileSize: "File Size",
        attachedFileStack: "Detected Stack",
        attachedFileContent: "Reference Source Code",
        platformSection: "Target Engine & Platform Conventions",
        executionSection: "Execution Plan (Follow in Order)",
        executionSteps: [
          "Inspect the existing project structure (and attached file, if provided) to locate the exact files and touchpoints.",
          "Outline the minimal, modular structure (state variables, functions/classes, and tunable parameters) before modifying code.",
          "Implement the complete solution cleanly without breaking or refactoring unrelated systems.",
          "Verify every requirement and edge case listed below, then summarize what changed and how to test it."
        ],
        architectureSection: "Architecture & Edge Cases to Handle",
        architectureByContext: {
          scratch: [
            "Start with a clean, modular file structure separating data/config, presentation/UI, and core application logic.",
            "Implement complete, working v1 flows end-to-end with clean initial state, empty states, and local persistence where helpful.",
            "Build mobile-first responsive layouts (360px+) with accessible controls and zero external dependencies unless requested."
          ],
          animation: [
            "Drive all motion with GPU-composited transform (translate3d, scale, rotate) and opacity — never animate top/left/width/height.",
            "Keep scroll-linked animations throttled via requestAnimationFrame with passive scroll listeners for locked 60fps performance.",
            "Expose duration, easing, and scale as clean CSS custom properties and honor prefers-reduced-motion."
          ],
          gameMovement: [
            "Model the mechanic with explicit movement states (clean entry, active, and exit conditions) so states never conflict or lock the player.",
            "Expose key tuning parameters at the top of the script/Inspector (speed, force/impulse, duration, cooldown) for quick playtesting.",
            "Use frame-rate independent delta-time physics and clean collision/ground checks so movement feels consistent at any FPS."
          ],
          gameGeneral: [
            "Separate gameplay state, input handling, and visual/audio feedback so mechanics stay modular and easy to extend.",
            "Expose tunable gameplay parameters cleanly and guard all object/component references against null errors.",
            "Ensure frame-rate independent updates (delta-time) and clean state resets on level restart or respawn."
          ],
          bug: [
            "Trace and state the exact root cause before editing so the fix addresses the source rather than masking symptoms.",
            "Keep the patch minimal and surgical — avoid unrelated refactors that could introduce regressions.",
            "Add defensive guards (null checks, bounds checks, event-listener checks) so this failure mode cannot silently recur."
          ],
          design: [
            "Use semantic CSS variables/design tokens for colors, spacing, and typography so Light and Dark modes stay consistent.",
            "Maintain WCAG AA text contrast, 44px+ touch targets, 16px+ mobile inputs (preventing iOS zoom), and zero horizontal overflow down to 360px.",
            "Preserve all existing interactive behavior, IDs, and event handlers while upgrading the visual layer."
          ],
          webFeature: [
            "Keep state management, DOM/UI rendering, and event listeners cleanly separated and easy to read.",
            "Handle edge cases explicitly: empty states, invalid inputs, duplicate clicks, and persistence across reloads where relevant.",
            "Ensure full keyboard accessibility (:focus-visible, ARIA attributes) and responsive layout on both phones and desktop."
          ]
        },
        deliverableSection: "Expected Deliverable",
        deliverableRules: [
          "Provide complete, production-ready code — no placeholders, skipped sections, or '// ... rest of code' shortcuts.",
          "List any tunable constants or configuration options clearly at the top so they are easy to adjust.",
          "End with 2–3 concrete test steps I can run right away to verify everything works."
        ],
        realismNoFile: [
          "**Environment & Lighting:** Upgrade the environment with layered surface/terrain detail, soft directional shadows, subtle atmospheric fog, and natural lighting contrast.",
          "**Grass & Foliage:** Add lightweight, wind-animated grass and foliage with natural height/density variation and smooth sway.",
          "**Animations & Motion:** Replace stiff or snapped movement with smooth acceleration/deceleration curves, blended animation transitions (idle/walk/run/jump), and subtle weight/landing feedback."
        ],
        realismByFileArea: {
          animations: "**Weakest Realism Area (Animations & Motion):** Based on the attached file, upgrade stiff or snapped movement/animation logic with smooth acceleration/deceleration curves, animation state blending, natural weight/inertia, and grounded landing feedback.",
          lighting: "**Weakest Realism Area (Lighting & Materials):** Based on the attached file, replace flat colors/basic shading with PBR materials (roughness/metallic), soft directional shadows, ambient occlusion, and natural lighting depth.",
          environment: "**Weakest Realism Area (Environment & Grass):** Based on the attached file, enrich the ground/world with layered surface textures, wind-swaying instanced grass/foliage, subtle terrain variation, and atmospheric distance fog.",
          physics: "**Weakest Realism Area (Physics & Impact Feel):** Based on the attached file, add realistic momentum, surface friction/drag, grounded collision response, and subtle dust/impact feedback.",
          generic: "**Weakest Realism Area (Inspect Attached File):** Inspect the attached file first, identify the least realistic element (such as stiff animations, flat lighting/materials, or sparse environment/grass), and focus the realism upgrade there."
        },
        taskTypeLabels: {
          scratch: "new project from scratch",
          animation: "animation & motion implementation",
          gameMechanic: "gameplay mechanic",
          feature: "new feature",
          bug: "bug fix",
          design: "design & UI update"
        },
        details: "Requirements",
        doNotChange: "Do Not Change",
        howToTest: "How to Test",
        defaultDoNotChange: {
          scratch: "Keep v1 focused strictly on the listed requirements without adding unrequested features.",
          animation: "Do not alter existing layout structure, click handlers, or text readability.",
          gameMechanic: "Do not modify unrelated game scripts, UI, or other player systems.",
          feature: "Do not modify or refactor unrelated features, layout, or existing code.",
          bug: "Keep the fix minimal — do not rewrite unrelated logic or styling.",
          design: "Do not change existing button functionality, logic, or text content."
        },
        defaultTests: {
          scratch: "Open the project on desktop and mobile, run through the main flow, and verify zero console errors.",
          animation: "Verify smooth 60fps motion without blocking clicks or causing horizontal overflow.",
          gameMechanic: "Playtest the mechanic in-game to confirm smooth triggering, clean state reset, and zero runtime errors.",
          feature: "Test the new feature on desktop and mobile and confirm zero console errors.",
          bug: "Repeat the steps that caused the bug and confirm it now works cleanly with zero errors.",
          design: "Check the updated area on both phone (390px) and desktop viewports with zero overflow."
        },
        constraints: "Engineering Standards & Constraints",
        rulesByType: {
          scratch: [
            "Keep the architecture clean, modular, and beginner-readable with clear file/section separation.",
            "Implement every requested v1 feature completely without placeholder stubs or unfinished buttons.",
            "Ensure responsive layout on both phones (360px+) and desktop with zero console errors.",
            "Provide a concise summary of how each file works and how to run/test it."
          ],
          animation: [
            "Animate only GPU-composited properties (transform and opacity) to guarantee smooth 60fps performance.",
            "Keep animations non-blocking (pointer-events: none on decorative layers) so text stays readable and clicks never get intercepted.",
            "Honor @media (prefers-reduced-motion: reduce) and avoid layout thrashing on scroll or resize.",
            "Expose key timing/speed/scale values as CSS variables or top-level constants for easy tweaking."
          ],
          gameMechanic: [
            "Scope changes strictly to this single gameplay mechanic without refactoring unrelated game systems.",
            "Use frame-rate independent movement/physics (delta-time) with explicit state transitions and clean collision checks.",
            "Guard against edge cases (wall/floor clipping, stuck states, rapid input spamming) with zero runtime errors.",
            "Provide a concise technical summary of modified scripts, tunable parameters, and how to test in-game."
          ],
          feature: [
            "Scope changes strictly to this single feature without refactoring unrelated modules.",
            "Structure code cleanly with explicit state handling, input validation, and edge-case guards.",
            "Verify responsive behavior across both mobile and desktop viewports with zero console or runtime errors.",
            "Provide a concise technical summary of modified files and verification steps."
          ],
          gameFeature: [
            "Scope changes strictly to this single gameplay mechanic without refactoring unrelated game systems.",
            "Use frame-rate independent movement/physics (delta-time) with explicit state transitions and clean collision checks.",
            "Guard against edge cases (wall/floor clipping, stuck states, rapid input spamming) with zero runtime errors.",
            "Provide a concise technical summary of modified scripts, tunable parameters, and how to test in-game."
          ],
          bug: [
            "Identify and explain the exact root cause before applying the patch.",
            "Apply the minimal, targeted fix required without introducing regressions in adjacent logic.",
            "Add defensive checks or guards so this failure mode cannot silently recur.",
            "Confirm the fix against the reproduction steps on both mobile and desktop environments."
          ],
          design: [
            "Preserve all existing business logic, event handlers, and interactive functionality unless explicitly specified.",
            "Maintain consistent design tokens (spacing scale, typography hierarchy, and WCAG-compliant color contrast).",
            "Ensure fluid responsive layout behavior from narrow mobile viewports (360px) to wide desktop screens.",
            "Summarize the exact CSS/layout changes made."
          ]
        }
      }
    },

    ar: {
      appName: "باني الأوامر",
      tagline: "حوّل فكرتك البسيطة إلى أمر واضح للبرمجة — بدون ذكاء اصطناعي أو API.",
      langToggle: "English",
      langToggleAria: "التبديل إلى اللغة الإنجليزية",
      themeAuto: "تلقائي",
      themeDark: "داكن",
      themeLight: "فاتح",
      themeToggleAutoAria: "المظهر: تلقائي (فاتح 6 ص–7 م، داكن 7 م–6 ص). اضغط للتبديل إلى الداكن.",
      themeToggleToDarkAria: "المظهر: فاتح. اضغط للتبديل إلى التلقائي.",
      themeToggleToLightAria: "المظهر: داكن. اضغط للتبديل إلى الفاتح.",
      soundOnLabel: "الصوت مفعّل",
      soundOffLabel: "الصوت صامت",
      accentLabel: "اللون",
      motionLabel: "الحركة",
      motionSpeeds: {
        off: "إيقاف",
        slow: "بطيء",
        normal: "عادي",
        fast: "سريع"
      },
      orbSizeLabel: "الحجم",
      orbSizes: {
        tiny: "صغير جداً",
        small: "صغير",
        medium: "متوسط",
        large: "كبير"
      },
      shareBtn: "مشاركة",
      shareCopied: "تم نسخ الرابط!",
      downloadBtn: "تحميل .md",
      splitBtn: "قسّمها إلى أوامر منفصلة",
      splitPanelTitle: "تم التقسيم إلى أوامر مركّزة",
      splitPanelHint: "نفّذ كل أمر على حدة للحصول على كود أنظف بدون أخطاء.",
      splitUseBtn: "استخدم هذا الأمر",
      splitCloseBtn: "إخفاء",
      stepperStart: "الفكرة",
      stepperReady: "الأمر",
      vibe: {
        empty: "اكتب فكرتك بأي أسلوب — الملاحظات العفوية مرحّب بها.",
        cleanIdea: "جميل — تركيز ممتاز على مهمة واحدة واضحة.",
        presetPicked: "تم تفعيل وضع {preset}.",
        fileAttached: "تم إرفاق الملف — أمرك أصبح أدق بكثير.",
        questioning: "نُشكّل المواصفات — اختر ما يناسبك أو اكتب اختيارك.",
        resultPro: "مواصفات احترافية جاهزة — انسخ وانطلق!",
        resultGood: "الأمر جاهز — أضف ملفاً أو محركاً للوصول إلى 100.",
        copied: "تم النسخ إلى الحافظة — انطلق وابنِ شيئاً رائعاً!"
      },
      historyBtn: "السجل",
      historyTitle: "الأوامر المحفوظة",
      historyTabAll: "الكل",
      historyTabFav: "المفضلة",
      historyEmpty: "لا توجد أوامر محفوظة بعد. أنشئ أمراً وسيُحفظ هنا تلقائياً.",
      historyEmptyFav: "لا توجد أوامر مفضلة بعد. اضغط على النجمة لحفظ أي أمر هنا.",
      historyLoadBtn: "فتح",
      historyCopyBtn: "نسخ",
      historyCopiedBtn: "تم النسخ!",
      historyDeleteBtn: "حذف",
      historyClearBtn: "مسح الكل",
      presetLabel: "2. الأداة أو محرك الألعاب المستهدف",
      presetHint: "اختر المحرك أو المنصة ليستخدم الأمر المصطلحات التقنية الدقيقة لها.",
      uploadLabel: "3. ارفع ملفاً من تطبيقك (اختياري)",
      livePreviewTitle: "المعاينة المباشرة للأمر",
      livePreviewToggleShow: "إظهار المعاينة المباشرة",
      livePreviewToggleHide: "إخفاء المعاينة المباشرة",
      livePreviewEmpty: "ابدأ بكتابة فكرتك لترى الأمر التقني يُبنى أمامك مباشرة...",
      scoreLabel: "قوة الأمر",
      scorePillars: {
        goal: "الهدف",
        scope: "التركيز",
        specs: "المواصفات",
        stack: "السياق",
        tests: "التحقق"
      },
      scoreTiers: {
        weak: "يحتاج تفاصيل أكثر",
        good: "أمر جيد",
        strong: "مواصفات قوية",
        pro: "مواصفات هندسية احترافية"
      },
      scoreTips: {
        idea: "اجعل هدفك أكثر تحديداً — اذكر فعلاً واضحاً والعنصر المحدد المطلوب تعديله.",
        scope: "ركّز على مهمة واحدة في كل أمر لتجنب تعديلات متداخلة أو ناقصة.",
        answers: "أجب على باقي الأسئلة لتثبيت المواصفات التقنية بدقة.",
        preset: "اختر محرك ألعاب أو منصة محددة (مثل Unity أو Godot أو Roblox أو ويب) لكود أدق.",
        file: "ارفع ملفاً من تطبيقك إذا أردت أن يعتمد الأمر على كودك الفعلي.",
        tests: "اختر أو اكتب معيار تحقق واحداً على الأقل في السؤال الأخير."
      },
      stepLabelStart: "الخطوة 1: الفكرة الأولية",
      stepLabelQuestion: "السؤال {current} من {total}",
      stepLabelResult: "الأمر جاهز للنسخ",

      // Step 0: Start screen
      ideaLabel: "1. صف ما تريد القيام به",
      ideaHint: "اكتب بأسلوبك العادي — كلمات مثل 'جيد' أو 'أحسن' أو 'حلو' مسموحة تماماً. سنكتشف نوع المهمة تلقائياً ونحوّل كلامك إلى أمر تقني احترافي.",
      ideaPlaceholder: "مثال: أريد جعل قفز اللاعب أحسن وإصلاح مشكلة عدم تحديث النقاط عند جمع العملات...",
      tryExampleLabel: "جرّب مثالاً:",
      detectedLabel: "تم التعرف تلقائياً:",
      uploadHint: "أرفق ملف كود أو صفحة أو إعدادات من تطبيقك. يبقى الملف محلياً 100% على جهازك.",
      uploadDropText: "اضغط لاختيار ملف أو اسحبه وأفلته هنا",
      uploadSubtext: "يدعم ملفات الكود (.js, .html, .css, .py, .cs, .gd, .lua, .json) أو أي ملف تطبيق",
      uploadRemoveBtn: "إزالة",
      uploadIncludeCodeLabel: "تضمين كود الملف داخل الأمر",
      startBtn: "ابدأ الأسئلة",
      validationNeedIdea: "من فضلك صف ما تريد القيام به أولاً.",

      // Task types (auto-detected intents)
      types: {
        scratch: {
          title: "مشروع جديد (من الصفر)",
          desc: "بناء تطبيق أو موقع أو لعبة جديدة بالكامل من البداية."
        },
        animation: {
          title: "حركة وأنيميشن",
          desc: "إضافة حركات سلسة أو انتقالات أو مؤثرات متحركة."
        },
        gameMechanic: {
          title: "آلية لعب / حركة",
          desc: "إضافة أو ضبط آلية لعب أو حركة محددة داخل اللعبة."
        },
        feature: {
          title: "ميزة جديدة",
          desc: "إضافة ميزة محددة إلى مشروع موجود."
        },
        bug: {
          title: "إصلاح خطأ",
          desc: "شيء لا يعمل أو يتصرف بشكل غير متوقع."
        },
        design: {
          title: "تغيير تصميم",
          desc: "تعديل الألوان أو الترتيب أو المسافات أو الشكل."
        }
      },

      // Wizard buttons
      backBtn: "رجوع",
      nextBtn: "التالي",
      skipBtn: "تخطي",
      buildBtn: "أنشئ الأمر",
      optionalBadge: "اختياري",
      multiSelectHint: "اختر خياراً واحداً أو أكثر، أو اختر 'مخصص' لكتابة إجابتك.",
      customChoiceLabel: "مخصص — اكتب إجابتي بنفسي",
      customInputLabel: "إجابتك المخصصة",
      keyboardHint: "تلميح: اضغط Ctrl/⌘ + Enter للمتابعة",

      // Result screen
      resultHeading: "الأمر جاهز للنسخ واللصق",
      resultSubheading: "انسخ هذا النص والصقه في أداة البرمجة التي تستخدمها.",
      promptLangLabel: "لغة الأمر:",
      promptLangEn: "EN",
      promptLangAr: "عربي",
      promptLengthLabel: "الطول:",
      promptLengthShort: "مختصر",
      promptLengthDetailed: "مفصّل",
      copyBtn: "نسخ الأمر",
      copiedBtn: "تم النسخ!",
      editAnswersBtn: "تعديل الإجابات",
      startOverBtn: "البدء من جديد",
      qualityGoodTitle: "الأمر التقني جاهز وواضح!",
      qualityGoodBody: "تم تحويل ملاحظاتك الأولية إلى مواصفات هندسية منظمة وجاهزة للتنفيذ.",
      qualityWarnTitle: "تنبيه: تم رصد عدة مهام معاً",
      qualityWarnBody: "تقسيم المهام المنفصلة إلى أوامر أصغر يعطي كوداً أنظف وأكثر موثوقية.",

      // Warnings
      vagueTitle: "كلمات غامضة",
      vagueBody: "كلمات مثل {words} قد تُفهم بطرق مختلفة. استبدلها بتفاصيل محددة (ألوان، مقاسات، أو خطوات واضحة).",
      scopeTitle: "أكثر من طلب في وقت واحد",
      scopeBody: "يبدو أنك تطلب عدة تعديلات معاً ({reason}). قسّمها إلى أوامر أصغر — مهمة واحدة في كل مرة تعطي نتائج أدق بكثير.",
      scopeReasons: {
        connectors: "وجود عدة روابط مثل 'وكمان' أو 'وأيضاً' أو تكرار العطف",
        list: "وجود قائمة بعدة عناصر",
        multiVerbs: "وجود عدة أفعال ومهام مختلفة في نفس الفكرة",
        tooLong: "نص طويل يحتوي على عدة جمل وطلبات"
      },

      // Footer
      footerNote: "يعمل محلياً 100% في متصفحك · بدون AI · بدون API",

      // Generated technical prompt section headings & templates
      prompt: {
        titles: {
          scratch: "مواصفات المهمة الهندسية — بناء مشروع جديد من الصفر",
          animation: "مواصفات المهمة الهندسية — نظام الحركة والأنيميشن",
          gameMechanic: "مواصفات المهمة الهندسية — تنفيذ آلية لعب",
          feature: "مواصفات المهمة الهندسية — تنفيذ ميزة جديدة",
          bug: "مواصفات المهمة الهندسية — تشخيص وإصلاح خطأ برمجي",
          design: "مواصفات المهمة الهندسية — تحسين واجهة وتجربة المستخدم"
        },
        roleGame: "تصرّف كمطور ألعاب ومهندس برمجيات خبير. قدّم تنفيذاً نظيفاً وقابلاً للصيانة للمهمة التالية ({taskType}).",
        roleWeb: "تصرّف كمهندس واجهات وبرمجيات خبير. قدّم تنفيذاً نظيفاً وقابلاً للصيانة للمهمة التالية ({taskType}).",
        objective: "الهدف التقني",
        objectiveLead: {
          scratch: "تصميم وبناء النسخة الأولى الكاملة (v1) من الصفر: {summary}",
          animation: "برمجة نظام حركة وأنيميشن سلس بسرعة 60 إطاراً بالثانية: {summary}",
          gameMechanic: "تصميم وتنفيذ آلية اللعب المطلوبة بإحساس تحكم دقيق وسلس: {summary}",
          feature: "تصميم وتنفيذ الوظيفة المطلوبة: {summary}",
          bug: "تشخيص السبب الجذري وتطبيق إصلاح دقيق للخلل المُبلّغ عنه: {summary}",
          design: "تنفيذ تحسين مركز على التصميم البصري وتجربة المستخدم: {summary}"
        },
        attachedFile: "ملف التطبيق المرفق",
        attachedFileName: "ملف المصدر",
        attachedFileSize: "حجم الملف",
        attachedFileStack: "التقنية المكتشفة",
        attachedFileContent: "كود المصدر المرجعي",
        platformSection: "اتفاقيات المحرك والمنصة المستهدفة",
        executionSection: "خطة التنفيذ (اتبعها بالترتيب)",
        executionSteps: [
          "افحص بنية المشروع الحالية (والملف المرفق إن وجد) لتحديد الملفات والنقاط الدقيقة للتعديل.",
          "خطّط لهيكلة نظيفة ومحدودة النطاق (متغيرات الحالة، الدوال/الكلاسات، والمعاملات القابلة للضبط) قبل كتابة الكود.",
          "نفّذ الحل بالكامل بوضوح دون كسر أو إعادة هيكلة أنظمة غير مرتبطة بالمهمة.",
          "تحقق من جميع المتطلبات والحالات الحدية المذكورة أدناه، ثم لخّص التعديلات وخطوات الاختبار."
        ],
        architectureSection: "الهيكلة والحالات الحدية المطلوب معالجتها",
        architectureByContext: {
          scratch: [
            "ابدأ بهيكلة ملفات نظيفة تفصل بين البيانات/الإعدادات والواجهة والمنطق البرمجي الأساسي.",
            "نفّذ جميع مسارات النسخة الأولى بالكامل مع معالجة الحالات الفارغة والحفظ المحلي عند الحاجة.",
            "صمّم بتجاوب يبدأ من الجوال (360px+) مع عناصر تحكم واضحة وبدون مكتبات خارجية غير ضرورية."
          ],
          animation: [
            "اعتمد في الحركة على الخصائص المسرّعة بالرسوميات فقط (transform وopacity) وتجنب تحريك top/left/width/height.",
            "اربط حركات التمرير بـ requestAnimationFrame ومستمع scroll سلبي (passive) لضمان 60 إطاراً بالثانية.",
            "اجعل السرعة والحجم والانسيابية في متغيرات CSS واضحة مع احترام prefers-reduced-motion."
          ],
          gameMovement: [
            "صمّم الحركة باستخدام حالات واضحة (دخول، نشاط، خروج) لمنع تعارض الحالات أو تعليق اللاعب.",
            "ضع معاملات الضبط الأساسية في أعلى السكربت أو Inspector (السرعة، القوة، المدة، التهدئة) لتسهيل التجربة.",
            "استخدم فيزياء delta-time مستقلة عن معدل الإطارات وفحوصات اصطدام نظيفة لضمان ثبات الإحساس على أي FPS."
          ],
          gameGeneral: [
            "افصل حالة اللعب عن معالجة الإدخال والمؤثرات البصرية والصوتية للحفاظ على سهولة التطوير.",
            "وفّر متغيرات قابلة للضبط بوضوح وأضف فحوصات أمان تمنع أخطاء المراجع الفارغة (null).",
            "تأكد من عمل التحديثات عبر delta-time وإعادة ضبط الحالة بشكل سليم عند إعادة التشغيل."
          ],
          bug: [
            "حدّد السبب الجذري للخلل واشرحه بوضوح قبل التعديل حتى يُعالج السبب وليس الأعراض فقط.",
            "اجعل التعديل دقيقاً ومحدود النطاق دون إعادة كتابة أجزاء غير مرتبطة قد تسبب أعطالاً جديدة.",
            "أضف فحوصات دفاعية (null checks وbounds checks) لمنع تكرار هذا الخطأ مستقبلاً."
          ],
          design: [
            "استخدم متغيرات CSS موحّدة للألوان والمسافات والخطوط للحفاظ على تناسق الوضع الفاتح والداكن.",
            "حافظ على تباين قراءة عالٍ، أزرار لا يقل ارتفاعها عن 44px، وحقول إدخال 16px+ على الجوال بدون أي تمرير أفقي حتى عرض 360px.",
            "حافظ على جميع الوظائف البرمجية الحالية والأحداث دون أي تغيير غير مقصود أثناء تحسين التصميم."
          ],
          webFeature: [
            "افصل إدارة الحالة (State) عن رسم الواجهة ومعالجات الأحداث ليكون الكود نظيفاً وسهل القراءة.",
            "عالج الحالات الحدية صراحةً: الحالات الفارغة، المدخلات غير الصالحة، الضغط المتكرر، وحفظ الحالة عند الحاجة.",
            "ادعم إمكانية الوصول بلوحة المفاتيح (:focus-visible وARIA) والتجاوب الكامل بين الجوال والكمبيوتر."
          ]
        },
        deliverableSection: "المخرجات المطلوبة",
        deliverableRules: [
          "قدّم كوداً كاملاً وجاهزاً للتشغيل — بدون اختصارات أو تعليقات مثل '// ... باقي الكود'.",
          "اذكر أي ثوابت أو إعدادات قابلة للتعديل بوضوح في أعلى الكود لتسهيل ضبطها.",
          "اختم بـ 2–3 خطوات اختبار عملية وسريعة لأتأكد فوراً أن كل شيء يعمل بنجاح."
        ],
        realismNoFile: [
          "**البيئة والإضاءة:** تطوير البيئة بتفاصيل أرضية متعددة الطبقات وظلال اتجاهية ناعمة وضباب جوي خفيف وتباين إضاءة طبيعي.",
          "**العشب والنباتات:** إضافة عشب ونباتات خفيفة الأداء تتحرك بنعومة مع الرياح وتفاوت طبيعي في الكثافة والارتفاع.",
          "**الأنيميشن والحركة:** استبدال الحركة الجامدة بمنحنيات تسارع وتباطؤ سلسة، ودمج انتقالات الأنيميشن (وقوف/مشي/ركض/قفز) مع إحساس طبيعي بالوزن والهبوط."
        ],
        realismByFileArea: {
          animations: "**أضعف نقطة في الواقعية (الأنيميشن والحركة):** بناءً على الملف المرفق، طوّر منطق الحركة والأنيميشن الجامد بإضافة منحنيات تسارع/تباطؤ سلسة ودمج الحالات وإحساس واقعي بالوزن والهبوط.",
          lighting: "**أضعف نقطة في الواقعية (الإضاءة والخامات):** بناءً على الملف المرفق، استبدل الألوان المسطحة بخامات PBR (خشونة/انعكاس) وظلال اتجاهية ناعمة وعمق إضاءة طبيعي.",
          environment: "**أضعف نقطة في الواقعية (البيئة والعشب):** بناءً على الملف المرفق، طوّر الأرضية والعالم بخامات متعددة الطبقات وعشب يتحرك مع الرياح وتباين طبيعي في التضاريس وضباب مسافة خفيف.",
          physics: "**أضعف نقطة في الواقعية (الفيزياء والتأثير):** بناءً على الملف المرفق، أضف زخماً واقعياً واحتكاكاً للأسطح واستجابة اصطدام دقيقة ومؤثرات غبار/ارتطام خفيفة.",
          generic: "**أضعف نقطة في الواقعية (فحص الملف المرفق):** افحص الملف المرفق أولاً، حدّد أقل جزء واقعية (مثل الأنيميشن الجامد أو الإضاءة المسطحة أو قلة تفاصيل البيئة والعشب)، وركّز التطوير الواقعي عليه."
        },
        taskTypeLabels: {
          scratch: "بناء مشروع جديد من الصفر",
          animation: "نظام حركة وأنيميشن",
          gameMechanic: "آلية لعب وحركة",
          feature: "ميزة جديدة",
          bug: "إصلاح خطأ برمجي",
          design: "تحديث تصميم وواجهة"
        },
        details: "المتطلبات",
        doNotChange: "ما لا يجب تغييره",
        howToTest: "كيف تختبر النتيجة",
        defaultDoNotChange: {
          scratch: "ركّز النسخة الأولى على المتطلبات المذكورة فقط دون إضافة ميزات غير مطلوبة.",
          animation: "لا تعدّل هيكل الصفحة أو وظائف الأزرار أو وضوح النصوص الحالية.",
          gameMechanic: "لا تعدّل سكربتات اللعبة أو الواجهة أو الأنظمة غير المرتبطة بهذه الآلية.",
          feature: "لا تعدّل أو تعيد كتابة الميزات أو التنسيق أو الكود غير المرتبط.",
          bug: "اجعل الإصلاح محدوداً ودقيقاً دون إعادة كتابة أجزاء غير مرتبطة.",
          design: "لا تغيّر وظائف الأزرار أو المنطق البرمجي أو النصوص الحالية."
        },
        defaultTests: {
          scratch: "افتح المشروع على الجوال والكمبيوتر وجرّب المسار الرئيسي وتأكد من عدم وجود أخطاء.",
          animation: "تحقق من سلاسة الحركة (60fps) دون إعاقة النقر أو إحداث تمرير أفقي.",
          gameMechanic: "جرّب الآلية داخل اللعبة وتأكد من التفعيل السلس وعودة الحالة بشكل صحيح بدون أخطاء.",
          feature: "جرّب الميزة الجديدة على الجوال والكمبيوتر وتأكد من عدم وجود أخطاء في الكونسول.",
          bug: "كرّر الخطوات التي كانت تسبب الخطأ وتأكد أنه تم إصلاحه بالكامل بدون أخطاء.",
          design: "افحص الجزء المعدّل على شاشة الجوال (390px) والكمبيوتر بدون أي تمرير أفقي."
        },
        constraints: "المعايير والقيود الهندسية",
        rulesByType: {
          scratch: [
            "حافظ على هيكلة نظيفة ومنظمة وسهلة القراءة مع فصل واضح بين الملفات والأقسام.",
            "نفّذ جميع ميزات النسخة الأولى بالكامل دون أزرار وهمية أو أجزاء ناقصة.",
            "تأكد من التجاوب الكامل على الجوال (360px+) والكمبيوتر بدون أي أخطاء في الكونسول.",
            "قدّم ملخصاً موجزاً لكيفية عمل كل ملف وطريقة التشغيل والاختبار."
          ],
          animation: [
            "حرّك الخصائص المسرّعة عبر GPU فقط (transform وopacity) لضمان سلاسة 60 إطاراً بالثانية.",
            "اجعل الطبقات الزخرفية غير معيقة للنقر (pointer-events: none) وحافظ على وضوح النصوص.",
            "احترم تفضيل @media (prefers-reduced-motion: reduce) وتجنّب إبطاء التمرير.",
            "ضع قيم السرعة والحجم في متغيرات CSS أو ثوابت واضحة لتسهيل تعديلها لاحقاً."
          ],
          gameMechanic: [
            "احصر التعديلات في هذه الآلية فقط دون إعادة هيكلة أنظمة اللعبة غير المرتبطة بها.",
            "استخدم فيزياء وحركة مستقلة عن معدل الإطارات (delta-time) مع انتقالات حالة واضحة وفحص دقيق للاصطدام.",
            "عالج الحالات الحدية (مثل اختراق الجدران أو تعليق الحالة أو تكرار الضغط السريع) بدون أي أخطاء تشغيل.",
            "قدّم ملخصاً تقنياً موجزاً للسكربتات المعدّلة والمتغيرات القابلة للضبط وطريقة الاختبار داخل اللعبة."
          ],
          feature: [
            "احصر التعديلات في هذه الميزة فقط دون إعادة هيكلة وحدات غير مرتبطة بها.",
            "نظّم الكود بوضوح مع إدارة صريحة للحالة (State) والتحقق من المدخلات والحالات الحدية.",
            "تحقق من التوافق الكامل على الجوال والكمبيوتر بدون أي أخطاء في وقت التشغيل.",
            "قدّم ملخصاً تقنياً موجزاً للملفات المعدّلة وخطوات الاختبار."
          ],
          gameFeature: [
            "احصر التعديلات في هذه الآلية فقط دون إعادة هيكلة أنظمة اللعبة غير المرتبطة بها.",
            "استخدم فيزياء وحركة مستقلة عن معدل الإطارات (delta-time) مع انتقالات حالة واضحة وفحص دقيق للاصطدام.",
            "عالج الحالات الحدية (مثل اختراق الجدران أو تعليق الحالة أو تكرار الضغط السريع) بدون أي أخطاء تشغيل.",
            "قدّم ملخصاً تقنياً موجزاً للسكربتات المعدّلة والمتغيرات القابلة للضبط وطريقة الاختبار داخل اللعبة."
          ],
          bug: [
            "حدّد السبب الجذري للخلل واشرحه بوضوح قبل تطبيق التعديل.",
            "طبّق أصغر إصلاح دقيق ممكن دون إحداث آثار جانبية في الوظائف المجاورة.",
            "أضف تحققات دفاعية (Guards) لمنع تكرار هذا العطل مستقبلاً.",
            "تأكد من نجاح الإصلاح عبر خطوات التكرار على الجوال والكمبيوتر."
          ],
          design: [
            "حافظ على جميع الوظائف البرمجية الحالية والأحداث دون كسر أي سلوك قائم.",
            "التزم بنظام مسافات وتدرج خطوط وتباين ألوان مريح للقراءة.",
            "تأكد من تجاوب التصميم بسلاسة من شاشات الهواتف الصغيرة (360px) حتى الشاشات الكبيرة.",
            "اذكر باختصار تعديلات التنسيق وملفات CSS التي تم إجراؤها."
          ]
        }
      }
    }
  },

  // Quick example ideas so beginners can test auto-detection & technical rewriting
  examples: {
    en: [
      {
        label: "Game jump feel (Feature)",
        idea: "Add a double jump for the player and make the jump feel better and smoother."
      },
      {
        label: "Broken login button (Bug)",
        idea: "The login button is broken and does nothing when I tap it on my phone."
      },
      {
        label: "Nicer menu look (Design)",
        idea: "Make the main menu look nice with cleaner colors, better spacing, and bigger buttons."
      }
    ],
    ar: [
      {
        label: "قفز اللاعب (ميزة)",
        idea: "أضف قفزة مزدوجة للاعب واجعل حركة القفز أحسن وأكثر سلاسة."
      },
      {
        label: "زر الدخول لا يعمل (خطأ)",
        idea: "زر تسجيل الدخول خربان ولا يعمل عند الضغط عليه من الجوال."
      },
      {
        label: "تحسين شكل القائمة (تصميم)",
        idea: "اجعل القائمة الرئيسية حلوة بألوان مرتبة ومسافات أفضل وأزرار أوضح."
      }
    ]
  },

  // Intent-matched questions — every question directly sharpens the user's exact idea
  questions: {
    // 1. Building an app / website / game from 0 (ONLY here do we ask which core features to include!)
    scratch: [
      {
        id: "coreFeatures",
        optional: false,
        multi: true,
        gameAware: true,
        en: {
          question: "Since you're building this from scratch, which core v1 features should it include?",
          hint: "Pick the essential features for version 1, or type your own.",
          placeholder: "e.g., Add daily streak counter, task categories, and export to CSV.",
          promptLabel: "Core v1 Features",
          choices: [
            { id: "saveLocal", label: "Save user data automatically in the browser", tech: "Persist user data cleanly in localStorage so nothing is lost on page reload" },
            { id: "searchFilter", label: "Search, filter, or organize items", tech: "Include fast client-side search, filtering, and clean empty states" },
            { id: "darkLight", label: "Light & Dark mode toggle", tech: "Provide semantic Light and Dark theme palettes with a persistent toggle" },
            { id: "exportShare", label: "Copy, export, or share results", tech: "Add one-click copy/export/share actions with instant confirmation feedback" },
            { id: "bilingual", label: "English & Arabic (RTL) support", tech: "Support instant English (LTR) and Arabic (RTL) switching with logical CSS properties" }
          ],
          gameChoices: [
            { id: "coreLoop", label: "Complete playable loop (Start → Play → Game Over → Restart)", tech: "Implement a complete game state machine (Title, Active Gameplay, Game Over, instant Restart)" },
            { id: "controls", label: "Responsive player controls & tuned physics", tech: "Build frame-rate independent player controls with crisp input response and delta-time physics" },
            { id: "hudScore", label: "Score, health, and live HUD", tech: "Synchronize score, health, and status indicators in a clean, readable HUD" },
            { id: "saveBest", label: "Save high score / level progress", tech: "Persist high scores and unlocked progress locally across sessions" },
            { id: "audioJuice", label: "Sound effects & visual hit/pickup feedback", tech: "Add lightweight audio/visual feedback on key gameplay actions" }
          ]
        },
        ar: {
          question: "بما أنك تبني المشروع من الصفر، ما الميزات الأساسية التي تريدها في النسخة الأولى؟",
          hint: "اختر الميزات الأساسية للنسخة الأولى، أو اكتب اختياراتك.",
          placeholder: "مثال: عدّاد إنجاز يومي، تصنيف للمهام، وتصدير الملف.",
          promptLabel: "الميزات الأساسية للنسخة الأولى",
          choices: [
            { id: "saveLocal", label: "حفظ بيانات المستخدم تلقائياً في المتصفح", tech: "حفظ بيانات المستخدم تلقائياً عبر localStorage حتى لا تضيع عند التحديث" },
            { id: "searchFilter", label: "بحث وتصفية وتنظيم العناصر", tech: "توفير بحث وتصفية فورية على جهاز المستخدم مع معالجة الحالات الفارغة" },
            { id: "darkLight", label: "التبديل بين الوضع الفاتح والداكن", tech: "دعم الوضعين الفاتح والداكن بمتغيرات ألوان متناسقة مع حفظ الاختيار" },
            { id: "exportShare", label: "نسخ أو تصدير أو مشاركة النتيجة", tech: "إضافة أزرار نسخ وتصدير ومشاركة بضغطة واحدة مع رسالة تأكيد فورية" },
            { id: "bilingual", label: "دعم العربية (RTL) والإنجليزية", tech: "دعم التبديل الفوري بين العربية (RTL) والإنجليزية (LTR) بتنسيق متقن" }
          ],
          gameChoices: [
            { id: "coreLoop", label: "دورة لعب كاملة (بداية ← لعب ← نهاية ← إعادة فورية)", tech: "بناء آلة حالة كاملة للعبة (شاشة البداية، اللعب، النهاية، إعادة التشغيل الفورية)" },
            { id: "controls", label: "تحكم سريع للاعب وفيزياء متوازنة", tech: "بناء تحكم لاعب مستجيب بفيزياء مستقلة عن معدل الإطارات (delta-time)" },
            { id: "hudScore", label: "نقاط وصحة وواجهة لعب واضحة (HUD)", tech: "مزامنة النقاط والصحة ومؤشرات الحالة في واجهة لعب واضحة" },
            { id: "saveBest", label: "حفظ أعلى نقاط أو تقدم المراحل", tech: "حفظ أعلى النقاط والتقدم محلياً بين الجلسات" },
            { id: "audioJuice", label: "مؤثرات صوتية وبصرية للتفاعل", tech: "إضافة مؤثرات صوتية وبصرية خفيفة عند الأحداث الرئيسية في اللعب" }
          ]
        }
      },
      {
        id: "scratchStyle",
        optional: false,
        multi: true,
        en: {
          question: "What overall visual style & feel should it have?",
          hint: "Pick the look that fits your project best, or describe your own.",
          placeholder: "e.g., Pure white minimalist layout with electric blue buttons.",
          promptLabel: "Visual Style & Direction",
          choices: [
            { id: "minimalWhite", label: "Crisp white minimal studio look", tech: "Use a clean pure-white surface palette with generous whitespace, sharp typography, and subtle borders" },
            { id: "darkSleek", label: "Sleek dark developer/gaming look", tech: "Use a high-contrast deep-charcoal dark theme with subtle accent highlights" },
            { id: "playful", label: "Colorful, playful & energetic", tech: "Use vibrant accent colors, rounded tactile cards, and lively micro-interactions" },
            { id: "compact", label: "Fast, compact utility layout (no clutter)", tech: "Keep the UI focused and uncluttered so primary actions are immediately visible" }
          ]
        },
        ar: {
          question: "ما الأسلوب البصري والمظهر العام الذي تريده للمشروع؟",
          hint: "اختر الطابع الذي يناسب مشروعك، أو صف مظهرك الخاص.",
          placeholder: "مثال: خلفية بيضاء نقية وبسيطة مع أزرار زرقاء واضحة.",
          promptLabel: "الأسلوب البصري والتصميم العام",
          choices: [
            { id: "minimalWhite", label: "مظهر أبيض نقي وبسيط", tech: "اعتماد خلفية بيضاء نقية بمساحات مريحة وخطوط واضحة وحدود هادئة" },
            { id: "darkSleek", label: "مظهر داكن أنيق (أسلوب ألعاب ومطورين)", tech: "اعتماد وضع داكن عالي التباين مع لمسات لونية هادئة وواضحة" },
            { id: "playful", label: "ملوّن وحيوي وممتع", tech: "استخدام ألوان حيوية وبطاقات دائرية وحركات تفاعلية خفيفة" },
            { id: "compact", label: "سريع ومختصر بدون ازدحام", tech: "إبقاء الواجهة مركّزة ونظيفة بحيث تكون الأزرار الأساسية واضحة فوراً" }
          ]
        }
      },
      {
        id: "done",
        optional: false,
        multi: true,
        en: {
          question: "How should it work across devices & how will you test v1?",
          hint: "Pick the quality checks that matter most for launch.",
          placeholder: "e.g., Opens directly in any browser with zero setup and works on iPhone.",
          promptLabel: "Device Support & Launch Checks",
          choices: [
            { id: "mobileFirst", label: "Works cleanly on phones & desktop (no horizontal scroll)", tech: "Ensure mobile-first responsiveness down to 360px with 44px+ tap targets and zero overflow" },
            { id: "zeroSetup", label: "Runs 100% locally in browser (no backend / API)", tech: "Keep the implementation 100% client-side with zero external API keys or server setup" },
            { id: "zeroErrors", label: "Zero console or runtime errors", tech: "Verify all flows run cleanly with zero unhandled exceptions or console errors" }
          ]
        },
        ar: {
          question: "كيف يجب أن يعمل على الأجهزة وكيف ستختبر النسخة الأولى؟",
          hint: "اختر معايير الجودة الأهم قبل النشر.",
          placeholder: "مثال: يفتح مباشرة في أي متصفح بدون إعدادات ويعمل بسلاسة على الجوال.",
          promptLabel: "التوافق ومعايير التحقق",
          choices: [
            { id: "mobileFirst", label: "يعمل بسلاسة على الجوال والكمبيوتر (بدون تمرير أفقي)", tech: "ضمان تجاوب كامل حتى عرض 360px مع أزرار لا تقل عن 44px وبدون تمرير أفقي" },
            { id: "zeroSetup", label: "يعمل محلياً 100% في المتصفح (بدون سيرفر أو API)", tech: "إبقاء التنفيذ محلياً بالكامل في المتصفح دون الحاجة لخادم أو مفاتيح API" },
            { id: "zeroErrors", label: "بدون أي أخطاء برمجية في الكونسول", tech: "التحقق من عمل جميع المسارات بدون أي أخطاء وقت التشغيل أو الكونسول" }
          ]
        }
      }
    ],

    // 2. Animation & Motion (ONLY animation questions — never asks about unrelated design/features!)
    animation: [
      {
        id: "animTrigger",
        optional: false,
        multi: true,
        en: {
          question: "When should this animation play or react?",
          hint: "Pick what drives the motion, or describe the exact trigger.",
          placeholder: "e.g., Float continuously in the background and speed up slightly when scrolling.",
          promptLabel: "Animation Trigger & Lifecycle",
          choices: [
            { id: "loop", label: "Continuously looping / ambient motion", tech: "Run a smooth continuous CSS keyframe loop (infinite alternate) with seamless easing" },
            { id: "scroll", label: "Reacts to scrolling (parallax / scroll reveal)", tech: "Drive scroll-reactive parallax/motion via requestAnimationFrame and a passive scroll listener" },
            { id: "hoverClick", label: "On hover, focus, or click / tap", tech: "Trigger crisp interactive transitions on :hover, :focus-visible, and active press states" },
            { id: "enter", label: "When elements appear or views switch", tech: "Animate element entry and view transitions cleanly with subtle translate + fade-in" }
          ]
        },
        ar: {
          question: "متى يجب أن تعمل هذه الحركة أو تتفاعل؟",
          hint: "اختر ما يُشغّل الحركة أو صف التوقيت المطلوب.",
          placeholder: "مثال: تتحرك باستمرار في الخلفية وتتفاعل بنعومة عند التمرير.",
          promptLabel: "مشغّل الحركة ودورة عملها",
          choices: [
            { id: "loop", label: "حركة مستمرة وناعمة في الخلفية", tech: "تشغيل حلقة CSS keyframes مستمرة وسلسة (infinite alternate) بانسيابية طبيعية" },
            { id: "scroll", label: "تتفاعل مع التمرير (Parallax / عند النزول)", tech: "ربط الحركة بالتمرير عبر requestAnimationFrame ومستمع scroll سلبي (passive)" },
            { id: "hoverClick", label: "عند التمرير بالماوس أو الضغط / اللمس", tech: "تفعيل انتقالات تفاعلية دقيقة عند التمرير والتركيز والضغط" },
            { id: "enter", label: "عند ظهور العناصر أو الانتقال بين الخطوات", tech: "تحريك دخول العناصر وتبديل الشاشات بانزلاق خفيف وتلاشي سلس" }
          ]
        }
      },
      {
        id: "animFeel",
        optional: false,
        multi: true,
        en: {
          question: "What speed, feel, and controls should the animation have?",
          hint: "Define the exact pacing so it feels intentional, not jittery.",
          placeholder: "e.g., Slow dreamy drift by default, plus a Fast/Slow/Off toggle.",
          promptLabel: "Motion Feel, Pacing & Controls",
          choices: [
            { id: "subtleEase", label: "Smooth & subtle (150–300ms cubic-bezier)", tech: "Use refined easing (cubic-bezier(0.22, 1, 0.36, 1)) with 150–300ms transitions" },
            { id: "slowAmbient", label: "Slow, fluid ambient drift", tech: "Use slow, organic drift paths with staggered durations across elements so motion never feels robotic" },
            { id: "snappySpring", label: "Snappy, bouncy micro-interaction feel", tech: "Apply a crisp spring-like curve with subtle scale feedback on press/completion" },
            { id: "userControl", label: "Let the user adjust speed or turn motion off", tech: "Expose user-selectable speed/intensity controls (Off/Slow/Normal/Fast) persisted in localStorage" }
          ]
        },
        ar: {
          question: "ما سرعة الحركة وإحساسها وخيارات التحكم بها؟",
          hint: "حدد الإيقاع المناسب حتى تبدو الحركة احترافية وليست مزعجة.",
          placeholder: "مثال: حركة بطيئة وهادئة افتراضياً مع زر لتغيير السرعة أو الإيقاف.",
          promptLabel: "إحساس الحركة والسرعة والتحكم",
          choices: [
            { id: "subtleEase", label: "سلسة وهادئة (150–300ms بانسيابية)", tech: "استخدام منحنى انسيابية ناعم (cubic-bezier) بمدة 150–300ms" },
            { id: "slowAmbient", label: "حركة محيطية بطيئة وعضوية", tech: "استخدام مسارات حركة بطيئة ومتفاوتة التوقيت بين العناصر لتبدو طبيعية وغير متكررة" },
            { id: "snappySpring", label: "سريعة ومرنة عند التفاعل", tech: "تطبيق استجابة مرنة وخفيفة بتكبير/تصغير طفيف عند الضغط أو الاكتمال" },
            { id: "userControl", label: "السماح للمستخدم بتغيير السرعة أو إيقافها", tech: "توفير خيارات للمستخدم لتغيير السرعة أو الإيقاف مع حفظ اختياره تلقائياً" }
          ]
        }
      },
      {
        id: "done",
        optional: false,
        multi: true,
        en: {
          question: "What performance & polish guards should apply?",
          hint: "Lock in smooth 60fps performance on both phones and desktop.",
          placeholder: "e.g., Must stay behind text and never cause horizontal scrollbar.",
          promptLabel: "Performance & Motion Safeguards",
          choices: [
            { id: "gpuOnly", label: "Smooth 60fps (GPU transform & opacity only)", tech: "Animate strictly transform and opacity with will-change: transform for locked 60fps" },
            { id: "nonBlocking", label: "Never block clicks or hurt text readability", tech: "Keep decorative animation layers pointer-events: none behind content with overflow: hidden" },
            { id: "reducedMotion", label: "Respect user 'Reduce Motion' setting", tech: "Disable or simplify animations automatically under @media (prefers-reduced-motion: reduce)" }
          ]
        },
        ar: {
          question: "ما قواعد الأداء والسلاسة المطلوبة؟",
          hint: "اضمن عمل الحركة بسرعة 60 إطاراً على الجوال والكمبيوتر.",
          placeholder: "مثال: تبقى خلف النصوص ولا تسبب تمرير أفقي أبداً.",
          promptLabel: "قواعد الأداء وسلاسة الحركة",
          choices: [
            { id: "gpuOnly", label: "سلاسة 60 إطاراً (تحريك transform وopacity فقط)", tech: "تحريك transform وopacity فقط مع will-change: transform لضمان 60 إطاراً بالثانية" },
            { id: "nonBlocking", label: "لا تعيق النقر ولا تقلل وضوح النص", tech: "إبقاء طبقة الحركة خلف المحتوى مع pointer-events: none وoverflow: hidden" },
            { id: "reducedMotion", label: "احترام إعداد تقليل الحركة في الجهاز", tech: "إيقاف أو تبسيط الحركة تلقائياً عند تفعيل prefers-reduced-motion" }
          ]
        }
      }
    ],

    // 3. Specific Game Mechanic / Movement — asks Engine, 2D/3D, Button (skips any already answered!)
    gameMechanic: [
      {
        id: "gameEngine",
        optional: false,
        multi: false,
        en: {
          question: "Which game engine are you using?",
          hint: "Pick your engine so the prompt uses its exact API and physics conventions.",
          placeholder: "e.g., Unreal Engine 5, GameMaker, or Phaser.",
          promptLabel: "Game Engine",
          choices: [
            { id: "unity", label: "Unity (C#)", tech: "Target Unity (C# MonoBehaviour)" },
            { id: "godot", label: "Godot (GDScript)", tech: "Target Godot 4 (typed GDScript)" },
            { id: "roblox", label: "Roblox (Lua)", tech: "Target Roblox Studio (Luau LocalScript / Server Script)" },
            { id: "html5", label: "HTML5 / JavaScript Canvas", tech: "Target HTML5 Canvas / JavaScript game loop" },
            { id: "unreal", label: "Unreal Engine", tech: "Target Unreal Engine (Blueprint / C++ CharacterMovement)" }
          ]
        },
        ar: {
          question: "ما محرك الألعاب الذي تستخدمه؟",
          hint: "اختر المحرك ليستخدم الأمر نفس الأوامر والفيزياء الخاصة به.",
          placeholder: "مثال: Unreal Engine 5 أو GameMaker.",
          promptLabel: "محرك الألعاب",
          choices: [
            { id: "unity", label: "Unity (C#)", tech: "استهداف محرك Unity بلغة C# (MonoBehaviour)" },
            { id: "godot", label: "Godot (GDScript)", tech: "استهداف محرك Godot 4 بلغة GDScript" },
            { id: "roblox", label: "Roblox (Lua)", tech: "استهداف Roblox Studio بلغة Luau" },
            { id: "html5", label: "HTML5 / JavaScript Canvas", tech: "استهداف لعبة HTML5 Canvas بلغة JavaScript" },
            { id: "unreal", label: "Unreal Engine", tech: "استهداف Unreal Engine" }
          ]
        }
      },
      {
        id: "gameDimension",
        optional: false,
        multi: false,
        en: {
          question: "Is your game 2D or 3D?",
          hint: "This ensures the prompt uses the right physics and movement axes (2D vs 3D).",
          placeholder: "e.g., 2.5D side-scroller.",
          promptLabel: "Dimension",
          choices: [
            { id: "2d", label: "2D", tech: "2D physics and movement (X/Y axes)" },
            { id: "3d", label: "3D", tech: "3D physics and movement (X/Y/Z axes)" }
          ]
        },
        ar: {
          question: "هل لعبتك ثنائية الأبعاد (2D) أم ثلاثية الأبعاد (3D)؟",
          hint: "يحدد هذا الفيزياء ومحاور الحركة الصحيحة (2D أو 3D).",
          placeholder: "مثال: 2.5D.",
          promptLabel: "الأبعاد",
          choices: [
            { id: "2d", label: "ثنائية الأبعاد (2D)", tech: "فيزياء وحركة ثنائية الأبعاد (2D)" },
            { id: "3d", label: "ثلاثية الأبعاد (3D)", tech: "فيزياء وحركة ثلاثية الأبعاد (3D)" }
          ]
        }
      },
      {
        id: "gameButton",
        optional: false,
        multi: false,
        en: {
          question: "Which button or input triggers it?",
          hint: "Pick the exact key/button or type your own.",
          placeholder: "e.g., Press Space twice, or hold Left Shift near a wall.",
          promptLabel: "Input Trigger",
          choices: [
            { id: "space", label: "Spacebar", tech: "Trigger with the Spacebar jump/action input" },
            { id: "shift", label: "Shift key", tech: "Trigger with the Shift key input" },
            { id: "eKey", label: "E or F key", tech: "Trigger with the E/F interact key" },
            { id: "autoContact", label: "Automatic on contact (e.g. touching a wall)", tech: "Trigger automatically on surface/wall contact" },
            { id: "touch", label: "Mobile touch button", tech: "Trigger with an on-screen mobile touch button" }
          ]
        },
        ar: {
          question: "ما الزر أو الإدخال الذي يُفعّل هذه الحركة؟",
          hint: "اختر الزر المحدد أو اكتب اختيارك.",
          placeholder: "مثال: الضغط على مسافة مرتين، أو الاستمرار بالضغط على Shift.",
          promptLabel: "زر التفعيل",
          choices: [
            { id: "space", label: "زر المسافة (Space)", tech: "التفعيل عبر زر المسافة (Spacebar)" },
            { id: "shift", label: "زر Shift", tech: "التفعيل عبر زر Shift" },
            { id: "eKey", label: "زر E أو F", tech: "التفعيل عبر زر E أو F" },
            { id: "autoContact", label: "تلقائياً عند الملامسة (مثل لمس الجدار)", tech: "التفعيل تلقائياً عند ملامسة السطح أو الجدار" },
            { id: "touch", label: "زر لمس على الجوال", tech: "التفعيل عبر زر لمس على شاشة الجوال" }
          ]
        }
      },
      {
        id: "done",
        optional: true,
        multi: true,
        en: {
          question: "How will you test that it works cleanly? (Optional)",
          hint: "Pick only the checks that fit your mechanic, or Skip.",
          placeholder: "e.g., Player can double jump once in midair and resets only after landing.",
          promptLabel: "How to Test",
          choices: [
            { id: "cleanReset", label: "Resets cleanly when landing on the ground", tech: "Verify the mechanic resets cleanly upon landing on the ground" },
            { id: "fpsIndep", label: "Feels identical at any frame rate (delta-time)", tech: "Verify frame-rate independent feel using delta-time physics" },
            { id: "zeroErrors", label: "Zero console or runtime errors", tech: "Verify zero null-reference or engine runtime errors" }
          ]
        },
        ar: {
          question: "كيف ستختبر أنها تعمل بسلاسة؟ (اختياري)",
          hint: "اختر الاختبارات المناسبة لآليتك فقط، أو اضغط تخطي.",
          placeholder: "مثال: يقفز اللاعب قفزة ثانية واحدة في الهواء ويعيد الضبط عند الهبوط.",
          promptLabel: "معيار الاختبار",
          choices: [
            { id: "cleanReset", label: "يُعاد ضبطها بشكل صحيح عند الهبوط على الأرض", tech: "التحقق من إعادة ضبط الحالة بشكل نظيف فور الهبوط على الأرض" },
            { id: "fpsIndep", label: "نفس الإحساس على أي معدل إطارات (delta-time)", tech: "التحقق من ثبات الفيزياء عبر delta-time على أي معدل إطارات" },
            { id: "zeroErrors", label: "بدون أي أخطاء تشغيل في المحرك", tech: "التحقق من عدم ظهور أي أخطاء وقت التشغيل في المحرك" }
          ]
        }
      }
    ],

    // 4. Adding a specific feature to an EXISTING app/website (focused — no random extra features!)
    feature: [
      {
        id: "where",
        optional: false,
        multi: false,
        en: {
          question: "Where in your app should this feature live?",
          hint: "Pinpoint the exact location so nothing else gets moved around.",
          placeholder: "e.g., Inside the top header bar next to the language button.",
          promptLabel: "Target Module & Placement",
          choices: [
            { id: "main", label: "Main workspace / primary screen", tech: "Integrate directly into the primary workspace view" },
            { id: "header", label: "Top navigation bar / header", tech: "Mount inside the persistent top header / navigation bar" },
            { id: "modal", label: "Slide-over drawer or popup modal", tech: "Render inside an accessible, dismissible drawer or modal overlay" },
            { id: "dedicated", label: "Its own dedicated section or tab", tech: "Add a clean, self-contained section or tab for this feature" }
          ]
        },
        ar: {
          question: "أين يجب أن تظهر هذه الميزة داخل موقعك أو تطبيقك؟",
          hint: "حدد المكان الدقيق حتى لا يتغير باقي الترتيب.",
          placeholder: "مثال: في الشريط العلوي بجانب زر اللغة.",
          promptLabel: "الموضع والوحدة المستهدفة",
          choices: [
            { id: "main", label: "الشاشة الرئيسية / مساحة العمل", tech: "دمج الميزة مباشرة داخل مساحة العمل الرئيسية" },
            { id: "header", label: "الشريط العلوي (Header)", tech: "إضافة الميزة داخل شريط التنقل العلوي الثابت" },
            { id: "modal", label: "قائمة جانبية أو نافذة منبثقة", tech: "عرض الميزة داخل قائمة جانبية أو نافذة منبثقة سهلة الإغلاق" },
            { id: "dedicated", label: "قسم أو تبويب مستقل خاص بها", tech: "إضافة قسم أو تبويب مستقل ومنظم لهذه الميزة" }
          ]
        }
      },
      {
        id: "behavior",
        optional: false,
        multi: true,
        en: {
          question: "What should happen when someone uses it?",
          hint: "Pick the exact behavior rules this feature needs, or describe step-by-step.",
          placeholder: "e.g., Clicking Auto switches to Dark at 7 PM and Light at 6 AM automatically.",
          promptLabel: "Expected Behavior & State Rules",
          choices: [
            { id: "instant", label: "Update the screen immediately with zero reload", tech: "Apply state changes reactively on the client with immediate visual feedback" },
            { id: "persist", label: "Remember the user's choice after refresh", tech: "Persist the user's setting or data in localStorage with safe fallback handling" },
            { id: "validate", label: "Validate inputs & handle empty/error states cleanly", tech: "Validate user input and provide clear, non-destructive empty and error states" },
            { id: "feedback", label: "Show clear confirmation (e.g. Saved / Copied)", tech: "Display a brief, accessible confirmation state after the action completes" }
          ]
        },
        ar: {
          question: "ماذا يجب أن يحدث عند استخدام هذه الميزة؟",
          hint: "اختر قواعد السلوك المطلوبة، أو صف الخطوات بالتفصيل.",
          placeholder: "مثال: اختيار تلقائي يبدّل للداكن الساعة 7 مساءً وللفاتح 6 صباحاً.",
          promptLabel: "السلوك المتوقع وقواعد الحالة",
          choices: [
            { id: "instant", label: "تحديث الشاشة فوراً بدون إعادة تحميل", tech: "تطبيق تغييرات الحالة فورياً على الواجهة مع استجابة بصرية مباشرة" },
            { id: "persist", label: "حفظ اختيار المستخدم بعد تحديث الصفحة", tech: "حفظ تفضيل أو بيانات المستخدم في localStorage مع معالجة آمنة للأخطاء" },
            { id: "validate", label: "التحقق من المدخلات ومعالجة الحالات الفارغة", tech: "التحقق من صحة المدخلات وتوفير رسائل واضحة للحالات الفارغة أو الخاطئة" },
            { id: "feedback", label: "إظهار تأكيد واضح بعد التنفيذ (مثل تم الحفظ)", tech: "عرض حالة تأكيد واضحة ومؤقتة فور اكتمال الإجراء" }
          ]
        }
      },
      {
        id: "done",
        optional: false,
        multi: true,
        en: {
          question: "What must stay untouched & how will you verify it?",
          hint: "Keep the change safe, focused, and easy to test.",
          placeholder: "e.g., Existing buttons keep working and there are zero console errors.",
          promptLabel: "Scope Guard & Verification",
          choices: [
            { id: "noBreak", label: "Do not break or rewrite existing features/layout", tech: "Keep existing features, layout, and unrelated modules completely untouched" },
            { id: "mobileOk", label: "Works cleanly on both phones & desktop", tech: "Verify responsive layout and 44px+ tap targets across mobile (390px) and desktop" },
            { id: "zeroErrors", label: "Zero console or runtime errors", tech: "Confirm clean execution with zero unhandled exceptions or console warnings" }
          ]
        },
        ar: {
          question: "ما الذي يجب عدم لمسه وكيف ستتأكد من نجاح الميزة؟",
          hint: "حافظ على التعديل آمناً ومحدداً وسهل الاختبار.",
          placeholder: "مثال: تبقى جميع الأزرار الحالية تعمل دون أي أخطاء في الكونسول.",
          promptLabel: "حماية النطاق ومعايير التحقق",
          choices: [
            { id: "noBreak", label: "عدم كسر أو إعادة كتابة الميزات والتصميم الحالي", tech: "إبقاء الميزات والتنسيق والوحدات غير المرتبطة دون أي تعديل أو تراجع" },
            { id: "mobileOk", label: "يعمل بسلاسة على الجوال والكمبيوتر", tech: "التحقق من التجاوب ومقاسات اللمس (44px+) على الجوال (390px) والكمبيوتر" },
            { id: "zeroErrors", label: "بدون أي أخطاء برمجية في الكونسول", tech: "التأكد من العمل النظيف بدون أي أخطاء أو تحذيرات في الكونسول" }
          ]
        }
      }
    ],

    // 5. Bug Fix (3 focused debugging questions)
    bug: [
      {
        id: "actual",
        optional: false,
        multi: true,
        en: {
          question: "What exact broken behavior are you seeing?",
          hint: "Pick what matches best, or describe what happens on screen.",
          placeholder: "e.g., Tapping the Share button does nothing on desktop Chrome.",
          promptLabel: "Observed Defect",
          choices: [
            { id: "noResponse", label: "Button or control does nothing", tech: "Interactive control fails to invoke its click/touch event handler or trigger state transitions" },
            { id: "wrongState", label: "Data / score / screen doesn't update", tech: "UI or HUD state fails to re-render or synchronize after the underlying data mutates" },
            { id: "crash", label: "App freezes, lags, or crashes", tech: "Runtime execution encounters an unhandled exception, infinite loop, or frame-rate bottleneck" },
            { id: "layoutBroken", label: "Layout looks broken or cut off", tech: "Visual elements overflow, overlap, or misalign on certain viewport widths" }
          ]
        },
        ar: {
          question: "ما السلوك الخاطئ الذي تراه بالتحديد؟",
          hint: "اختر أقرب وصف للخلل أو اكتب ما يحدث على الشاشة.",
          placeholder: "مثال: الضغط على زر المشاركة لا يفعل شيئاً على الكمبيوتر.",
          promptLabel: "الخلل المرصود حالياً",
          choices: [
            { id: "noResponse", label: "الزر أو التحكم لا يستجيب نهائياً", tech: "فشل عنصر التحكم في استدعاء معالج الحدث أو تحديث الحالة" },
            { id: "wrongState", label: "البيانات أو النقاط أو الشاشة لا تتحدث", tech: "عدم تزامن الواجهة بعد تغير البيانات الأساسية" },
            { id: "crash", label: "التطبيق يعلق أو يبطئ أو ينهار", tech: "حدوث استثناء غير معالج أو حلقة مفرغة أو بطء شديد في الأداء" },
            { id: "layoutBroken", label: "التنسيق مكسور أو مقصوص على الشاشة", tech: "تداخل العناصر البصرية أو خروجها عن حدود الشاشة" }
          ]
        }
      },
      {
        id: "expected",
        optional: false,
        multi: false,
        en: {
          question: "What should happen instead?",
          hint: "Choose the right outcome or type your exact expectation.",
          placeholder: "e.g., It should fall back to copying the link and show 'Link copied!'.",
          promptLabel: "Expected Behavior",
          choices: [
            { id: "instantAction", label: "Trigger the action reliably every time", tech: "Invoke the target handler deterministically on both mouse and touch input with clear feedback" },
            { id: "syncState", label: "Update the screen/HUD accurately right away", tech: "Synchronize state and re-render the affected UI/HUD immediately on every state change" },
            { id: "smoothPerf", label: "Run smoothly with defensive error guards", tech: "Execute cleanly with defensive null/bounds checks and non-blocking performance" },
            { id: "cleanLayout", label: "Fit cleanly with zero overflow on all screens", tech: "Render with clean responsive alignment and zero horizontal overflow across viewports" }
          ]
        },
        ar: {
          question: "ماذا يجب أن يحدث بدلاً من ذلك؟",
          hint: "اختر النتيجة الصحيحة المتوقعة أو اكتبها بنفسك.",
          placeholder: "مثال: يجب أن ينسخ الرابط تلقائياً ويعرض 'تم نسخ الرابط!'.",
          promptLabel: "السلوك الصحيح المتوقع",
          choices: [
            { id: "instantAction", label: "تنفيذ الإجراء بموثوقية في كل مرة", tech: "تشغيل الحدث المطلوب بدقة مع الماوس واللمس مع استجابة واضحة" },
            { id: "syncState", label: "تحديث الشاشة أو النقاط بدقة وفوراً", tech: "مزامنة الحالة وإعادة رسم الواجهة المتأثرة فور حدوث أي تغيير" },
            { id: "smoothPerf", label: "العمل بسلاسة مع حماية من الأخطاء", tech: "تنفيذ الكود بسلاسة مع فحوصات دفاعية تمنع الانهيار أو التجمّد" },
            { id: "cleanLayout", label: "الظهور بشكل سليم بدون قص على كل الشاشات", tech: "عرض متجاوب ومنظم بدون أي تمرير أفقي على جميع الشاشات" }
          ]
        }
      },
      {
        id: "repro",
        optional: false,
        multi: false,
        en: {
          question: "When does it happen & any clues?",
          hint: "Pick when you see it or paste any console error/steps.",
          placeholder: "e.g., Happens every time on iPhone Safari after refreshing.",
          promptLabel: "Reproduction & Clues",
          choices: [
            { id: "always", label: "Every time I trigger it", tech: "Reproduces 100% consistently on every user trigger" },
            { id: "mobileOnly", label: "Only on phones / small screens", tech: "Reproduces specifically on mobile viewports or touch devices" },
            { id: "afterReload", label: "After refreshing or restarting", tech: "Reproduces after page reload or state re-initialization" },
            { id: "sometimes", label: "Only in certain edge cases", tech: "Reproduces under specific sequence or edge-case inputs" }
          ]
        },
        ar: {
          question: "متى يحدث الخطأ وهل هناك أي أدلة؟",
          hint: "اختر متى يظهر أو الصق رسالة خطأ أو خطوات التكرار.",
          placeholder: "مثال: يحدث في كل مرة على متصفح الجوال بعد التحديث.",
          promptLabel: "شروط التكرار والأدلة",
          choices: [
            { id: "always", label: "في كل مرة أجرب فيها", tech: "يتكرر الخطأ بنسبة 100% عند كل محاولة تشغيل" },
            { id: "mobileOnly", label: "فقط على الجوال / الشاشات الصغيرة", tech: "يظهر الخلل تحديداً على شاشات الهواتف أو أجهزة اللمس" },
            { id: "afterReload", label: "بعد تحديث الصفحة أو إعادة التشغيل", tech: "يحدث بعد إعادة تحميل الصفحة أو إعادة تهيئة الحالة" },
            { id: "sometimes", label: "فقط في حالات معينة", tech: "يحدث في حالات حدية أو تسلسل محدد من المدخلات" }
          ]
        }
      }
    ],

    // 6. Pure Visual / Layout / Color Design Change (3 focused design questions)
    design: [
      {
        id: "target",
        optional: false,
        multi: true,
        en: {
          question: "Which exact part of the screen are we updating?",
          hint: "Pick only the areas you want restyled so everything else stays consistent.",
          placeholder: "e.g., Only the background and the header buttons.",
          promptLabel: "Target UI Areas",
          choices: [
            { id: "wholePage", label: "Overall page colors & theme", tech: "Global page theme tokens, surface colors, and overall visual cohesion" },
            { id: "header", label: "Top bar / navigation header", tech: "Top navigation header layout, alignment, and action controls" },
            { id: "cards", label: "Cards, text boxes & buttons", tech: "Interactive cards, inputs, border radii, elevation, and button hierarchy" },
            { id: "hudMenu", label: "Game menu / HUD / overlays", tech: "Game title menu, HUD readability, and overlay panel styling" }
          ]
        },
        ar: {
          question: "ما الجزء المحدد من الشاشة الذي سنعدّل تصميمه؟",
          hint: "اختر الأجزاء المطلوبة فقط ليحافظ الباقي على تناسقه.",
          placeholder: "مثال: الخلفية وأزرار الشريط العلوي فقط.",
          promptLabel: "أجزاء الواجهة المستهدفة",
          choices: [
            { id: "wholePage", label: "الألوان العامة ومظهر الصفحة", tech: "تحديث متغيرات الألوان العامة وتناسق الخلفيات والهوية البصرية" },
            { id: "header", label: "الشريط العلوي / قائمة التنقل", tech: "تحسين ترتيب ومحاذاة الشريط العلوي وأزرار التنقل" },
            { id: "cards", label: "البطاقات ومربعات النص والأزرار", tech: "تحسين تناسق البطاقات وحقول الإدخال والأزرار والحدود" },
            { id: "hudMenu", label: "قائمة اللعبة / واجهة اللعب (HUD)", tech: "تطوير وضوح قائمة اللعبة وواجهة النقاط والنوافذ المنبثقة" }
          ]
        }
      },
      {
        id: "visuals",
        optional: false,
        multi: true,
        en: {
          question: "What specific visual changes do you want?",
          hint: "Pick the exact look you want applied, or type custom colors/spacing.",
          placeholder: "e.g., Remove outer card borders and keep only crisp text boxes.",
          promptLabel: "Specific Visual Upgrades",
          choices: [
            { id: "whiteClean", label: "Crisp all-white & open minimal canvas", tech: "Use a pure white (#ffffff) open canvas with minimal chrome and generous whitespace" },
            { id: "darkMode", label: "Sleek Dark Mode polish", tech: "Refine dark theme surfaces, subtle borders, and high-contrast typography" },
            { id: "spacing", label: "Cleaner spacing, alignment & typography", tech: "Apply a consistent spacing scale, crisp typographic hierarchy, and clean alignment" },
            { id: "contrast", label: "Higher contrast & larger readable buttons", tech: "Upgrade color contrast to WCAG AA+ and enforce comfortable 44px+ button targets" }
          ]
        },
        ar: {
          question: "ما التغييرات البصرية المحددة التي تريدها؟",
          hint: "اختر التعديلات المطلوبة أو اكتب ألواناً ومسافات محددة.",
          placeholder: "مثال: إزالة الصناديق الخارجية والإبقاء على مربعات النص فقط.",
          promptLabel: "التغييرات البصرية المحددة",
          choices: [
            { id: "whiteClean", label: "مظهر أبيض نقي ومفتوح بدون صناديق زائدة", tech: "استخدام خلفية بيضاء نقية ومفتوحة مع إزالة الصناديق غير الضرورية" },
            { id: "darkMode", label: "تحسين مظهر الوضع الداكن", tech: "صقل خلفيات الوضع الداكن والحدود الهادئة وتباين الخطوط" },
            { id: "spacing", label: "ترتيب المسافات والمحاذاة والخطوط", tech: "تطبيق نظام مسافات متسق وتدرج خطوط واضح ومحاذاة دقيقة" },
            { id: "contrast", label: "تباين أعلى وأزرار أكبر وأوضح", tech: "رفع تباين الألوان لسهولة القراءة مع أزرار مريحة بارتفاع 44px+" }
          ]
        }
      },
      {
        id: "mobile",
        optional: false,
        multi: false,
        en: {
          question: "How should it adapt on phones vs. desktop?",
          hint: "Choose your responsive behavior or type custom rules.",
          placeholder: "e.g., Stack into 1 column on phones with full-width primary buttons.",
          promptLabel: "Responsive Breakpoint Behavior",
          choices: [
            { id: "stack", label: "1 column on phones, multi-column on desktop", tech: "Use a single-column stacked layout on mobile (≤640px) expanding to a multi-column grid on desktop" },
            { id: "fullButtons", label: "Full-width easy-to-tap buttons on phones", tech: "Make primary CTA buttons full-width (≥46px height) on narrow mobile screens" },
            { id: "compact", label: "Keep the same centered layout, scaled cleanly", tech: "Preserve a centered container with fluid padding and zero horizontal overflow down to 360px" }
          ]
        },
        ar: {
          question: "كيف يجب أن يتجاوب على الجوال مقارنة بالكمبيوتر؟",
          hint: "اختر أسلوب التجاوب المناسب أو اكتب قواعدك الخاصة.",
          placeholder: "مثال: عمود واحد على الجوال مع أزرار بعرض كامل.",
          promptLabel: "سلوك التجاوب بين الجوال والكمبيوتر",
          choices: [
            { id: "stack", label: "عمود واحد على الجوال وعدة أعمدة على الكمبيوتر", tech: "اعتماد عمود واحد متراص على الجوال (≤640px) وشبكة متعددة الأعمدة على الكمبيوتر" },
            { id: "fullButtons", label: "أزرار بعرض كامل سهلة الضغط على الجوال", tech: "جعل الأزرار الرئيسية بعرض كامل وارتفاع مريح (≥46px) على شاشات الهواتف" },
            { id: "compact", label: "نفس التخطيط المتمركز بحجم متناسب مع الشاشة", tech: "الحفاظ على تخطيط متمركز بحواف مرنة دون أي تمرير أفقي حتى عرض 360px" }
          ]
        }
      }
    ]
  },

  // Accent Color Palettes ("Your Vibe" — Feature #1)
  accents: [
    { id: "blue", swatch: "#2563eb", en: "Cobalt Blue", ar: "أزرق كوبالت" },
    { id: "emerald", swatch: "#059669", en: "Emerald", ar: "أخضر زمردي" },
    { id: "violet", swatch: "#7c3aed", en: "Violet", ar: "بنفسجي" },
    { id: "coral", swatch: "#ea580c", en: "Coral Orange", ar: "برتقالي مرجاني" },
    { id: "mono", swatch: "#18181b", en: "Monochrome", ar: "أحادي اللون" }
  ],

  // Target Tool / Game Engine Presets (Feature #3)
  presets: [
    {
      id: "auto",
      en: {
        label: "Auto",
        role: null,
        conventions: []
      },
      ar: {
        label: "تلقائي",
        role: null,
        conventions: []
      }
    },
    {
      id: "web",
      en: {
        label: "Web (HTML/CSS/JS)",
        role: "Act as a senior frontend web engineer specializing in semantic HTML5, modern CSS, and clean vanilla JavaScript. Deliver a maintainable implementation for the following {taskType}.",
        conventions: [
          "Use semantic HTML5 elements, CSS custom properties (variables), and modular vanilla JavaScript without unnecessary dependencies.",
          "Ensure responsive behavior across mobile (360px–480px) and desktop viewports with accessible ARIA attributes."
        ]
      },
      ar: {
        label: "ويب (HTML/CSS/JS)",
        role: "تصرّف كمهندس واجهات ويب خبير في HTML5 الدلالي وCSS الحديث وJavaScript النقي. قدّم تنفيذاً نظيفاً للمهمة التالية ({taskType}).",
        conventions: [
          "استخدم عناصر HTML5 الدلالية ومتغيرات CSS وكود JavaScript منظم بدون مكتبات خارجية غير ضرورية.",
          "تأكد من التجاوب الكامل بين الجوال (360px–480px) والكمبيوتر مع دعم إمكانية الوصول (ARIA)."
        ]
      }
    },
    {
      id: "html5",
      en: {
        label: "HTML5 Canvas Game",
        role: "Act as a senior HTML5 game developer specializing in Canvas 2D/WebGL game loops and responsive input. Deliver a smooth, bug-free implementation for the following {taskType}.",
        conventions: [
          "Drive movement and physics using delta-time inside requestAnimationFrame so gameplay speed is frame-rate independent.",
          "Keep game state, rendering, and input handlers cleanly separated, and support both keyboard and mobile touch controls."
        ]
      },
      ar: {
        label: "لعبة HTML5 Canvas",
        role: "تصرّف كمطور ألعاب HTML5 خبير في حلقات اللعب (Game Loops) وCanvas 2D. قدّم تنفيذاً سلساً للمهمة التالية ({taskType}).",
        conventions: [
          "اعتمد على فرق الزمن (delta-time) داخل requestAnimationFrame لضمان ثبات سرعة اللعب بغض النظر عن معدل الإطارات.",
          "افصل منطق حالة اللعبة عن الرسم ومعالجة الإدخال، مع دعم لوحة المفاتيح واللمس على الجوال."
        ]
      }
    },
    {
      id: "unity",
      en: {
        label: "Unity (C#)",
        role: "Act as a senior Unity C# game engineer. Deliver clean, idiomatic MonoBehaviour scripts and Inspector-friendly architecture for the following {taskType}.",
        conventions: [
          "Use [SerializeField] private fields for tunable Inspector parameters, cache component references in Awake()/Start(), and run physics inside FixedUpdate().",
          "Guard against null references, avoid per-frame GC allocations inside Update(), and use UnityEvents or C# events for decoupled UI/HUD updates."
        ]
      },
      ar: {
        label: "Unity (C#)",
        role: "تصرّف كمهندس ألعاب Unity C# خبير. قدّم سكربتات MonoBehaviour نظيفة وقابلة للتعديل من Inspector للمهمة التالية ({taskType}).",
        conventions: [
          "استخدم [SerializeField] للمتغيرات القابلة للتعديل من Inspector، وخزّن مراجع المكونات في Awake()/Start()، ونفّذ الفيزياء داخل FixedUpdate().",
          "تجنّب تخصيص الذاكرة في كل إطار داخل Update() واستخدم الأحداث (Events) لتحديث واجهة اللعب بشكل منفصل."
        ]
      }
    },
    {
      id: "godot",
      en: {
        label: "Godot (GDScript)",
        role: "Act as a senior Godot Engine developer writing clean, statically typed GDScript (Godot 4). Deliver a node-friendly implementation for the following {taskType}.",
        conventions: [
          "Use static typing, @export variables for tunable parameters, @onready for node references, and _physics_process(delta) for physics movement.",
          "Communicate upward via Godot Signals instead of hard-coded parent paths to keep scenes modular."
        ]
      },
      ar: {
        label: "Godot (GDScript)",
        role: "تصرّف كمطور ألعاب Godot خبير يكتب كود GDScript منظم ومحدد الأنواع (Godot 4). قدّم تنفيذاً مناسباً لبنية العقد للمهمة التالية ({taskType}).",
        conventions: [
          "استخدم الأنواع الثابتة ومتغيرات @export و@onready لمراجع العقد، ونفّذ الفيزياء داخل _physics_process(delta).",
          "اعتمد على الإشارات (Signals) للتواصل بين العقد بدلاً من المسارات الصلبة للحفاظ على مرونة المشاهد."
        ]
      }
    },
    {
      id: "roblox",
      en: {
        label: "Roblox (Lua)",
        role: "Act as a senior Roblox Luau developer. Deliver secure, idiomatic client/server Roblox scripts for the following {taskType}.",
        conventions: [
          "Separate client input/UI (LocalScript + UserInputService) from authoritative game state (Server Script + RemoteEvent with server-side validation).",
          "Use task.wait(), clean up connections to prevent memory leaks, and check Humanoid/Character existence safely."
        ]
      },
      ar: {
        label: "Roblox (Lua)",
        role: "تصرّف كمطور Roblox Luau خبير. قدّم سكربتات آمنة ومنظمة بين العميل والخادم للمهمة التالية ({taskType}).",
        conventions: [
          "افصل إدخال اللاعب والواجهة (LocalScript وUserInputService) عن منطق الخادم الموثوق (Server Script وRemoteEvent مع التحقق على الخادم).",
          "استخدم task.wait() وتحقق دائماً من وجود الشخصية وHumanoid بأمان دون تسريب للذاكرة."
        ]
      }
    }
  ],

  // Auto-detection rules (determines exact intent: scratch, animation, gameMechanic, bug, design, feature)
  classifier: {
    scratch: [
      "from scratch", "from 0", "from zero", "brand new app", "brand new website", "brand new game",
      "build a website", "build an app", "build a game", "create a website", "create an app", "create a game",
      "make a website", "make an app", "make a game", "new app", "new website", "new game",
      "landing page", "portfolio site", "todo app", "habit tracker", "platformer game", "web app",
      "من الصفر", "موقع جديد", "تطبيق جديد", "لعبة جديدة", "ابن موقع", "ابني موقع", "أنشئ موقع",
      "انشئ موقع", "ابن تطبيق", "ابني تطبيق", "أنشئ تطبيق", "اصنع لعبة", "ابن لعبة"
    ],
    animation: [
      "animation", "animations", "animate", "animated", "animating", "motion", "transition",
      "transitions", "hover effect", "orb", "orbs", "glow", "particles", "parallax", "fade",
      "slide in", "bounce", "keyframe", "keyframes", "floating", "drift", "drifting",
      "أنيميشن", "انيميشن", "حركة", "حركات", "متحرك", "متحركة", "انتقال", "انتقالات", "توهج", "جسيمات"
    ],
    bug: [
      "fix", "bug", "broken", "error", "crash", "crashes", "crashing", "freeze", "freezes",
      "glitch", "stuck", "doesn't work", "doesnt work", "does not work", "not working",
      "nothing happens", "wrong", "fail", "fails", "failing", "issue", "problem", "lag",
      "laggy", "clipping", "fall through", "disappears", "null", "undefined", "exception",
      "خطأ", "لا يعمل", "ما يشتغل", "عطل", "مشكلة", "خربان", "خراب", "يعلق", "يهنق",
      "ينهار", "أصلح", "اصلح", "صلح", "تصليح", "يختفي", "لا يستجيب"
    ],
    design: [
      "design", "style", "styling", "color", "colors", "colour", "font", "fonts", "layout",
      "spacing", "padding", "margin", "align", "alignment", "theme", "dark mode", "light mode",
      "white", "black", "look", "looks", "ui", "ux", "visual", "pretty", "nice", "cleaner",
      "modern", "animation", "hover", "border", "shadow", "icon", "redesign", "restyle",
      "bigger", "smaller", "menu look", "screen look",
      "تصميم", "لون", "ألوان", "الوان", "خط", "خطوط", "تنسيق", "مسافات", "مظهر", "شكل",
      "واجهة", "داكن", "فاتح", "أبيض", "أسود", "خلفية", "أيقونة", "أنيميشن", "حلو", "حلوة",
      "مرتب", "مرتبة", "جميل", "جميلة"
    ],
    feature: [
      "add", "build", "create", "new", "implement", "support", "allow", "enable", "ability",
      "system", "mechanic", "inventory", "shop", "level", "leaderboard", "save", "upload",
      "login", "toggle", "double jump", "powerup", "multiplayer", "sound", "music", "score",
      "أضف", "اضف", "ابن", "ابني", "أنشئ", "انشئ", "ميزة", "جديد", "جديدة", "نظام",
      "صفحة", "حفظ", "رفع", "تسجيل", "متجر", "مستوى", "صوت", "موسيقى", "نقاط"
    ],
    gameKeywords: [
      "game", "player", "character", "enemy", "enemies", "npc", "boss", "weapon",
      "jump", "jumping", "double jump", "wall run", "wall running", "wallrun", "wall-run",
      "wall jump", "dash", "dashing", "sprint", "sprinting", "crouch", "crouching",
      "slide", "sliding", "climb", "climbing", "grapple", "grappling", "glide", "gliding",
      "parkour", "movement", "move", "walk", "walking", "fly", "flying", "swim", "swimming",
      "dodge", "dodging", "roll", "rolling", "mantle", "vault", "vaulting",
      "attack", "combat", "shoot", "shooting", "aim", "aiming", "reload", "combo",
      "level", "score", "coin", "coins", "health", "hp", "stamina", "mana", "xp",
      "hitbox", "collision", "raycast", "sprite", "physics", "gravity", "platform", "platformer",
      "camera", "spawn", "respawn", "checkpoint", "ragdoll", "inventory", "loot", "quest",
      "unity", "godot", "roblox", "unreal", "canvas", "fps", "rpg", "multiplayer", "pvp",
      "realistic", "realism", "photorealistic", "grass", "terrain", "foliage", "lighting", "shadows",
      "لعبة", "اللعبة", "لاعب", "اللاعب", "شخصية", "الشخصية", "عدو", "أعداء", "وحش", "سلاح",
      "قفز", "قفزة", "جري على الجدار", "الجري على الجدران", "حركة", "الحركة", "اندفاع", "داش",
      "تزحلق", "انزلاق", "تسلق", "ركض", "باركور", "طيران", "سباحة", "مراوغة", "هجوم", "قتال",
      "إطلاق نار", "تصويب", "مستوى", "نقاط", "عملات", "صحة", "طاقة", "اصطدام", "فيزياء", "جاذبية", "كاميرا",
      "واقعي", "واقعية", "عشب", "تضاريس", "إضاءة", "ظلال"
    ],
    uiKeywords: [
      "ui", "ux", "menu", "hud", "screen", "button", "buttons", "color", "colors", "colour",
      "theme", "dark mode", "light mode", "design", "layout", "style", "styling", "interface",
      "overlay", "popup", "modal", "icon", "icons", "bar", "health bar", "stamina bar",
      "minimap", "scoreboard", "leaderboard", "font", "text", "header", "footer", "card",
      "واجهة", "قائمة", "زر", "أزرار", "تصميم", "لون", "ألوان", "شاشة", "مظهر", "شكل",
      "شريط", "خط", "تنسيق", "داكن", "فاتح", "أيقونة"
    ]
  },

  // Casual-to-technical phrasing rules (upgrades beginner words into engineering terminology)
  technicalRules: {
    en: [
      // Visual / polish phrases (good, better, nice are embraced and upgraded!)
      [/\bmake\s+(?:it|this|the\s+\w+)\s+look\s+(?:much\s+)?(?:better|nice|nicer|good|pretty|clean|cleaner|modern)\b/gi, "refine the visual hierarchy, alignment, contrast, and spacing of the UI"],
      [/\blook(?:s)?\s+(?:better|nice|nicer|good|pretty|clean|cleaner|modern)\b/gi, "achieve a refined visual hierarchy with balanced spacing and WCAG-compliant contrast"],
      [/\bfeel(?:s)?\s+(?:better|good|nice|smoother)\b/gi, "deliver responsive, tuned feedback and smooth interpolation"],
      [/\b(?:much\s+)?better\b/gi, "more robust, responsive, and well-structured"],
      [/\b(?:really\s+)?nice(?:r)?\b/gi, "visually polished and cohesive"],
      [/\b(?:really\s+)?good\b/gi, "well-engineered and reliable"],
      [/\bcleaner\b/gi, "more minimal and structured"],
      [/\bprettier\b|\bpretty\b/gi, "visually refined"],
      [/\bsmoother\b/gi, "frame-rate independent with smooth easing/interpolation"],

      // Bug & performance phrases
      [/\bis\s+broken\s+and\s+does\s+nothing\b/gi, "is non-responsive and fails to invoke its expected event handler"],
      [/\bdoes\s+nothing\b/gi, "fails to trigger any state update or event handler"],
      [/\b(?:doesn't|doesnt|does\s+not)\s+work\b/gi, "fails to execute the expected runtime behavior"],
      [/\bnot\s+working\b/gi, "failing to execute as specified"],
      [/\bis\s+broken\b/gi, "exhibits a runtime defect"],
      [/\btoo\s+slow\b|\blaggy\b|\blags\b/gi, "experiencing frame-time bottlenecks and main-thread latency"],
      [/\bfreezes\b|\bgets\s+stuck\b/gi, "encounters a state deadlock or unhandled blocking loop"],
      [/\bcrashes\b/gi, "terminates with an unhandled runtime exception"],

      // Mobile & interaction phrases
      [/\bon\s+my\s+phone\b|\bon\s+phones\b|\bon\s+mobile\b/gi, "on mobile viewports (≤ 480px) with touch input"],
      [/\bwhen\s+i\s+(?:tap|click)\s+it\b/gi, "upon user pointer/touch activation"],
      [/\bwhen\s+someone\s+clicks\b|\bwhen\s+a\s+user\s+clicks\b/gi, "on user click/tap interaction"],
      [/\bpop\s*up\b|\bpops\s+up\b/gi, "render an accessible modal dialog"],
      [/\bremembers?\s+(?:the\s+)?(?:choice|setting|it)\b/gi, "persist the user preference via localStorage"],
      [/\bbigger\s+buttons\b/gi, "larger interactive controls (minimum 44px touch targets)"],

      // Game-dev upgrades (strictly matched to each specific mechanic — zero cross-feature leakage)
      [/\bmake\s+(?:it|the\s+game|my\s+game|this)\s+(?:more\s+)?realistic\b/gi, "upgrade the visual, environmental, and animation realism while maintaining smooth playable frame rates"],
      [/\b(?:more\s+)?realistic\b|\bphotorealistic\b|\blifelike\b/gi, "visually realistic and grounded with natural lighting, detail, and fluid motion"],
      [/\bwall[\s-]?climbing\b|\bwall[\s-]?climb\b/gi, "a wall-climbing movement state with climbable-wall detection, vertical climb velocity, and clean dismount"],
      [/\bwall[\s-]?running\b|\bwall[\s-]?run\b/gi, "a wall-running movement state with lateral wall detection, reduced wall gravity, and wall-jump exit impulse"],
      [/\b(?:a\s+)?double\s+jump\b/gi, "a double-jump mechanic that allows one extra midair jump and resets when touching the ground"],
      [/\b(?:a\s+)?dash(?:ing)?\b/gi, "a directional burst-velocity dash with configurable duration and cooldown"],
      [/\bslid(?:e|ing)\b/gi, "a momentum-preserving crouch-slide movement state with friction decay"],
      [/\bplayer\s+jump\b/gi, "the player controller's vertical jump impulse and gravity curve"],
      [/\bcollecting\s+coins\b/gi, "triggering coin pickup collision detection"],
      [/\bscore\s+not\s+updating\b/gi, "the HUD score state failing to synchronize on pickup events"],
      [/\bmain\s+menu\b/gi, "the primary title/navigation menu screen"]
    ],
    ar: [
      [/اجعل\s+(.+?)\s+(?:حلوة|حلو|أحسن|احسن|أفضل|افضل|جميلة|جميل)/g, "حسّن التسلسل البصري وتناسق الألوان والمسافات في $1"],
      [/أحسن\s+وأكثر\s+سلاسة/g, "أكثر استجابة وسلاسة مع حركة متوازنة ومستقلة عن معدل الإطارات"],
      [/\b(?:أحسن|احسن|أفضل|افضل)\b/g, "أكثر كفاءة واستقراراً وتنظيماً"],
      [/(?:حلوة|حلو|جميلة|جميل)/g, "متناسقة بصرياً وذات واجهة مصقولة"],
      [/(?:مرتبة|مرتب)/g, "منظمة بوضوح وفق نظام تصميم متسق"],
      [/خربان\s+ولا\s+يعمل/g, "لا يستجيب للحدث البرمجي ويفشل في تنفيذ الإجراء المتوقع"],
      [/لا\s+يعمل|ما\s+يشتغل|لا\s+يستجيب/g, "يفشل في تنفيذ الاستجابة البرمجية وتحديث الحالة المتوقعة"],
      [/من\s+الجوال|على\s+الجوال/g, "على شاشات الهواتف المحمولة (≤ 480px) مع دعم اللمس"],
      [/قفزة\s+مزدوجة/g, "آلية القفز المزدوج في الهواء مع إعادة ضبط عدّاد القفز عند ملامسة الأرض"],
      [/حركة\s+القفز/g, "فيزياء القفز ومنحنى الجاذبية في وحدة تحكم اللاعب"],
      [/القائمة\s+الرئيسية/g, "واجهة القائمة الرئيسية للتنقل"]
    ]
  },

  // Rule-based scope-overload warning lists (vague words like good/better/nice are now allowed!)
  warnings: {
    // Vague English words & phrases
    vagueEn: [
      "better",
      "nice",
      "nicer",
      "good",
      "cool",
      "awesome",
      "amazing",
      "pretty",
      "beautiful",
      "modern",
      "clean",
      "cleaner",
      "sleek",
      "professional",
      "simple",
      "simpler",
      "easy",
      "fast",
      "faster",
      "improve",
      "improved",
      "fix it",
      "stuff",
      "things",
      "something",
      "somehow",
      "user-friendly",
      "intuitive",
      "etc"
    ],

    // Vague Arabic words & phrases
    vagueAr: [
      "أفضل",
      "افضل",
      "أحسن",
      "احسن",
      "حلو",
      "حلوة",
      "جميل",
      "جميلة",
      "رائع",
      "رائعة",
      "ممتاز",
      "ممتازة",
      "كويس",
      "كويسة",
      "زين",
      "زينة",
      "مرتب",
      "مرتبة",
      "نظيف",
      "نظيفة",
      "حديث",
      "حديثة",
      "عصري",
      "عصرية",
      "بسيط",
      "بسيطة",
      "سهل",
      "سهلة",
      "احترافي",
      "احترافية",
      "أشياء",
      "اشياء",
      "شغلات",
      "إلخ",
      "الخ",
      "حسّن",
      "حسن",
      "ظبط",
      "ضبط"
    ],

    // Multi-task connectors in English & Arabic
    scopeConnectorsEn: [
      "and also",
      "also",
      "plus",
      "as well as",
      "on top of that",
      "another thing",
      "while you're at it",
      "in addition"
    ],
    scopeConnectorsAr: [
      "وكمان",
      "كمان",
      "وأيضا",
      "وأيضاً",
      "أيضا",
      "أيضاً",
      "كذلك",
      "بالإضافة",
      "بالاضافة",
      "وبعدين",
      "وغير كذا"
    ],

    // Distinct action verbs that signal multiple tasks when 3+ appear together
    actionVerbsEn: [
      "add",
      "build",
      "create",
      "fix",
      "redesign",
      "change",
      "update",
      "remove",
      "delete",
      "move",
      "replace",
      "refactor",
      "integrate"
    ],
    actionVerbsAr: [
      "أضف",
      "اضف",
      "ابن",
      "ابني",
      "أنشئ",
      "انشئ",
      "أصلح",
      "اصلح",
      "صلح",
      "غيّر",
      "غير",
      "عدّل",
      "عدل",
      "احذف",
      "أزل",
      "ازل",
      "انقل",
      "استبدل",
      "صمم"
    ]
  }
};
