const CACHE_NAME = 'study-english-offline-v37';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json?v=33',
  './icons/icon.svg',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/tokens.css',
  './css/base.css',
  './css/components.css',
  './css/club.css',
  './css/embedded.css?v=31',
  './css/themes-vibrant.css?v=34',
  './css/smooth-v2.css?v=36',
  './js/data/curriculum-stages-1-3.js',
  './js/data/curriculum-stages-4-5.js',
  './js/data/phase-0-foundation.js',
  './js/data/english-foundation-v32.js?v=32',
  './js/data/curriculum-grammar-expansion.js',
  './js/data/curriculum-grammar-deep.js',
  './js/data/grammar-library.js',
  './js/data/daily-vocab-bank.js',
  './js/data/vocab-mega-pack.js',
  './js/data/vocab-oxford-core.js',
  './js/data/vocab-ielts-toeic-master.js',
  './js/data/ielts-daily-band-packs-v35.js?v=35',
  './js/data/english-pronunciation-writing-v36.js?v=36',
  './js/data/english-engineering-bridge-v36.js?v=37',
  './js/data/exam-bank-toeic-ielts.js',
  './js/data/toeic-full-listening.js',
  './js/data/toeic-full-reading.js',
  './js/data/ielts-full-listening.js',
  './js/data/ielts-full-reading.js',
  './js/data/exam-set-2-toeic.js',
  './js/data/exam-set-2-ielts.js',
  './js/data/ielts-extension.js',
  './js/data/ielts-band-exams.js',
  './js/data/phrase-path.js',
  './js/data/skills-data.js',
  './js/data/skills-data-expansion.js',
  './js/data/skills-mega-expansion.js',
  './js/data/media-data.js',
  './js/data/study-path.js',
  './js/data/diagnostic.js',
  './js/data/graded-practice.js',
  './js/data/band-series.js',
  './js/data/real-english.js',
  './js/components/real-english.js',
  './js/data/lesson-notes.js',
  './js/data/word-lab.js',
  './js/data/ipa-audio.js',
  './js/data/embedded-data.js?v=29',
  './js/data/embedded-deep-theory.js?v=29',
  './js/data/embedded-coding-labs.js?v=29',
  './js/data/embedded-expansion.js?v=29',
  './js/data/embedded-lesson-pages.js?v=29',
  './js/data/embedded-interview-quiz.js?v=29',
  './js/data/embedded-v24-pack.js?v=29',
  './js/data/embedded-v25-pack.js?v=29',
  './js/data/embedded-pcb-academy.js?v=30',
  './js/data/embedded-pcb-stackups.js?v=30',
  './js/data/embedded-pcb-textbook-1.js?v=30',
  './js/data/embedded-pcb-textbook-2.js?v=30',
  './js/data/embedded-pcb-stackup-deep.js?v=30',
  './js/data/embedded-v28-mastery.js?v=29',
  './js/data/embedded-textbook-e1.js?v=29',
  './js/data/embedded-textbook-e2.js?v=29',
  './js/data/embedded-textbook-e3.js?v=29',
  './js/data/embedded-textbook-e4e5.js?v=29',
  './js/data/embedded-textbook-b2.js?v=29',
  './js/data/dual-track-bridge.js?v=31',
  './js/data/english-mastery-pack.js?v=31',
  './js/data/embedded-labs-v31.js?v=31',
  './js/data/embedded-official-library.js?v=31',
  './js/data/embedded-pcb-practice-v31.js?v=31',
  './js/data/academy-curricula-v34.js?v=34',
  './js/data/academy-exercises-v34.js?v=37',
  './js/data/academy-labs-projects-v34.js?v=37',
  './js/data/engineering-calculators-v36.js?v=37',
  './js/data/embedded-debugging-v36.js?v=37',
  './js/data/projects-catalog-v36.js?v=37',
  './js/data/curriculum-mastery-map-v37.js?v=37',
  './js/firebase-cloud.bundle.js?v=36',
  './js/fx-engine.js?v=33',
  './js/speech.js',
  './js/store.js?v=36',
  './js/practice-feedback.js',
  './js/components/quiz-engine.js',
  './js/components/exercise-engine.js?v=37',
  './js/components/auth-view.js?v=33',
  './js/components/leaderboard-view.js?v=33',
  './js/components/academy-hub.js?v=37',
  './js/components/practice-center.js?v=37',
  './js/components/eng-bridge-view.js?v=37',
  './js/components/analytics-view.js?v=36',
  './js/components/dashboard.js?v=36',
  './js/components/roadmap.js?v=29',
  './js/components/grammar-view.js?v=31',
  './js/components/skills-studio.js?v=36',
  './js/components/media-studio.js?v=29',
  './js/components/ielts-band-vocab-studio.js?v=35',
  './js/components/daily-vocab.js?v=35',
  './js/components/ielts-sim.js',
  './js/data/full-papers.js',
  './icons/toeic-scenes.png',
  './js/components/paper-room.js',
  './js/components/tests-view.js?v=29',
  './js/components/club.js',
  './js/components/mistake-vault.js?v=36',
  './js/components/settings.js?v=36',
  './js/components/embedded-view.js?v=37',
  './js/app.js?v=36',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  const isCodeAsset = /\.(html|js|css)$/.test(url.pathname) || url.pathname === '/';
  const netReq = isCodeAsset ? new Request(req, { cache: 'no-cache' }) : req;

  event.respondWith(
    fetch(netReq)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
