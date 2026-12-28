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

  if (x.pillar === "Spesifikasi"){
    const bs = document.createElement("button");
    bs.type = "button";
    bs.className = "kembali";
    bs.style.cssText = "display:block;width:100%;margin:12px 0 0;text-align:center";
    bs.textContent = "📋 Salin spesifikasi";
    bs.addEventListener("click", async function(){
      const teks = x.title + "\n\n" + (x.content || "").replace(/^\s*SPESIFIKASI\s*/i, "").trim();
      let ok = false;
      try{
        await navigator.clipboard.writeText(teks);
        ok = true;
      }catch(e){
        const ta = document.createElement("textarea");
        ta.value = teks;
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.append(ta);
        ta.select();
        try{ ok = document.execCommand("copy"); }catch(_){}
        ta.remove();
      }
      bs.textContent = ok ? "✓ Tersalin" : "Gagal menyalin";
      setTimeout(function(){ bs.textContent = "📋 Salin spesifikasi"; }, 2000);
    });
    el.append(bs);
  }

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
      try{
        const row = await ambilBaris(x);
        await tulis("DELETE", "?id=eq." + encodeURIComponent(row.id));
        history.back();
      }catch(err){ alert("Gagal menghapus: " + err.message); }
    };
    bar.append(be, bh);
    $res.append(bar);
  }

  $res.append(el);

  const backBawah = document.createElement("button");
  backBawah.type = "button";
  backBawah.className = "kembali";
  backBawah.style.cssText = "display:block;width:100%;margin:16px 0 24px;text-align:center";
  backBawah.textContent = "← Kembali ke halaman utama";
  backBawah.addEventListener("click", function(){ history.back(); });
  $res.append(backBawah);

  history.pushState({ detail: true }, "");
  window.scrollTo(0, 0);
}

function kembaliKeDaftar(){
  inDetail = false;
  stat.hidden = !adm();
  if (lastData){
    render(lastData);
    window.scrollTo(0, lastScroll);
  } else {
    search();
  }
}

window.addEventListener("popstate", kembaliKeDaftar);

$q.addEventListener("input", function(){ clearTimeout(timer); timer = setTimeout(search, 300); });
document.getElementById("chips").addEventListener("click", function(e){
  const b = e.target.closest(".chip"); if (!b) return;
  pillar = (pillar === b.dataset.p) ? "" : b.dataset.p;
  document.querySelectorAll(".chip").forEach(function(c){
    c.setAttribute("aria-pressed", String(pillar !== "" && c.dataset.p === pillar));
  });
  search();
});

// ===== ADMIN: ringkasan jumlah materi =====
const stat = document.createElement("div");
stat.className = "stat-box";
stat.hidden = true;

const statHead = document.createElement("button");
statHead.type = "button";
statHead.className = "stat-head";
const statTitle = document.createElement("span");
statTitle.textContent = "Jumlah materi";
const statTotal = document.createElement("span");
statTotal.textContent = "… ▾";
statHead.append(statTitle, statTotal);

const statBody = document.createElement("div");
statBody.className = "stat-body";
statBody.hidden = true;

stat.append(statHead, statBody);
$res.before(stat);

let statCount = 0;
function setStatLabel(){
  statTotal.textContent = statCount + " materi " + (statOpen ? "▴" : "▾");
}
statHead.addEventListener("click", function(){
  statOpen = !statOpen;
  statBody.hidden = !statOpen;
  setStatLabel();
});

function renderStat(rows){
  statCount = rows.length;
  setStatLabel();
  statBody.replaceChildren();
  if (!rows.length){
    const k = document.createElement("div");
    k.className = "stat-row";
    k.textContent = "Belum ada materi.";
    statBody.append(k);
    return;
  }
  const grup = {};
  rows.forEach(function(r){
    const p = r.pillar || "-";
    const label = (r.category || "").trim() || "Tanpa kategori";
    const key = label.toLowerCase();
    grup[p] = grup[p] || { total: 0, cats: {} };
    grup[p].total++;
    const c = grup[p].cats[key] = grup[p].cats[key] || { label: label, n: 0, off: 0 };
    c.n++;
    if (r.is_active === false) c.off++;
  });
  const urut = ["Spesifikasi", "VAS", "BlibliCare+"];
  const nama = Object.keys(grup).sort(function(a, b){
    const ia = urut.indexOf(a), ib = urut.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  });
  nama.forEach(function(p){
    const h = document.createElement("div");
    h.className = "stat-grp";
    h.textContent = p + " (" + grup[p].total + ")";
    statBody.append(h);
    Object.values(grup[p].cats)
      .sort(function(a, b){ return b.n - a.n || a.label.localeCompare(b.label); })
      .forEach(function(c){
        const row = document.createElement("div");
        row.className = "stat-row";
        const l = document.createElement("span");
        l.textContent = c.label;
        if (c.off){
          const o = document.createElement("span");
          o.className = "stat-off";
          o.textContent = c.off + " disembunyikan";
          l.append(o);
        }
        const n = document.createElement("b");
        n.textContent = c.n;
        row.append(l, n);
        statBody.append(row);
      });
  });
}

