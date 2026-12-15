/* pwa-register.js — يسجّل الـ Service Worker (يشتغل على https أو localhost فقط) */
(function () {
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:$/.test(location.protocol)) return;
  var me = document.currentScript;
  var swUrl = me && me.src ? new URL('../../../sw.js', me.src).href : '/sw.js';
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(swUrl).catch(function (err) {
      console.warn('SW registration failed:', err);
    });
  });
})();
