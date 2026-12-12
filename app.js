const SUPABASE_URL = "https://lwnzokazsmrywoxhsvti.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZJd4Nh9kE-BGVIElA552sQ_ABxB0Lto";

const HINT = "Ketik di kolom pencarian merek atau type untuk mengetahui spesifikasi";

const $q = document.getElementById("q");
const $res = document.getElementById("results");
const $status = document.getElementById("status");
let pillar = "", timer, seq = 0;

function showHint(){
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
    $res.replaceChildren();
    $status.textContent = "Gagal memuat data. Periksa koneksi, lalu coba lagi.";
  }
}

function render(data){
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
    $res.append(el);
  }
}

$q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(search, 300); });
document.getElementById("chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  pillar = (pillar === b.dataset.p) ? "" : b.dataset.p;
  document.querySelectorAll(".chip").forEach(c =>
    c.setAttribute("aria-pressed", String(pillar !== "" && c.dataset.p === pillar)));
  search();
});
search();
