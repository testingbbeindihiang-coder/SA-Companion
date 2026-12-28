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
  st.textContent =
    "#kbr{position:fixed;inset:0;z-index:80;overflow-y:auto;background:var(--bg);color:var(--text);padding:calc(14px + env(safe-area-inset-top,0px)) max(16px,calc(50% - 280px)) 32px}" +
    "#kbr h2{margin:14px 0 4px;font-size:1.5rem}#kbr>p{margin:0 0 14px;color:var(--sub);font-size:.9rem}" +
    "#kbr .balik{border:0;border-radius:99px;padding:10px 16px;background:var(--card);color:var(--text);font:inherit;cursor:pointer}" +
    "#kbr details{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin-bottom:10px}" +
    "#kbr summary{font-weight:700;cursor:pointer}#kbr details p{margin:10px 0 0;font-size:.93rem}";
  document.head.appendChild(st);

  var box;
  function tutup(){ if (box){ box.remove(); box = null; } }
  window.bukaKeberatan = function(){
    tutup();
    box = document.createElement("div");
    box.id = "kbr";
    box.innerHTML = '<button type="button" class="balik">&#8249; Kembali</button><h2>Jawaban Keberatan</h2><p>Dengarkan sampai selesai, tanyakan dulu, baru jawab.</p>' +
      D.map(function(d){
        return "<details><summary>" + d[0] + "</summary><p><b>Tanya dulu:</b> " + d[1] + "</p><p><b>Jawab:</b> " + d[2] + "</p><p><b>Ingat:</b> " + d[3] + "</p></details>";
      }).join("");
    box.querySelector(".balik").onclick = tutup;
    document.body.appendChild(box);
  };
})();
