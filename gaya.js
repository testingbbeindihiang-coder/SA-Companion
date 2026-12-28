/* SA-Companion: gambar kartu + gaya tampilan baru (bisa kembali ke klasik) */
(function(){
  var root=document.documentElement;
  var mode="klasik";
  try{if(localStorage.getItem("sa_tampilan")==="baru") mode="baru"}catch(e){}
  if(root.getAttribute("data-ui")) mode=root.getAttribute("data-ui");
  root.setAttribute("data-gaya",mode);
  var G=[[/cicilan/i,"k-cicilan"],[/banding/i,"k-banding"],[/^\s*ac\b/i,"k-ac"],[/klaim|blibli ?care/i,"k-care"],
    [/pengiriman/i,"k-kirim"],[/trade/i,"k-tradein"],[/mesin cuci/i,"k-cuci"],[/^\s*tv\b/i,"k-tv"],
    [/spesifikasi/i,"IMG_7968"],[/teknologi/i,"IMG_7969"],[/psikologi|tips/i,"IMG_7967"],
    [/produk lain/i,"k-lain"],[/keberatan/i,"k-keberatan"]];
  var css=`
.kimg{width:64px;height:64px;flex:none;border-radius:18px;background:#fff;object-fit:contain;padding:2px}
.prod:nth-child(1) .kimg{width:84px;height:84px}
.chip .kimg{width:24px;height:24px;border-radius:8px;padding:0}
@media(max-height:750px){.prod:not(:first-child) .kimg{width:38px;height:38px;border-radius:11px}}
html[data-gaya=baru]{--bg:#f6f6f8!important;--card:#fff!important;--text:#15131f!important;--sub:#4d4a5e!important;--line:transparent!important;--accent:#5b46d6!important;--accent2:#7c6bea!important;--hero:#b9a7f7!important;color-scheme:light}
html[data-gaya=baru] .hero{background:#b9a7f7!important;color:#15131f!important;border-radius:0 0 32px 32px}
html[data-gaya=baru] .hero::after,html[data-gaya=baru] .hero::before{display:none!important}
html[data-gaya=baru] .hero :is(h1,h2,p,.by){color:#15131f!important}
html[data-gaya=baru] :is(.prod,.topik,.item,.mcard,#navSheet .pilih button,.mcard .pilih>*){border-radius:26px!important;border-color:transparent!important;box-shadow:none!important}
html[data-gaya=baru] :is(.prod,.topik,#navSheet .pilih button,.mcard .p1,.mcard .p2,.mcard .p3){background-color:#ffc15c!important;color:#15131f!important}
html[data-gaya=baru] :is(.prod:nth-child(2),.topik:nth-child(2),#navSheet .pilih button:nth-child(4n+2),.mcard .p2){background-color:#a9cdfb!important}
html[data-gaya=baru] :is(.prod:nth-child(3),.topik:nth-child(3),#navSheet .pilih button:nth-child(4n+3),.mcard .p3){background-color:#fba6f4!important}
html[data-gaya=baru] :is(.prod:nth-child(4),.topik:nth-child(4),#navSheet .pilih button:nth-child(4n)){background-color:#c9bbfa!important}
html[data-gaya=baru] :is(.prod,.topik,#navSheet .pilih button,.mcard .pilih>*) :is(b,small,span){color:#15131f!important}
html[data-gaya=baru] .chip{border-radius:99px;background:#fff}
html[data-gaya=baru] .chip[aria-pressed=true]{background:#b9a7f7!important;color:#15131f!important;box-shadow:none!important;font-weight:700}
html[data-gaya=baru] #bnav .bar{background:#14121f!important;border-radius:99px!important}
html[data-gaya=baru] #bnav button{color:#fff!important;border:0!important;outline:0!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
html[data-gaya=baru] #bnav button:focus-visible{outline:2px solid #b9a7f7!important}
html[data-gaya=baru] #bnav button[aria-current=page]{background:#fff!important;color:#14121f!important;border-radius:99px}
html[data-gaya=baru] .tombol-advisor:not(#x):not(#y){background-color:#c9bbfa!important;color:#15131f!important;border:0!important;box-shadow:none!important}
html[data-gaya=baru] .tombol-advisor:not(#x) :is(b,small,span){color:#15131f!important}
html[data-gaya=baru] img.kimg{background:transparent!important;padding:0}
html[data-gaya=baru] #sa-footer:not(#x):not(#y){background:#c9bbfa!important;color:#2a2150!important;border-radius:0}
html[data-gaya=baru] #sa-footer svg{display:none!important}
html[data-gaya=baru] #bnav button{background-image:none!important}
html[data-gaya=baru] #bnav button::before,html[data-gaya=baru] #bnav button::after{display:none!important}
html[data-gaya=baru] #bnav:not(#x),html[data-gaya=baru] .sa-menu:not(#x){background:transparent!important;box-shadow:none!important;border:0!important}
html[data-gaya=baru] #bnav .bar:not(#x){background:#14121f!important}
html[data-gaya=baru] #bnav .bar::before,html[data-gaya=baru] #bnav .bar::after{display:none!important}
html[data-gaya=baru] #bnav .bar *:not(button):not(svg):not(svg *){background:transparent!important;box-shadow:none!important;border-color:transparent!important}
html[data-gaya=baru] :is(.prod,.topik):not(.p1):not([data-k=instalasi]){background-image:none!important}
#bnav svg.ikon-baru{width:24px;height:24px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
html[data-gaya=baru] .brand .by{display:inline-flex!important;align-items:center;justify-content:center;gap:4px;font-size:.72rem;color:#4d4a5e!important;background:none;border:0}
html[data-gaya=baru] .brand .by svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2}
html[data-gaya=baru] #bnav .bar:not(#x):not(#y){background:#e4defc!important;border:0!important}
html[data-gaya=baru] #bnav button:not(#x):not(#y){color:#3d3466!important}
html[data-gaya=baru] #bnav button[aria-current=page]:not(#x):not(#y),html[data-gaya=baru] #bnav .magic-pill:not(#x):not(#y){background:#fff!important;color:#2a2150!important}
#bnav svg.ikon-baru:not(#x){width:26px;height:26px;stroke:#3d3466;stroke-width:1.6}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y){grid-column:auto!important;display:flex!important;flex-direction:column;min-height:214px;padding:14px!important;border:0!important;border-radius:26px!important;background:var(--kp,#c9bbfa)!important;color:#15131f!important;box-shadow:none!important}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y)::before,html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y)::after{display:none!important}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .meta{align-self:flex-start;background:#fff!important;color:#15131f!important;border:0!important;border-radius:99px;padding:5px 10px;font-size:.68rem;text-transform:none;letter-spacing:0}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .meta svg,html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .meta .kat-ik{display:none!important}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .kp-ik{height:56px;width:56px;align-self:flex-end;object-fit:contain;margin:-24px 0 0}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) h2{font-size:1rem!important;margin:8px 0 6px;color:#15131f!important;overflow-wrap:anywhere}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) p{font-size:.8rem!important;color:#3f3c4f!important;margin:0 0 8px;-webkit-line-clamp:2!important}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .lihat{margin-top:auto;align-self:flex-end;flex:none;width:36px;height:36px;border-radius:50%;background:#15131f!important;color:#fff!important;font-size:0!important;opacity:1;display:flex;align-items:center;justify-content:center}
html[data-gaya=baru] #results .item.ringkas:not(#x):not(#y) .lihat::after{content:"›";font-size:24px;line-height:1;color:#fff}
html[data-gaya=baru] #results>button.kembali:first-child:not(#x):not(#y){display:none!important}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y){border:0!important;border-radius:26px!important;background:var(--kp,#c9bbfa)!important;color:#15131f!important;box-shadow:none!important}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y)::before,html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y)::after{display:none!important}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y) .meta{display:inline-flex;background:#fff!important;color:#15131f!important;border:0!important;border-radius:99px;padding:5px 12px;text-transform:none;letter-spacing:0}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y) .meta .kat-ik{display:none!important}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y) :is(h2,p){color:#15131f!important}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y) .kp-ik{float:right;width:56px;height:56px;object-fit:contain;margin:0 0 6px 8px}
html[data-gaya=baru] #results>article.item:not(.ringkas):not(#x):not(#y) button.kembali{background:#fff!important;color:#15131f!important;border:0!important;border-radius:99px}
html[data-gaya=baru] :is(#pilihModal,#advisorModal,#navSheet):not(#x){bottom:var(--sa-kaki,118px)!important}
html[data-gaya=baru] body.home #bannerBaru:not(#x):not(#y){background-image:url(data:image/webp;base64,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)!important;background-repeat:no-repeat!important;background-position:right 8px bottom 0!important;background-size:auto 122px!important}`;
  var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);

  var warnaAsli=null;
  function statusBar(){
    var m=document.querySelector('meta[name="theme-color"]:not([media])');
    if(!m){m=document.createElement("meta");m.name="theme-color";document.head.insertBefore(m,document.head.firstChild)}
    if(warnaAsli===null) warnaAsli=m.getAttribute("content")||"";
    var lain=document.querySelectorAll('meta[name="theme-color"][media]');
    var baru=root.getAttribute("data-gaya")==="baru";
    lain.forEach(function(x){
      if(!x.dataset.asli) x.dataset.asli=x.content;
      x.content=baru?"#b9a7f7":x.dataset.asli;
    });
    if(baru) m.setAttribute("content","#b9a7f7");
    else if(warnaAsli) m.setAttribute("content",warnaAsli);
    else m.removeAttribute("content");
  }
  var IKON={
    home:'<path fill="#ffc15c" d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path fill="#fff" d="M9.500 20v-6h5v6"/>',
    materi:'<rect fill="#a9cdfb" x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    advisor:'<path fill="#fba6f4" d="M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
    alat:'<rect fill="#b8ecc9" x="3.500" y="3.500" width="7" height="7" rx="2"/><rect fill="#ffc15c" x="13.500" y="3.500" width="7" height="7" rx="2"/><rect fill="#a9cdfb" x="3.500" y="13.500" width="7" height="7" rx="2"/><rect fill="#fba6f4" x="13.500" y="13.500" width="7" height="7" rx="2"/>'};
  function ikonMenu(){
    if(root.getAttribute("data-gaya")!=="baru") return;
    document.querySelectorAll("#bnav button[data-n]").forEach(function(el){
      var lama=el.querySelector("svg:not(.ikon-baru)"),k=IKON[el.dataset.n];
      if(!lama||!k||el.querySelector(".ikon-baru")) return;
      var n=document.createElementNS("http://www.w3.org/2000/svg","svg");
      n.setAttribute("viewBox","0 0 24 24");n.setAttribute("class","ikon-baru");n.setAttribute("aria-hidden","true");
      n.innerHTML=k;lama.style.display="none";lama.parentNode.insertBefore(n,lama);
    });
  }
  /* hapus latar putih yang tersambung ke tepi gambar */
  function bersihkan(img){
    if(img.dataset.bersih) return;
    if(!img.complete||!img.naturalWidth){img.addEventListener("load",function(){bersihkan(img)},{once:true});return}
    img.dataset.bersih="1";
    var kunci="sa_img:"+img.getAttribute("src");
    try{var simpan=sessionStorage.getItem(kunci);if(simpan){img.src=simpan;return}}catch(e){}
    try{
      var w=img.naturalWidth,h=img.naturalHeight,sk=Math.min(1,320/Math.max(w,h));
      w=Math.round(w*sk);h=Math.round(h*sk);
      var c=document.createElement("canvas");c.width=w;c.height=h;
      var x=c.getContext("2d");x.drawImage(img,0,0,w,h);
      var d=x.getImageData(0,0,w,h),p=d.data,cek=new Uint8Array(w*h),antri=[],i;
      function tambah(n){
        if(cek[n]) return; cek[n]=1; var j=n*4;
        if(p[j+3]<20||Math.min(p[j],p[j+1],p[j+2])>=244) antri.push(n);
      }
      for(i=0;i<w;i++){tambah(i);tambah((h-1)*w+i)}
      for(i=0;i<h;i++){tambah(i*w);tambah(i*w+w-1)}
      while(antri.length){
        var n=antri.pop(),kx=n%w; p[n*4+3]=0;
        if(kx>0)tambah(n-1); if(kx<w-1)tambah(n+1); if(n>=w)tambah(n-w); if(n<w*(h-1))tambah(n+w);
      }
      x.putImageData(d,0,0);img.src=c.toDataURL("image/png");
      try{sessionStorage.setItem(kunci,img.src)}catch(e){}
    }catch(e){}
  }
  /* pakai ulang gambar VAS dan Kulkas yang ada di tampilan.js */
  function pinjam(el,teks){
    if(el.matches("#produk .p1")) return "";
    var asal=/^\s*vas\b/i.test(teks)?"#materiBaru .vas":/^\s*kulkas\b/i.test(teks)?"#produk .p1":"";
    var x=asal&&document.querySelector(asal); if(!x) return "";
    var m=getComputedStyle(x).backgroundImage.match(/url\("?(data:[^")]+)/);
    return m?m[1]:"";
  }
  /* kartu materi Pastel: warna, ikon, dan cuplikan per jenis produk */
  var IK={"water heater":'<rect x="6" y="2" width="12" height="17" rx="5"/><path fill="none" d="M9 19v3M15 19v3M12 8c-3 4-2 6 0 6s3-2 0-6z"/>',
    dispenser:'<rect x="6" y="9" width="12" height="13" rx="2"/><path d="M8 9V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path fill="none" d="M9 13h2M13 13h2"/>',
    laptop:'<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20l-2-3H4z"/>',
    oven:'<rect x="2" y="4" width="20" height="16" rx="3"/><rect x="5" y="8" width="10" height="9" rx="1"/><path d="M18 9h.01M18 13h.01"/>',
    "kompor gas":'<rect x="2" y="12" width="20" height="8" rx="2"/><path d="M7 12c-3-2 0-5 0-7 3 3 3 5 0 7zM17 12c-3-2 0-5 0-7 3 3 3 5 0 7z"/><path d="M8 16h.01M16 16h.01"/>',
    airfryer:'<path d="M5 8a7 7 0 0 1 14 0v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path fill="none" d="M5 12h14M9 16h6M12 6h.01"/>',
    microwave:'<rect x="2" y="5" width="20" height="14" rx="3"/><rect x="5" y="8" width="11" height="8" rx="1"/><path d="M19 9h.01M19 12h.01M19 15h.01"/>',
    "air cooler":'<rect x="6" y="2" width="12" height="19" rx="3"/><path fill="none" d="M9 6h6M9 9h6M9 12h6M8 21v1M16 21v1"/>',
    antena:'<path fill="none" d="M12 13v9M8 22h8M5 4l7 9 7-9"/><circle cx="12" cy="13" r="2"/>',
    "kipas angin":'<circle cx="12" cy="9" r="7"/><path d="M12 9c0-6 5-4 3-1zM12 9c5 3 1 6-1 3zM12 9c-5 3-6-2-3-2z"/><path fill="none" d="M12 16v6M8 22h8"/>',
    "air purifier":'<rect x="6" y="2" width="12" height="20" rx="4"/><circle cx="12" cy="15" r="3.500"/><path d="M9 6h6"/>',
    lain:'<rect x="4" y="4" width="16" height="16" rx="5"/><path fill="none" d="M13 7l-4 6h3l-1 4 4-6h-3z"/>'};
  var WARNA={"water heater":"#ffc15c",ac:"#a9cdfb",tv:"#c9bbfa","mesin cuci":"#b8ecc9",kulkas:"#fba6f4",dispenser:"#a9cdfb",laptop:"#c9bbfa",oven:"#ffc15c","kompor gas":"#ffb3a7",airfryer:"#b8ecc9",microwave:"#fba6f4","air cooler":"#a8e6ef",antena:"#ffe08a","kipas angin":"#b8ecc9","air purifier":"#a9cdfb"};
  var GBR={ac:"k-ac.webp",tv:"k-tv.webp","mesin cuci":"k-cuci.webp",
    antena:"k-antena.webp","air cooler":"k-cooler.webp","kipas angin":"k-kipas.webp","air purifier":"k-purifier.webp",lain:"k-lain.webp",
    "water heater":"k-heater.webp",dispenser:"k-dispenser.webp",laptop:"k-laptop.webp",oven:"k-oven.webp",
    "kompor gas":"k-kompor.webp",airfryer:"k-airfryer.webp",microwave:"k-microwave.webp"};
  /* cari nama produk di dalam nama kategori, mis. "Teknologi Dan Fitur TV" -> "tv" */
  function jenis(k){
    return Object.keys(WARNA).find(function(n){return new RegExp("\\b"+n+"\\b").test(k)})||k;
  }
  /* ikon untuk kategori yang bukan nama produk: dicek dari kategori, judul (khusus layanan), lalu pilar */
  var LAYANAN=[[/trade/i,"k-tradein.webp"],[/instalasi|pemasangan/i,"instalasi"],[/pengiriman/i,"k-kirim.webp"],
    [/klaim|blibli ?care|garansi/i,"k-care.webp"],[/cicilan/i,"k-cicilan.webp"]];
  var TEMA=[[/banding/i,"k-banding.webp"]].concat(LAYANAN,[[/\bvas\b/i,"vas"],
    [/psikologi|tips|sales|closing/i,"IMG_7967.webp"],[/spesifikasi/i,"IMG_7968.webp"],[/teknologi/i,"IMG_7969.webp"]]);
  function ikonTema(x){
    var cari=function(t,daftar){var h=daftar.find(function(d){return d[0].test(t||"")});return h&&h[1]};
    var s=(/vas|care/i.test(x.pillar||"")&&cari(x.title,LAYANAN))||cari(x.category,TEMA)||cari(x.pillar,TEMA);
    if(s==="vas") return pinjam(document.body,"vas");
    if(s==="instalasi"){var i=document.querySelector('#topik [data-k="instalasi"] img.kimg');return i?i.src:"k-ac.webp"}
    return s||"";
  }
  function kartuMateri(){
    var data=typeof lastData!=="undefined"&&lastData||[];
    document.querySelectorAll("#results .item.ringkas").forEach(function(el,i){
      if(el.dataset.kp) return; el.dataset.kp="1";
      var m=el.querySelector(".meta"), h=el.querySelector("h2"), p=el.querySelector("p");
      var x=data.find(function(d){return h&&d.title===h.textContent})||data[i]||{};
      var nama=(x.category||x.pillar||el.dataset.p||"").trim(), k=nama.toLowerCase();
      el.style.setProperty("--kp",WARNA[k]||"#c9bbfa");
      var j=jenis(k);
      if(m) m.textContent=nama.toLowerCase()==="ac"?"AC":nama;
      var src=GBR[j]||(IK[j]?"":GBR.lain);
      if(!WARNA[j]) src=ikonTema(x)||src;
      if(j==="kulkas"){var a=document.querySelector("#produk .p1"),u=a&&getComputedStyle(a).backgroundImage.match(/url\("?(data:[^")]+)/);src=u&&u[1]}
      var g=document.createElement("img"); g.className="kimg kp-ik"; g.alt="";
      g.src=src||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#fff" stroke="#15131f" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round">'+(IK[j]||IK.lain)+'</svg>');
      if(h) el.insertBefore(g,h);
      if(x.pillar==="Spesifikasi"&&p){
        var c=(x.content||"").replace(/\*\*/g,"");
        var r=c.match(/(?:ukuran layar|kapasitas[^:\n]*|total|jenis(?: produk)?)[ \t]*:[ \t]*([^\n]{2,40})/i);
        if(r) p.textContent=r[1].trim();
      }
    });
  }
  /* kartu detail Pastel: warna dan ikon sama dengan kartu di daftar */
  function kartuDetail(){
    var el=document.querySelector("#results>article.item:not(.ringkas)");
    if(!el||el.dataset.kp) return; el.dataset.kp="1";
    var m=el.querySelector(".meta"), h=el.querySelector("h2");
    var nama=((m&&m.textContent.split(" / ").pop())||el.dataset.p||"").trim(), k=nama.toLowerCase(), j=jenis(k);
    el.style.setProperty("--kp",WARNA[k]||WARNA[j]||"#c9bbfa");
    if(m) m.textContent=k==="ac"?"AC":nama;
    var src=GBR[j];
    if(!WARNA[j]) src=ikonTema({category:nama,pillar:el.dataset.p,title:h?h.textContent:""})||GBR.lain;
    if(j==="kulkas"){var a=document.querySelector("#produk .p1"),u=a&&getComputedStyle(a).backgroundImage.match(/url\("?(data:[^")]+)/);src=u&&u[1]}
    if(!src) return;
    var g=document.createElement("img"); g.className="kimg kp-ik"; g.alt=""; g.src=src;
    el.insertBefore(g,el.firstChild);
    bersihkan(g);
  }
  function pasang(){
    document.querySelectorAll("a,button").forEach(function(el){
      if(/^\W*product\s*advisor/i.test(el.textContent.trim())) el.classList.add("tombol-advisor");
    });
    document.querySelectorAll(".prod,.topik,.item,.mcard .pilih>*").forEach(function(el){
      if(/^\W*product\s*advisor/i.test(el.textContent.trim())) el.classList.add("tombol-advisor");
    });
    document.querySelectorAll(".prod,.topik,.chip,#navSheet .pilih button,.mcard a,.mcard button").forEach(function(el){
      var ic=el.querySelector("svg.ic"); if(!ic) return;
      var b=el.querySelector("b"), teks=(b||el).textContent;
      var g=G.find(function(x){return x[0].test(teks)}), src=g?g[1]+".webp":pinjam(el,teks); if(!src) return;
      var i=document.createElement("img");i.className="kimg";i.alt="";i.src=src;
      ic.replaceWith(i);
    });
    var ins=document.querySelector('#topik [data-k="instalasi"]'), ic=ins&&ins.querySelector("svg.ic");
    if(ic){
      var m=getComputedStyle(ins).backgroundImage.match(/url\("?(data:[^")]+)/);
      if(m){var g=document.createElement("img");g.className="kimg";g.alt="";g.src=m[1];ic.replaceWith(g);ins.style.setProperty("background-image","none","important");}
    }
    document.querySelectorAll("img.kimg").forEach(bersihkan);
    ikonMenu();
    kartuMateri();
    kartuDetail();
  }
  /* header halaman alat & advisor (Pastel): tombol back menyatu satu baris dengan judul + gambar di kanan */
  function headerPastel(){
    var B="html[data-gaya=baru] ",T=B+":is(#comparePage .cp-back,#cic #cicTutup,header.hero .back,body:not(.home) header.hero #homeBack,#advisorBatal,#navTutup,#pilihModal .mrow button):not(#x):not(#y)";
    var MB=":is(#comparePage .cp-back,#cic #cicTutup,#advisorBatal,#navTutup,#pilihModal .mrow button)";
    var G2=B+":is(#comparePage .cp-head .cp-wrap,#cic .hero .w)";
    var st=document.createElement("style");
    st.textContent=
      T+"{width:44px!important;height:44px!important;min-width:44px!important;flex:none!important;padding:0!important;border:0!important;border-radius:50%!important;background:#fff!important;color:#3d3466!important;box-shadow:none!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:0!important;backdrop-filter:none}"+
      /* di latar terang, beri garis tipis supaya tombol putih terlihat */
      B+":is(#advisorBatal,#navTutup,#pilihModal .mrow button):not(#x):not(#y){border:2px solid #e4defc!important}"+
      B+MB+":not(#x){font-size:0!important}"+
      B+MB+">*{display:none!important}"+
      B+MB+"::before{content:'';width:20px;height:20px;background:#3d3466;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M15 5l-7 7 7 7%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M15 5l-7 7 7 7%27/%3E%3C/svg%3E\") center/contain no-repeat}"+
      G2+"{display:grid!important;grid-template-columns:44px 1fr 76px;column-gap:12px;align-items:center;height:auto!important;width:100%}"+
      G2+" h2{grid-column:2;grid-row:1;margin:0!important;transform:none!important;width:auto!important;font-size:1.3rem!important;line-height:1.25;color:#15131f!important}"+
      G2+">button{grid-column:1;grid-row:1}"+
      B+"#comparePage .cp-sub{grid-column:2;grid-row:2;opacity:1!important;margin:4px 0 0!important;font-size:.8rem;line-height:1.4;color:#3d3466!important}"+
      B+"#comparePage .cp-head:not(#x){padding-top:calc(14px + env(safe-area-inset-top,0px))!important;padding-bottom:18px!important}"+
      B+"#cic .hero:not(#x){padding-top:calc(14px + env(safe-area-inset-top,0px));padding-bottom:18px}"+
      B+".hd-ik{width:76px;height:76px;object-fit:contain;pointer-events:none}"+
      G2+">.hd-ik{grid-column:3;grid-row:1/span 2}"+
      B+"header.hero .back{left:14px!important;right:auto!important}"+
      B+"header.hero .brand{position:relative;padding:0 84px 0 56px;align-items:flex-start;min-height:76px}"+
      B+"header.hero .logo{display:none}"+
      /* tombol back harus di atas judul supaya bisa diketuk */
      B+"header.hero .back{z-index:5}"+
      /* saat header terlipat, tombol sejajar dengan judul */
      B+"header.hero.lipat .brand:not(#x):not(#y):not(#z){align-items:center!important;margin-bottom:8px!important}"+
      B+"header.hero.lipat .back:not(#x):not(#y){top:calc(8px + env(safe-area-inset-top,0px))!important}"+
      B+"header.hero .brand>.hd-ik{position:absolute;right:0;top:0}";
    document.head.appendChild(st);
    function pasangGbr(induk,src){
      if(!induk||induk.querySelector(".hd-ik")) return;
      var i=document.createElement("img");i.className="hd-ik";i.alt="";i.src=src;induk.appendChild(i);bersihkan(i);
    }
    pasangGbr(document.querySelector("#comparePage .cp-head .cp-wrap"),"k-banding.webp");
    pasangGbr(document.querySelector("#cic .hero .w"),"k-cicilan.webp");
    var adv=location.pathname.match(/advisor-(ac|tv)/);
    if(adv) pasangGbr(document.querySelector("header.hero .brand"),"k-"+adv[1]+".webp");
  }
  function mulai(){
    var kini=root.getAttribute("data-ui")||mode;
    root.setAttribute("data-gaya",kini);
    /* tombol Tampilan diganti: muat ulang agar semuanya ikut */
    new MutationObserver(function(){
      if(root.getAttribute("data-ui")!==kini) location.reload();
    }).observe(root,{attributes:true,attributeFilter:["data-ui"]});
    if(kini!=="baru") return;
    statusBar();pasang();headerPastel();
    /* halaman menu harus menempel ke footer, agar Beranda tidak mengintip */
    var cek=setInterval(function(){
      var f=document.getElementById("sa-footer"); if(!f) return;
      clearInterval(cek);
      function ukur(){root.style.setProperty("--sa-kaki",f.offsetHeight+"px")}
      ukur(); new ResizeObserver(ukur).observe(f);
    },250);
    /* gabungkan banyak perubahan DOM menjadi satu kali proses per frame, supaya tidak berat */
    var antre=false;
    new MutationObserver(function(){
      if(antre) return; antre=true;
      requestAnimationFrame(function(){antre=false;pasang();});
    }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mulai); else mulai();
})();

