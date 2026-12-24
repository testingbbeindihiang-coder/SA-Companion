// SA Companion: footer tipis yang menyatu dengan menu bawah
(function () {
  var TEKS = "SA Companion · v1.5 · Update <span id=\"sa-tgl\">…</span>";

  // Cari menu bawah: elemen "fixed" yang berisi tulisan Beranda
  function cariMenu() {
    var semua = document.querySelectorAll("body *");
    for (var i = semua.length - 1; i >= 0; i--) {
      var el = semua[i];
      if (getComputedStyle(el).position !== "fixed") continue;
      var r = el.getBoundingClientRect();
      if (/Beranda/.test(el.textContent) && /Alat|Advisor|Materi/.test(el.textContent) &&
          r.height > 0 && r.height < 180 && r.bottom > innerHeight - 120) return el;
    }
    return null;
  }

  function pasang() {
    if (document.getElementById("sa-footer")) return true;
    var menu = cariMenu();
    if (!menu) return false;

    var css = document.createElement("style");
    css.textContent =
      "#sa-footer{position:fixed;left:0;right:0;bottom:0;background:var(--fw3,#0095DA);color:#fff;" +
      "text-align:center;font-size:12px;line-height:22px;padding-top:2px;box-sizing:border-box}" +
      "#sa-footer svg{position:absolute;left:0;bottom:100%;width:100%;height:18px;display:block;margin-bottom:-1px}" +
      ".sa-menu{left:12px!important;right:12px!important;width:auto!important;margin:0 auto!important;" +
      "max-width:560px;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;" +
      "border-radius:22px!important;border:0!important;overflow:hidden}";
    document.head.appendChild(css);
    menu.classList.add("sa-menu");

    var f = document.createElement("div");
    f.id = "sa-footer";
    f.innerHTML =
      '<svg viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 12C70 0 160 0 240 8S350 18 400 4V18H0Z" style="fill:var(--fw3,#0095DA)"/>' +
      '<path d="M0 12C70 0 160 0 240 8S350 18 400 4" fill="none" stroke="#ffd200" stroke-opacity=".45" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
      "</svg>" + TEKS;
    var z = parseInt(getComputedStyle(menu).zIndex, 10) || 100;
    menu.style.zIndex = z;
    f.style.zIndex = z - 1;
    document.body.appendChild(f);

    // Tanggal mengikuti "Last update" otomatis (#footLast di index.html)
    var asal = document.getElementById("footLast");
    var tgl = document.getElementById("sa-tgl");
    function salin() {
      tgl.textContent = asal.textContent;
    }
    if (asal) {
      salin();
      new MutationObserver(salin).observe(asal, { childList: true, characterData: true, subtree: true });
    } else {
      tgl.textContent = "-";
    }

    function ukur() {
      // Samakan jarak menu ke tepi bawah layar (termasuk PWA iPhone)
      var jarak = f.getBoundingClientRect().bottom - menu.getBoundingClientRect().bottom;
      var posisi = parseFloat(getComputedStyle(menu).bottom) || 0;
      menu.style.setProperty("bottom", posisi - (jarak - 22) + "px", "important");
      var tinggi = innerHeight - menu.getBoundingClientRect().top + 26;
      f.style.height = tinggi + "px";
      document.body.style.paddingBottom = tinggi + 24 + "px";
    }
    ukur();
    setTimeout(ukur, 1000);
    addEventListener("resize", ukur);
    return true;
  }

  function mulai() {
    var coba = 0;
    var t = setInterval(function () {
      if (pasang() || ++coba > 40) clearInterval(t);
    }, 250);
  }
  if (document.readyState === "complete") mulai();
  else addEventListener("load", mulai);
})();

// "Semangat hari ini": hanya kutipan, tanpa kartu
addEventListener("load", function () {
  var q = document.getElementById("kataHariIni");
  if (!q) return;
  var panjang = q.textContent.length + 60;
  var el = q, jalur = [];
  while (el && el !== document.body && el.textContent.trim().length <= panjang) {
    jalur.push(el);
    el = el.parentElement;
  }
  jalur.forEach(function (x, i) {
    ["background", "border", "box-shadow"].forEach(function (p) {
      x.style.setProperty(p, "none", "important");
    });
    // sembunyikan judul/ikon di dalam kartu
    if (i > 0) Array.prototype.forEach.call(x.children, function (c) {
      if (c !== jalur[i - 1]) c.style.display = "none";
    });
  });
  q.style.textAlign = "center";
  q.style.fontStyle = "italic";
});

// Sembunyikan footer lama (yang bertulisan "Versi 1.5")
addEventListener("load", function () {
  function hapus() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var el = n.parentElement;
      if (!/Versi\s*1\.5/.test(n.nodeValue) || el.closest("script, style, #sa-footer")) continue;
      var lama = el.closest("footer, [class*='footer'], [id*='footer'], [class*='kaki']");
      if (!lama) {
        lama = el;
        while (lama.parentElement && lama.parentElement !== document.body &&
               lama.parentElement.textContent.trim().length < 80) lama = lama.parentElement;
      }
      lama.style.setProperty("display", "none", "important");
    }
  }
  hapus();
  setTimeout(hapus, 1500);
});
