const SUPABASE_URL = "https://lwnzokazsmrywoxhsvti.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZJd4Nh9kE-BGVIElA552sQ_ABxB0Lto";

const $q = document.getElementById("q");
const $res = document.getElementById("results");
const $status = document.getElementById("status");
let pillar = "", timer, seq = 0;

function words(s){
  return s.toLowerCase().split(/\s+/)
    .map(w => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean).slice(0, 6);
}

async function search(){
  const mine = ++seq;
  const ws = words($q.value);
  const params = new URLSearchParams();
  params.set("select", "id,pillar,category,title,content,updated_at");
  params.set("is_active", "eq.true");
  params.set("order", "updated_at.desc");
  params.set("limit", "20");
  if (pillar) params.set("pillar", "eq." + pillar);
  if (ws.length){
    const groups = ws.map(w =>
      "or(title.ilike.*" + w + "*,keywords.ilike.*" + w + "*,content.ilike.*" + w + "*)");
    params.set("and", "(" + groups.join(",") + ")");
  }
  $status.textContent = "Mencari…";
  try{
    const r = await fetch(SUPABASE_URL + "/rest/v1/knowledge_items?" + params, {
      headers: { apikey: SUPABASE_KEY }
    });
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();
    if (mine !== seq) return;
    render(data, ws);
  }catch(e){
    if (mine !== seq) return;
    $res.replaceChildren();
    $status.textContent = "Gagal memuat data. Periksa koneksi, lalu coba lagi.";
  }
}

function render(data, ws){
  $res.replaceChildren();
  if (ws.length){
    const score = x => ws.reduce((n,w) => n + (x.title.toLowerCase().includes(w) ? 2 : 0), 0);
    data.sort((a,b) => score(b) - score(a));
  }
  if (!data.length){
    $status.textContent = "";
    const d = document.createElement("div");
    d.className = "empty";
    d.textContent = "Tidak ada hasil. Coba kata lain yang lebih singkat.";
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
  pillar = b.dataset.p;
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === b)));
  search();
});
search();
