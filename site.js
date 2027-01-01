// Ortak küçük işler. Hiçbir bilgi kaydedilmez, hiçbir yere gönderilmez.
(function () {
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
    fetch(dosya, { cache: "no-cache" }).then(function (r) { return r.json(); }).then(is).catch(function () {});
  }
  // 2) Windows sürüm numarası: windows.json
  var s = document.querySelectorAll("[data-surum]");
  if (s.length) oku("windows.json", function (j) {
    if (/^[0-9.]+$/.test(j.version)) s.forEach(function (e) { e.textContent = " · Sürüm " + j.version; });
  });
  // 3) iPhone: iphone.json içindeki "url" doldurulunca bütün sayfalar App Store'a geçer, "yakında" yazıları kalkar.
  var once = document.querySelectorAll('[data-iphone="once"]'), sonra = document.querySelectorAll('[data-iphone="sonra"]');
  if (once.length || sonra.length) oku("iphone.json", function (j) {
    if (!/^https:\/\/apps\.apple\.com\//.test(j.url)) return;
    document.querySelectorAll("a[data-appstore]").forEach(function (a) { a.href = j.url; });
    once.forEach(function (e) { e.hidden = true; });
    sonra.forEach(function (e) { e.hidden = false; });
  });
})();
