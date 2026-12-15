/* sw.js — Service Worker لموقع ديار
   لتحديث الموقع عند الناس: غيّر رقم VERSION تحت (v1 -> v2) كل ما عدّلت ملفات. */
const VERSION = 'diyar-v1';
const PRECACHE = [
  "./",
  "index.html",
  "assets/css/base/accessibility.css",
  "assets/css/base/animations.css",
  "assets/css/base/reset.css",
  "assets/css/base/scrollbar-selection.css",
  "assets/css/base/variables.css",
  "assets/css/components/buttons.css",
  "assets/css/components/icon-morph.css",
  "assets/css/components/modal.css",
  "assets/css/components/toast.css",
  "assets/css/effects/canvas-layers.css",
  "assets/css/effects/counter.css",
  "assets/css/effects/cursor-halo.css",
  "assets/css/effects/heading-glint.css",
  "assets/css/effects/reveal.css",
  "assets/css/effects/scroll-progress.css",
  "assets/css/effects/spotlight.css",
  "assets/css/global-navigation.css",
  "assets/css/layout/footer.css",
  "assets/css/layout/header.css",
  "assets/css/layout/page.css",
  "assets/css/layout/section.css",
  "assets/css/main.css",
  "assets/css/obsidian-preview.css",
  "assets/css/obsidian-refined.css",
  "assets/css/pages/lessons.css",
  "assets/css/sections/about.css",
  "assets/css/sections/contact.css",
  "assets/css/sections/hero.css",
  "assets/css/sections/method.css",
  "assets/css/sections/services.css",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/maskable-192.png",
  "assets/icons/maskable-512.png",
  "assets/images/desk.png",
  "assets/images/phone.png",
  "assets/js/components/buttons.js",
  "assets/js/components/icon-morph.js",
  "assets/js/components/toast.js",
  "assets/js/config/contact.js",
  "assets/js/core/globals.js",
  "assets/js/effects/counter.js",
  "assets/js/effects/fx-engine.js",
  "assets/js/effects/spotlight.js",
  "assets/js/effects/weather.js",
  "assets/js/features/contact-links.js",
  "assets/js/features/footer-year.js",
  "assets/js/features/global-navigation.js",
  "assets/js/features/keyboard.js",
  "assets/js/features/member-presence.js",
  "assets/js/features/modal.js",
  "assets/js/features/navigation.js",
  "assets/js/features/reveal.js",
  "assets/js/features/services-sort.js",
  "assets/js/pages/admin-editor.js",
  "assets/js/pages/admin-lessons.js",
  "assets/js/pages/admin-members.js",
  "assets/js/pages/favorites.js",
  "assets/js/pages/lesson-detail.js",
  "assets/js/pages/lessons.js",
  "assets/js/pages/login.js",
  "assets/js/pages/profile.js",
  "assets/js/pages/public-profile.js",
  "manifest.json",
  "pages/_template.html",
  "pages/admin-editor.html",
  "pages/admin-lessons.html",
  "pages/admin-members.html",
  "pages/favorites.html",
  "pages/lesson.html",
  "pages/lessons.html",
  "pages/login.html",
  "pages/profile.html",
  "pages/public-profile.html"
];
const CDN_OK = ['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.allSettled(PRECACHE.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // قاعدة البيانات (Supabase) دايماً من الشبكة، ما نخزنها أبداً
  if (url.hostname.endsWith('supabase.co')) return;

  // ملفات الموقع نفسه: الشبكة أولاً (دايماً أحدث نسخة)، وإذا ما في نت يرجع من الكاش
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then(hit =>
          hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())
        )
      )
    );
    return;
  }

  // الخطوط ومكتبة Supabase JS: من الكاش فوراً وتتحدث بالخلفية
  if (CDN_OK.includes(url.hostname)) {
    e.respondWith(
      caches.open(VERSION).then(c =>
        c.match(req).then(hit => {
          const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