/* Pastel: kutipan harian naik ke header, di bawah "Dibuat oleh". Klasik tidak berubah. */
(function(){
  var root = document.documentElement;
  var q = document.getElementById("kataHariIni");
  var hero = document.querySelector("header.hero");
  if (!q || !hero) return;
  var kotak = q.closest(".motivasi");
  var cari = hero.querySelector(".search");
  if (!kotak || !cari) return;
  var asal = document.createComment("tempat kutipan");
  kotak.parentNode.insertBefore(asal, kotak);

  var st = document.createElement("style");
  st.textContent =
    "header.hero>.motivasi{margin:2px 0 10px!important;padding:0 16px!important;min-height:0!important;text-align:center;background:none!important;border:0!important;box-shadow:none!important}" +
    "header.hero>.motivasi small{display:none!important}" +
    "header.hero>.motivasi #kataHariIni{margin:0;font-size:.85rem;line-height:1.35;font-style:italic;color:#15131f!important}" +
    "header.hero>.motivasi #kataHariIni::before{content:'\\201C'}" +
    "header.hero>.motivasi #kataHariIni::after{content:'\\201D'}" +
    "body:not(.home) header.hero>.motivasi{display:none!important}";
  document.head.appendChild(st);

  function atur(){
    var pastel = root.getAttribute("data-gaya") === "baru";
    if (pastel && kotak.parentNode !== hero) hero.insertBefore(kotak, cari);
    else if (!pastel && kotak.parentNode === hero) asal.parentNode.insertBefore(kotak, asal.nextSibling);
  }
  atur();
  new MutationObserver(atur).observe(root, { attributes: true, attributeFilter: ["data-gaya"] });
})();

