(function(){
  var st = document.createElement("style");
  st.textContent =
    ".kat-bar{display:flex;gap:8px;overflow-x:auto;padding:2px 0 14px;-webkit-overflow-scrolling:touch}" +
    ".kat-chip{flex:none;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:.85rem;cursor:pointer;white-space:nowrap}" +
    ".kat-chip[aria-pressed=true]{background:#0095DA;border-color:#0095DA;color:#fff}";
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

  var asli = render;
  var aktif = "";
  var dataSblm = null;

  render = function(data){
    asli(data);
    if (!data || !data.length) return;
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
