import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function createSandbox(initialStorage = {}) {
  const storage = { ...initialStorage };
  const sandbox = {
    window: {},
    console,
    Date,
    Math,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    navigator: { userAgent: 'node-test' },
    document: { addEventListener: () => {} },
    localStorage: {
      getItem: (k) => (k in storage ? storage[k] : null),
      setItem: (k, v) => { storage[k] = String(v); },
      removeItem: (k) => { delete storage[k]; }
    },
    __storage: storage
  };
  sandbox.window = sandbox;
  return sandbox;
}

function loadScript(sandbox, relPath) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInNewContext(code, sandbox, { filename: relPath });
}

test('1. Store schema v1 -> v2 migration creates pre-migration backup and supports rollback', () => {
  const legacyV1 = {
    version: 1,
    profile: { name: 'Minh Engineer', targetBand: 8.0 },
    completedChapters: { 'ch-1': { grammarRead: true } },
    srs: { 'w-1': { level: 3 } },
    lms: { notes: [{ id: 'n1', text: 'Keep me' }] }
  };
  const sb = createSandbox({ lexipath_private_v1: JSON.stringify(legacyV1) });
  loadScript(sb, 'js/store.js');

  const store = sb.LexiApp.store;
  assert.equal(store.SCHEMA_VERSION, 2);
  assert.equal(store.getState().version, 2);
  assert.equal(store.getProfile().name, 'Minh Engineer');
  assert.equal(store.getState().completedChapters['ch-1'].grammarRead, true);
  assert.equal(store.getLmsState().notes[0].text, 'Keep me');
  assert.ok(store.hasPreMigrationBackup(), 'Pre-v2 backup must exist in localStorage');

  // Modify state then verify rollback restores legacy v1 snapshot cleanly into v2 schema
  store.updateProfile({ name: 'Changed Name' });
  assert.equal(store.getProfile().name, 'Changed Name');
  assert.equal(store.restorePreMigrationBackup(), true);
  assert.equal(store.getProfile().name, 'Minh Engineer');
});

test('2. Cloud Sync mergeSnapshots preserves ALL slices (lms, skills, customVocab, testHistory, embedded)', () => {
  const src = fs.readFileSync(path.join(ROOT, 'src/firebase-client.js'), 'utf8');
  const start = src.indexOf('function mergeSnapshots(');
  const end = src.indexOf('window.LexiApp.__mergeSnapshots = mergeSnapshots;');
  assert.ok(start >= 0 && end > start, 'mergeSnapshots must exist in src/firebase-client.js');
  const fnCode = src.slice(start, end) + '\nmodule.exports = mergeSnapshots;';
  const sb = { module: { exports: null }, Map, Set, Array, Object, Number, Math, JSON };
  vm.runInNewContext(fnCode, sb);
  const mergeSnapshots = sb.module.exports;

  const localState = {
    version: 2,
    completedChapters: { chA: { grammarRead: true } },
    customVocab: [{ id: 'cv-local', word: 'localword' }],
    testHistory: [{ id: 't-local', percentage: 85 }],
    skills: {
      listeningCompleted: { l1: true },
      writingEssays: [{ id: 'w-local', text: 'Local essay' }]
    },
    embedded: { lessons: { e1: true }, quizBestScore: 90 },
    lms: {
      notes: [{ id: 'n-local', text: 'Offline note' }],
      bookmarks: { bmLocal: { id: 'bmLocal' } },
      exerciseAttempts: { ex1: { passed: true, bestScore: 95, attempts: 2 } },
      bandVocabDone: { 'bp-a0-01': { learn: true, cloze: true } },
      debugSolved: { 'dbg-01-uart-rx': { solved: true, bestScore: 100 } },
      engBridgeDone: { 'ee-01-mcu': { read: true } }
    },
    studyTime: { totalMinutes: 120, dailyLog: { '2027-01-02': 40 } },
    streak: { count: 7 }
  };

  const remoteState = {
    version: 2,
    completedChapters: { chB: { grammarRead: true } },
    customVocab: [{ id: 'cv-remote', word: 'remoteword' }],
    testHistory: [{ id: 't-remote', percentage: 78 }],
    skills: {
      listeningCompleted: { l2: true },
      writingEssays: [{ id: 'w-remote', text: 'Remote essay' }]
    },
    embedded: { lessons: { e2: true }, quizBestScore: 80 },
    lms: {
      notes: [{ id: 'n-remote', text: 'Cloud note' }],
      bookmarks: { bmRemote: { id: 'bmRemote' } },
      exerciseAttempts: { ex1: { passed: false, bestScore: 60, attempts: 1 } },
      bandVocabDone: { 'bp-a0-01': { dictation: true } },
      debugSolved: { 'dbg-02-i2c-nack': { solved: true, bestScore: 90 } },
      engBridgeDone: { 'ee-02-registers': { read: true } }
    },
    studyTime: { totalMinutes: 90, dailyLog: { '2027-01-01': 30 } },
    streak: { count: 4 }
  };

  const merged = mergeSnapshots(localState, remoteState);
  assert.equal(merged.completedChapters.chA.grammarRead, true);
  assert.equal(merged.completedChapters.chB.grammarRead, true);
  assert.equal(merged.customVocab.length, 2);
  assert.equal(merged.testHistory.length, 2);
  assert.equal(merged.skills.writingEssays.length, 2);
  assert.equal(merged.skills.listeningCompleted.l1, true);
  assert.equal(merged.skills.listeningCompleted.l2, true);
  assert.equal(merged.embedded.quizBestScore, 90);
  assert.equal(merged.lms.notes.length, 2);
  assert.equal(merged.lms.exerciseAttempts.ex1.passed, true);
  assert.equal(merged.lms.exerciseAttempts.ex1.bestScore, 95);
  assert.equal(merged.lms.bandVocabDone['bp-a0-01'].cloze, true);
  assert.equal(merged.lms.bandVocabDone['bp-a0-01'].dictation, true);
  assert.equal(merged.lms.debugSolved['dbg-01-uart-rx'].solved, true);
  assert.equal(merged.lms.debugSolved['dbg-02-i2c-nack'].solved, true);
  assert.equal(merged.lms.engBridgeDone['ee-01-mcu'].read, true);
  assert.equal(merged.lms.engBridgeDone['ee-02-registers'].read, true);
  assert.equal(merged.studyTime.totalMinutes, 120);
  assert.equal(merged.streak.count, 7);
});

