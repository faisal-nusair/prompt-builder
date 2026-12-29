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
      uploadLabel: "3. Upload a game file (optional)",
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
        file: "Attach a game or project file if you want the prompt to reference your exact code.",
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
      uploadHint: "Attach a script, scene, config, or asset from your game. It stays 100% on your device.",
      uploadDropText: "Click to choose a file or drag and drop it here",
      uploadSubtext: "Supports code (.js, .cs, .gd, .py, .lua, .html, .json) or any game file",
      uploadRemoveBtn: "Remove",
      uploadIncludeCodeLabel: "Include file code inside the prompt",
      startBtn: "Start Questions",
      validationNeedIdea: "Please describe what you want to do first.",

      // Task types
      types: {
        feature: {
          title: "New Feature",
          desc: "Add something new that doesn't exist yet."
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
          feature: "Engineering Task Specification — Feature Implementation",
          bug: "Engineering Task Specification — Bug Investigation & Fix",
          design: "Engineering Task Specification — UI/UX & Visual Refinement"
        },
        roleGame: "Act as a senior game developer and software engineer. Deliver a clean, maintainable implementation for the following {taskType}.",
        roleWeb: "Act as a senior frontend and software engineer. Deliver a clean, maintainable implementation for the following {taskType}.",
        objective: "Technical Objective",
        objectiveLead: {
          feature: "Architect and implement the requested functionality: {summary}",
          bug: "Diagnose the root cause and ship a targeted fix for the reported defect: {summary}",
          design: "Execute a focused UI/UX and visual polish pass: {summary}"
        },
        attachedFile: "Attached Game / Project Context",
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
          gameMovement: [
            "Model behavior with an explicit state machine (clean entry, active, and exit conditions) so movement states never conflict or lock the player.",
            "Expose key tuning parameters at the top of the script/Inspector (speed, gravity scale, detection distance, duration, cooldown, exit impulse) for rapid playtesting.",
            "Handle physics & collision edge cases: frame-rate independent delta-time, wall/surface layer masks, exit re-attach lockout so the player does not immediately re-stick, and zero wall/floor clipping."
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
        taskTypeLabels: {
          feature: "new feature",
          bug: "bug fix",
          design: "design & UI update"
        },
        details: "Technical Requirements",
        constraints: "Engineering Standards & Constraints",
        rulesByType: {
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
      uploadLabel: "3. ارفع ملفاً من لعبتك (اختياري)",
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
        file: "ارفع ملفاً من لعبتك أو مشروعك إذا أردت أن يعتمد الأمر على كودك الفعلي.",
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
      uploadHint: "أرفق ملف كود أو مشهد أو إعدادات من لعبتك. يبقى الملف محلياً 100% على جهازك.",
      uploadDropText: "اضغط لاختيار ملف أو اسحبه وأفلته هنا",
      uploadSubtext: "يدعم ملفات الكود (.js, .cs, .gd, .py, .lua, .html, .json) أو أي ملف لعبة",
      uploadRemoveBtn: "إزالة",
      uploadIncludeCodeLabel: "تضمين كود الملف داخل الأمر",
      startBtn: "ابدأ الأسئلة",
      validationNeedIdea: "من فضلك صف ما تريد القيام به أولاً.",

      // Task types
      types: {
        feature: {
          title: "ميزة جديدة",
          desc: "إضافة شيء جديد غير موجود حالياً."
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
          feature: "مواصفات المهمة الهندسية — تنفيذ ميزة جديدة",
          bug: "مواصفات المهمة الهندسية — تشخيص وإصلاح خطأ برمجي",
          design: "مواصفات المهمة الهندسية — تحسين واجهة وتجربة المستخدم"
        },
        roleGame: "تصرّف كمطور ألعاب ومهندس برمجيات خبير. قدّم تنفيذاً نظيفاً وقابلاً للصيانة للمهمة التالية ({taskType}).",
        roleWeb: "تصرّف كمهندس واجهات وبرمجيات خبير. قدّم تنفيذاً نظيفاً وقابلاً للصيانة للمهمة التالية ({taskType}).",
        objective: "الهدف التقني",
        objectiveLead: {
          feature: "تصميم وتنفيذ الوظيفة المطلوبة: {summary}",
          bug: "تشخيص السبب الجذري وتطبيق إصلاح دقيق للخلل المُبلّغ عنه: {summary}",
          design: "تنفيذ تحسين مركز على التصميم البصري وتجربة المستخدم: {summary}"
        },
        attachedFile: "سياق ملف اللعبة / المشروع المرفق",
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
          gameMovement: [
            "صمّم الحركة باستخدام آلة حالة واضحة (شروط دخول ونشاط وخروج محددة) لمنع تعارض الحالات أو تعليق اللاعب.",
            "ضع معاملات الضبط الأساسية في أعلى السكربت أو Inspector (السرعة، الجاذبية، مسافة الفحص، المدة، التهدئة، قوة الدفع) لتسهيل التجربة.",
            "عالج الحالات الحدية للفيزياء والاصطدام: حركة مستقلة عن معدل الإطارات (delta-time)، فحص طبقات الجدران (Layer Masks)، ومنع إعادة الالتصاق الفوري بعد القفز، وبدون أي اختراق للجدران."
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
        taskTypeLabels: {
          feature: "ميزة جديدة",
          bug: "إصلاح خطأ برمجي",
          design: "تحديث تصميم وواجهة"
        },
        details: "المتطلبات التقنية",
        constraints: "المعايير والقيود الهندسية",
        rulesByType: {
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

  // Questions asked one at a time, with multiple-choice options + custom typing
  questions: {
    feature: [
      {
        id: "featuresToAdd",
        optional: false,
        multi: true,
        gameAware: true,
        en: {
          question: "Which features or mechanics do you want to include?",
          hint: "Select everything you want built, or choose Custom to describe your own.",
          placeholder: "e.g., Add a stamina bar that drains when sprinting and regenerates after 2 seconds.",
          promptLabel: "Requested Features & Mechanics",
          choices: [
            { id: "save", label: "Save & load user progress", tech: "Implement persistent state serialization (localStorage or save-slot storage) so user progress survives reloads" },
            { id: "feedback", label: "Instant visual & sound feedback", tech: "Trigger responsive UI/audio feedback states on every key user action" },
            { id: "controls", label: "Keyboard & mobile touch support", tech: "Support both desktop keyboard/mouse bindings and touch-friendly mobile controls (≥44px hit targets)" },
            { id: "settings", label: "Toggleable settings / options", tech: "Expose clean user-configurable settings with immediate live updates" },
            { id: "validation", label: "Error handling & empty states", tech: "Add input validation, defensive edge-case guards, and clear fallback/empty states" }
          ],
          gameChoices: [
            { id: "physics", label: "Responsive controls & physics polish", tech: "Tune player movement responsiveness with frame-rate independent physics, coyote time, and input buffering" },
            { id: "hud", label: "Score, health & HUD tracking", tech: "Implement reactive HUD state synchronization for score, health, and player status indicators" },
            { id: "juice", label: "Sound effects, particles & screen feedback", tech: "Add audio triggers, particle effects, and subtle camera/visual feedback on key gameplay events" },
            { id: "save", label: "Save / load game progress", tech: "Implement reliable save-state serialization to persist levels, high scores, and unlocks" },
            { id: "touch", label: "Mobile touch controls", tech: "Add responsive on-screen touch controls or gesture input for mobile viewports" }
          ]
        },
        ar: {
          question: "ما الميزات أو الآليات التي تريد إضافتها؟",
          hint: "اختر كل ما تريد تنفيذه، أو اختر 'مخصص' لكتابة فكرتك الخاصة.",
          placeholder: "مثال: إضافة شريط طاقة ينقص عند الركض ويمتلئ تلقائياً بعد ثانيتين.",
          promptLabel: "الميزات والآليات المطلوبة",
          choices: [
            { id: "save", label: "حفظ واسترجاع التقدم تلقائياً", tech: "تطبيق حفظ مستمر للحالة (مثل localStorage) لضمان بقاء التقدم بعد إعادة التحميل" },
            { id: "feedback", label: "استجابة بصرية وصوتية فورية", tech: "إضافة مؤشرات استجابة بصرية وصوتية واضحة عند كل تفاعل رئيسي للمستخدم" },
            { id: "controls", label: "دعم لوحة المفاتيح ولمس الجوال", tech: "دعم اختصارات لوحة المفاتيح على الكمبيوتر وعناصر تحكم مناسبة للمس على الجوال (≥44px)" },
            { id: "settings", label: "إعدادات وخيارات قابلة للتبديل", tech: "توفير إعدادات مرنة للمستخدم تنعكس فوراً على الواجهة" },
            { id: "validation", label: "معالجة الأخطاء والحالات الفارغة", tech: "إضافة تحقق من المدخلات وحماية للحالات الحدية مع رسائل واضحة" }
          ],
          gameChoices: [
            { id: "physics", label: "تحكم سريع وفيزياء متوازنة", tech: "ضبط استجابة تحكم اللاعب بفيزياء مستقلة عن معدل الإطارات مع تحسين توقيت القفز والحركة" },
            { id: "hud", label: "نظام نقاط وصحة وواجهة لعب (HUD)", tech: "بناء تزامن فوري لواجهة اللعب (HUD) لعرض النقاط والصحة وحالة اللاعب" },
            { id: "juice", label: "مؤثرات صوتية وبصرية عند التفاعل", tech: "إضافة مؤثرات صوتية وجسيمات وتغذية راجعة بصرية عند الأحداث المهمة في اللعب" },
            { id: "save", label: "حفظ واسترجاع تقدم اللعبة", tech: "تطبيق نظام حفظ موثوق للمراحل وأعلى النقاط والإنجازات" },
            { id: "touch", label: "أزرار تحكم باللمس للجوال", tech: "إضافة أزرار تحكم متجاوبة باللمس على الشاشة لأجهزة الهواتف" }
          ]
        }
      },
      {
        id: "designPolish",
        optional: false,
        multi: true,
        uiOnly: true,
        en: {
          question: "What design & visual style do you want to perfect it?",
          hint: "Pick the look and polish details you want applied.",
          placeholder: "e.g., Crisp white background with bold neon-blue highlights and rounded cards.",
          promptLabel: "Design & Visual Specification",
          choices: [
            { id: "minimal", label: "Clean minimal layout & generous spacing", tech: "Use a clean, uncluttered layout with consistent spacing tokens and clear visual hierarchy" },
            { id: "motion", label: "Smooth animations & hover transitions", tech: "Apply subtle, GPU-friendly CSS/UI transitions (150–250ms ease) on hover, focus, and state changes" },
            { id: "theme", label: "Light & dark mode color harmony", tech: "Define semantic color variables with WCAG AA contrast across both light and dark themes" },
            { id: "mobile", label: "Phone-first responsive layout", tech: "Design mobile-first layouts that stack cleanly at 360px–480px and expand gracefully on desktop" },
            { id: "bold", label: "Bold, crisp typography & clear buttons", tech: "Establish strong typographic hierarchy and high-contrast primary/secondary action buttons" }
          ]
        },
        ar: {
          question: "ما اللمسات التصميمية التي تريدها لإتقان الشكل؟",
          hint: "اختر تفاصيل التصميم والمظهر التي تناسب مشروعك.",
          placeholder: "مثال: خلفية بيضاء نقية مع ألوان زرقاء بارزة وبطاقات بحواف دائرية.",
          promptLabel: "مواصفات التصميم والمظهر",
          choices: [
            { id: "minimal", label: "تصميم بسيط ونظيف بمسافات مريحة", tech: "اعتماد تخطيط نظيف وغير مزدحم مع مسافات متناسقة وتسلسل بصري واضح" },
            { id: "motion", label: "حركات ناعمة وتأثيرات انتقال سلسة", tech: "إضافة انتقالات وحركات خفيفة وسلسة (150–250ms) عند التمرير وتغيير الحالة" },
            { id: "theme", label: "تناسق ألوان للوضع الفاتح والداكن", tech: "استخدام متغيرات ألوان متناسقة بتباين عالٍ مريح للقراءة في الوضعين الفاتح والداكن" },
            { id: "mobile", label: "تصميم متجاوب مثالي للجوال", tech: "بناء تخطيط يبدأ من الجوال (360px–480px) ويتوسع بسلاسة على شاشات الكمبيوتر" },
            { id: "bold", label: "خطوط واضحة وأزرار بارزة سهلة الضغط", tech: "توضيح تدرج الخطوط والعناوين مع أزرار رئيسية وثانوية عالية الوضوح" }
          ]
        }
      },
      {
        id: "gameTrigger",
        optional: false,
        multi: true,
        gameGameplayOnly: true,
        en: {
          question: "How should the player trigger and feel this movement/mechanic?",
          hint: "Pick the input feel and physics behavior you want, or type your own.",
          placeholder: "e.g., Automatically attach when jumping near a wall, tilt camera slightly, and launch off when pressing Space.",
          promptLabel: "Input Trigger & Gameplay Feel",
          choices: [
            { id: "autoDetect", label: "Trigger automatically on contact / proximity", tech: "Activate automatically via raycast or collision detection when the player meets the surface or condition" },
            { id: "keyPress", label: "Dedicated button / key press (e.g. Shift, Space, E)", tech: "Bind to a dedicated input action with input buffering for crisp activation" },
            { id: "holdRelease", label: "Hold to sustain, release to cancel", tech: "Maintain the active state while input is held and transition cleanly back to normal movement on release" },
            { id: "momentum", label: "Preserve momentum + smooth camera tilt/feedback", tech: "Preserve entry velocity/momentum and apply subtle camera tilt or FOV interpolation for strong game feel" },
            { id: "cooldown", label: "Limit duration or add a short cooldown", tech: "Enforce a configurable max duration or cooldown timer that resets cleanly on ground contact" }
          ]
        },
        ar: {
          question: "كيف يجب أن يُفعّل اللاعب هذه الحركة أو الآلية ويشعر بها؟",
          hint: "اختر أسلوب التحكم والإحساس الفيزيائي المناسب، أو اكتب اختيارك.",
          placeholder: "مثال: الالتصاق تلقائياً عند القفز بجانب جدار مع إمالة خفيفة للكاميرا والانطلاق عند الضغط على مسافة.",
          promptLabel: "طريقة التفعيل وإحساس اللعب",
          choices: [
            { id: "autoDetect", label: "تفعيل تلقائي عند ملامسة السطح أو الاقتراب", tech: "تفعيل الحالة تلقائياً عبر فحص الأشعة (Raycast) أو الاصطدام عند تحقق الشرط" },
            { id: "keyPress", label: "زر مخصص (مثل Shift أو Space أو E)", tech: "ربط الآلية بمدخل زر مخصص مع تخزين مؤقت للإدخال (Input Buffering) لاستجابة فورية" },
            { id: "holdRelease", label: "الضغط المستمر للاستمرار والإفلات للإلغاء", tech: "إبقاء الحالة نشطة أثناء الاستمرار بالضغط والعودة السلسة للحركة العادية عند الإفلات" },
            { id: "momentum", label: "الحفاظ على الزخم + إمالة خفيفة للكاميرا", tech: "الحفاظ على سرعة وزخم اللاعب مع إمالة سلسة للكاميرا لإحساس لعب احترافي" },
            { id: "cooldown", label: "تحديد مدة قصوى أو وقت تهدئة قصير", tech: "إضافة مدة قصوى أو مؤقت تهدئة قابل للتعديل يُعاد ضبطه عند ملامسة الأرض" }
          ]
        }
      },
      {
        id: "where",
        optional: false,
        multi: false,
        uiOnly: true,
        en: {
          question: "Where should this feature live?",
          hint: "Pick the main area or type the exact screen/file.",
          placeholder: "e.g., Inside the main gameplay HUD and pause menu.",
          promptLabel: "Target Module & Placement",
          choices: [
            { id: "main", label: "Main screen / gameplay view", tech: "Integrate directly into the primary screen / active gameplay view" },
            { id: "header", label: "Top navigation bar / header", tech: "Mount inside the persistent top header / navigation bar component" },
            { id: "modal", label: "Popup menu / modal panel", tech: "Render inside an accessible, dismissible modal or overlay panel" },
            { id: "dedicated", label: "Its own dedicated section or screen", tech: "Create a dedicated, self-contained view or screen route for this feature" }
          ]
        },
        ar: {
          question: "أين يجب أن تظهر هذه الميزة؟",
          hint: "اختر المكان الرئيسي أو اكتب اسم الشاشة أو الملف.",
          placeholder: "مثال: داخل شاشة اللعب الرئيسية وقائمة الإيقاف المؤقت.",
          promptLabel: "الموضع والوحدة المستهدفة",
          choices: [
            { id: "main", label: "الشاشة الرئيسية / شاشة اللعب", tech: "دمج الميزة مباشرة داخل الشاشة الرئيسية أو مشهد اللعب النشط" },
            { id: "header", label: "الشريط العلوي (Header)", tech: "إضافة الميزة داخل شريط التنقل العلوي الثابت" },
            { id: "modal", label: "نافذة منبثقة / قائمة جانبية", tech: "عرض الميزة داخل نافذة منبثقة (Modal) سهلة الفتح والإغلاق" },
            { id: "dedicated", label: "قسم أو صفحة مستقلة خاصة بها", tech: "إنشاء قسم أو شاشة مستقلة مخصصة لهذه الميزة" }
          ]
        }
      },
      {
        id: "done",
        optional: false,
        multi: true,
        gameAware: true,
        en: {
          question: "How will you know it's perfected and done?",
          hint: "Select your quality checks or add your own test.",
          placeholder: "e.g., Player can wall run smoothly across gaps and jump off without clipping.",
          promptLabel: "Acceptance & Verification Criteria",
          choices: [
            { id: "zeroErrors", label: "Zero console or runtime errors", tech: "Runs cleanly with zero unhandled exceptions or console warnings" },
            { id: "mobileOk", label: "Works smoothly on phones & desktop", tech: "Verified across both narrow mobile viewports (390px) and desktop browsers with no overflow" },
            { id: "persists", label: "State & settings stay saved on reload", tech: "User state persists accurately across page refreshes or restarts" },
            { id: "noBreak", label: "Existing features still work untouched", tech: "All previously working flows and UI elements remain regression-free" }
          ],
          gameChoices: [
            { id: "noClip", label: "No clipping through walls, floors, or getting stuck", tech: "Verified collision boundaries prevent wall/floor clipping and never leave the player stuck in a locked state" },
            { id: "fpsIndep", label: "Feels identical and smooth at any frame rate", tech: "Movement and physics remain consistent across varying frame rates using delta-time" },
            { id: "cleanReset", label: "Cleanly transitions back to idle / run / jump", tech: "State machine transitions cleanly back to grounded/airborne movement on exit or landing" },
            { id: "zeroErrors", label: "Zero console or engine runtime errors", tech: "Executes cleanly with zero null-reference exceptions or engine warnings" }
          ]
        },
        ar: {
          question: "كيف ستتأكد أنها مكتملة ومتقنة؟",
          hint: "اختر معايير التحقق أو اكتب اختبارك الخاص.",
          placeholder: "مثال: يستطيع اللاعب الجري على الجدار والقفز منه بسلاسة دون أي اختراق.",
          promptLabel: "معايير القبول والتحقق",
          choices: [
            { id: "zeroErrors", label: "بدون أي أخطاء برمجية في الكونسول", tech: "يعمل بسلاسة تامة دون أي أخطاء وقت التشغيل أو تحذيرات في الكونسول" },
            { id: "mobileOk", label: "يعمل بسلاسة على الجوال والكمبيوتر", tech: "تم التحقق من التوافق التام على شاشات الجوال (390px) والكمبيوتر بدون تمرير أفقي" },
            { id: "persists", label: "تبقى الإعدادات والتقدم محفوظة بعد التحديث", tech: "تستمر حالة المستخدم محفوظة بدقة بعد إعادة تحميل الصفحة أو إعادة التشغيل" },
            { id: "noBreak", label: "لا تتأثر الميزات الحالية بأي عطل", tech: "بقاء جميع الوظائف والواجهات السابقة تعمل بنفس الكفاءة دون تراجع" }
          ],
          gameChoices: [
            { id: "noClip", label: "بدون اختراق للجدران أو الأرضية أو تعليق اللاعب", tech: "التحقق من حدود الاصطدام لمنع اختراق الجدران أو بقاء اللاعب عالقاً في حالة مغلقة" },
            { id: "fpsIndep", label: "ثابت وسلس على أي معدل إطارات (FPS)", tech: "ثبات سرعة الحركة والفيزياء عبر مختلف معدلات الإطارات باستخدام delta-time" },
            { id: "cleanReset", label: "العودة السلسة للمشي والقفز العادي بعد الانتهاء", tech: "انتقال نظيف لآلة الحالة (State Machine) نحو الحركة العادية عند الهبوط أو الإلغاء" },
            { id: "zeroErrors", label: "بدون أي أخطاء تشغيل في المحرك", tech: "تنفيذ نظيف بدون أي أخطاء null-reference أو تحذيرات في المحرك" }
          ]
        }
      }
    ],

    bug: [
      {
        id: "actual",
        optional: false,
        multi: true,
        en: {
          question: "What is happening right now? (The bug)",
          hint: "Pick what best matches the issue, or type exact details.",
          placeholder: "e.g., Tapping the Start button does nothing on iPhone Safari.",
          promptLabel: "Observed Defect",
          choices: [
            { id: "noResponse", label: "Button or control does nothing", tech: "Interactive control fails to invoke its click/touch event handler or trigger state transitions" },
            { id: "wrongState", label: "Data / score / screen doesn't update", tech: "UI or HUD state fails to re-render or synchronize after the underlying data mutates" },
            { id: "crash", label: "App freezes, lags, or crashes", tech: "Runtime execution encounters an unhandled exception, infinite loop, or severe frame-rate bottleneck" },
            { id: "layoutBroken", label: "Layout looks broken or cut off", tech: "Visual elements overflow, overlap, or misalign on certain viewport widths" }
          ]
        },
        ar: {
          question: "ماذا يحدث حالياً؟ (المشكلة)",
          hint: "اختر أقرب وصف للخلل أو اكتب التفاصيل الدقيقة.",
          placeholder: "مثال: الضغط على زر البدء لا يفعل شيئاً على متصفح الجوال.",
          promptLabel: "الخلل المرصود حالياً",
          choices: [
            { id: "noResponse", label: "الزر أو التحكم لا يستجيب نهائياً", tech: "فشل عنصر التحكم في استدعاء معالج الحدث (Event Handler) أو تحديث الحالة" },
            { id: "wrongState", label: "البيانات أو النقاط أو الشاشة لا تتحدث", tech: "عدم تزامن واجهة المستخدم أو واجهة اللعب (HUD) بعد تغير البيانات" },
            { id: "crash", label: "التطبيق يعلق أو يبطئ أو ينهار", tech: "حدوث استثناء غير معالج أو حلقة مفرغة أو بطء شديد في الأداء" },
            { id: "layoutBroken", label: "التنسيق مكسور أو مقصوص على الشاشة", tech: "تداخل العناصر البصرية أو خروجها عن حدود الشاشة في بعض المقاسات" }
          ]
        }
      },
      {
        id: "expected",
        optional: false,
        multi: false,
        en: {
          question: "What should happen instead?",
          hint: "Choose the expected result or type your own.",
          placeholder: "e.g., It should immediately start the level and reset the score to 0.",
          promptLabel: "Expected Behavior",
          choices: [
            { id: "instantAction", label: "Trigger the action immediately & reliably", tech: "Invoke the target handler deterministically on both mouse and touch input with immediate feedback" },
            { id: "syncState", label: "Update the screen/HUD accurately right away", tech: "Synchronize state and re-render the affected UI/HUD immediately on every state change" },
            { id: "smoothPerf", label: "Run smoothly without freezing or errors", tech: "Execute cleanly with defensive null/bounds checks and smooth, non-blocking performance" },
            { id: "cleanLayout", label: "Fit cleanly on both phones and desktop", tech: "Render with clean responsive alignment and zero horizontal overflow across viewports" }
          ]
        },
        ar: {
          question: "ماذا يجب أن يحدث بدلاً من ذلك؟",
          hint: "اختر النتيجة الصحيحة المتوقعة أو اكتبها بنفسك.",
          placeholder: "مثال: يجب أن يبدأ المستوى فوراً ويعيد النقاط إلى 0.",
          promptLabel: "السلوك الصحيح المتوقع",
          choices: [
            { id: "instantAction", label: "تنفيذ الإجراء فوراً وبموثوقية", tech: "تشغيل الحدث المطلوب بدقة مع الماوس واللمس مع استجابة بصرية فورية" },
            { id: "syncState", label: "تحديث الشاشة أو النقاط بدقة وفوراً", tech: "مزامنة الحالة وإعادة رسم الواجهة المتأثرة فور حدوث أي تغيير" },
            { id: "smoothPerf", label: "العمل بسلاسة بدون تعليق أو أخطاء", tech: "تنفيذ الكود بسلاسة مع فحوصات دفاعية (Guards) تمنع الانهيار أو التجمّد" },
            { id: "cleanLayout", label: "الظهور بشكل سليم على الجوال والكمبيوتر", tech: "عرض متجاوب ومنظم بدون أي قص أو تمرير أفقي على جميع الشاشات" }
          ]
        }
      },
      {
        id: "repro",
        optional: false,
        multi: false,
        en: {
          question: "When does this bug happen?",
          hint: "Pick when you see it or write numbered steps.",
          placeholder: "e.g., 1. Open game on phone. 2. Collect a coin. 3. Score stays at 0.",
          promptLabel: "Reproduction Conditions",
          choices: [
            { id: "always", label: "Every time I click or trigger it", tech: "Reproduces 100% consistently on every user trigger" },
            { id: "mobileOnly", label: "Only on phones / small screens", tech: "Reproduces specifically on mobile viewports or touch devices" },
            { id: "afterReload", label: "After refreshing or restarting", tech: "Reproduces after page reload or state re-initialization" },
            { id: "sometimes", label: "Only after certain actions or edge cases", tech: "Reproduces intermittently under specific sequence or edge-case inputs" }
          ]
        },
        ar: {
          question: "متى يحدث هذا الخطأ؟",
          hint: "اختر متى يظهر أو اكتب خطوات التكرار.",
          placeholder: "مثال: 1. افتح اللعبة من الجوال. 2. اجمع عملة. 3. تبقى النقاط 0.",
          promptLabel: "شروط تكرار المشكلة",
          choices: [
            { id: "always", label: "في كل مرة أضغط أو أجرب فيها", tech: "يتكرر الخطأ بنسبة 100% عند كل محاولة تشغيل" },
            { id: "mobileOnly", label: "فقط على الجوال / الشاشات الصغيرة", tech: "يظهر الخلل تحديداً على شاشات الهواتف أو أجهزة اللمس" },
            { id: "afterReload", label: "بعد تحديث الصفحة أو إعادة التشغيل", tech: "يحدث بعد إعادة تحميل الصفحة أو إعادة تهيئة الحالة" },
            { id: "sometimes", label: "أحياناً بعد خطوات أو حالات معينة", tech: "يحدث في حالات حدية أو تسلسل محدد من المدخلات" }
          ]
        }
      },
      {
        id: "bugPolish",
        optional: true,
        multi: true,
        en: {
          question: "Want any extra polish or safety checks alongside the fix?",
          hint: "Optional — pick any extras to perfect it, or Skip.",
          placeholder: "e.g., Also show a clear error toast if something fails.",
          promptLabel: "Additional Polish & Safeguards",
          choices: [
            { id: "userFeedback", label: "Show clear feedback / error message", tech: "Display clear, user-friendly feedback or error messaging when invalid states occur" },
            { id: "guard", label: "Add guards so it won't break again", tech: "Add defensive null/type guards and boundary checks to prevent regression" },
            { id: "uiPolish", label: "Polish button & mobile tap feel", tech: "Ensure interactive controls have accessible focus states and 44px+ mobile touch targets" }
          ]
        },
        ar: {
          question: "هل تريد أي تحسينات إضافية أو حماية مع الإصلاح؟",
          hint: "اختياري — اختر ما يناسبك أو اضغط تخطي.",
          placeholder: "مثال: إظهار رسالة تنبيه واضحة للمستخدم عند حدوث خطأ.",
          promptLabel: "تحسينات وحماية إضافية",
          choices: [
            { id: "userFeedback", label: "إظهار رسالة واضحة للمستخدم", tech: "عرض رسائل تنبيه واضحة ومفهومة للمستخدم عند حدوث حالة غير صالحة" },
            { id: "guard", label: "إضافة حماية تمنع تكرار العطل", tech: "إضافة فحوصات دفاعية لمنع تكرار هذا الخطأ مستقبلاً" },
            { id: "uiPolish", label: "تحسين ملمس الأزرار على الجوال", tech: "ضمان وضوح حالة التركيز ومقاس لمس لا يقل عن 44px للأزرار" }
          ]
        }
      }
    ],

    design: [
      {
        id: "target",
        optional: false,
        multi: true,
        en: {
          question: "Which parts of the screen do you want to perfect?",
          hint: "Select one or more areas, or type a custom section.",
          placeholder: "e.g., The game over overlay and restart button.",
          promptLabel: "Target UI Areas",
          choices: [
            { id: "wholePage", label: "Overall page look & color theme", tech: "Global page theme tokens, surface colors, and overall visual cohesion" },
            { id: "header", label: "Top bar / navigation menu", tech: "Top navigation header layout, alignment, and action controls" },
            { id: "cards", label: "Cards, buttons & form inputs", tech: "Interactive cards, form controls, border radii, elevation, and button hierarchy" },
            { id: "hudMenu", label: "Game menu / HUD / overlays", tech: "Game title menu, HUD readability, and overlay panel styling" }
          ]
        },
        ar: {
          question: "ما الأجزاء التي تريد إتقان تصميمها؟",
          hint: "اختر جزءاً أو أكثر، أو اكتب القسم المحدد.",
          placeholder: "مثال: شاشة نهاية اللعبة وزر إعادة المحاولة.",
          promptLabel: "أجزاء الواجهة المستهدفة",
          choices: [
            { id: "wholePage", label: "المظهر العام وألوان الموقع بالكامل", tech: "تحديث متغيرات الألوان العامة وتناسق الخلفيات والهوية البصرية" },
            { id: "header", label: "الشريط العلوي / قائمة التنقل", tech: "تحسين ترتيب ومحاذاة الشريط العلوي وأزرار التنقل" },
            { id: "cards", label: "البطاقات والأزرار وحقول الإدخال", tech: "تحسين تناسق البطاقات والأزرار والحدود والظلال وحقول الكتابة" },
            { id: "hudMenu", label: "قائمة اللعبة / واجهة اللعب (HUD)", tech: "تطوير وضوح قائمة اللعبة وواجهة النقاط والنوافذ المنبثقة" }
          ]
        }
      },
      {
        id: "visuals",
        optional: false,
        multi: true,
        en: {
          question: "Which design upgrades do you want?",
          hint: "Pick all the visual styles you want combined, or type custom details.",
          placeholder: "e.g., Pure white background, soft shadows, and electric blue primary buttons.",
          promptLabel: "Visual & Design Upgrades",
          choices: [
            { id: "whiteClean", label: "Crisp all-white & minimal look", tech: "Use a pure white (#ffffff) surface palette with subtle neutral borders and generous whitespace" },
            { id: "darkMode", label: "Add / polish Dark Mode", tech: "Implement a high-contrast dark theme with semantic CSS custom properties and persistent toggle" },
            { id: "spacing", label: "Better spacing, alignment & typography", tech: "Apply a consistent spacing scale, crisp typographic hierarchy, and clean grid alignment" },
            { id: "animations", label: "Smooth hover & transition animations", tech: "Add subtle micro-interactions and smooth 150–250ms transitions on interactive elements" },
            { id: "contrast", label: "High contrast & larger readable buttons", tech: "Upgrade color contrast to WCAG AA+ and enforce comfortable 44px+ button targets" }
          ]
        },
        ar: {
          question: "ما التحسينات البصرية والتصميمية التي تريدها؟",
          hint: "اختر كل اللمسات التي تريد دمجها، أو اكتب تفاصيلك الخاصة.",
          placeholder: "مثال: خلفية بيضاء نقية، ظلال خفيفة، وأزرار رئيسية باللون الأزرق.",
          promptLabel: "التحسينات البصرية والتصميمية",
          choices: [
            { id: "whiteClean", label: "مظهر أبيض نقي وبسيط", tech: "استخدام خلفية بيضاء نقية (#ffffff) مع حدود هادئة ومساحات بيضاء مريحة" },
            { id: "darkMode", label: "إضافة أو تحسين الوضع الداكن", tech: "توفير وضع داكن عالي التباين باستخدام متغيرات CSS وحفظ تفضيل المستخدم" },
            { id: "spacing", label: "ترتيب المسافات والمحاذاة والخطوط", tech: "تطبيق نظام مسافات متسق وتدرج خطوط واضح ومحاذاة دقيقة للعناصر" },
            { id: "animations", label: "حركات ناعمة وتأثيرات عند التمرير", tech: "إضافة حركات دقيقة وانتقالات سلسة (150–250ms) عند التفاعل مع العناصر" },
            { id: "contrast", label: "تباين عالٍ وأزرار أكبر وأوضح", tech: "رفع تباين الألوان لسهولة القراءة مع أزرار واضحة لا يقل ارتفاعها عن 44px" }
          ]
        }
      },
      {
        id: "designFeatures",
        optional: true,
        multi: true,
        en: {
          question: "Any interactive features to add while perfecting the design?",
          hint: "Optional — add small UX upgrades, or Skip.",
          placeholder: "e.g., Add a live preview badge when changing colors.",
          promptLabel: "Interactive UX Enhancements",
          choices: [
            { id: "themeSwitch", label: "Dark / Light mode switch", tech: "Include an accessible theme toggle button persisted in localStorage" },
            { id: "toast", label: "Instant confirmation feedback", tech: "Show subtle inline confirmation states on button actions (e.g., Copied / Saved)" },
            { id: "keyboard", label: "Keyboard focus & shortcut polish", tech: "Ensure crisp :focus-visible rings and smooth keyboard navigation" }
          ]
        },
        ar: {
          question: "هل تريد إضافة أي ميزات تفاعلية أثناء تحسين التصميم؟",
          hint: "اختياري — أضف تحسينات تجربة مستخدم أو اضغط تخطي.",
          placeholder: "مثال: إظهار معاينة فورية عند تغيير الألوان.",
          promptLabel: "تحسينات تفاعلية لتجربة المستخدم",
          choices: [
            { id: "themeSwitch", label: "زر التبديل بين الوضع الفاتح والداكن", tech: "إضافة زر تبديل مظهر يحفظ اختيار المستخدم تلقائياً في المتصفح" },
            { id: "toast", label: "رسالة تأكيد فورية عند الضغط", tech: "إظهار حالة تأكيد فورية وواضحة عند تنفيذ الإجراءات (مثل تم النسخ أو تم الحفظ)" },
            { id: "keyboard", label: "دعم التنقل والتركيز بلوحة المفاتيح", tech: "تحسين مؤشرات التركيز (:focus-visible) وسهولة التنقل بلوحة المفاتيح" }
          ]
        }
      },
      {
        id: "mobile",
        optional: false,
        multi: false,
        en: {
          question: "How should it adapt on phones vs. desktop?",
          hint: "Choose your responsive layout behavior or type custom rules.",
          placeholder: "e.g., 1 column on phones, 3 columns on desktop, sticky bottom action bar.",
          promptLabel: "Responsive Breakpoint Behavior",
          choices: [
            { id: "stack", label: "Stack into 1 column on phones, multi-column on desktop", tech: "Use a single-column stacked layout on mobile (≤640px) expanding to a multi-column grid on desktop" },
            { id: "fullButtons", label: "Full-width easy-to-tap buttons on phones", tech: "Make primary CTA buttons full-width (≥46px height) on narrow mobile screens for thumb reachability" },
            { id: "compact", label: "Keep the same clean card layout, scaled cleanly", tech: "Preserve a centered card container with fluid padding and zero horizontal overflow down to 360px" }
          ]
        },
        ar: {
          question: "كيف يجب أن يتجاوب على الجوال مقارنة بالكمبيوتر؟",
          hint: "اختر أسلوب التجاوب المناسب أو اكتب قواعدك الخاصة.",
          placeholder: "مثال: عمود واحد على الجوال و3 أعمدة على الكمبيوتر.",
          promptLabel: "سلوك التجاوب بين الجوال والكمبيوتر",
          choices: [
            { id: "stack", label: "عمود واحد على الجوال وعدة أعمدة على الكمبيوتر", tech: "اعتماد عمود واحد متراص على الجوال (≤640px) وشبكة متعددة الأعمدة على الكمبيوتر" },
            { id: "fullButtons", label: "أزرار بعرض كامل سهلة الضغط على الجوال", tech: "جعل الأزرار الرئيسية بعرض كامل وارتفاع مريح (≥46px) على شاشات الهواتف" },
            { id: "compact", label: "نفس البطاقة المنظمة بحجم متناسب مع الشاشة", tech: "الحفاظ على بطاقة متمركزة بحواف مرنة دون أي تمرير أفقي حتى عرض 360px" }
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

  // Auto-detection rules (determines Bug Fix vs Design Change vs New Feature from user text)
  classifier: {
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
      "لعبة", "اللعبة", "لاعب", "اللاعب", "شخصية", "الشخصية", "عدو", "أعداء", "وحش", "سلاح",
      "قفز", "قفزة", "جري على الجدار", "الجري على الجدران", "حركة", "الحركة", "اندفاع", "داش",
      "تزحلق", "انزلاق", "تسلق", "ركض", "باركور", "طيران", "سباحة", "مراوغة", "هجوم", "قتال",
      "إطلاق نار", "تصويب", "مستوى", "نقاط", "عملات", "صحة", "طاقة", "اصطدام", "فيزياء", "جاذبية", "كاميرا"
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

      // Game-dev upgrades
      [/\bwall[\s-]?running\b|\bwall[\s-]?run\b/gi, "a wall-running movement state with lateral wall raycast/collision detection, reduced wall gravity, and directional wall-jump impulse"],
      [/\b(?:a\s+)?double\s+jump\b/gi, "two-stage airborne jump mechanic with jump-count state reset on ground collision"],
      [/\b(?:a\s+)?dash(?:ing)?\b/gi, "a directional burst-velocity dash state with configurable duration and cooldown"],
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
