(function(){
  var st = document.createElement("style");
  st.textContent =
    ".kat-bar{display:flex;gap:8px;overflow-x:auto;padding:2px 0 14px;-webkit-overflow-scrolling:touch}" +
    ".kat-chip{flex:none;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:.85rem;cursor:pointer;white-space:nowrap}" +
    ".kat-chip[aria-pressed=true]{background:#0095DA;border-color:#0095DA;color:#fff}" +
    ".item.ringkas{display:flex;flex-direction:column}" +
    ".item.ringkas .meta{display:block;width:fit-content;max-width:100%;box-sizing:border-box;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".item.ringkas h2{font-size:.95rem;line-height:1.3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
    ".item.ringkas.kecil h2{min-height:3.9em}" +
    ".item.ringkas p{line-height:1.45;-webkit-line-clamp:2}" +
    ".item.ringkas.kecil p{min-height:2.9em}" +
    ".item.ringkas .lihat{margin-top:auto;padding-top:6px}";
  document.head.append(st);

  var WARNA = {
    "tv": "#a78bfa",
    "kulkas": "#34d399",
    "mesin cuci": "#fb923c",
    "ac": "#22d3ee",
    "audio": "#f472b6",
    "laptop": "#facc15"
  };
  function warna(kat){
    return WARNA[String(kat || "").trim().toLowerCase()] || "#4db8f0";
  }
  function namaKat(x){
    return (x.category || "").trim() || "Tanpa kategori";
  }

  function rapikanKartu(data){
    var arts = $res.querySelectorAll("article.item.ringkas");
    var lebar = $res.clientWidth;
    data.forEach(function(x, i){
      var el = arts[i];
      if (!el) return;
      var m = el.querySelector(".meta");
      if (m && x.category && String(x.pillar || "").length > 12) m.textContent = x.category;
      var l = el.querySelector(".lihat");
      if (l) l.textContent = "Lihat ›";
      el.classList.toggle("kecil", el.offsetWidth < lebar * 0.7);
    });
  }

  var asli = render;
  var aktif = "";
  var dataSblm = null;

  render = function(data){
    asli(data);
    if (!data || !data.length) return;
    rapikanKartu(data);
    if (data !== dataSblm){ aktif = ""; dataSblm = data; }

    var arts = Array.prototype.slice.call($res.querySelectorAll("article.item.ringkas"));
    var hitung = {}, label = {};
    data.forEach(function(x, i){
      var k = namaKat(x).toLowerCase();
      hitung[k] = (hitung[k] || 0) + 1;
      label[k] = label[k] || namaKat(x);
      var el = arts[i];
      if (el){
        el.dataset.kat = k;
        var m = el.querySelector(".meta");
        if (m){
          var w = warna(x.category);
          m.style.color = w;
          m.style.background = "color-mix(in srgb," + w + " 16%, transparent)";
        }
      }
    });

    var kunci = Object.keys(hitung);
    if (kunci.length < 2) return;
    if (aktif && !hitung[aktif]) aktif = "";

    var bar = document.createElement("div");
    bar.className = "kat-bar";

    function terapkan(){
      var n = 0;
      arts.forEach(function(el){
        var cocok = !aktif || el.dataset.kat === aktif;
        el.style.display = cocok ? "" : "none";
        if (cocok) n++;
      });
      $status.textContent = n + " hasil";
      Array.prototype.forEach.call(bar.children, function(b){
        b.setAttribute("aria-pressed", String(b.dataset.k === aktif));
      });
    }
    function buatChip(k, teks){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "kat-chip";
      b.dataset.k = k;
      b.textContent = teks;
      b.addEventListener("click", function(){ aktif = k; terapkan(); });
      bar.append(b);
    }

    buatChip("", "Semua (" + data.length + ")");
    kunci.sort(function(a, b){ return hitung[b] - hitung[a]; }).forEach(function(k){
      buatChip(k, label[k] + " (" + hitung[k] + ")");
    });

    $res.prepend(bar);
    terapkan();
  };
})();

/* ===== Kategori tambahan: Tips & Trik Sales, Teknologi & Terminologi Produk ===== */
(function(){
  var BARU = [
    {
      nama: "Tips & Trik Sales",
      warna: "#8b5cf6",
      bg: "rgba(139,92,246,.20)",
      ikon: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>'
    },
    {
      nama: "Teknologi & Terminologi Produk",
      warna: "#e11d48",
      bg: "rgba(225,29,72,.18)",
      ikon: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'
    }
  ];

  var gaya = document.createElement("style");
  gaya.textContent = BARU.map(function(b){
    return '.item[data-p="' + b.nama + '"]{--pc:' + b.warna + ';--pcbg:' + b.bg + '}';
  }).join("");
  document.head.append(gaya);

  var chips = document.getElementById("chips");
  if (chips){
    BARU.forEach(function(b){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.p = b.nama;
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + b.ikon + '</svg>';
      btn.append(document.createTextNode(b.nama));
      chips.append(btn);
    });
  }

  if (typeof formAdmin === "function"){
    var asliForm = formAdmin;
    formAdmin = function(x){
      asliForm(x);
      var sel = document.getElementById("fP");
      if (!sel) return;
      BARU.forEach(function(b){
        var o = document.createElement("option");
        o.textContent = b.nama;
        sel.append(o);
      });
      if (x) sel.value = x.pillar;
    };
  }
})();

/* ===== Petunjuk geser: efek pudar + tanda panah di tepi kanan bar tombol ===== */
(function(){
  var c = document.getElementById("chips");
  if (!c) return;

  var wrap = document.createElement("div");
  wrap.style.cssText = "position:relative";
  c.parentNode.insertBefore(wrap, c);
  wrap.append(c);

  var panah = document.createElement("button");
  panah.type = "button";
  panah.className = "chips-next";
  panah.setAttribute("aria-label", "Geser ke kanan");
  panah.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  wrap.append(panah);

  var st = document.createElement("style");
  st.textContent =
    "#chips{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 52px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 52px),transparent)}" +
    "#chips.ujung{-webkit-mask-image:none;mask-image:none}" +
    ".chips-next{position:absolute;right:0;top:50%;translate:0 -50%;width:30px;height:30px;padding:0;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--accent);display:grid;place-items:center;cursor:pointer;box-shadow:var(--shadow);animation:chipsNudge 1.6s ease-in-out infinite}" +
    ".chips-next[hidden]{display:none}" +
    ".chips-next svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
    "@keyframes chipsNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}" +
    "@media (prefers-reduced-motion:reduce){.chips-next{animation:none}}";
  document.head.append(st);

  function cek(){
    var ujung = c.scrollLeft + c.clientWidth >= c.scrollWidth - 4;
    c.classList.toggle("ujung", ujung);
    panah.hidden = ujung;
  }
  panah.addEventListener("click", function(){
    c.scrollBy({ left: 180, behavior: "smooth" });
  });
  c.addEventListener("scroll", cek, { passive: true });
  window.addEventListener("resize", cek);
  cek();
  setTimeout(cek, 300);
})();