test('3. All 16 Engineering Calculators compute accurate results with units and guard invalid inputs', () => {
  const sb = createSandbox();
  loadScript(sb, 'js/data/engineering-calculators-v36.js');
  const calcs = sb.LexiApp.ENGINEERING_CALCULATORS.calculators;
  assert.equal(calcs.length, 16, 'Must have all 16 engineering calculators');

  // Verify defaults succeed on all 16 with assumptions + limitations + Batch 1 teaching guide
  for (const c of calcs) {
    assert.ok(c.formula && c.assumptions && c.limitations, `${c.id} missing formula/assumptions/limitations`);
    assert.ok(c.principle && Array.isArray(c.variables) && c.variables.length >= 2, `${c.id} missing principle/variables`);
    assert.ok(c.workedExample && c.designUsage, `${c.id} missing workedExample/designUsage`);
    const def = {};
    c.inputs.forEach((i) => { def[i.key] = i.default; });
    const out = c.compute(def);
    assert.equal(out.ok, true, `${c.id} default failed: ${out.error}`);
    assert.ok(out.metrics.length >= 3, `${c.id} must return metrics with units`);
  }

  // Spot-check exact formulas & error guards
  const byId = Object.fromEntries(calcs.map((c) => [c.id, c]));

  // Buck guard: Vout >= Vin must fail cleanly
  assert.equal(byId['buck-converter'].compute({ Vin: 5, Vout: 12, Iout: 1, fsw_kHz: 500, ripplePct: 30, vRipple_mV: 20 }).ok, false);
  // ADC guard: Vin > Vref must fail cleanly & ST AN2834 SAR step = Vref / 2^N
  assert.equal(byId['adc-resolution'].compute({ Vref: 3.3, bits: 12, Vin: 4.0 }).ok, false);
  const adc = byId['adc-resolution'].compute({ Vref: 3.3, bits: 12, Vin: 1.65 });
  assert.equal(adc.metrics[0].value, '0.8057');
  assert.ok(adc.explanation.includes('0.8059'), 'ADC explanation must disclose endpoint convention');

  // UART BRR exact RM0090 §30.3.4 OVER8 vs OVER16 encoding (42 MHz, 115200 bps)
  const u16 = byId['uart-baud'].compute({ pclk_MHz: 42, baud: 115200, os: 16 });
  assert.equal(u16.ok, true);
  assert.equal(u16.metrics[0].value, '0x16D');
  const u8 = byId['uart-baud'].compute({ pclk_MHz: 42, baud: 115200, os: 8 });
  assert.equal(u8.ok, true);
  assert.equal(u8.metrics[0].value, '0x2D5', 'OVER8 BRR must have bit 3 = 0 per ST RM0090 §30.3.4');

  // STM32 Timer: 72 MHz -> 1000 Hz => exact 1000.000 Hz
  const tim = byId['stm32-timer'].compute({ ftim_MHz: 72, fTarget_Hz: 1000 });
  assert.equal(Number(tim.metrics[2].value), 1000);
  // CAN Bit Timing: 36 MHz, 500 kbps, BS1=13, BS2=2 => 16 TQ, Sample Point = 14/16 = 87.5%
  const can = byId['can-bit-timing'].compute({ fcan_MHz: 36, bitrate_kbps: 500, bs1: 13, bs2: 2 });
  assert.equal(can.metrics[2].value, '87.5');
});

