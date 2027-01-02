window.LexiApp = window.LexiApp || {};

(function () {
  const STORAGE_KEY = 'lexipath_private_v1';
  const BACKUP_PRE_V2_KEY = 'lexipath_backup_pre_v2';
  const SCHEMA_VERSION = 2;

  function getTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDaysStr(dateStr, days) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + days);
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createSeededRandom(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function defaultState() {
    return {
      version: SCHEMA_VERSION,
      profile: {
        name: 'Người tự học',
        targetBand: 8.0,
        dailyGoal: 30,
        kpiPreset: 'accelerated',
        currentStageId: 1,
        theme: 'light',
        themePreset: 'aurora',
        accent: 'en-GB',
        placementBand: null
      },
      streak: {
        count: 0,
        lastStudyDate: null,
        studyDates: []
      },
      completedChapters: {},
      testHistory: [],
      daily: {
        lastDate: null,
        packWordIds: [],
        extraBatches: 0,
        learnedTodayIds: [],
        dailyQuizDoneDate: null,
        mistakesReviewedDate: null,
        grammarDoneDate: null
      },
      srs: {},
      customVocab: [],
      mistakes: {},
      skills: {
        listeningCompleted: {},
        dictationCompleted: {},
        wordListeningDone: {},
        speakingWordDone: {},
        speakingSentenceDone: {},
        speakingLogs: [],
        readingCompleted: {},
        writingEssays: []
      },
      media: {
        completedIds: {},
        customMediaNotes: []
      },
      inProgressExams: {},
      studyTime: {
        totalMinutes: 0,
        dailyLog: {}
      },
      grammarFavorites: {},
      difficultVocab: {},
      vocabStats: {
        totalReviewed: 0,
        totalCorrect: 0
      },
      ieltsFullSimHistory: [],
      customResources: [],
      embedded: {
        lessons: {},
        software: {},
        kits: {},
        projects: {},
        projectUrls: {},
        gate: {},
        day7: {},
        monthsEng: {},
        monthsEmb: {},
        quizSolved: {},
        labsDone: {},
        labDrafts: {},
        interviewDone: {},
        pcbChecks: {},
        dualDailyChecks: {},
        datasheetDone: {},
        quizBestScore: 0
      },
      lms: {
        notes: [],
        bookmarks: {},
        exerciseAttempts: {},
        labChecks: {},
        projectMilestones: {},
        bandVocabDone: {},
        debugSolved: {},
        engBridgeDone: {},
        pronunciationDone: {},
        writingRevisions: [],
        history: []
      }
    };
  }

  function migrateState(parsed, rawJson) {
    if (!parsed || typeof parsed !== 'object') return defaultState();
    const prevVer = Number(parsed.version || 1);
    if (prevVer < SCHEMA_VERSION && rawJson) {
      try {
        if (!localStorage.getItem(BACKUP_PRE_V2_KEY)) {
          localStorage.setItem(BACKUP_PRE_V2_KEY, rawJson);
        }
      } catch (e) { /* ignore quota errors */ }
    }
    const merged = deepMerge(defaultState(), parsed);
    merged.version = SCHEMA_VERSION;
    return merged;
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return migrateState(parsed, raw);
    } catch (e) {
      return defaultState();
    }
  }

  function deepMerge(base, override) {
    if (!override || typeof override !== 'object') return base;
    const out = Array.isArray(base) ? base.slice() : { ...base };
    Object.keys(override).forEach((key) => {
      const bVal = base[key];
      const oVal = override[key];
      if (
        bVal &&
        oVal &&
        typeof bVal === 'object' &&
        typeof oVal === 'object' &&
        !Array.isArray(bVal) &&
        !Array.isArray(oVal)
      ) {
        // Do not recursively merge dictionary maps (completedChapters, srs, mistakes, skill maps, embedded maps, lms maps)
        if (['completedChapters', 'srs', 'mistakes', 'listeningCompleted', 'dictationCompleted', 'readingCompleted', 'wordListeningDone', 'speakingWordDone', 'speakingSentenceDone', 'completedIds', 'inProgressExams', 'grammarFavorites', 'difficultVocab', 'dailyLog', 'lessons', 'software', 'kits', 'projects', 'projectUrls', 'gate', 'day7', 'monthsEng', 'monthsEmb', 'quizSolved', 'labsDone', 'labDrafts', 'interviewDone', 'pcbChecks', 'dualDailyChecks', 'datasheetDone', 'bookmarks', 'exerciseAttempts', 'labChecks', 'projectMilestones', 'bandVocabDone', 'debugSolved', 'engBridgeDone', 'pronunciationDone'].includes(key)) {
          out[key] = { ...oVal };
        } else {
          out[key] = deepMerge(bVal, oVal);
        }
      } else {
        out[key] = oVal;
      }
    });
    return out;
  }

  function save(skipCloud) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors gracefully
    }
    notify();
    if (!skipCloud && window.LexiApp.cloud && window.LexiApp.cloud.scheduleSync) {
      window.LexiApp.cloud.scheduleSync();
    }
  }

  function replaceStateFromCloud(remoteObj) {
    if (!remoteObj || typeof remoteObj !== 'object') return;
    state = deepMerge(defaultState(), remoteObj);
    save(true);
  }

  const listeners = new Set();
  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  function notify() {
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { /* keep others running */ }
    });
  }

  function getAllVocab() {
    const bank = window.LexiApp.VOCAB_BANK || [];
    const custom = Array.isArray(state.customVocab) ? state.customVocab : [];
    return [...custom, ...bank];
  }

  function getVocabById(id) {
    return getAllVocab().find((w) => w.id === id) || null;
  }

  function touchStreak() {
    const today = getTodayStr();
    const last = state.streak.lastStudyDate;
    if (last === today) return;

    const yesterday = addDaysStr(today, -1);
    if (last === yesterday) {
      state.streak.count = (state.streak.count || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastStudyDate = today;
    if (!Array.isArray(state.streak.studyDates)) state.streak.studyDates = [];
    if (!state.streak.studyDates.includes(today)) {
      state.streak.studyDates.push(today);
      if (state.streak.studyDates.length > 120) {
        state.streak.studyDates = state.streak.studyDates.slice(-120);
      }
    }
  }

  function generateDailyPack(dateStr, batchIndex) {
    const all = getAllVocab();
    if (!all.length) return [];

    const goal = Math.max(5, Number(state.profile.dailyGoal) || 10);
    const currentStage = Number(state.profile.currentStageId) || 1;
    const rng = createSeededRandom(hashString(`${dateStr}-batch-${batchIndex}-stage-${currentStage}`));

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    const existing = new Set(batchIndex > 0 ? state.daily.packWordIds : []);

    // Prioritize due SRS words on initial pack
    const dueIds = batchIndex === 0
      ? shuffle(
          Object.keys(state.srs || {}).filter((id) => {
            const entry = state.srs[id];
            return entry && entry.nextReviewDate && entry.nextReviewDate <= dateStr && getVocabById(id);
          })
        ).slice(0, Math.min(3, Math.floor(goal / 3)))
      : [];

    const dueSet = new Set(dueIds);
    const stagePool = shuffle(
      all.filter((w) => w.stageId === currentStage && !dueSet.has(w.id) && !existing.has(w.id))
    );
    const stretchStage = Math.min(5, Math.max(4, currentStage + 1));
    const stretchPool = shuffle(
      all.filter((w) => w.stageId === stretchStage && w.stageId !== currentStage && !dueSet.has(w.id) && !existing.has(w.id))
    );
    const fallbackPool = shuffle(
      all.filter((w) => !dueSet.has(w.id) && !existing.has(w.id))
    );

    const chosen = [...dueIds];
    const stretchTarget = currentStage < 5 ? Math.min(2, Math.max(1, Math.floor(goal * 0.2))) : 0;

    for (const w of stagePool) {
      if (chosen.length >= goal - stretchTarget) break;
      if (!chosen.includes(w.id)) chosen.push(w.id);
    }
    for (const w of stretchPool) {
      if (chosen.length >= goal) break;
      if (!chosen.includes(w.id)) chosen.push(w.id);
    }
    for (const w of fallbackPool) {
      if (chosen.length >= goal) break;
      if (!chosen.includes(w.id)) chosen.push(w.id);
    }
    return chosen;
  }

  function ensureDailyPack() {
    const today = getTodayStr();
    if (state.daily.lastDate !== today || !Array.isArray(state.daily.packWordIds) || state.daily.packWordIds.length === 0) {
      state.daily.lastDate = today;
      state.daily.extraBatches = 0;
      state.daily.learnedTodayIds = [];
      state.daily.packWordIds = generateDailyPack(today, 0);
      save();
    }
    return state.daily.packWordIds.map(getVocabById).filter(Boolean);
  }

  function loadExtraDailyBatch() {
    const today = getTodayStr();
    ensureDailyPack();
    const nextBatch = (state.daily.extraBatches || 0) + 1;
    const moreIds = generateDailyPack(today, nextBatch);
    if (!moreIds.length) return 0;
    const uniqueNew = moreIds.filter((id) => !state.daily.packWordIds.includes(id));
    if (!uniqueNew.length) {
      // Allow cycling fresh batch if entire bank was exhausted
      const cycled = generateDailyPack(`${today}-cycle-${nextBatch}`, 0);
      state.daily.packWordIds = [...new Set([...state.daily.packWordIds, ...cycled])];
      state.daily.extraBatches = nextBatch;
      save();
      return cycled.length;
    }
    state.daily.packWordIds = [...state.daily.packWordIds, ...uniqueNew];
    state.daily.extraBatches = nextBatch;
    save();
    return uniqueNew.length;
  }

  function getDueSrsWords() {
    const today = getTodayStr();
    return Object.keys(state.srs || {})
      .filter((id) => {
        const e = state.srs[id];
        return e && e.nextReviewDate && e.nextReviewDate <= today && getVocabById(id);
      })
      .map(getVocabById)
      .filter(Boolean);
  }

  function reviewWord(wordId, quality) {
    // quality: 'again' | 'hard' | 'good' | 'easy'
    const today = getTodayStr();
    const prev = state.srs[wordId] || {
      level: 0,
      intervalDays: 0,
      nextReviewDate: today,
      easeFactor: 2.5,
      reviews: 0,
      lastResult: null
    };

    let ease = Number(prev.easeFactor) || 2.5;
    let level = Number(prev.level) || 0;
    let intervalDays = Number(prev.intervalDays) || 0;

    if (quality === 'again') {
      level = 0;
      intervalDays = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (quality === 'hard') {
      level = Math.max(1, level);
      intervalDays = intervalDays < 1 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
      ease = Math.max(1.3, ease - 0.15);
    } else if (quality === 'good') {
      level += 1;
      if (level === 1) intervalDays = 1;
      else if (level === 2) intervalDays = 3;
      else intervalDays = Math.round(Math.max(3, intervalDays) * ease);
    } else if (quality === 'easy') {
      level += 2;
      if (intervalDays < 1) intervalDays = 4;
      else intervalDays = Math.round(Math.max(4, intervalDays) * ease * 1.3);
      ease = Math.min(3.0, ease + 0.15);
    }

    state.srs[wordId] = {
      level,
      intervalDays,
      nextReviewDate: addDaysStr(today, intervalDays),
      easeFactor: Number(ease.toFixed(2)),
      reviews: (prev.reviews || 0) + 1,
      lastResult: quality
    };

    if (!Array.isArray(state.daily.learnedTodayIds)) state.daily.learnedTodayIds = [];
    if (!state.daily.learnedTodayIds.includes(wordId)) {
      state.daily.learnedTodayIds.push(wordId);
    }

    touchStreak();
    save();
    return state.srs[wordId];
  }

  function previewIntervalLabel(wordId, quality) {
    const prev = state.srs[wordId] || { level: 0, intervalDays: 0, easeFactor: 2.5 };
    const ease = Number(prev.easeFactor) || 2.5;
    const level = Number(prev.level) || 0;
    const interval = Number(prev.intervalDays) || 0;

    if (quality === 'again') return 'Ôn lại ngay';
    if (quality === 'hard') {
      const d = interval < 1 ? 1 : Math.max(1, Math.round(interval * 1.2));
      return `${d} ngày`;
    }
    if (quality === 'good') {
      const nextL = level + 1;
      const d = nextL === 1 ? 1 : nextL === 2 ? 3 : Math.round(Math.max(3, interval) * ease);
      return `${d} ngày`;
    }
    const d = interval < 1 ? 4 : Math.round(Math.max(4, interval) * ease * 1.3);
    return `${d} ngày`;
  }

  function addCustomVocab(entry) {
    const id = 'custom-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const wordObj = {
      id,
      isCustom: true,
      stageId: Number(entry.stageId) || state.profile.currentStageId || 1,
      band: entry.band || 'Cá nhân',
      topic: entry.topic || 'Daily Life',
      word: (entry.word || '').trim(),
      ipa: (entry.ipa || '').trim() || '/.../',
      pos: (entry.pos || 'n').trim(),
      meaning: (entry.meaning || '').trim(),
      enDef: (entry.enDef || '').trim(),
      example: (entry.example || '').trim(),
      exampleVi: (entry.exampleVi || '').trim(),
      collocations: entry.collocations ? entry.collocations.split(',').map((s) => s.trim()).filter(Boolean) : [],
      band8Upgrade: (entry.band8Upgrade || '').trim(),
      confusableNote: (entry.confusableNote || '').trim()
    };
    state.customVocab.unshift(wordObj);
    if (!state.daily.packWordIds.includes(id)) {
      state.daily.packWordIds.unshift(id);
    }
    touchStreak();
    save();
    return wordObj;
  }

  function deleteCustomVocab(id) {
    state.customVocab = state.customVocab.filter((w) => w.id !== id);
    state.daily.packWordIds = state.daily.packWordIds.filter((wid) => wid !== id);
    state.daily.learnedTodayIds = state.daily.learnedTodayIds.filter((wid) => wid !== id);
    delete state.srs[id];
    save();
  }

  function markChapterPart(chapterId, part, extra) {
    const prev = state.completedChapters[chapterId] || {
      grammarRead: false,
      vocabReviewed: false,
      bestQuizScore: null,
      completedAt: null
    };
    const next = { ...prev };
    if (part === 'grammar') {
      next.grammarRead = true;
      state.daily.grammarDoneDate = getTodayStr();
    }
    if (part === 'vocab') next.vocabReviewed = true;
    if (part === 'quiz' && typeof extra === 'number') {
      next.bestQuizScore = prev.bestQuizScore === null ? extra : Math.max(prev.bestQuizScore, extra);
    }
    if (next.grammarRead && next.vocabReviewed && next.bestQuizScore !== null && next.bestQuizScore >= 60 && !next.completedAt) {
      next.completedAt = new Date().toISOString();
    }
    state.completedChapters[chapterId] = next;
    touchStreak();
    save();
    return next;
  }

  function recordMistake(question, chosenIndex, meta) {
    if (!question || !question.id) return;
    const nowIso = new Date().toISOString();
    const existing = state.mistakes[question.id];
    const wrongHistory = existing && Array.isArray(existing.wrongHistory) ? existing.wrongHistory.slice() : [];
    wrongHistory.push({ chosenIndex, date: nowIso });

    state.mistakes[question.id] = {
      questionId: question.id,
      sourceLabel: (meta && meta.sourceLabel) || (existing && existing.sourceLabel) || 'Luyện tập',
      stageId: (meta && meta.stageId) || (existing && existing.stageId) || 1,
      chapterId: (meta && meta.chapterId) || (existing && existing.chapterId) || null,
      category: question.category || 'grammar',
      topic: question.topic || 'Chung',
      prompt: question.prompt,
      options: question.options.slice(),
      correctIndex: question.correctIndex,
      optionExplanations: question.optionExplanations.slice(),
      ruleSummary: question.ruleSummary || '',
      ieltsTip: question.ieltsTip || '',
      lastWrongIndex: chosenIndex,
      wrongHistory: wrongHistory.slice(-20),
      wrongCount: (existing ? existing.wrongCount : 0) + 1,
      status: 'unresolved',
      personalNote: existing ? (existing.personalNote || '') : '',
      updatedAt: nowIso
    };
    save();
    return state.mistakes[question.id];
  }

  function markMistakeStatus(questionId, status) {
    if (!state.mistakes[questionId]) return;
    state.mistakes[questionId].status = status === 'mastered' ? 'mastered' : 'unresolved';
    state.mistakes[questionId].updatedAt = new Date().toISOString();
    if (status === 'mastered') {
      state.daily.mistakesReviewedDate = getTodayStr();
      touchStreak();
    }
    save();
  }

  function updateMistakeNote(questionId, note) {
    if (!state.mistakes[questionId]) return;
    state.mistakes[questionId].personalNote = note;
    state.mistakes[questionId].updatedAt = new Date().toISOString();
    save();
  }

  function deleteMistake(questionId) {
    if (!state.mistakes[questionId]) return;
    delete state.mistakes[questionId];
    save();
  }

  function getMistakesList() {
    return Object.values(state.mistakes || {}).sort((a, b) => {
      if (a.status !== b.status) return a.status === 'unresolved' ? -1 : 1;
      return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    });
  }

  function getUnresolvedMistakesCount() {
    return Object.values(state.mistakes || {}).filter((m) => m.status === 'unresolved').length;
  }

  function recordTestAttempt(attempt) {
    const entry = {
      id: 'att-' + Date.now(),
      testId: attempt.testId,
      testTitle: attempt.testTitle,
      stageId: attempt.stageId ?? null,
      score: attempt.score,
      total: attempt.total,
      percentage: attempt.percentage,
      bandAwarded: attempt.bandAwarded || null,
      scoreLabel: attempt.scoreLabel || null,
      mode: attempt.mode || 'practice',
      date: new Date().toISOString(),
      answers: attempt.answers || []
    };
    state.testHistory.unshift(entry);
    if (attempt.isPlacement) {
      state.profile.placementBand = null;
      if (attempt.recommendedStage) {
        state.profile.suggestedStage = attempt.recommendedStage;
      }
    } else if (attempt.stageId != null && attempt.percentage >= 75) {
      state.profile.currentStageId = Math.max(state.profile.currentStageId || 1, Math.min(5, attempt.stageId + 1));
    }
    touchStreak();
    save();
    return entry;
  }

  function markDailyQuizDone() {
    state.daily.dailyQuizDoneDate = getTodayStr();
    touchStreak();
    save();
  }

  function updateProfile(patch) {
    state.profile = { ...state.profile, ...patch };
    if (patch.dailyGoal) {
      const today = getTodayStr();
      const targetLen = Number(patch.dailyGoal);
      if (state.daily.lastDate === today) {
        let guard = 0;
        while (state.daily.packWordIds.length < targetLen && guard < 10) {
          guard += 1;
          const extra = generateDailyPack(`${today}-goal-${targetLen}-${guard}`, guard);
          let addedAny = false;
          for (const id of extra) {
            if (state.daily.packWordIds.length >= targetLen) break;
            if (!state.daily.packWordIds.includes(id)) {
              state.daily.packWordIds.push(id);
              addedAny = true;
            }
          }
          if (!addedAny) break;
        }
      }
    }
    save();
  }

  function calculateEstimatedBand() {
    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    const totalChapters = stages.reduce((acc, s) => acc + s.chapters.length, 0) || 10;
    const completedCount = Object.values(state.completedChapters || {}).filter(
      (c) => c.grammarRead || (c.bestQuizScore !== null && c.bestQuizScore >= 60)
    ).length;

    const baseline = 1.0;

    // Best stage checkpoint contribution
    const stageTopBands = { 1: 3.5, 2: 5.0, 3: 6.5, 4: 7.5, 5: 8.5 };
    let testBand = 0;
    (state.testHistory || []).forEach((t) => {
      if (t.stageId && stageTopBands[t.stageId]) {
        const earned = t.percentage >= 75
          ? stageTopBands[t.stageId]
          : stageTopBands[t.stageId] - (1.5 * (1 - t.percentage / 100));
        if (earned > testBand) testBand = earned;
      }
    });

    const masteredWords = Object.values(state.srs || {}).filter((e) => e.level >= 2).length;
    const chapterBoost = (completedCount / totalChapters) * 3.5;
    const vocabBoost = Math.min(1.5, masteredWords / 40);

    let est = Math.max(baseline, testBand, 1.0 + chapterBoost + vocabBoost);
    est = Math.min(8.5, Math.max(1.0, Math.round(est * 2) / 2));
    return est;
  }

  function getBestTestScore(testId) {
    const matching = (state.testHistory || []).filter((t) => t.testId === testId);
    if (!matching.length) return null;
    return matching.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best), matching[0]);
  }

  function ensureSkillsObj() {
    if (!state.skills) {
      state.skills = {
        listeningCompleted: {}, dictationCompleted: {},
        wordListeningDone: {}, speakingWordDone: {}, speakingSentenceDone: {},
        speakingLogs: [], readingCompleted: {}, writingEssays: []
      };
    }
    if (!state.skills.wordListeningDone) state.skills.wordListeningDone = {};
    if (!state.skills.speakingWordDone) state.skills.speakingWordDone = {};
    if (!state.skills.speakingSentenceDone) state.skills.speakingSentenceDone = {};
    return state.skills;
  }

  function recordWordListening(wordId, ok) {
    const sk = ensureSkillsObj();
    sk.wordListeningDone[wordId] = { ok: !!ok, updatedAt: new Date().toISOString() };
    if (ok) touchStreak();
    save();
  }

  function recordSpeakingWord(wordId) {
    const sk = ensureSkillsObj();
    sk.speakingWordDone[wordId] = { doneAt: new Date().toISOString() };
    touchStreak();
    save();
  }

  function recordSpeakingSentence(sentenceId, accuracy) {
    const sk = ensureSkillsObj();
    const prev = sk.speakingSentenceDone[sentenceId];
    const best = prev ? Math.max(prev.accuracy || 0, accuracy) : accuracy;
    sk.speakingSentenceDone[sentenceId] = { accuracy: best, doneAt: new Date().toISOString() };
    touchStreak();
    save();
  }

  function recordListeningResult(lessonId, percentage) {
    const sk = ensureSkillsObj();
    const prev = sk.listeningCompleted[lessonId];
    const best = prev ? Math.max(prev.bestScore || 0, percentage) : percentage;
    sk.listeningCompleted[lessonId] = {
      bestScore: best,
      completedAt: new Date().toISOString()
    };
    touchStreak();
    save();
  }

  function recordDictationResult(sentenceId, accuracy) {
    if (!state.skills) state.skills = { listeningCompleted: {}, dictationCompleted: {}, speakingLogs: [], readingCompleted: {}, writingEssays: [] };
    const prev = state.skills.dictationCompleted[sentenceId];
    const best = prev ? Math.max(prev.accuracy || 0, accuracy) : accuracy;
    state.skills.dictationCompleted[sentenceId] = {
      accuracy: best,
      completedAt: new Date().toISOString()
    };
    touchStreak();
    save();
  }

  function recordSpeakingLog(log) {
    if (!state.skills) state.skills = { listeningCompleted: {}, dictationCompleted: {}, speakingLogs: [], readingCompleted: {}, writingEssays: [] };
    const entry = {
      id: 'spk-' + Date.now(),
      moduleId: log.moduleId,
      title: log.title,
      stageId: log.stageId,
      transcript: log.transcript || '',
      rubric: log.rubric,
      avgBand: log.avgBand,
      date: new Date().toISOString()
    };
    state.skills.speakingLogs.unshift(entry);
    touchStreak();
    save();
    return entry;
  }

  function recordReadingResult(passageId, percentage) {
    if (!state.skills) state.skills = { listeningCompleted: {}, dictationCompleted: {}, speakingLogs: [], readingCompleted: {}, writingEssays: [] };
    const prev = state.skills.readingCompleted[passageId];
    const best = prev ? Math.max(prev.bestScore || 0, percentage) : percentage;
    state.skills.readingCompleted[passageId] = {
      bestScore: best,
      completedAt: new Date().toISOString()
    };
    touchStreak();
    save();
  }

  function saveWritingEssay(essay) {
    if (!state.skills) state.skills = { listeningCompleted: {}, dictationCompleted: {}, speakingLogs: [], readingCompleted: {}, writingEssays: [] };
    const entry = {
      id: 'wri-' + Date.now(),
      promptId: essay.promptId,
      title: essay.title,
      stageId: essay.stageId,
      text: essay.text,
      wordCount: essay.wordCount,
      date: new Date().toISOString()
    };
    state.skills.writingEssays.unshift(entry);
    touchStreak();
    save();
    return entry;
  }

  function deleteWritingEssay(id) {
    if (!state.skills || !Array.isArray(state.skills.writingEssays)) return;
    state.skills.writingEssays = state.skills.writingEssays.filter((e) => e.id !== id);
    save();
  }

  function roundHalf(val) {
    return Math.min(8.5, Math.max(1.0, Math.round(val * 2) / 2));
  }

  function calculateSkillBands() {
    const baseline = 1.0;
    const sk = state.skills || { listeningCompleted: {}, dictationCompleted: {}, speakingLogs: [], readingCompleted: {}, writingEssays: [] };
    const data = window.LexiApp.SKILLS_DATA || { listening: { comprehension: [], dictation: [] }, speaking: [], reading: [], writing: [] };

    const listDone = Object.values(sk.listeningCompleted || {});
    const dictDone = Object.values(sk.dictationCompleted || {});
    const wListDone = Object.values(sk.wordListeningDone || {}).filter((x) => x && x.ok);
    const listAvg = listDone.length ? listDone.reduce((s, x) => s + (x.bestScore || 0), 0) / listDone.length : 0;
    const listeningBand = roundHalf(Math.max(
      baseline,
      1.0 + (listDone.length / Math.max(1, data.listening.comprehension.length)) * 4.5 * (listAvg / 100 || 0.7)
          + Math.min(2.0, (dictDone.length / Math.max(1, data.listening.dictation.length)) * 2.0)
          + Math.min(1.0, (wListDone.length / Math.max(1, (data.listening.wordDrills || []).length)) * 1.0)
    ));

    const readDone = Object.values(sk.readingCompleted || {});
    const readAvg = readDone.length ? readDone.reduce((s, x) => s + (x.bestScore || 0), 0) / readDone.length : 0;
    const readingBand = roundHalf(Math.max(
      baseline,
      1.0 + (readDone.length / Math.max(1, data.reading.length)) * 7.0 * (readAvg / 100 || 0.75)
    ));

    const spkLogs = sk.speakingLogs || [];
    const latestSpkBand = spkLogs.length ? Number(spkLogs[0].avgBand) || baseline : 0;
    const spkWordBonus = Math.min(1.0, Object.keys(sk.speakingWordDone || {}).length / Math.max(1, (data.speakingWordDrills || []).length));
    const spkSentBonus = Math.min(1.5, Object.keys(sk.speakingSentenceDone || {}).length / Math.max(1, (data.speakingSentenceDrills || []).length) * 1.5);
    const speakingBand = roundHalf(Math.max(baseline, latestSpkBand, 1.0 + spkWordBonus + spkSentBonus));

    const essays = sk.writingEssays || [];
    const writingBand = roundHalf(Math.max(
      baseline,
      1.0 + Math.min(7.0, essays.length * 1.4)
    ));

    const grammarVocab = calculateEstimatedBand();
    const overall = roundHalf((listeningBand + readingBand + speakingBand + writingBand) / 4);

    return {
      listening: listeningBand,
      speaking: speakingBand,
      reading: readingBand,
      writing: writingBand,
      grammarVocab,
      overall
    };
  }

  function markMediaCompleted(mediaId) {
    if (!state.media) state.media = { completedIds: {}, customMediaNotes: [] };
    if (!state.media.completedIds) state.media.completedIds = {};
    state.media.completedIds[mediaId] = new Date().toISOString();
    touchStreak();
    save();
  }

  function saveCustomMediaNote(entry) {
    if (!state.media) state.media = { completedIds: {}, customMediaNotes: [] };
    if (!Array.isArray(state.media.customMediaNotes)) state.media.customMediaNotes = [];
    const item = {
      id: 'mn-' + Date.now(),
      title: (entry.title || 'Ghi chú media').trim(),
      en: (entry.en || '').trim(),
      vi: (entry.vi || '').trim(),
      url: (entry.url || '').trim(),
      date: new Date().toISOString()
    };
    state.media.customMediaNotes.unshift(item);
    touchStreak();
    save();
    return item;
  }

  function deleteCustomMediaNote(id) {
    if (!state.media || !Array.isArray(state.media.customMediaNotes)) return;
    state.media.customMediaNotes = state.media.customMediaNotes.filter((x) => x.id !== id);
    save();
  }

  function addCustomResource(entry) {
    if (!Array.isArray(state.customResources)) state.customResources = [];
    const item = {
      id: 'cr-' + Date.now(),
      name: (entry.name || '').trim(),
      url: (entry.url || '').trim(),
      date: new Date().toISOString()
    };
    state.customResources.unshift(item);
    save();
    return item;
  }

  function deleteCustomResource(id) {
    if (!Array.isArray(state.customResources)) return;
    state.customResources = state.customResources.filter((r) => r.id !== id);
    save();
  }

  function exportData() {
    const {aiTutor: legacy, ...learningData} = state;
    return JSON.stringify(learningData, null, 2);
  }

  function importData(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object' || !parsed.profile || !parsed.mistakes) {
      throw new Error('Tệp sao lưu không đúng định dạng Study English.');
    }
    state = deepMerge(defaultState(), parsed);
    save();
    return state;
  }

  function saveExamProgress(testId, payload) {
    if (!state.inProgressExams) state.inProgressExams = {};
    state.inProgressExams[testId] = { ...payload, testId, savedAt: new Date().toISOString() };
    save();
  }

  function getExamProgress(testId) {
    return (state.inProgressExams && state.inProgressExams[testId]) || null;
  }

  function clearExamProgress(testId) {
    if (!state.inProgressExams || !state.inProgressExams[testId]) return;
    delete state.inProgressExams[testId];
    save();
  }

  function listExamProgress() {
    return Object.values(state.inProgressExams || {}).sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
  }

  function logStudyMinute() {
    if (!state.studyTime) state.studyTime = { totalMinutes: 0, dailyLog: {} };
    if (!state.studyTime.dailyLog) state.studyTime.dailyLog = {};
    const today = getTodayStr();
    state.studyTime.totalMinutes = (state.studyTime.totalMinutes || 0) + 1;
    const d = state.studyTime.dailyLog[today] || { minutes: 0, exercises: 0 };
    d.minutes = (d.minutes || 0) + 1;
    state.studyTime.dailyLog[today] = d;
    save();
  }

  function bumpDailyExercise() {
    if (!state.studyTime) state.studyTime = { totalMinutes: 0, dailyLog: {} };
    if (!state.studyTime.dailyLog) state.studyTime.dailyLog = {};
    const today = getTodayStr();
    const d = state.studyTime.dailyLog[today] || { minutes: 0, exercises: 0 };
    d.exercises = (d.exercises || 0) + 1;
    state.studyTime.dailyLog[today] = d;
  }

  function getStudyStats() {
    const st = state.studyTime || { totalMinutes: 0, dailyLog: {} };
    const log = st.dailyLog || {};
    const today = getTodayStr();
    const days30 = [];
    for (let i = 29; i >= 0; i--) {
      const ds = addDaysStr(today, -i);
      const entry = log[ds] || { minutes: 0, exercises: 0 };
      const testCount = (state.testHistory || []).filter((t) => (t.date || '').slice(0, 10) === ds).length;
      days30.push({ date: ds, minutes: entry.minutes || 0, exercises: (entry.exercises || 0) + testCount });
    }
    const totalExercises = (state.testHistory || []).length
      + Object.values(state.completedChapters || {}).filter((c) => c && c.bestQuizScore != null).length
      + Object.keys((state.skills && state.skills.listeningCompleted) || {}).length
      + Object.keys((state.skills && state.skills.readingCompleted) || {}).length
      + ((state.skills && state.skills.writingEssays) || []).length;
    return {
      totalMinutes: st.totalMinutes || 0,
      totalHours: Number(((st.totalMinutes || 0) / 60).toFixed(1)),
      totalExercises,
      days30,
      days7: days30.slice(-7)
    };
  }

  function toggleGrammarFavorite(id) {
    if (!state.grammarFavorites) state.grammarFavorites = {};
    if (state.grammarFavorites[id]) delete state.grammarFavorites[id];
    else state.grammarFavorites[id] = true;
    save();
    return Boolean(state.grammarFavorites[id]);
  }

  function toggleDifficultVocab(id) {
    if (!state.difficultVocab) state.difficultVocab = {};
    if (state.difficultVocab[id]) delete state.difficultVocab[id];
    else state.difficultVocab[id] = true;
    save();
    return Boolean(state.difficultVocab[id]);
  }

  function recordVocabQuizResult(correct, total) {
    if (!state.vocabStats) state.vocabStats = { totalReviewed: 0, totalCorrect: 0 };
    state.vocabStats.totalReviewed = (state.vocabStats.totalReviewed || 0) + Number(total || 0);
    state.vocabStats.totalCorrect = (state.vocabStats.totalCorrect || 0) + Number(correct || 0);
    bumpDailyExercise();
    touchStreak();
    save();
  }

  function getLeitnerBoxes() {
    const boxes = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    Object.values(state.srs || {}).forEach((e) => {
      if (!e) return;
      const lvl = Math.min(5, Math.max(1, Number(e.level) || 1));
      boxes[lvl] += 1;
    });
    return boxes;
  }

  function recordIeltsFullSim(entry) {
    if (!Array.isArray(state.ieltsFullSimHistory)) state.ieltsFullSimHistory = [];
    const item = { id: 'isim-' + Date.now(), date: new Date().toISOString(), ...entry };
    state.ieltsFullSimHistory.unshift(item);
    bumpDailyExercise();
    touchStreak();
    save();
    return item;
  }

  function getCefrLevel() {
    const b = calculateEstimatedBand();
    if (b >= 8.0) return 'C2';
    if (b >= 7.0) return 'C1';
    if (b >= 5.5) return 'B2';
    if (b >= 4.5) return 'B1';
    if (b >= 3.0) return 'A2';
    if (b >= 2.0) return 'A1';
    return 'A0';
  }

  function getNextLessonRecommendation() {
    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    const unresolved = getUnresolvedMistakesCount();
    if (unresolved >= 5) {
      return { title: `Ôn lại ${unresolved} câu trong Sổ tay lỗi sai`, reason: 'Khắc phục lỗi cũ giúp tăng Band nhanh nhất trước khi học bài mới.', route: 'mistakes', params: {}, badge: 'Ưu tiên cao' };
    }
    const drafts = listExamProgress();
    if (drafts.length > 0) {
      return { title: 'Hoàn thành đề thi đang làm dở', reason: `Bạn còn bản nháp "${drafts[0].testId}" chưa nộp bài.`, route: 'tests', params: {}, badge: 'Đang dang dở' };
    }
    const sb = calculateSkillBands();
    const pairs = [
      ['listening', 'Listening', sb.listening],
      ['speaking', 'Speaking', sb.speaking],
      ['reading', 'Reading', sb.reading],
      ['writing', 'Writing', sb.writing]
    ].sort((a, b) => a[2] - b[2]);
    for (const s of stages) {
      for (const ch of s.chapters) {
        const c = state.completedChapters[ch.id];
        if (!c || !c.completedAt) {
          return { title: `Học tiếp ${ch.code}: ${ch.title}`, reason: `${s.code} (${s.cefr}) · Kỹ năng yếu nhất hiện tại: ${pairs[0][1]} (Band ${pairs[0][2].toFixed(1)}).`, route: 'roadmap', params: { chapterId: ch.id, tab: 'grammar' }, badge: s.code };
        }
      }
    }
    return { title: 'Thi thử IELTS Academic 4 Kỹ năng', reason: 'Bạn đã hoàn tất toàn bộ bài học lộ trình — hãy làm Full Mock Test!', route: 'tests', params: { tab: 'sim' }, badge: 'Band 8.0+' };
  }

  function ensureEmbeddedState() {
    if (!state.embedded || typeof state.embedded !== 'object') {
      state.embedded = {
        lessons: {},
        software: {},
        kits: {},
        projects: {},
        projectUrls: {},
        gate: {},
        day7: {},
        monthsEng: {},
        monthsEmb: {},
        quizSolved: {},
        labsDone: {},
        labDrafts: {},
        interviewDone: {},
        pcbChecks: {},
        dualDailyChecks: {},
        datasheetDone: {},
        quizBestScore: 0
      };
    }
    const e = state.embedded;
    ['lessons', 'software', 'kits', 'projects', 'projectUrls', 'gate', 'day7', 'monthsEng', 'monthsEmb', 'quizSolved', 'labsDone', 'labDrafts', 'interviewDone', 'pcbChecks', 'dualDailyChecks', 'datasheetDone'].forEach((k) => {
      if (!e[k] || typeof e[k] !== 'object') e[k] = {};
    });
    if (typeof e.quizBestScore !== 'number') e.quizBestScore = 0;
    return e;
  }

  function getDualDailyChecks() {
    const e = ensureEmbeddedState();
    const today = getTodayStr();
    return (e.dualDailyChecks && e.dualDailyChecks[today]) ? { ...e.dualDailyChecks[today] } : {};
  }

  function toggleDualDailyCheck(slotId) {
    const e = ensureEmbeddedState();
    const today = getTodayStr();
    if (!e.dualDailyChecks[today] || typeof e.dualDailyChecks[today] !== 'object') {
      e.dualDailyChecks[today] = {};
    }
    if (e.dualDailyChecks[today][slotId]) delete e.dualDailyChecks[today][slotId];
    else e.dualDailyChecks[today][slotId] = true;
    touchStreak();
    save();
    return Boolean(e.dualDailyChecks[today][slotId]);
  }

  function isDatasheetDone(id) {
    const e = ensureEmbeddedState();
    return Boolean(e.datasheetDone && e.datasheetDone[id]);
  }

  function toggleDatasheetDone(id, forceVal) {
    const e = ensureEmbeddedState();
    const next = typeof forceVal === 'boolean' ? forceVal : !e.datasheetDone[id];
    if (next) e.datasheetDone[id] = true;
    else delete e.datasheetDone[id];
    touchStreak();
    save();
    return Boolean(e.datasheetDone[id]);
  }

  function getEmbeddedState() {
    return ensureEmbeddedState();
  }

  function toggleEmbeddedMap(mapKey, id) {
    const e = ensureEmbeddedState();
    if (e[mapKey][id]) delete e[mapKey][id];
    else e[mapKey][id] = true;
    touchStreak();
    save();
    return Boolean(e[mapKey][id]);
  }

  function cycleEmbeddedSoftware(id) {
    const e = ensureEmbeddedState();
    const cur = e.software[id] || 'todo';
    const next = cur === 'todo' ? 'learning' : cur === 'learning' ? 'mastered' : 'todo';
    if (next === 'todo') delete e.software[id];
    else e.software[id] = next;
    touchStreak();
    save();
    return next;
  }

  function setEmbeddedProjectUrl(id, url) {
    const e = ensureEmbeddedState();
    const clean = String(url || '').trim();
    if (!clean) delete e.projectUrls[id];
    else e.projectUrls[id] = clean;
    save();
  }

  function saveEmbeddedLabDraft(id, code) {
    const e = ensureEmbeddedState();
    if (code == null || code === '') delete e.labDrafts[id];
    else e.labDrafts[id] = String(code);
    touchStreak();
    save();
  }

  function recordEmbeddedQuiz(solvedIds, pct) {
    const e = ensureEmbeddedState();
    (solvedIds || []).forEach((qid) => { e.quizSolved[qid] = true; });
    if (typeof pct === 'number' && pct > (e.quizBestScore || 0)) {
      e.quizBestScore = pct;
    }
    bumpDailyExercise();
    touchStreak();
    save();
  }

  function getEmbeddedSummary() {
    const e = ensureEmbeddedState();
    const data = window.LexiApp.EMBEDDED_DATA;
    const labs = window.LexiApp.EMBEDDED_CODING_LABS || [];
    const ivList = (window.LexiApp.EMBEDDED_INTERVIEW_KIT && window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions) || [];
    const pcbList = (window.LexiApp.EMBEDDED_PCB_ACADEMY && window.LexiApp.EMBEDDED_PCB_ACADEMY.checklist) || [];
    if (!data) {
      return { lessonsDone: 0, lessonsTotal: 0, lessonsPct: 0, swMastered: 0, swTotal: 0, projectsDone: 0, projectsTotal: 0, gateDone: 0, gateTotal: 6, quizSolved: 0, quizTotal: 164, labsDone: 0, labsTotal: labs.length, interviewDone: 0, interviewTotal: ivList.length, pcbChecksDone: 0, pcbChecksTotal: pcbList.length };
    }
    const allLessons = data.phases.flatMap((p) => p.lessons);
    const lessonsDone = allLessons.filter((l) => e.lessons[l.id]).length;
    const swMastered = data.softwareList.filter((s) => e.software[s.id] === 'mastered').length;
    const projectsDone = data.projects.filter((p) => e.projects[p.id]).length;
    const gateDone = data.gateCriteria.filter((g) => e.gate[g.id]).length;
    const quizSolved = data.quizBank.filter((q) => e.quizSolved[q.id]).length;
    const labsDone = labs.filter((lb) => e.labsDone[lb.id]).length;
    const interviewDone = ivList.filter((iq) => e.interviewDone[iq.id]).length;
    const pcbChecksDone = pcbList.filter((ck) => e.pcbChecks[ck.id]).length;
    return {
      lessonsDone,
      lessonsTotal: allLessons.length,
      lessonsPct: Math.round((lessonsDone / Math.max(1, allLessons.length)) * 100),
      swMastered,
      swTotal: data.softwareList.length,
      projectsDone,
      projectsTotal: data.projects.length,
      gateDone,
      gateTotal: data.gateCriteria.length,
      quizSolved,
      quizTotal: data.quizBank.length,
      labsDone,
      labsTotal: labs.length,
      interviewDone,
      interviewTotal: ivList.length,
      pcbChecksDone,
      pcbChecksTotal: pcbList.length,
      quizBestScore: e.quizBestScore || 0
    };
  }

  function getLmsState() {
    if (!state.lms || typeof state.lms !== 'object') {
      state.lms = { notes: [], bookmarks: {}, exerciseAttempts: {}, labChecks: {}, projectMilestones: {}, history: [] };
    }
    return state.lms;
  }

  function pushLmsHistory(entry) {
    const lms = getLmsState();
    if (!Array.isArray(lms.history)) lms.history = [];
    lms.history.unshift({
      id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      academy: entry.academy || 'english',
      title: String(entry.title || '').slice(0, 120),
      kind: entry.kind || 'Đánh giá',
      score: entry.score != null ? Number(entry.score) : null,
      date: new Date().toISOString()
    });
    if (lms.history.length > 100) lms.history = lms.history.slice(0, 100);
  }

  function addLmsNote({ academy, topic, text }) {
    const lms = getLmsState();
    if (!Array.isArray(lms.notes)) lms.notes = [];
    lms.notes.unshift({
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      academy: academy || 'english',
      topic: String(topic || '').slice(0, 80),
      text: String(text || '').slice(0, 1500),
      updatedAt: new Date().toISOString()
    });
    if (lms.notes.length > 100) lms.notes = lms.notes.slice(0, 100);
    save();
  }

  function deleteLmsNote(noteId) {
    const lms = getLmsState();
    lms.notes = (lms.notes || []).filter((n) => n.id !== noteId);
    save();
  }

  function toggleLmsBookmark(item) {
    if (!item || !item.id) return false;
    const lms = getLmsState();
    if (!lms.bookmarks) lms.bookmarks = {};
    if (lms.bookmarks[item.id]) {
      delete lms.bookmarks[item.id];
      save();
      return false;
    }
    lms.bookmarks[item.id] = {
      id: item.id,
      academy: item.academy || 'english',
      kind: item.kind || 'Mục đã lưu',
      title: String(item.title || item.id).slice(0, 120),
      route: item.route || 'academy',
      params: item.params || {},
      savedAt: new Date().toISOString()
    };
    save();
    return true;
  }

  function isLmsBookmarked(itemId) {
    const lms = getLmsState();
    return Boolean(lms.bookmarks && lms.bookmarks[itemId]);
  }

  function recordExerciseAttempt({ id, title, academy, domain, difficulty, passed, score }) {
    const lms = getLmsState();
    if (!lms.exerciseAttempts) lms.exerciseAttempts = {};
    const prev = lms.exerciseAttempts[id] || { passed: false, bestScore: 0, attempts: 0 };
    lms.exerciseAttempts[id] = {
      passed: Boolean(prev.passed || passed),
      bestScore: Math.max(Number(prev.bestScore || 0), Number(score || 0)),
      attempts: Number(prev.attempts || 0) + 1,
      lastScore: Number(score || 0),
      domain: domain || '',
      academy: academy || 'english',
      difficulty: difficulty || 'Basic',
      lastDate: new Date().toISOString()
    };
    touchStreak();
    pushLmsHistory({ academy, title, kind: `Bài tập (${difficulty})`, score });
    save();
  }

  function toggleLabCheck(key) {
    const lms = getLmsState();
    if (!lms.labChecks) lms.labChecks = {};
    lms.labChecks[key] = !lms.labChecks[key];
    if (lms.labChecks[key]) {
      touchStreak();
      pushLmsHistory({ academy: key.includes('emb') ? 'embedded' : 'pcb', title: `Nghiệm thu tiêu chí Lab (${key})`, kind: 'Practical Lab', score: 100 });
    }
    save();
  }

  function toggleProjectMilestone(key) {
    const lms = getLmsState();
    if (!lms.projectMilestones) lms.projectMilestones = {};
    lms.projectMilestones[key] = !lms.projectMilestones[key];
    if (lms.projectMilestones[key]) {
      touchStreak();
      pushLmsHistory({ academy: 'embedded', title: `Hoàn thành cột mốc dự án (${key})`, kind: 'Project Milestone', score: 100 });
    }
    save();
  }

  function getLmsCompetencySummary() {
    const lms = getLmsState();
    const bank = (window.LexiApp.ACADEMY_EXERCISES && window.LexiApp.ACADEMY_EXERCISES.items) || [];
    const attempts = lms.exerciseAttempts || {};
    const domainStats = {};
    let passedExercises = 0;

    bank.forEach((ex) => {
      const a = attempts[ex.id];
      if (!a) return;
      if (a.passed) passedExercises++;
      if (!domainStats[ex.domain]) domainStats[ex.domain] = { sum: 0, cnt: 0 };
      domainStats[ex.domain].sum += Number(a.bestScore || 0);
      domainStats[ex.domain].cnt += 1;
    });

    const weakDomains = [];
    const masteredDomains = [];
    Object.keys(domainStats).forEach((dom) => {
      const avg = domainStats[dom].sum / domainStats[dom].cnt;
      if (avg < 75) weakDomains.push(dom);
      else masteredDomains.push(dom);
    });

    const labChecksDone = Object.values(lms.labChecks || {}).filter(Boolean).length;
    const projMilestonesDone = Object.values(lms.projectMilestones || {}).filter(Boolean).length;
    return {
      passedExercises,
      totalExercises: bank.length,
      weakDomains,
      masteredDomains,
      labChecksDone,
      projMilestonesDone
    };
  }

  function getBandVocabDone() {
    const lms = getLmsState();
    if (!lms.bandVocabDone || typeof lms.bandVocabDone !== 'object') lms.bandVocabDone = {};
    return lms.bandVocabDone;
  }

  function markBandVocabDone(itemId, mode, label) {
    if (!itemId) return;
    const map = getBandVocabDone();
    const prev = map[itemId] || {};
    map[itemId] = { ...prev, [mode || 'learn']: true, updatedAt: new Date().toISOString() };
    touchStreak();
    pushLmsHistory({
      academy: 'english',
      title: label ? `Band Vocab (${mode}): ${label}` : `Band Vocab (${mode}): ${itemId}`,
      kind: mode === 'dictation' ? 'Nghe điền câu' : mode === 'cloze' ? 'Điền từ vào câu' : 'Từ vựng Band',
      score: 100
    });
    save();
  }

  function markDebugSolved(caseId, score, title) {
    if (!caseId) return;
    const lms = getLmsState();
    if (!lms.debugSolved) lms.debugSolved = {};
    const prev = lms.debugSolved[caseId] || { attempts: 0, bestScore: 0 };
    lms.debugSolved[caseId] = {
      solved: true,
      bestScore: Math.max(Number(prev.bestScore || 0), Number(score || 100)),
      attempts: Number(prev.attempts || 0) + 1,
      updatedAt: new Date().toISOString()
    };
    touchStreak();
    pushLmsHistory({ academy: 'embedded', title: title || `Debug Case: ${caseId}`, kind: 'Debugging Academy', score: score || 100 });
    save();
  }

  function markEngBridgeDone(topicId, part, title) {
    if (!topicId) return;
    const lms = getLmsState();
    if (!lms.engBridgeDone) lms.engBridgeDone = {};
    const prev = lms.engBridgeDone[topicId] || {};
    lms.engBridgeDone[topicId] = { ...prev, [part || 'read']: true, updatedAt: new Date().toISOString() };
    touchStreak();
    pushLmsHistory({ academy: 'english', title: title || `English × Engineering: ${topicId}`, kind: 'English × Engineering', score: 100 });
    save();
  }

  function markPronunciationDone(drillId, label) {
    if (!drillId) return;
    const lms = getLmsState();
    if (!lms.pronunciationDone) lms.pronunciationDone = {};
    lms.pronunciationDone[drillId] = { done: true, updatedAt: new Date().toISOString() };
    touchStreak();
    pushLmsHistory({ academy: 'english', title: label || `Pronunciation: ${drillId}`, kind: 'Pronunciation Studio', score: 100 });
    save();
  }

  function saveWritingRevision({ promptTitle, taskType, text, wordCount, heuristicScore, notes }) {
    const lms = getLmsState();
    if (!Array.isArray(lms.writingRevisions)) lms.writingRevisions = [];
    const entry = {
      id: `wrev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      promptTitle: String(promptTitle || 'IELTS Writing Practice').slice(0, 120),
      taskType: taskType || 'Task 2',
      text: String(text || '').slice(0, 8000),
      wordCount: Number(wordCount || 0),
      heuristicScore: Number(heuristicScore || 0),
      notes: String(notes || '').slice(0, 500),
      createdAt: new Date().toISOString()
    };
    lms.writingRevisions.unshift(entry);
    if (lms.writingRevisions.length > 80) lms.writingRevisions = lms.writingRevisions.slice(0, 80);
    touchStreak();
    pushLmsHistory({ academy: 'english', title: `Writing Revision (${entry.taskType}): ${entry.wordCount} words`, kind: 'Writing Studio', score: entry.heuristicScore });
    save();
    return entry;
  }

  function hasPreMigrationBackup() {
    try { return Boolean(localStorage.getItem(BACKUP_PRE_V2_KEY)); } catch (e) { return false; }
  }

  function restorePreMigrationBackup() {
    try {
      const raw = localStorage.getItem(BACKUP_PRE_V2_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      state = deepMerge(defaultState(), parsed);
      state.version = SCHEMA_VERSION;
      save();
      return true;
    } catch (e) {
      return false;
    }
  }

  function getCompetencyBreakdown() {
    const lms = getLmsState();
    const emb = getEmbeddedState();
    const sk = state.skills || {};
    const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
    const mistakes = getMistakesList();
    const unresolvedByCat = {};
    mistakes.filter((m) => m.status === 'unresolved').forEach((m) => {
      const c = m.category || 'other';
      unresolvedByCat[c] = (unresolvedByCat[c] || 0) + 1;
    });

    const chaptersDone = Object.values(state.completedChapters || {}).filter((c) => c && (c.grammarRead || c.completedAt)).length;
    const masteredSrs = Object.values(state.srs || {}).filter((e) => e && e.level >= 2).length;
    const bandDone = Object.keys(lms.bandVocabDone || {}).length;
    const pronDone = Object.keys(lms.pronunciationDone || {}).length + Object.keys(sk.speakingWordDone || {}).length;
    const listenDone = Object.keys(sk.listeningCompleted || {}).length + Object.keys(sk.dictationCompleted || {}).length;
    const readDone = Object.keys(sk.readingCompleted || {}).length;
    const writeDone = (sk.writingEssays || []).length + (lms.writingRevisions || []).length;
    const speakDone = (sk.speakingLogs || []).length + Object.keys(sk.speakingSentenceDone || {}).length;

    const embLessonsDone = Object.values(emb.lessons || {}).filter(Boolean).length;
    const embLabsDone = Object.values(emb.labsDone || {}).filter(Boolean).length;
    const embQuizDone = Object.values(emb.quizSolved || {}).filter(Boolean).length;
    const debugDone = Object.values(lms.debugSolved || {}).filter((d) => d && d.solved).length;
    const pcbChecks = Object.values(emb.pcbChecks || {}).filter(Boolean).length;
    const labChecks = Object.values(lms.labChecks || {}).filter(Boolean).length;
    const projMilestones = Object.values(lms.projectMilestones || {}).filter(Boolean).length;
    const attempts = Object.values(lms.exerciseAttempts || {});
    const passedByAc = (ac) => attempts.filter((a) => a && a.academy === ac && a.passed).length;

    // Separate CEFR Stage (curriculum progression) vs Estimated Practice Band (test performance only)
    const phase = window.LexiApp.roadmapPhase ? window.LexiApp.roadmapPhase(state) : { id: 0, cefr: 'A0' };
    const testScores = (state.testHistory || []).filter((t) => typeof t.percentage === 'number');
    const avgTestPct = testScores.length ? testScores.reduce((s, t) => s + t.percentage, 0) / testScores.length : null;
    const estimatedPracticeBand = avgTestPct === null ? null : Number(Math.min(8.5, Math.max(3.0, 3.0 + (avgTestPct / 100) * 5.5)).toFixed(1));

    const english = [
      { id: 'en-listening', label: 'Listening', pct: clamp((listenDone / 24) * 100), mistakes: unresolvedByCat.listening || 0 },
      { id: 'en-speaking', label: 'Speaking', pct: clamp((speakDone / 18) * 100), mistakes: 0 },
      { id: 'en-reading', label: 'Reading', pct: clamp((readDone / 16) * 100), mistakes: unresolvedByCat.reading || 0 },
      { id: 'en-writing', label: 'Writing', pct: clamp((writeDone / 12) * 100), mistakes: unresolvedByCat.writing || 0 },
      { id: 'en-grammar', label: 'Grammar', pct: clamp((chaptersDone / 24) * 100), mistakes: unresolvedByCat.grammar || 0 },
      { id: 'en-vocab', label: 'Vocabulary (SRS + Band)', pct: clamp(((masteredSrs + bandDone * 2) / 140) * 100), mistakes: unresolvedByCat.vocab || 0 },
      { id: 'en-pron', label: 'Pronunciation', pct: clamp((pronDone / 24) * 100), mistakes: 0 }
    ];

    const embedded = [
      { id: 'emb-c', label: 'C Programming', pct: clamp(((embLabsDone + passedByAc('embedded') * 2) / 25) * 100), mistakes: unresolvedByCat.code || 0 },
      { id: 'emb-mcu', label: 'MCU Architecture', pct: clamp((embLessonsDone / 35) * 100), mistakes: 0 },
      { id: 'emb-periph', label: 'Peripheral Programming', pct: clamp(((embLabsDone + labChecks) / 30) * 100), mistakes: 0 },
      { id: 'emb-comm', label: 'Communication (UART/SPI/I2C/CAN)', pct: clamp(((embQuizDone / 40) * 60) + (Object.keys(lms.engBridgeDone || {}).length / 15) * 40), mistakes: 0 },
      { id: 'emb-rtos', label: 'RTOS & Concurrency', pct: clamp((embLessonsDone / 70) * 70 + (debugDone / 12) * 30), mistakes: 0 },
      { id: 'emb-debug', label: 'Debugging Academy', pct: clamp((debugDone / 12) * 100), mistakes: unresolvedByCat.debugging || 0 },
      { id: 'emb-fw', label: 'Firmware Architecture', pct: clamp(((projMilestones + embLabsDone) / 28) * 100), mistakes: 0 }
    ];

    const pcb = [
      { id: 'pcb-elec', label: 'Electronics Fundamentals', pct: clamp(((passedByAc('pcb') * 4 + embQuizDone) / 40) * 100), mistakes: unresolvedByCat.calculation || 0 },
      { id: 'pcb-circuit', label: 'Circuit Analysis', pct: clamp(((passedByAc('pcb') * 5 + labChecks) / 24) * 100), mistakes: unresolvedByCat.calculation || 0 },
      { id: 'pcb-power', label: 'Power Supply Design', pct: clamp((labChecks / 20) * 100), mistakes: 0 },
      { id: 'pcb-sch', label: 'Schematic Design', pct: clamp(((pcbChecks + projMilestones) / 26) * 100), mistakes: unresolvedByCat.pcb || 0 },
      { id: 'pcb-layout', label: 'PCB Layout (2–8L)', pct: clamp((pcbChecks / 26) * 100), mistakes: unresolvedByCat.pcb || 0 },
      { id: 'pcb-sipi', label: 'Signal & Power Integrity', pct: clamp(((pcbChecks * 0.6 + passedByAc('pcb') * 3) / 22) * 100), mistakes: 0 },
      { id: 'pcb-mfg', label: 'DFM & Manufacturing', pct: clamp((pcbChecks / 26) * 100), mistakes: 0 }
    ];

    const allSkills = [
      ...english.map((s) => ({ ...s, academy: 'English' })),
      ...embedded.map((s) => ({ ...s, academy: 'Embedded' })),
      ...pcb.map((s) => ({ ...s, academy: 'PCB' }))
    ];
    const weakest = allSkills
      .slice()
      .sort((a, b) => (b.mistakes * 20 - a.pct) - (a.mistakes * 20 - b.pct))
      .slice(0, 4);

    return {
      schemaVersion: state.version || SCHEMA_VERSION,
      cefrStage: phase.cefr || 'A0',
      phaseNumber: (phase.id || 0) + 1,
      estimatedPracticeBand,
      practiceTestsTaken: testScores.length,
      english,
      embedded,
      pcb,
      weakest,
      unresolvedMistakesTotal: mistakes.filter((m) => m.status === 'unresolved').length
    };
  }

  function resetAllData() {
    state = defaultState();
    ensureDailyPack();
    save();
  }

  window.LexiApp.store = {
    STORAGE_KEY,
    SCHEMA_VERSION,
    migrateState,
    getTodayStr,
    getState: () => state,
    getProfile: () => state.profile,
    subscribe,
    getAllVocab,
    getVocabById,
    ensureDailyPack,
    loadExtraDailyBatch,
    getDueSrsWords,
    reviewWord,
    previewIntervalLabel,
    addCustomVocab,
    deleteCustomVocab,
    markChapterPart,
    recordMistake,
    markMistakeStatus,
    updateMistakeNote,
    deleteMistake,
    getMistakesList,
    getUnresolvedMistakesCount,
    recordTestAttempt,
    getBestTestScore,
    markDailyQuizDone,
    updateProfile,
    calculateEstimatedBand,
    recordWordListening,
    recordSpeakingWord,
    recordSpeakingSentence,
    recordListeningResult,
    recordDictationResult,
    recordSpeakingLog,
    recordReadingResult,
    saveWritingEssay,
    deleteWritingEssay,
    calculateSkillBands,
    markMediaCompleted,
    saveCustomMediaNote,
    deleteCustomMediaNote,
    addCustomResource,
    deleteCustomResource,
    exportData,
    importData,
    replaceStateFromCloud,
    saveExamProgress,
    getExamProgress,
    clearExamProgress,
    listExamProgress,
    logStudyMinute,
    getStudyStats,
    toggleGrammarFavorite,
    toggleDifficultVocab,
    recordVocabQuizResult,
    getLeitnerBoxes,
    recordIeltsFullSim,
    getCefrLevel,
    getNextLessonRecommendation,
    getEmbeddedState,
    toggleEmbeddedMap,
    cycleEmbeddedSoftware,
    setEmbeddedProjectUrl,
    saveEmbeddedLabDraft,
    recordEmbeddedQuiz,
    getEmbeddedSummary,
    getDualDailyChecks,
    toggleDualDailyCheck,
    isDatasheetDone,
    toggleDatasheetDone,
    getLmsState,
    addLmsNote,
    deleteLmsNote,
    toggleLmsBookmark,
    isLmsBookmarked,
    recordExerciseAttempt,
    toggleLabCheck,
    toggleProjectMilestone,
    getLmsCompetencySummary,
    getBandVocabDone,
    markBandVocabDone,
    markDebugSolved,
    markEngBridgeDone,
    markPronunciationDone,
    saveWritingRevision,
    hasPreMigrationBackup,
    restorePreMigrationBackup,
    getCompetencyBreakdown,
    resetAllData,
    touchStreak
  };
})();
