// ===== KAMERA: scan label harga =====
(function(){
  const st = document.createElement("style");
  st.textContent = `
.q-cam{position:absolute;right:42px;top:50%;transform:translateY(-50%);width:32px;height:32px;padding:0;border-radius:50%;border:0;background:transparent;color:var(--sub);cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
.q-cam::after{content:"";position:absolute;inset:-6px}
.q-cam svg{position:static;left:auto;top:auto;transform:none;width:20px;height:20px;display:block;color:inherit}
.q-cam:active{color:var(--text);transform:translateY(-50%) scale(.92)}
.q-cam[disabled]{opacity:.5}
`;
  document.head.append(st);

  const cam = document.createElement("button");
  cam.type = "button";
  cam.className = "q-cam";
  cam.setAttribute("aria-label", "Scan label harga dengan kamera");
  cam.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  qWrap.append(cam);
  $q.style.paddingRight = "84px";

  const fi = document.createElement("input");
  fi.type = "file";
  fi.accept = "image/*";
  fi.setAttribute("capture", "environment");
  fi.hidden = true;
  document.body.append(fi);
  cam.addEventListener("click", function(){ fi.value = ""; fi.click(); });

  let tessP = null;
  function muatTesseract(){
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (!tessP) tessP = new Promise(function(ok, gagal){
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
      s.onload = function(){ ok(window.Tesseract); };
      s.onerror = function(){ tessP = null; gagal(new Error("Pembaca teks gagal dimuat")); };
      document.head.append(s);
    });
    return tessP;
  }

  function siapkanGambar(file){
    return new Promise(function(ok, gagal){
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = function(){
        const sk = Math.min(1, 1800 / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = Math.round(im.width * sk);
        c.height = Math.round(im.height * sk);
        const x = c.getContext("2d");
        x.filter = "grayscale(1) contrast(1.4)";
        x.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c);
      };
      im.onerror = function(){ URL.revokeObjectURL(url); gagal(new Error("Foto tidak bisa dibuka")); };
      im.src = url;
    });
  }

  // Ambil calon kode model dari teks label; harga & spesifikasi diabaikan
  function kandidat(teks){
    const hasil = new Map();
    teks.toUpperCase().split(/[\s,;:|()\[\]{}"'“”]+/).forEach(function(t){
      t = t.replace(/^[^A-Z0-9]+|[^A-Z0-9]+$/g, "");
      if (t.length < 5 || t.length > 30) return;
      if (!/^[A-Z0-9\-\/\.]+$/.test(t)) return;
      if (!/[A-Z]/.test(t) || !/\d/.test(t)) return;
      if (/^RP/.test(t)) return;
      if (/^\d+(GB|TB|HZ|MAH|W|MM|CM|INCH|NITS)$/.test(t)) return;
      if (/^\d+X\d+$/.test(t)) return;
      let skor = t.length;
      if (t.indexOf("-") > -1) skor += 4;
      const hur = (t.match(/[A-Z]/g) || []).length;
      const ang = (t.match(/\d/g) || []).length;
      if (hur >= 2 && ang >= 2) skor += 4;
      if (/^(I[3579]-|R[3579]-|N\d{3,4}$|RTX|GTX|DDR|LPDDR|USB|WIFI|M365|WUXGA|FHD|WINDOWS|OFFICE)/.test(t)) skor -= 20;
      if (skor > 0) hasil.set(t, skor);
    });
    return Array.from(hasil.entries())
      .sort(function(a, b){ return b[1] - a[1]; })
      .map(function(e){ return e[0]; });
  }

  async function rpc(q){
    const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/search_knowledge", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ q: q, pilar: null })
    });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }

  fi.addEventListener("change", async function(){
    const f = fi.files && fi.files[0];
    if (!f) return;
    const mine = ++seq;
    cam.disabled = true;
    $res.replaceChildren();
    $status.textContent = "Membaca label…";
    try{
      const T = await muatTesseract();
      const canvas = await siapkanGambar(f);
      const out = await T.recognize(canvas, "eng", {
        logger: function(m){
          if (m.status === "recognizing text" && mine === seq)
            $status.textContent = "Membaca label… " + Math.round(m.progress * 100) + "%";
        }
      });
      if (mine !== seq) return;
      const kand = kandidat(out.data.text || "");
      if (!kand.length){
        $status.textContent = "Kode model tidak terbaca. Coba foto lebih dekat, tegak lurus, tanpa pantulan cahaya.";
        return;
      }
      for (const k of kand.slice(0, 4)){
        $status.textContent = "Mencari " + k + "…";
        const data = await rpc(k);
        if (mine !== seq) return;
        if (data.length){
          $q.value = k;
          updateClear();
          render(data);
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
      cam.disabled = false;
    }
  });
})();