test('4. Debugging (12), English x Engineering (15), Projects (16), and Writing Analyzer integrity', () => {
  const sb = createSandbox();
  loadScript(sb, 'js/data/academy-labs-projects-v34.js');
  loadScript(sb, 'js/data/projects-catalog-v36.js');
  loadScript(sb, 'js/data/embedded-debugging-v36.js');
  loadScript(sb, 'js/data/english-engineering-bridge-v36.js');
  loadScript(sb, 'js/data/english-pronunciation-writing-v36.js');

  const dbgCases = sb.LexiApp.EMBEDDED_DEBUGGING_CASES.cases;
  assert.equal(dbgCases.length, 12);
  for (const c of dbgCases) {
    assert.ok(Array.isArray(c.possibleCauses) && c.possibleCauses.length >= 2, `${c.id} missing possibleCauses`);
    assert.ok(Array.isArray(c.prevention) && c.prevention.length >= 2, `${c.id} missing prevention`);
  }
  assert.equal(sb.LexiApp.ENGLISH_ENGINEERING_BRIDGE_V36.topics.length, 15);
  assert.equal(sb.LexiApp.ACADEMY_LABS_PROJECTS.projects.length, 16);
  assert.equal(sb.LexiApp.ENGLISH_PRON_WRITING_V36.minimalPairs.length, 18);

  const wRes = sb.LexiApp.ENGLISH_PRON_WRITING_V36.analyzeWriting(
    'Despite of very big problems, governments should explain me why renewable energy is more better. However, furthermore investment helps.',
    'Task 2'
  );
  assert.ok(wRes.pitfalls.length >= 3, 'Should catch despite of, explain me, more better');
  assert.ok(wRes.upgrades.some((u) => u.word === 'very'));
  assert.ok(wRes.foundCohesive.includes('however'));
});