async function muatStat(){
  try{
    const r = await fetch(SUPABASE_URL + "/rest/v1/" + TABLE + "?select=pillar,category,is_active&limit=5000", { headers: HDR() });
    if (!r.ok) throw new Error(r.status);
    renderStat(await r.json());
  }catch(e){
    statBody.replaceChildren();
    const k = document.createElement("div");
    k.className = "stat-row";
    k.textContent = "Gagal memuat ringkasan.";
    statBody.append(k);
  }
}

// ===== ADMIN: tambah / edit / hapus =====
async function tulis(method, query, body){
  const r = await fetch(SUPABASE_URL + "/rest/v1/" + TABLE + query, {
    method: method,
    headers: Object.assign(HDR(), { Prefer: "return=representation" }),
    body: body ? JSON.stringify(body) : undefined
  });
  if (!r.ok) throw new Error(await r.text());
  const j = await r.json();
  if (method !== "POST" && !j.length)
    throw new Error("Tidak ada baris yang berubah (cek izin akses).");
  if (statLoaded) muatStat();
}

async function ambilBaris(x){
  const e = encodeURIComponent;
  async function ambil(q){
    const r = await fetch(SUPABASE_URL + "/rest/v1/" + TABLE + q + "&select=*", { headers: HDR() });
    const j = await r.json();
    if (!r.ok) throw new Error((j && j.message) || ("Error " + r.status));
    return j;
  }

  let j = [];

  // 1) Cari lewat id kalau ada
  if (x.id) j = await ambil("?id=eq." + e(x.id));

  // 2) Cari lewat pilar + judul (kategori tidak dipakai supaya tidak gagal)
  if (j.length !== 1){
    j = await ambil("?pillar=eq." + e(x.pillar) + "&title=eq." + e(x.title));

    // Kalau ada kembar, pilih yang kategorinya sama, lalu yang isinya sama
    if (j.length > 1 && x.category){
      const f = j.filter(function(r){ return (r.category || "") === x.category; });
      if (f.length) j = f;
    }
    if (j.length > 1){
      const f = j.filter(function(r){ return r.content === x.content; });
      if (f.length) j = f;
    }
  }

  // 3) Cadangan: cocokkan judul tanpa peduli spasi / huruf besar / tanda hubung
  if (j.length === 0){
    const semua = await ambil("?pillar=eq." + e(x.pillar) + "&limit=5000");
    const target = normJudul(x.title);
    j = semua.filter(function(r){ return normJudul(r.title) === target; });
  }

  if (j.length !== 1)
    throw new Error("Baris tidak ditemukan atau ganda (ditemukan " + j.length + ").");
  return j[0];
}

function normJudul(s){
  return String(s || "")
    .toLowerCase()
    .replace(/[-\u2010-\u2015\u2212]/g, "")
    .replace(/\s+/g, "");
}

