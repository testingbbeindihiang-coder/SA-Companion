(function(){
  var BUCKET = "materi-foto";
  var pendingUrl = null;

  function cocok(teks){
    var c = String(teks || "").toLowerCase();
    return c.indexOf("teknologi") > -1 || c.indexOf("terminologi") > -1;
  }

  function token(){
    return window.SA_ADMIN ? window.SA_ADMIN.token : SUPABASE_KEY;
  }

  function kecilkan(file){
    return new Promise(function(ok, gagal){
      var img = new Image();
      var u = URL.createObjectURL(file);
      img.onload = function(){
        var s = Math.min(1, 1280 / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * s);
        c.height = Math.round(img.height * s);
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u);
        c.toBlob(function(b){
          b ? ok(b) : gagal(new Error("Gagal memproses foto"));
        }, "image/jpeg", 0.85);
      };
      img.onerror = function(){ gagal(new Error("File tidak bisa dibaca sebagai gambar")); };
      img.src = u;
    });
  }

  async function unggah(blob){
    var nama = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + ".jpg";
    var r = await fetch(SUPABASE_URL + "/storage/v1/object/" + BUCKET + "/" + nama, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: "Bearer " + token(),
        "Content-Type": "image/jpeg"
      },
      body: blob
    });
    if (!r.ok) throw new Error(await r.text());
    return SUPABASE_URL + "/storage/v1/object/public/" + BUCKET + "/" + nama;
  }

  // Sisipkan image_url saat data disimpan
  var origTulis = window.tulis;
  window.tulis = function(method, query, body){
    if (body && pendingUrl !== null && (method === "POST" || method === "PATCH")){
      body = Object.assign({}, body, { image_url: pendingUrl || null });
    }
    return origTulis(method, query, body);
  };

  // Kolom foto di form admin (pilar ATAU kategori teknologi / terminologi)
  var origForm = window.formAdmin;
  window.formAdmin = function(x){
    pendingUrl = null;
    origForm(x);
    var cards = document.querySelectorAll(".mcard");
    var card = cards[cards.length - 1];
    if (!card) return;
    var err = card.querySelector("#fE");
    var fC = card.querySelector("#fC");
    var fP = card.querySelector("#fP");
    if (!err || !fC || !fP) return;

    // Pastikan pilar data yang diedit ada di daftar pilihan
    if (x && x.pillar && fP.value !== x.pillar){
      var opt = document.createElement("option");
      opt.textContent = x.pillar;
      fP.append(opt);
      fP.value = x.pillar;
    }

    var box = document.createElement("div");
    box.style.cssText = "margin:12px 0 4px";
    var lab = document.createElement("label");
    lab.textContent = "Foto (opsional)";
    var prev = document.createElement("img");
    prev.style.cssText = "display:none;max-width:100%;max-height:200px;border-radius:10px;margin:6px 0";
    var file = document.createElement("input");
    file.type = "file";
    file.accept = "image/*";
    var info = document.createElement("div");
    info.style.cssText = "font-size:.85rem;margin:4px 0";
    var del = document.createElement("button");
    del.type = "button";
    del.textContent = "Hapus foto";
    del.style.cssText = "display:none;margin-top:6px;padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:transparent;color:inherit;font:inherit";

    if (x && x.image_url){
      prev.src = x.image_url;
      prev.style.display = "block";
      del.style.display = "inline-block";
    }

    file.onchange = async function(){
      var f = file.files[0];
      if (!f) return;
      var simpan = card.querySelector("#fS");
      simpan.disabled = true;
      info.style.color = "";
      info.textContent = "Mengunggah foto…";
      try{
        var url = await unggah(await kecilkan(f));
        pendingUrl = url;
        prev.src = url;
        prev.style.display = "block";
        del.style.display = "inline-block";
        info.style.color = "#22c55e";
        info.textContent = "✓ Foto siap, klik Simpan.";
      }catch(e){
        info.style.color = "#dc2626";
        info.textContent = "Gagal: " + e.message;
      }
      simpan.disabled = false;
    };

    del.onclick = function(){
      pendingUrl = "";
      file.value = "";
      prev.style.display = "none";
      del.style.display = "none";
      info.style.color = "";
      info.textContent = "Foto akan dihapus saat Simpan.";
    };

    box.append(lab, prev, file, info, del);
    err.before(box);

    function atur(){
      var tampil = cocok(fP.value + " " + fC.value);
      box.style.display = tampil ? "block" : "none";
      if (!tampil && pendingUrl) pendingUrl = null;
    }
    fC.addEventListener("input", atur);
    fP.addEventListener("change", atur);
    atur();
  };

  // Tampilkan foto di halaman detail (pilar ATAU kategori teknologi / terminologi)
  async function tampilFoto(x, art){
    if (!cocok((x.pillar || "") + " " + (x.category || ""))) return;
    var h = art.querySelector("h2");
    if (!h) return;
    var box = document.createElement("div");
    h.after(box);
    var url = x.image_url;
    if (!url){
      try{
        var r = await fetch(
          SUPABASE_URL + "/rest/v1/" + TABLE +
          "?select=image_url&image_url=not.is.null&pillar=eq." + encodeURIComponent(x.pillar) +
          "&title=eq." + encodeURIComponent(x.title) + "&limit=1",
          { headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + token() } }
        );
        if (r.ok){
          var j = await r.json();
          if (j.length) url = j[0].image_url;
        }
      }catch(e){}
    }
    if (!url || !box.isConnected) return;
    var im = document.createElement("img");
    im.src = url;
    im.alt = x.title;
    im.loading = "lazy";
    im.style.cssText = "display:block;width:100%;max-height:360px;object-fit:contain;border-radius:12px;margin:8px 0 12px;background:rgba(255,255,255,.05);cursor:zoom-in";
    im.onclick = function(){ window.open(url, "_blank"); };
    box.append(im);
  }

  var origDetail = window.showDetail;
  window.showDetail = function(x){
    origDetail(x);
    var art = document.querySelector("#results article.item");
    if (art) tampilFoto(x, art);
  };
})();
