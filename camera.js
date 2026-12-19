(function(){
  var st = document.createElement("style");
  st.textContent =
    ".q-cam{position:absolute;right:42px;top:50%;transform:translateY(-50%);width:32px;height:32px;padding:0;border-radius:50%;border:0;background:transparent;color:var(--sub);cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}" +
    ".q-cam::after{content:'';position:absolute;inset:-6px}" +
    ".q-cam svg{position:static;left:auto;top:auto;transform:none;width:20px;height:20px;display:block;color:inherit}" +
    ".q-cam[disabled]{opacity:.5}";
  document.head.append(st);

  var cam = document.createElement("button");
  cam.type = "button";
  cam.className = "q-cam";
  cam.setAttribute("aria-label", "Scan label harga dengan kamera");
  cam.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  qWrap.append(cam);
  $q.style.paddingRight = "84px";

  var fi = document.createElement("input");
  fi.type = "file";
  fi.accept = "image/*";
  fi.setAttribute("capture", "environment");
  fi.hidden = true;
  document.body.append(fi);

  var tessP = null;
  function muatTesseract(){
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (!tessP) tessP = new Promise(function(ok, gagal){
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
      s.onload = function(){ ok(window.Tesseract); };
      s.onerror = function(){ tessP = null; gagal(new Error("Pembaca teks gagal dimuat")); };
      document.head.append(s);
    });
    return tessP;
  }

  /* Mesin OCR dibuat sekali lalu dipakai ulang untuk semua scan */
  var workerP = null;
  var onProg = null;
  function siapkanWorker(){
    if (!workerP){
      workerP = muatTesseract().then(function(T){
        return T.createWorker("eng", 1, {
          logger: function(m){ if (onProg) onProg(m); }
        });
      }).catch(function(e){
        workerP = null;
        throw e;
      });
    }
    return workerP;
  }

  /* Mulai siapkan mesin begitu tombol kamera diketuk, selama pengguna memotret */
  cam.addEventListener("click", function(){
    siapkanWorker().catch(function(){});
    fi.value = "";
    fi.click();
  });

  function siapkanGambar(file){
    return new Promise(function(ok, gagal){
      var url = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function(){
        var sk = Math.min(1, 1200 / Math.max(im.width, im.height));
        var c = document.createElement("canvas");
        c.width = Math.round(im.width * sk);
        c.height = Math.round(im.height * sk);
        var x = c.getContext("2d", { willReadFrequently: true });
        x.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        /* Hitam-putih + kontras dihitung manual agar jalan di semua browser (termasuk Safari) */
        var d = x.getImageData(0, 0, c.width, c.height);
        var p = d.data;
        for (var i = 0; i < p.length; i += 4){
          var g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
          g = (g - 128) * 1.4 + 128;
          g = g < 0 ? 0 : (g > 255 ? 255 : g);
          p[i] = p[i + 1] = p[i + 2] = g;
        }
        x.putImageData(d, 0, 0);
        ok(c);
      };
      im.onerror = function(){ URL.revokeObjectURL(url); gagal(new Error("Foto tidak bisa dibuka")); };
      im.src = url;
    });
  }

  function kandidat(teks){
    var hasil = new Map();
    teks.toUpperCase().split(/[\s,;:|()\[\]{}"']+/).forEach(function(t){
      t = t.replace(/^[^A-Z0-9]+|[^A-Z0-9]+$/g, "");
      if (t.length < 5 || t.length > 30) return;
      if (!/^[A-Z0-9\-\/\.]+$/.test(t)) return;
      if (!/[A-Z]/.test(t) || !/\d/.test(t)) return;
      if (/^RP/.test(t)) return;
      if (/^\d+(GB|TB|HZ|MAH|W|MM|CM|INCH|NITS)$/.test(t)) return;
      if (/^\d+X\d+$/.test(t)) return;
      var skor = t.length;
      if (t.indexOf("-") > -1) skor += 4;
      var hur = (t.match(/[A-Z]/g) || []).length;
      var ang = (t.match(/\d/g) || []).length;
      if (hur >= 2 && ang >= 2) skor += 4;
      if (/^(I[3579]-|R[3579]-|N\d{3,4}$|RTX|GTX|DDR|LPDDR|USB|WIFI|M365|WUXGA|FHD|WINDOWS|OFFICE)/.test(t)) skor -= 20;
      if (skor > 0) hasil.set(t, skor);
    });
    return Array.from(hasil.entries())
      .sort(function(a, b){ return b[1] - a[1]; })
      .map(function(e){ return e[0]; });
  }

  async function rpc(q){
    var r = await fetch(SUPABASE_URL + "/rest/v1/rpc/search_knowledge", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ q: q, pilar: null })
    });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }

  fi.addEventListener("change", async function(){
    var f = fi.files && fi.files[0];
    if (!f) return;
    var mine = ++seq;
    cam.disabled = true;
    $res.replaceChildren();
    $status.textContent = "Menyiapkan pembaca label…";
    try{
      var canvas = await siapkanGambar(f);
      var w = await siapkanWorker();
      if (mine !== seq) return;
      $status.textContent = "Membaca label…";
      onProg = function(m){
        if (m.status === "recognizing text" && mine === seq)
          $status.textContent = "Membaca label… " + Math.round(m.progress * 100) + "%";
      };
      var out = await w.recognize(canvas);
      onProg = null;
      if (mine !== seq) return;
      var kand = kandidat((out.data && out.data.text) || "");
      if (!kand.length){
        $status.textContent = "Kode model tidak terbaca. Coba foto lebih dekat, tegak lurus, tanpa pantulan cahaya.";
        return;
      }
      /* Cari sampai 4 kandidat sekaligus (paralel), pakai yang pertama berhasil menurut urutan skor */
      var top = kand.slice(0, 4);
      $status.textContent = "Mencari " + top[0] + "…";
      var semua = await Promise.all(top.map(function(k){
        return rpc(k).catch(function(){ return []; });
      }));
      if (mine !== seq) return;
      for (var i = 0; i < top.length; i++){
        if (semua[i] && semua[i].length){
          $q.value = top[i];
          updateClear();
          render(semua[i]);
          return;
        }
      }
      $q.value = kand[0];
      updateClear();
      render([]);
      $status.textContent = "Terbaca: " + kand[0] + " (belum ada di materi). Bisa diedit di kolom pencarian.";
    }catch(e){
      if (mine === seq) $status.textContent = "Gagal scan: " + e.message;
    }finally{
      onProg = null;
      cam.disabled = false;
    }
  });
})();