/* Pastel beranda: rapatkan jarak antara "Dibuat oleh" dan kutipan. */
(function(){
  var st = document.createElement("style");
  st.textContent =
    "html[data-gaya=baru] body.home header.hero .brand{min-height:0!important;margin-bottom:8px!important}" +
    "html[data-gaya=baru] body.home header.hero>.motivasi{margin-top:0!important;padding-top:0!important}";
  document.head.appendChild(st);
})();

/* Pastel: footer dipendekkan supaya materi terlihat lebih luas. */
(function(){
  var st = document.createElement("style");
  st.textContent =
    "html[data-gaya=baru] #bnav:not(#x):not(#y){padding-bottom:0!important}" +
    "html[data-gaya=baru] #bnav .bar:not(#x):not(#y){padding:4px!important}" +
    "html[data-gaya=baru] #bnav button:not(#x):not(#y){height:46px!important;min-height:0!important}";
  document.head.appendChild(st);
})();

/* Pastel beranda: header mengecil dengan halus saat di-scroll. Pencarian, menu, dan kredit tetap ada. */
(function(){
  var root = document.documentElement;
  var hero = document.querySelector("header.hero");
  if (!hero || /advisor-/.test(location.pathname)) return;
  var P = "html[data-gaya=baru] header.hero.ciut";
  var st = document.createElement("style");
  st.textContent =
    P + "{display:flex!important;flex-direction:column;box-sizing:border-box;padding-top:calc(8px + env(safe-area-inset-top,0px))!important;padding-bottom:12px!important;border-radius:0 0 24px 24px}" +
    P + " .search{order:2;margin-right:52px!important}" +
    P + " .brand{order:1;display:flex!important;justify-content:center!important;min-height:0!important;margin:0 52px 6px 0!important;padding:0!important;text-align:center}" +
    P + " .brand h1," + P + " .brand p," + P + " .brand .logo," + P + ">.motivasi{display:none!important}" +
    P + " .brand .by{margin:0!important;padding:0!important}" +
    P + " .menubtn{top:calc(38px + env(safe-area-inset-top,0px))!important}";
  document.head.appendChild(st);

  var halus = { duration: 320, easing: "cubic-bezier(.22,.8,.24,1)" };
  var gerak = [];
  var tenang = matchMedia("(prefers-reduced-motion: reduce)");

  function ubah(mauCiut){
    var awal = hero.offsetHeight;
    var jarakAwal = parseFloat(getComputedStyle(hero).marginBottom) || 0;
    gerak.forEach(function(a){ a.cancel(); });
    gerak = [];
    var total = awal + jarakAwal;
    hero.classList.toggle("ciut", mauCiut);
    hero.style.marginBottom = "";
    var akhir = hero.offsetHeight;
    /* tinggi + jarak selalu tetap, jadi isi halaman tidak melompat */
    var jarakAkhir = mauCiut ? Math.max(0, total - akhir) : 0;
    if (mauCiut) hero.style.marginBottom = jarakAkhir + "px";
    if (!hero.animate || tenang.matches) return;
    gerak.push(hero.animate([
      { height: awal + "px", marginBottom: jarakAwal + "px", boxSizing: "border-box" },
      { height: akhir + "px", marginBottom: jarakAkhir + "px", boxSizing: "border-box" }
    ], halus));
    hero.querySelectorAll(".brand, .search, .motivasi").forEach(function(el){
      gerak.push(el.animate([{ opacity: .15 }, { opacity: 1 }], halus));
    });
  }

  function atur(){
    var aktif = root.getAttribute("data-gaya") === "baru";
    var ciut = hero.classList.contains("ciut");
    if (!ciut && aktif && window.scrollY > 40) ubah(true);
    else if (ciut && (!aktif || window.scrollY <= 10)) ubah(false);
  }
  addEventListener("scroll", atur, { passive: true });
  new MutationObserver(atur).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(atur).observe(root, { attributes: true, attributeFilter: ["data-gaya"] });
})();