async function cariDuplikat(pilar, judul, idAbaikan){
  const r = await fetch(
    SUPABASE_URL + "/rest/v1/" + TABLE + "?select=id,title&pillar=eq." + encodeURIComponent(pilar) + "&limit=5000",
    { headers: HDR() }
  );
  if (!r.ok) throw new Error("Gagal mengecek data yang sudah ada.");
  const rows = await r.json();
  const target = normJudul(judul);
  return rows.find(function(row){
    return String(row.id) !== String(idAbaikan) && normJudul(row.title) === target;
  }) || null;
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
  const g = function(id){ return card.querySelector("#" + id); };
  if (x){
    g("fP").value = x.pillar; g("fC").value = x.category || "";
    g("fT").value = x.title; g("fI").value = x.content || "";
    g("fK").value = x.keywords || "";
  }
  g("fX").onclick = function(){ wrap.remove(); };

  // ----- Keterangan otomatis saat mengisi kolom Judul -----
  const fT = g("fT");
  const ket = document.createElement("div");
  ket.style.cssText = "font-size:.85rem;margin:6px 2px 0;display:none";
  fT.after(ket);
  let ketTimer, ketSeq = 0;
  async function cekJudul(){
    const mine = ++ketSeq;
    const j = fT.value.trim();
    if (!j){ ket.style.display = "none"; return; }
    try{
      const dup = await cariDuplikat(g("fP").value, j, x ? x.id : null);
      if (mine !== ketSeq) return;
      if (dup){
        ket.textContent = "⚠️ Sudah ada: \"" + dup.title + "\" di pilar " + g("fP").value + ".";
        ket.style.color = "#f59e0b";
      } else {
        ket.textContent = "✓ Judul belum ada, aman dipakai.";
        ket.style.color = "#22c55e";
      }
      ket.style.display = "block";
    }catch(e){ ket.style.display = "none"; }
  }
  fT.addEventListener("input", function(){ clearTimeout(ketTimer); ketTimer = setTimeout(cekJudul, 400); });
  g("fP").addEventListener("change", cekJudul);

  g("fS").onclick = async function(){
    const d = {
      pillar: g("fP").value,
      category: g("fC").value.trim() || null,
      title: g("fT").value.trim(),
      content: g("fI").value,
      keywords: g("fK").value.trim() || null
    };
    g("fE").textContent = "";
    if (!d.title){ g("fE").textContent = "Judul wajib diisi."; return; }
    g("fS").disabled = true; g("fS").textContent = "Menyimpan…";
    try{
      const dup = await cariDuplikat(d.pillar, d.title, x ? x.id : null);
      if (dup){
        g("fE").textContent = "Ditolak: \"" + dup.title + "\" sudah ada di pilar " + d.pillar + ". Ubah judulnya atau edit data yang lama.";
        g("fS").disabled = false; g("fS").textContent = "Simpan";
        return;
      }
      if (x) await tulis("PATCH", "?id=eq." + encodeURIComponent(x.id), d);
      else await tulis("POST", "", Object.assign({}, d, { is_active: true }));
      wrap.remove();
      if (x) history.back(); else search();
    }catch(e){
      g("fE").textContent = "Gagal menyimpan: " + e.message;
      g("fS").disabled = false; g("fS").textContent = "Simpan";
    }
  };
}

const fab = document.createElement("button");
fab.type = "button";
fab.textContent = "+ Tambah";
fab.hidden = true;
fab.style.cssText = "position:fixed;right:16px;bottom:calc(112px + env(safe-area-inset-bottom));z-index:41;padding:14px 20px;border-radius:999px;border:0;background:#16a34a;color:#fff;font:inherit;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.3)";
fab.onclick = function(){ formAdmin(null); };
document.body.append(fab);

setInterval(function(){
  const on = !!adm();
  fab.hidden = !on;
  stat.hidden = !on || inDetail;
  if (on && !statLoaded){ statLoaded = true; muatStat(); }
  if (!on) statLoaded = false;
}, 500);

updateClear();
search();

var _c = document.createElement("script"); _c.src = "camera.js"; document.body.append(_c);
var _k = document.createElement("script"); _k.src = "kategori.js?v=6"; document.body.append(_k);
var _f = document.createElement("script"); _f.src = "foto.js"; document.body.append(_f);

/* iOS: kartu materi langsung terbuka dengan satu ketukan.
   Ketukan dibaca sendiri dari sentuhan, tidak menunggu "click" dari Safari. */
(function(){
  let mulai = null, geserTerakhir = 0;
  document.addEventListener("scroll", function(){ geserTerakhir = Date.now(); }, { capture: true, passive: true });

  $res.addEventListener("touchstart", function(e){
    mulai = null;
    const kartu = e.target.closest(".item.ringkas");
    /* sentuhan untuk menghentikan guliran tidak dianggap ketukan */
    if (!kartu || e.touches.length > 1 || Date.now() - geserTerakhir < 100) return;
    const t = e.touches[0];
    mulai = { kartu: kartu, x: t.clientX, y: t.clientY, waktu: Date.now() };
  }, { passive: true });

  $res.addEventListener("touchcancel", function(){ mulai = null; }, { passive: true });

  $res.addEventListener("touchend", function(e){
    const m = mulai;
    mulai = null;
    if (!m) return;
    const t = e.changedTouches[0];
    /* jari bergeser atau ditahan lama: bukan ketukan */
    if (Math.hypot(t.clientX - m.x, t.clientY - m.y) > 12 || Date.now() - m.waktu > 700) return;
    if (e.cancelable) e.preventDefault(); /* cegah terbuka dua kali */
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    m.kartu.click();
  });
})();
