const SUPABASE_URL = "https://lwnzokazsmrywoxhsvti.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZJd4Nh9kE-BGVIElA552sQ_ABxB0Lto";

const HINT = "Ketik di kolom pencarian merek atau type untuk mengetahui spesifikasi";

const $q = document.getElementById("q");
const $res = document.getElementById("results");
const $status = document.getElementById("status");
let pillar = "", timer, seq = 0;
let lastData = null, lastScroll = 0;

// Gaya untuk kartu ringkas dan tombol kembali
const gaya = document.createElement("style");
gaya.textContent = `
.item.ringkas{cursor:pointer;padding-top:10px;padding-bottom:10px;margin-bottom:10px}
.item.ringkas h2{font-size:1rem;margin:2px 0 4px}
.item.ringkas .meta{font-size:.8rem}
.item.ringkas p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;margin:0 0 4px;font-size:.9rem;opacity:.8}
.item.ringkas .lihat{font-size:.8rem;opacity:.7}
.kembali{display:inline-block;margin:0 0 12px;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer}
`;
document.head.append(gaya);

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

  // Tanpa ketikan: hanya VAS dan BlibliCare+ yang langsung menampilkan daftar.
  // Tanpa filter, atau filter Spesifikasi, tampilkan petunjuk saja.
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
    el.addEventListener("click", () => showDetail(x));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); showDetail(x); }
    });
    $res.append(el);
  }
}

function showDetail(x){
  lastScroll = window.scrollY;
  $status.textContent = "";
  $res.replaceChildren();

  const back = document.createElement("button");
  back.type = "button";
  back.className = "kembali";
  back.textContent = "← Kembali ke layar utama";
  back.addEventListener("click", () => history.back());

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
  $res.append(back, el);

  history.pushState({ detail: true }, "");
  window.scrollTo(0, 0);
}

function kembaliKeDaftar(){
  if (lastData){
    render(lastData);
    window.scrollTo(0, lastScroll);
  } else {
    search();
  }
}

// Tombol kembali bawaan HP juga berfungsi
window.addEventListener("popstate", kembaliKeDaftar);

$q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(search, 300); });
document.getElementById("chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  pillar = (pillar === b.dataset.p) ? "" : b.dataset.p;
  document.querySelectorAll(".chip").forEach(c =>
    c.setAttribute("aria-pressed", String(pillar !== "" && c.dataset.p === pillar)));
  search();
});
search();
