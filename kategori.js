(function(){
  var st = document.createElement("style");
  st.textContent =
    ".kat-bar{display:flex;gap:8px;overflow-x:auto;padding:2px 0 14px;-webkit-overflow-scrolling:touch}" +
    ".kat-chip{flex:none;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:.85rem;cursor:pointer;white-space:nowrap}" +
    ".kat-chip[aria-pressed=true]{background:#0095DA;border-color:#0095DA;color:#fff}" +
    ".item.ringkas{display:flex;flex-direction:column}" +
    ".item.ringkas .meta{display:inline-flex !important;align-items:flex-start;gap:6px;width:fit-content;max-width:100%;box-sizing:border-box;white-space:normal !important;overflow:visible !important;text-overflow:clip !important;line-height:1.3 !important;letter-spacing:.04em !important;font-size:.72rem !important;padding:5px 10px !important}" +
    ".item.ringkas .meta .kat-ik{flex:none;width:14px;height:14px;margin-top:1px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}" +
    ".item.ringkas .meta .kat-tx{min-width:0;word-break:normal;overflow-wrap:break-word}" +
    ".item.ringkas h2{font-size:.95rem;line-height:1.3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
    ".item.ringkas.kecil h2{min-height:3.9em}" +
    ".item.ringkas p{line-height:1.45;-webkit-line-clamp:2}" +
    ".item.ringkas.kecil p{min-height:2.9em}" +
    ".item.ringkas .lihat{margin-top:auto;padding-top:6px}";
  document.head.append(st);

  /* ===== PENGECUALIAN WARNA =====
     Pilar di bawah ini tidak diberi warna kategori (ikon tetap tampil). */
  var TANPA_WARNA = ["vas", "bliblicare+"];
  function tanpaWarna(pilar){
    return TANPA_WARNA.indexOf(String(pilar || "").trim().toLowerCase()) >= 0;
  }

  /* ===== WARNA =====
     Dicocokkan lewat kata kunci di nama kategori (urutan atas dicek dulu).
     Kategori yang tidak cocok memakai palet cadangan (dipilih dari nama). */
  var WARNA = [
    { cari: ["perbandingan", "banding"], w: "#60a5fa" },
    { cari: ["tips", "trik"], w: "#c084fc" },
    { cari: ["kulkas", "freezer", "lemari es"], w: "#34d399" },
    { cari: ["mesin cuci"], w: "#fb923c" },
    { cari: ["ac", "air conditioner"], w: "#22d3ee" },
    { cari: ["tv", "televisi", "layar"], w: "#a78bfa" },
    { cari: ["audio", "speaker", "soundbar", "headphone"], w: "#f472b6" },
    { cari: ["laptop", "gaming", "notebook"], w: "#facc15" },
    { cari: ["microwave"], w: "#f87171" },
    { cari: ["kompor", "gas"], w: "#fb7185" },
    { cari: ["vas", "blibli care", "garansi"], w: "#2dd4bf" }
  ];
  var CADANGAN = ["#38bdf8", "#a3e635", "#e879f9", "#fbbf24", "#4ade80", "#f97316", "#818cf8", "#f43f5e", "#14b8a6", "#d946ef"];

  function cocokKata(teks, kata){
    var aman = kata.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-z0-9])" + aman + "([^a-z0-9]|$)").test(teks);
  }
  function hashAngka(s){
    var h = 2166136261;
    for (var i = 0; i < s.length; i++){
      h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    }
    return h >>> 0;
  }
  function warna(kat){
    var k = String(kat || "").trim().toLowerCase() || "tanpa kategori";
    for (var i = 0; i < WARNA.length; i++){
      var ada = WARNA[i].cari.some(function(c){ return cocokKata(k, c); });
      if (ada) return WARNA[i].w;
    }
    return CADANGAN[hashAngka(k) % CADANGAN.length];
  }

  /* ===== IKON =====
     Daftar manual: kata kunci -> ikon. Urutan penting: yang atas dicek dulu.
     Kategori yang tidak cocok dengan daftar memakai ikon default (label). */
  var LAMPU = '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>';
  var IKON = [
    { cari: ["kulkas", "freezer", "lemari es"], svg: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14M9 6v1M9 14v2"/>' },
    { cari: ["ac", "air conditioner", "pendingin ruangan"], svg: '<rect x="2" y="4" width="20" height="8" rx="2"/><path d="M6 8h12M7 16v2M12 16v4M17 16v2"/>' },
    { cari: ["instalasi", "pemasangan"], svg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' },
    { cari: ["pengiriman", "delivery"], svg: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>' },
    { cari: ["trade-in", "trade in", "tukar tambah"], svg: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>' },
    { cari: ["klaim"], svg: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>' },
    { cari: ["water heater", "pemanas air"], svg: '<rect x="6" y="2" width="12" height="20" rx="4"/><path d="M12 8c1.5 2 2.5 3 2.5 4.5a2.5 2.5 0 0 1-5 0C9.5 11 10.5 10 12 8z"/>' },
    { cari: ["oven"], svg: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><rect x="6" y="11" width="12" height="7" rx="1"/><path d="M6 5.5h.01M10 5.5h.01"/>' },
    { cari: ["air cooler"], svg: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 6h6"/><path d="M8 11c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0"/><path d="M8 15c1.3-1.3 2.7-1.3 4 0s2.7 1.3 4 0"/>' },
    { cari: ["kipas", "kipas angin", "fan"], svg: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-1-4-1-6 1-7 2 1 2 3 0 7zM14 12c4-1 6-1 7 1-1 2-3 2-7 0zM12 14c1 4 1 6-1 7-2-1-2-3 0-7zM10 12c-4 1-6 1-7-1 1-2 3-2 7 0z"/>' },
    { cari: ["mixer"], svg: '<rect x="6" y="2" width="12" height="7" rx="2"/><path d="M9 9v8M15 9v8"/><circle cx="9" cy="19" r="2"/><circle cx="15" cy="19" r="2"/>' },
    { cari: ["blender"], svg: '<path d="M6 3h12l-1.5 12h-9z"/><path d="M5 3h14"/><rect x="8" y="15" width="8" height="6" rx="1"/><path d="M10 8h4"/>' },
    { cari: ["air fryer"], svg: '<rect x="3" y="5" width="18" height="14" rx="4"/><circle cx="12" cy="12" r="3.5"/><path d="M6 8h.01M18 8h.01"/>' },
    { cari: ["magic com", "rice cooker"], svg: '<path d="M4 11a8 8 0 0 1 16 0z"/><rect x="3" y="11" width="18" height="9" rx="2"/><path d="M12 3v2M9 15h6"/>' },
    { cari: ["dispenser"], svg: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 8h12"/><path d="M9 12h6v4H9z"/><path d="M12 19v.01"/>' },
    { cari: ["printer"], svg: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>' },
    { cari: ["juicer"], svg: '<path d="M6 6h12l-1.5 14a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z"/><path d="M12 6l2-4h3"/><path d="M7 11h10"/>' },
    { cari: ["kulkas", "freezer", "lemari es"], svg: '<path d="M2 12h20M12 2v20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/>' },
    { cari: ["mesin cuci"], svg: '<rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M7 6h.01M10 6h.01"/>' },
    { cari: ["ac", "air conditioner", "pendingin ruangan"], svg: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>' },
    { cari: ["tv", "televisi", "layar"], svg: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M17 2l-5 5-5-5"/>' },
    { cari: ["audio", "speaker", "soundbar", "headphone"], svg: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>' },
    { cari: ["laptop", "gaming", "notebook"], svg: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>' },
    { cari: ["microwave"], svg: '<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><path d="M18 9h.01M18 13h.01"/>' },
    { cari: ["kompor", "gas"], svg: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>' },
    { cari: ["perbandingan", "banding"], svg: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>' },
    { cari: ["tips", "trik"], svg: LAMPU },
    { cari: ["vas", "blibli care", "garansi"], svg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
    { cari: ["teknologi", "terminologi", "fitur"], svg: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>' }
  ];
  var IKON_DEFAULT = '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>';

  /* Semua card di pilar "Psikologi Sales" (dulu "Tips & Trik Sales") memakai ikon lampu, apa pun subkategorinya */
  function pilarTips(pilar){
    return /(^|[^a-z0-9])(tips|psikologi sales)([^a-z0-9]|$)/.test(String(pilar || "").trim().toLowerCase());
  }

  function ikonSvg(kat, pilar){
    var t = String(kat || "").toLowerCase();
    var path = IKON_DEFAULT;
    if (pilarTips(pilar)){
      path = LAMPU;
    } else {
      for (var i = 0; i < IKON.length; i++){
        var ada = IKON[i].cari.some(function(k){ return cocokKata(t, k); });
        if (ada){ path = IKON[i].svg; break; }
      }
    }
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("class", "kat-ik");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = path;
    return s;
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
          var teks = m.textContent;
          m.textContent = "";
          var tx = document.createElement("span");
          tx.className = "kat-tx";
          tx.textContent = teks;
          m.append(ikonSvg(namaKat(x), x.pillar), tx);
          if (!tanpaWarna(x.pillar)){
            var w = warna(x.category);
            m.style.color = w;
            m.style.background = "color-mix(in srgb," + w + " 24%, transparent)";
            m.style.border = "1px solid color-mix(in srgb," + w + " 45%, transparent)";
          }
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

/* ===== Kategori tambahan: Psikologi Sales, Teknologi & Terminologi Produk ===== */
(function(){
  var BARU = [
    {
      nama: "Psikologi Sales",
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
