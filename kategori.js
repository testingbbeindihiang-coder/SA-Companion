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
    var
