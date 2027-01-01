// Ortak küçük işler. Hiçbir bilgi kaydedilmez, hiçbir yere gönderilmez.
(function () {
  // Dosyalar site.js'in yanından okunur; en/ sayfası da aynı dosyaları kullanır.
  var kok = document.currentScript.src, en = document.documentElement.lang === "en";
  // 1) İndirme sayfası: ziyaretçinin cihazına uygun kartı öne alır.
  var ua = navigator.userAgent;
  var os = /Android/i.test(ua) ? "android"
    : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "ios"
    : /Windows/.test(ua) ? "windows"
    : /Macintosh|Linux/.test(ua) ? "diger" : "";
  var kart = os && document.querySelector('.list > [id="' + os + '"]');
  if (kart) {
    kart.classList.add("senin");
    if (os === "diger") kart.open = true;
  }
  function oku(dosya, is) {
    fetch(new URL(dosya, kok), { cache: "no-cache" }).then(function (r) { return r.json(); }).then(is).catch(function () {});
  }
  // 2) Windows sürüm numarası: windows.json
  var s = document.querySelectorAll("[data-surum]");
  if (s.length) oku("windows.json", function (j) {
    if (/^[0-9.]+$/.test(j.version)) s.forEach(function (e) { e.textContent = (en ? " · Version " : " · Sürüm ") + j.version; });
  });
  // 3) iPhone: iphone.json içindeki "url" doldurulunca bütün sayfalar App Store'a geçer, "yakında" yazıları kalkar.
  var once = document.querySelectorAll('[data-iphone="once"]'), sonra = document.querySelectorAll('[data-iphone="sonra"]');
  if (once.length || sonra.length) oku("iphone.json", function (j) {
    if (!/^https:\/\/apps\.apple\.com\//.test(j.url)) return;
    document.querySelectorAll("a[data-appstore]").forEach(function (a) { a.href = en ? j.url.replace(".com/tr/", ".com/") : j.url; });
    once.forEach(function (e) { e.hidden = true; });
    sonra.forEach(function (e) { e.hidden = false; });
  });
})();