/* Pastel: lipatan header halus di Bandingkan, Cicilan, dan Advisor, sama seperti Beranda. */
(function(){
  var root = document.documentElement;
  var adv = /advisor-/.test(location.pathname);
  var halus = { duration: 320, easing: "cubic-bezier(.22,.8,.24,1)" };
  var tenang = matchMedia("(prefers-reduced-motion: reduce)");
  var daftar = "#comparePage .cp-head, #cic .hero" + (adv ? ", header.hero" : "");

  var B = "html[data-gaya=baru] ";
  var C = B + ":is(#comparePage .cp-head, #cic .hero, header.hero).lipat:not(#x):not(#y)";
  var st = document.createElement("style");
  st.textContent =
    C + "{padding-top:calc(8px + env(safe-area-inset-top,0px))!important;padding-bottom:10px!important}" +
    C + " :is(.cp-sub, .brand p, .brand .by, .w>p){display:none!important}" +
    C + " .hd-ik{width:40px!important;height:40px!important}" +
    C + " .brand{min-height:40px!important;margin-bottom:0!important}" +
    C + " .brand h1{font-size:1.15rem!important;margin:0!important}";
  document.head.appendChild(st);

  function ubah(el, mau){
    var awal = el.offsetHeight;
    var jarakAwal = parseFloat(getComputedStyle(el).marginBottom) || 0;
    if (el._gerak) el._gerak.cancel();
    el.style.marginBottom = "";
    el.classList.toggle("lipat", mau);
    var dasar = parseFloat(getComputedStyle(el).marginBottom) || 0;
    var akhir = el.offsetHeight;
    var jarakAkhir = dasar;
    /* header sticky: tinggi + jarak tetap, supaya isi tidak melompat */
    if (mau && getComputedStyle(el).position !== "fixed") {
      jarakAkhir = Math.max(dasar, awal + jarakAwal - akhir);
      el.style.marginBottom = jarakAkhir + "px";
    }
    if (!el.animate || tenang.matches) return;
    el._gerak = el.animate([
      { height: awal + "px", minHeight: 0, marginBottom: jarakAwal + "px", boxSizing: "border-box", overflow: "hidden" },
      { height: akhir + "px", minHeight: 0, marginBottom: jarakAkhir + "px", boxSizing: "border-box", overflow: "hidden" }
    ], halus);
  }

  function atur(e){
    var pastel = root.getAttribute("data-gaya") === "baru";
    var t = e && e.target;
    document.querySelectorAll(daftar).forEach(function(el){
      if (!el.offsetHeight) return;
      var y;
      if (el.matches("header.hero") && !el.closest("#cic, #comparePage")) y = window.scrollY;
      else {
        var hal = el.closest("#comparePage, #cic");
        if (!hal) return;
        y = hal.scrollTop;
      }
      var lipat = el.classList.contains("lipat");
      if (!lipat && pastel && y > 40) ubah(el, true);
      else if (lipat && (!pastel || y <= 10)) ubah(el, false);
    });
  }
  /* capture: ikut menangkap scroll di dalam halaman Bandingkan dan Cicilan */
  document.addEventListener("scroll", atur, { capture: true, passive: true });
  document.addEventListener("click", function(){ setTimeout(atur, 60); });
})();