test('5. Batch 2 Mastery Map covers 70/70 Embedded & 12/12 PCB with 0 broken cross-links', () => {
  const sb = createSandbox();
  for (const f of [
    'js/data/embedded-data.js', 'js/data/embedded-deep-theory.js', 'js/data/embedded-coding-labs.js',
    'js/data/embedded-expansion.js', 'js/data/embedded-lesson-pages.js', 'js/data/embedded-interview-quiz.js',
    'js/data/embedded-v24-pack.js', 'js/data/embedded-v25-pack.js', 'js/data/embedded-v28-mastery.js',
    'js/data/embedded-pcb-academy.js', 'js/data/embedded-pcb-textbook-1.js', 'js/data/embedded-pcb-textbook-2.js',
    'js/data/embedded-textbook-e1.js', 'js/data/embedded-textbook-e2.js', 'js/data/embedded-textbook-e3.js',
    'js/data/embedded-textbook-e4e5.js', 'js/data/embedded-textbook-b2.js',
    'js/data/engineering-calculators-v36.js', 'js/data/embedded-debugging-v36.js',
    'js/data/academy-labs-projects-v34.js', 'js/data/projects-catalog-v36.js',
    'js/data/english-engineering-bridge-v36.js', 'js/data/curriculum-mastery-map-v37.js'
  ]) loadScript(sb, f);

  const cm = sb.LexiApp.CURRICULUM_MASTERY_V37;
  const calcIds = new Set(sb.LexiApp.ENGINEERING_CALCULATORS.calculators.map((c) => c.id));
  const dbgIds = new Set(sb.LexiApp.EMBEDDED_DEBUGGING_CASES.cases.map((c) => c.id));
  const projIds = new Set(sb.LexiApp.ACADEMY_LABS_PROJECTS.projects.map((p) => p.id));
  const eeIds = new Set(sb.LexiApp.ENGLISH_ENGINEERING_BRIDGE_V36.topics.map((t) => t.id));
  const lessonIds = new Set();

  let embCount = 0;
  sb.LexiApp.EMBEDDED_DATA.phases.forEach((p) => p.lessons.forEach((l) => { lessonIds.add(l.id); embCount++; }));
  let pcbCount = 0;
  sb.LexiApp.EMBEDDED_PCB_ACADEMY.levels.forEach((lv) => { lessonIds.add(lv.id); pcbCount++; });

  assert.equal(embCount, 70);
  assert.equal(pcbCount, 12);
  assert.equal(cm.enrichedEmbeddedIds.length, 11);
  assert.equal(cm.enrichedPcbIds.length, 4);

  for (const id of lessonIds) {
    const m = cm.get(id);
    assert.ok(m && m.learningObjectives.length >= 3 && m.gradedExercise && m.engineeringChecklist.length >= 3, `Missing mastery for ${id}`);
    (m.prerequisites || []).forEach((x) => assert.ok(lessonIds.has(x), `Bad prereq ${id}->${x}`));
    (m.relatedCalcs || []).forEach((x) => assert.ok(calcIds.has(x), `Bad calc ${id}->${x}`));
    (m.relatedDebug || []).forEach((x) => assert.ok(dbgIds.has(x), `Bad dbg ${id}->${x}`));
    (m.relatedProjects || []).forEach((x) => assert.ok(projIds.has(x), `Bad proj ${id}->${x}`));
    (m.relatedEngTech || []).forEach((x) => assert.ok(eeIds.has(x), `Bad ee ${id}->${x}`));
  }
});

test('6. Batch 3 & 4: 16 Projects (0 placeholders, Capstone 2S LiPo/TB6612FNG), 60 Eng-Tech Vocab & 30 L1-L7 Exercises', () => {
  const sb = createSandbox();
  loadScript(sb, 'js/data/academy-labs-projects-v34.js');
  loadScript(sb, 'js/data/projects-catalog-v36.js');
  loadScript(sb, 'js/data/english-engineering-bridge-v36.js');
  loadScript(sb, 'js/data/academy-exercises-v34.js');

  const projs = sb.LexiApp.ACADEMY_LABS_PROJECTS.projects;
  assert.equal(projs.length, 16);
  for (const p of projs) {
    if (!p.isCapstone) {
      assert.ok(!p.calculations.includes('Kiểm chứng thông số linh kiện, công suất'), `Placeholder calc in ${p.id}`);
      assert.ok(p.learningObjectives.length >= 3 && p.blockDiagram && p.commonFailureModes.length >= 2, `Incomplete 16-sec in ${p.id}`);
    } else {
      assert.ok(p.title.includes('STM32F103C8T6') && p.title.includes('STM32F407VET6'));
      assert.ok(p.title.includes('TB6612FNG') && p.title.includes('2S LiPo') && p.title.includes('JDY-23A'));
      assert.equal(p.engineeringDecisions.length, 8);
    }
  }

  let vocabCount = 0;
  for (const t of sb.LexiApp.ENGLISH_ENGINEERING_BRIDGE_V36.topics) {
    assert.ok(t.datasheetReadingNote && t.relatedLesson && t.relatedCalc && t.relatedDebug, `Incomplete Eng-Tech ${t.id}`);
    for (const v of t.techVocab) {
      vocabCount++;
      assert.ok(v.wordFamily && v.collocations.length >= 2 && v.exampleSentence && v.commonMisuse, `Incomplete vocab ${t.id}:${v.word}`);
    }
  }
  assert.equal(vocabCount, 60);

  const exs = sb.LexiApp.ACADEMY_EXERCISES.items;
  assert.equal(exs.length, 30);
  for (const e of exs) {
    assert.ok(/^L[1-7]$/.test(e.cognitiveLevel), `Missing cognitiveLevel on ${e.id}`);
    assert.ok(e.commonWrongApproaches, `Missing commonWrongApproaches on ${e.id}`);
  }
});
