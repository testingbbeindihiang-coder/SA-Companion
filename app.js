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

// ===== ADMIN: tambah / edit / hapus =====
const TABLE = "knowledge_items";
const adm = () => window.SA_ADMIN;
const HDR = () => ({
  apikey: SUPABASE_KEY,
  Authorization: "Bearer " + (adm() ? adm().token : SUPABASE_KEY),
  "Content-Type": "application/json"
});

async function tulis(method, query, body){
  const r = await fetch(SUPABASE_URL + "/rest/v1/" + TABLE + query, {
    method,
    headers: { ...HDR(), Prefer: "return=representation" },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!r.ok) throw new Error(await r.text());
  const j = await r.json();
  if (method !== "POST" && !j.length)
    throw new Error("Tidak ada baris yang berubah (cek izin akses).");
}

async function ambilBaris(x){
  const e = encodeURIComponent;
  const q = x.id
    ? "?id=eq." + e(x.id)
    : "?pillar=eq." + e(x.pillar) + "&title=eq." + e(x.title) +
      (x.category ? "&category=eq." + e(x.category) : "&category=is.null");
  const r = await fetch(SUPABASE_URL + "/rest/v1/" + TABLE + q + "&select=*", { headers: HDR() });
  const j = await r.json();
  if (!r.ok || j.length !== 1) throw new Error("Baris tidak ditemukan atau ganda.");
  return j[0];
}

function formAdmin(x){
  const wrap = document.createElement("div");
  wrap.className = "mback";
  wrap.style.overflowY = "auto";
  const card = document.createElement("div");
  card.className = "mcard";
  card.style.maxWidth = "520px";
  const fld = "width:100%;padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--field);color:var(--text);font:inherit;font-size:16px";
  card.innerHTML =
    '<h3></h3>' +
    '<label>Pilar</label><select id="fP" style="' + fld + '"><option>Spesifikasi</option><option>VAS</option><option>BlibliCare+</option></select>' +
    '<label>Kategori</label><input id="fC">' +
    '<label>Judul</label><input id="fT">' +
    '<label>Isi</label><textarea id="fI" rows="9" style="' + fld + '"></textarea>' +
    '<label>Kata kunci (pisahkan dengan koma)</label><input id="fK">' +
    '<p class="merr" id="fE"></p>' +
    '<div class="mrow"><button type="button" id="fX">Batal</button><button type="button" class="go" id="fS">Simpan</button></div>';
  wrap.append(card);
  document.body.append(wrap);
  card.querySelector("h3").textContent = x ? "Edit data" : "Tambah data";
  const g = id => card.querySelector("#" + id);
  if (x){
    g("fP").value = x.pillar; g("fC").value = x.category || "";
    g("fT").value = x.title; g("fI").value = x.content || "";
    g("fK").value = x.keywords || "";
  }
  g("fX").onclick = () => wrap.remove();
  g("fS").onclick = async () => {
    const d = {
      pillar: g("fP").value,
      category: g("fC").value.trim() || null,
      title: g("fT").value.trim(),
      content: g("fI").value,
      keywords: g("fK").value.trim() || null
    };
    if (!d.title){ g("fE").textContent = "Judul wajib diisi."; return; }
    g("fS").disabled = true; g("fS").textContent = "Menyimpan…";
    try{
      if (x) await tulis("PATCH", "?id=eq." + encodeURIComponent(x.id), d);
      else await tulis("POST", "", { ...d, is_active: true });
      wrap.remove();
      search();
    }catch(e){
      g("fE").textContent = "Gagal menyimpan: " + e.message;
      g("fS").disabled = false; g("fS").textContent = "Simpan";
    }
  };
}

const _detailAsli = showDetail;
showDetail = function(x){
  _detailAsli(x);
  if (!adm()) return;
  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;gap:8px;margin-bottom:12px";
  const e = document.createElement("button");
  e.textContent = "Edit";
  e.style.cssText = "flex:1;padding:12px;border-radius:10px;border:0;background:var(--accent);color:#fff;font:inherit;font-weight:600";
  e.onclick = async () => {
    try{ formAdmin(await ambilBaris(x)); }
    catch(err){ alert(err.message); }
  };
  const h = document.createElement("button");
  h.textContent = "Hapus";
  h.style.cssText = "flex:1;padding:12px;border-radius:10px;border:0;background:#dc2626;color:#fff;font:inherit;font-weight:600";
  h.onclick = async () => {
    if (!confirm("Hapus \"" + x.title + "\"? Tidak bisa dibatalkan.")) return;
    try{
      const row = await ambilBaris(x);
      await tulis("DELETE", "?id=eq." + encodeURIComponent(row.id));
      search();
    }catch(err){ alert("Gagal menghapus: " + err.message); }
  };
  bar.append(e, h);
  $res.querySelector(".kembali").after(bar);
};

const fab = document.createElement("button");
fab.textContent = "+ Tambah";
fab.hidden = true;
fab.style.cssText = "position:fixed;right:16px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:40;padding:14px 20px;border-radius:999px;border:0;background:#16a34a;color:#fff;font:inherit;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.3)";
fab.onclick = () => formAdmin(null);
document.body.append(fab);
setInterval(() => { fab.hidden = !adm(); }, 500);
