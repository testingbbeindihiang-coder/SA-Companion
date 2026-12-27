/* Tampilan Klasik / Baru. Hanya mengubah rupa Beranda, data tidak disentuh. */
(function(){
  var root = document.documentElement, KEY = "sa_tampilan";
  var B = ':root[data-ui="baru"] ';
  var css = [
    '#materiBaru{display:none}',
    B+'body.home #materiBaru{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 18px}',
    B+'body.home .filters{display:none}',
    B+'#materiBaru button{min-height:104px;border:0;border-radius:24px;padding:16px;text-align:left;font:inherit;color:#10131f;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}',
    B+'#materiBaru b{font-size:1.1rem}',
    B+'#materiBaru small{font-size:.78rem}',
    B+'#materiBaru .besar{grid-row:span 2;background:#ffc45c}',
    B+'#materiBaru .vas{background:#ffb3e6}',
    B+'#materiBaru .care{background:#b8ecc9}',
    B+'#materiBaru .tek{background:#a9c6ff}',
    B+'#materiBaru .tips{background:#d3c2ff}',
    B+'#produk .prod{border-radius:24px;border:0;background:#a9c6ff;color:#10131f}',
    B+'#produk .prod small{color:#10131f}',
    B+'#produk .prod svg{stroke:#10131f}',
    B+'#advisorBtn{border-radius:999px;background:#10131f;color:#fff}',
    B+'#topik .topik{border-radius:22px}',
    B+'#bnav .bar{background:#10131f;border:0;border-radius:999px}',
    B+'#bnav button{color:#fff;border-radius:999px}',
    B+'#bnav button[aria-current=page]{background:#fff;color:#10131f}',
    B+'#bnav .magic-pill{background:#fff}'
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var kartu = [
    ["besar","Spesifikasi","Spesifikasi","Cari merk dan tipe"],
    ["vas","VAS","VAS","Layanan tambahan"],
    ["care","BlibliCare+","BlibliCare+","Perlindungan"],
    ["tek","Teknologi","Teknologi","Istilah produk"],
    ["tips","Psikologi","Psikologi Sales","Cara jualan"]
  ];
  var grid = document.createElement("div");
  grid.id = "materiBaru";
  kartu.forEach(function(k){
    var b = document.createElement("button");
    b.type = "button";
    b.className = k[0];
    b.innerHTML = "<b></b><small></small>";
    b.firstChild.textContent = k[2];
    b.lastChild.textContent = k[3];
    b.addEventListener("click", function(){
      var chip = Array.prototype.filter.call(document.querySelectorAll("#chips .chip"), function(c){
        return (c.dataset.p || "").indexOf(k[1]) === 0;
      })[0];
      if (chip) chip.click();
    });
    grid.appendChild(b);
  });
  var home = document.getElementById("home");
  if (home) home.insertBefore(grid, home.firstChild);

  var menuTema = document.getElementById("menuTema");
  if (!menuTema) return;
  var item = document.createElement("button");
  item.type = "button";
  item.className = "mitem";
  item.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg><span>Tampilan<small></small></span>';
  menuTema.parentNode.insertBefore(item, menuTema.nextSibling);

  function pasang(mode){
    root.setAttribute("data-ui", mode);
    item.querySelector("small").textContent = mode === "baru" ? "Baru, ketuk untuk Klasik" : "Klasik, ketuk untuk Baru";
  }
  item.addEventListener("click", function(){
    var next = root.getAttribute("data-ui") === "baru" ? "klasik" : "baru";
    pasang(next);
    try { localStorage.setItem(KEY, next); } catch(e) {}
  });
  var awal = "klasik";
  try { if (localStorage.getItem(KEY) === "baru") awal = "baru"; } catch(e) {}
  pasang(awal);
})();