/* Muat semua ikon lebih awal supaya langsung muncul saat pindah halaman. */
(function(){
  window.SA_IKON=["IMG_7967.webp","IMG_7968.webp","IMG_7969.webp","k-ac.webp","k-airfryer.webp","k-antena.webp","k-banding.webp","k-care.webp","k-cicilan.webp","k-cooler.webp","k-cuci.webp","k-dispenser.webp","k-heater.webp","k-keberatan.webp","k-kipas.webp","k-kirim.webp","k-kompor.webp","k-lain.webp","k-laptop.webp","k-microwave.webp","k-oven.webp","k-purifier.webp","k-tradein.webp","k-tv.webp"].map(function(n){var i=new Image();i.src=n;return i});
})();

/* Pastel: halaman Materi, Advisor, dan Alat lebih berisi. Klasik tidak berubah. */
(function(){
  var root=document.documentElement;
  function mulai(){
    if(root.getAttribute("data-gaya")!=="baru") return;
    var nav=document.getElementById("navSheet"), adv=document.getElementById("advisorModal");
    var B="html[data-gaya=baru] ";
    var st=document.createElement("style");
    st.textContent=
      /* satu tombol kembali saja: yang di header */
      B+"#navSheet .mrow:not(#x),"+B+"#advisorModal .mrow:not(#x){display:none!important}"+
      "html[data-gaya=baru]:has(#navSheet:not([hidden]),#advisorModal:not([hidden])) body header.hero #homeBack{display:flex!important}"+
      B+"#navSheet .pilih small{display:block;font-size:.72rem;font-weight:500;line-height:1.35}"+
      B+".sa-ekstra{flex:none;margin-top:16px;color:#15131f}"+
      B+".sa-ekstra h4{margin:0 0 8px;font-size:.95rem}"+
      B+".sa-ekstra .daftar{background:#fff;border-radius:18px;padding:0 14px}"+
      B+".sa-ekstra .daftar>*{display:block;width:100%;box-sizing:border-box;text-align:left;background:none;border:0;border-bottom:1px solid #eeecf6;margin:0;padding:12px 0;font:inherit;font-size:.85rem;color:#15131f}"+
      B+".sa-ekstra .daftar>:last-child{border-bottom:0}";
    document.head.appendChild(st);

    var KET=[[/spesifikasi/i,"Cari merk dan tipe"],[/teknologi/i,"Istilah jadi mudah"],[/psikologi|tips/i,"Cara membaca pelanggan"],
      [/^vas/i,"Layanan tambahan"],[/care/i,"Perlindungan produk"],[/banding/i,"Lihat beda dua tipe"],
      [/cicilan/i,"Hitung angsuran per bulan"],[/keberatan/i,"Balasan saat pelanggan ragu"]];
    function baca(){try{return JSON.parse(localStorage.getItem("sa_terakhir"))||[]}catch(e){return []}}
    /* catat materi yang dibuka */
    document.addEventListener("click",function(e){
      var k=e.target.closest&&e.target.closest("#results .item.ringkas"); if(!k) return;
      var h=k.querySelector("h2"); if(!h) return;
      var j=h.textContent, d=baca().filter(function(x){return x!==j}); d.unshift(j);
      try{localStorage.setItem("sa_terakhir",JSON.stringify(d.slice(0,3)))}catch(x){}
    },true);

    function bagian(modal,judul,isi){
      var m=modal.querySelector(".mcard"), lama=m.querySelector(".sa-ekstra");
      if(lama) lama.remove();
      if(!isi.length) return;
      var s=document.createElement("div"); s.className="sa-ekstra";
      var h=document.createElement("h4"); h.textContent=judul;
      var d=document.createElement("div"); d.className="daftar";
      isi.forEach(function(x){
        var el=document.createElement(x[1]?"button":"div");
        if(x[1]){el.type="button";el.onclick=x[1];}
        el.textContent=x[0]; d.appendChild(el);
      });
      s.appendChild(h); s.appendChild(d); m.appendChild(s);
    }
    function isiNav(){
      if(nav.hidden) return;
      nav.querySelectorAll(".pilih button").forEach(function(b){
        var t=b.querySelector("b"), sp=b.querySelector("span");
        if(!t||!sp||sp.querySelector("small")) return;
        var k=KET.find(function(x){return x[0].test(t.textContent)}); if(!k) return;
        var s=document.createElement("small"); s.textContent=k[1]; sp.appendChild(s);
      });
      var judul=document.getElementById("navTitle").textContent;
      if(judul==="Alat"){
        bagian(nav,"Keberatan yang sering muncul",["Harganya mahal","Mau pikir-pikir dulu","Di toko lain atau online lebih murah"].map(function(n){
          return [n,function(){
            nav.hidden=true; window.bukaKeberatan();
            document.querySelectorAll("#kbr details").forEach(function(d){
              if(d.querySelector("summary").textContent===n){d.open=true;d.scrollIntoView({block:"center"});}
            });
          }];
        }));
      } else {
        bagian(nav,"Terakhir dibuka",baca().map(function(n){
          return [n,function(){
            nav.hidden=true;
            var q=document.getElementById("q"); q.value=n;
            q.dispatchEvent(new Event("input",{bubbles:true}));
          }];
        }));
      }
    }
    if(nav) new MutationObserver(isiNav).observe(nav,{attributes:true,attributeFilter:["hidden"]});
    if(adv) new MutationObserver(function(){
      if(!adv.hidden) bagian(adv,"Tanyakan ke pelanggan",[["Dipakai di ruangan mana?"],["Siapa saja yang akan memakai?"],["Kisaran budget berapa?"]]);
    }).observe(adv,{attributes:true,attributeFilter:["hidden"]});

    /* tombol kembali di header ikut menutup halaman menu */
    document.getElementById("homeBack").addEventListener("click",function(){
      if(nav&&!nav.hidden) document.getElementById("navTutup").click();
      if(adv&&!adv.hidden) document.getElementById("advisorBatal").click();
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",function(){setTimeout(mulai,0)}); else setTimeout(mulai,0);
})();
