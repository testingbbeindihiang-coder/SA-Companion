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

// Tombol Edit & Hapus di halaman detail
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

// Tombol + Tambah (hanya saat admin aktif)
const fab = document.createElement("button");
fab.textContent = "+ Tambah";
fab.hidden = true;
fab.style.cssText = "position:fixed;right:16px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:40;padding:14px 20px;border-radius:999px;border:0;background:#16a34a;color:#fff;font:inherit;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.3)";
fab.onclick = () => formAdmin(null);
document.body.append(fab);
setInterval(() => { fab.hidden = !adm(); }, 500);
