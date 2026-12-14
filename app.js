const SUPABASE_URL = "https://lwnzokazsmrywoxhsvti.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZJd4Nh9kE-BGVIElA552sQ_ABxB0Lto";
const TABLE = "knowledge_items";

const HINT = "Ketik di kolom pencarian merek atau type / scan label price untuk mengetahui spesifikasi";
const $q = document.getElementById("q");
const $res = document.getElementById("results");
const $status = document.getElementById("status");
let pillar = "", timer, seq = 0;
let lastData = null, lastScroll = 0;
let inDetail = false, statLoaded = false, statOpen = false;

window.addEventListener("error", function(ev){
  $status.textContent = "Error: " + ev.message;
});

const gaya = document.createElement("style");
gaya.textContent = `
.item.ringkas{cursor:pointer;padding-top:10px;padding-bottom:10px;margin-bottom:10px}
.item.ringkas h2{font-size:1rem;margin:2px 0 4px}
.item.ringkas .meta{font-size:.8rem}
.item.ringkas p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;margin:0 0 4px;font-size:.9rem;opacity:.8}
.item.ringkas .lihat{font-size:.8rem;opacity:.7}
.kembali{display:inline-block;margin:0 0 12px;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer}
.stat-box{margin:6px 0 4px}
.stat-head{display:flex;justify-content:space-between;align-items:center;width:100%;padding:6px 4px;border:0;background:transparent;color:inherit;font:inherit;font-size:.85rem;font-weight:500;opacity:.75;cursor:pointer;text-align:left}
.stat-body{margin-top:4px;padding:4px 12px 8px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:rgba(255,255,255,.04)}
.stat-grp{font-size:.75rem;letter-spacing:.04em;text-transform:uppercase;opacity:.65;margin:10px 0 2px}
.stat-row{display:flex;justify-content:space-between;padding:7px 0;border-top:1px solid rgba(255,255,255,.1);font-size:.95rem}
.stat-row:first-of-type{border-top:0}
.stat-row b{font-weight:700}
.stat-off{font-size:.75rem;opacity:.6;margin-left:6px}
.search>svg{z-index:1;pointer-events:none}
.q-clear{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;padding:0;border-radius:50%;border:0;background:color-mix(in srgb,var(--sub) 18%,transparent);color:var(--sub);cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s,transform .1s}
.q-clear[hidden]{display:none}
.q-clear::after{content:"";position:absolute;inset:-8px}
.q-clear svg{position:static;left:auto;top:auto;transform:none;width:12px;height:12px;display:block;color:inherit;stroke-width:1.8}
.q-clear:active{background:color-mix(in srgb,var(--sub) 34%,transparent);color:var(--text);transform:translateY(-50%) scale(.92)}
`;
document.head.append(gaya);

function adm(){ return window.SA_ADMIN; }
function HDR(){
  return {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + (adm() ? adm().token : SUPABASE_KEY),
    "Content-Type": "application/json"
  };
}

// ===== Tombol silang di kolom pencarian =====
const qWrap = document.createElement("span");
qWrap.style.cssText = "position:relative;flex:1 1 auto;min-width:0;display:block";
$q.parentNode.insertBefore(qWrap, $q);
qWrap.append($q);
$q.style.width = "100%";
$q.style.display = "block";
$q.style.paddingRight = "48px";

const qClear = document.createElement("button");
qClear.type = "button";
qClear.className = "q-clear";
qClear.setAttribute("aria-label", "Hapus teks pencarian");
qClear.innerHTML = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg>';
qClear.hidden = true;
qWrap.append(qClear);

function updateClear(){
  qClear.hidden = !$q.value.length;
}
qClear.addEventListener("click", function(){
  $q.value = "";
  updateClear();
  clearTimeout(timer);
  search();
  $q.focus();
});
$q.addEventListener("input", updateClear);

function showHint(){
  lastData = null;
  $status.textContent = "";
  $res.replaceChildren();
  const d = document.createElement("div");
  d.className = "empty";
  d.textContent = HINT;
  $res.append(d);
}

async function search(){
  const mine = ++seq;
  const kosong = !$q.value.trim();

  if (kosong && (pillar === "" || pillar === "Spesifikasi")){
    showHint();
    return;
  }

  $status.textContent = "Mencari…";
  try{
    const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/search_knowledge", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ q: $q.value, pilar: pillar || null })
    });
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();
    if (mine !== seq) return;
    render(data);
  }catch(e){
    if (mine !== seq) return;
    lastData = null;
    $res.replaceChildren();
    $status.textContent = "Gagal memuat data. Periksa koneksi, lalu coba lagi.";
  }
}

function render(data){
  lastData = data;
  $res.replaceChildren();
  if (!data.length){
    $status.textContent = "";
    const d = document.createElement("div");
    d.className = "empty";
    d.textContent = "Tidak ditemukan di materi. Coba kata lain yang lebih singkat.";
    $res.append(d);
    return;
  }
  $status.textContent = data.length + " hasil";
  for (const x of data){
    const el = document.createElement("article");
    el.className = "item ringkas";
    el.dataset.p = x.pillar;
    el.tabIndex = 0;
    el.setAttribute("role", "button");

    const m = document.createElement("div");
    m.className = "meta";
    m.textContent = x.pillar + (x.category ? " / " + x.category : "");

    const h = document.createElement("h2");
    h.textContent = x.title;

    const p = document.createElement("p");
    p.textContent = (x.content || "").replace(/^\s*SPESIFIKASI\s*/i, "").replace(/\s+/g, " ").trim();

    const l = document.createElement("div");
    l.className = "lihat";
    l.textContent = "Ketuk untuk lihat lengkap ›";

    el.append(m, h, p, l);
    el.addEventListener("click", function(){ showDetail(x); });
    el.addEventListener("keydown", function(e){
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); showDetail(x); }
    });
    $res.append(el);
  }
}

function showDetail(x){
  inDetail = true;
  stat.hidden = true;
  lastScroll = window.scrollY;
  $status.textContent = "";
  $res.replaceChildren();

  const back = document.createElement("button");
  back.type = "button";
  back.className = "kembali";
  back.textContent = "← Kembali ke layar utama";
  back.addEventListener("click", function(){ history.back(); });

  const el = document.createElement("article");
  el.className = "item";
  el.dataset.p = x.pillar;

  const m = document.createElement("div");
  m.className = "meta";
  m.textContent = x.pillar + (x.category ? " / " + x.category : "");

  const h = document.createElement("h2");
  h.textContent = x.title;

  const p = document.createElement("p");
  p.textContent = x.content;

  el.append(m, h, p);
  $res.append(back);

  if (adm()){
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;gap:8px;margin-bottom:12px";
    const be = document.createElement("button");
    be.type = "button";
    be.textContent = "Edit";
    be.style.cssText = "flex:1;padding:12px;border-radius:10px;border:0;background:var(--accent);color:#fff;font:inherit;font-weight:600";
    be.onclick = async function(){
      try{ formAdmin(await ambilBaris(x)); }
      catch(err){ alert(err.message); }
    };
    const bh = document.createElement("button");
    bh.type = "button";
    bh.textContent = "Hapus";
    bh.style.cssText = "flex:1;padding:12px;border-radius:10px;border:0;background:#dc2626;color:#fff;font:inherit;font-weight:600";
    bh.onclick = async function(){
      if (!confirm("Hapus \"" + x.title + "\"? Tidak bisa dibatalkan.")) return;
