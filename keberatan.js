/* SA Companion: halaman Jawaban Keberatan */
(function(){
  var D = [
    ["Harganya mahal", "Boleh tahu, dibandingkan dengan yang mana, Kak?", "Wajar kalau dipertimbangkan dulu. Kita lihat bedanya ya: fitur, garansi, dan pemakaian listriknya. Kalau ada fitur yang tidak Kakak perlukan, saya carikan tipe yang lebih pas.", "Cari tahu pembandingnya. Jangan langsung menawarkan yang termurah."],
    ["Di toko lain atau online lebih murah", "Sudah dicek tipenya sama persis, Kak?", "Kita samakan dulu ya: kode tipe, garansi resmi, ongkir, pemasangan, dan bonusnya. Jadi Kakak membandingkan total yang benar-benar dibayar.", "Jangan menjelekkan toko lain. Jangan menjanjikan potongan harga tanpa aturan yang jelas."],
    ["Mau pikir-pikir dulu", "Boleh tahu, bagian mana yang masih ragu?", "Silakan, Kak. Biar gampang dipertimbangkan, saya catatkan tipe, harga, dan kelebihannya.", "Jangan memaksa dan jangan bilang stok tinggal sedikit kalau tidak benar."],
    ["Mau tanya pasangan atau keluarga dulu", "Biasanya yang jadi pertimbangan beliau apa, Kak?", "Betul, barang rumah memang enak diputuskan bersama. Saya siapkan ringkasan dua pilihan supaya mudah dibahas di rumah.", "Tawarkan mengirim ringkasan lewat WhatsApp kalau pelanggan bersedia."],
    ["Merek ini kurang saya kenal", "Sebelumnya biasa pakai merek apa, Kak?", "Kita cek garansi resminya dan tempat servis terdekat, lalu bandingkan fiturnya dengan merek yang Kakak kenal.", "Pastikan info garansi dan servis dari kartu garansi atau situs resmi."],
    ["Takut listriknya boros", "Daya listrik di rumah berapa VA, Kak?", "Kita lihat angka watt di spesifikasi dan sesuaikan ukurannya dengan kebutuhan. Fitur inverter bisa membantu menghemat, terutama kalau dipakai lama.", "Jangan menyebut angka hemat tagihan kalau tidak ada datanya."],
    ["Takut cepat rusak", "Pernah ada pengalaman kurang enak sebelumnya, Kak?", "Saya jelaskan garansinya ya: apa yang ditanggung, berapa lama, dan cara klaimnya. Ada juga perlindungan tambahan kalau Kakak mau lebih tenang.", "Baca ketentuannya dulu. Jangan bilang semua kerusakan ditanggung."],
    ["Tidak perlu perlindungan tambahan", "Barang ini rencananya dipakai berapa lama, Kak?", "Tidak masalah, ini pilihan. Gunanya untuk berjaga setelah atau di luar garansi pabrik, sesuai ketentuan produknya.", "Jelaskan sekali dengan jujur, lalu hormati keputusan pelanggan."],
    ["Belum ada uangnya", "Lebih nyaman bayar langsung atau dicicil, Kak?", "Ada pilihan cicilan kalau Kakak berminat. Saya hitungkan perkiraannya, termasuk bunga dan biaya admin, supaya jelas total bayarnya.", "Sebutkan total bayar, bukan cuma cicilan per bulan. Persetujuan ditentukan pihak financing."],
    ["Saya cuma lihat-lihat", "Lagi cari untuk kebutuhan apa, Kak?", "Silakan, Kak. Saya ada di dekat sini kalau mau dibantu membandingkan.", "Beri ruang. Dekati lagi saat pelanggan berhenti lama di satu produk."]
  ];
  var st = document.createElement("style");
  var K = "html[data-gaya=klasik] #kbr ", P = "html[data-gaya=baru] #kbr ";
  st.textContent =
    "#kbr{position:fixed;inset:0;z-index:80;overflow-y:auto;background:var(--bg);color:var(--text)}" +
    "#kbr .isi,#kbr .w{max-width:560px;margin:0 auto}#kbr .isi{padding:14px 16px 32px}" +
    "#kbr .hero h2{margin:0;font-size:1.5rem;line-height:1.25}#kbr .hero p{margin:4px 0 0;font-size:.85rem}" +
    "#kbr .balik{border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:10px 16px;background:rgba(255,255,255,.16);color:#fff;font:inherit;font-weight:650;cursor:pointer}" +
    "#kbr .hd-ik{width:76px;height:76px;object-fit:contain}" +
    K + ".hero{padding-bottom:58px}" + K + ".judul{margin-top:18px}" + K + ".hd-ik{position:absolute;right:0;top:0}" + K + ".w{position:relative}" +
    P + ".hero{padding:calc(14px + env(safe-area-inset-top,0px)) 16px 18px}" +
    P + ".w{display:grid;grid-template-columns:40px 1fr 76px;column-gap:12px;align-items:center}" +
    P + ".balik{width:40px;height:40px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.55);color:#15131f;font-size:0}" +
    P + ".balik::before{content:'\\2039';font-size:26px;line-height:1}" +
    P + ".judul h2{font-size:1.3rem}" + P + ".judul p{color:#3d3466}" +
    "#kbr details{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin-bottom:10px}" +
    "#kbr summary{font-weight:700;cursor:pointer}#kbr details p{margin:10px 0 0;font-size:.93rem}";
  document.head.appendChild(st);

  var box;
  function tutup(){ if (box){ box.remove(); box = null; document.body.style.overflow = ""; } }
  window.bukaKeberatan = function(){
    tutup();
    box = document.createElement("div");
    box.id = "kbr";
    box.innerHTML = '<div class="hero"><div class="w"><button type="button" class="balik" aria-label="Kembali">&#8249; Kembali</button>' +
      '<div class="judul"><h2>Jawaban Keberatan</h2><p>Tanyakan dulu, baru jawab.</p></div><img class="hd-ik" src="k-keberatan.webp" alt=""></div></div><div class="isi">' +
      D.map(function(d){
        return "<details><summary>" + d[0] + "</summary><p><b>Tanya dulu:</b> " + d[1] + "</p><p><b>Jawab:</b> " + d[2] + "</p><p><b>Ingat:</b> " + d[3] + "</p></details>";
      }).join("") + "</div>";
    box.querySelector(".balik").onclick = function(){
      tutup();
      var m = document.querySelector('button[data-n="alat"]');
      if (m) m.click();
    };
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
  };
})();
