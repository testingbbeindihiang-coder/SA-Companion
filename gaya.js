/* SA-Companion: gambar kartu + gaya tampilan baru (bisa kembali ke klasik) */
(function(){
  var root=document.documentElement;
  var mode="klasik";
  try{if(localStorage.getItem("sa_tampilan")==="baru") mode="baru"}catch(e){}
  if(root.getAttribute("data-ui")) mode=root.getAttribute("data-ui");
  root.setAttribute("data-gaya",mode);
  var G=[[/cicilan/i,"k-cicilan"],[/banding/i,"k-banding"],[/^\s*ac\b/i,"k-ac"],[/klaim|blibli ?care/i,"k-care"],
    [/pengiriman/i,"k-kirim"],[/trade/i,"k-tradein"],[/mesin cuci/i,"k-cuci"],[/^\s*tv\b/i,"k-tv"],
    [/spesifikasi/i,"IMG_7968"],[/teknologi/i,"IMG_7969"],[/psikologi|tips/i,"IMG_7967"]];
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
html[data-gaya=baru] .chip[aria-pressed=true]{background:#15131f!important;color:#fff!important}
html[data-gaya=baru] #bnav .bar{background:#14121f!important;border-radius:99px!important}
html[data-gaya=baru] #bnav button{color:#fff!important;border:0!important;outline:0!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
html[data-gaya=baru] #bnav button:focus-visible{outline:2px solid #b9a7f7!important}
html[data-gaya=baru] #bnav button[aria-current=page]{background:#fff!important;color:#14121f!important;border-radius:99px}
html[data-gaya=baru] .tombol-advisor:not(#x):not(#y){background-color:#c9bbfa!important;color:#15131f!important;border:0!important;box-shadow:none!important}
html[data-gaya=baru] .tombol-advisor:not(#x) :is(b,small,span){color:#15131f!important}
html[data-gaya=baru] img.kimg{background:transparent!important;padding:0}
html[data-gaya=baru] #sa-footer{background:#f6f6f8!important;color:#4d4a5e!important}
html[data-gaya=baru] #sa-footer svg{display:none!important}
html[data-gaya=baru] #bnav button{background-image:none!important}
html[data-gaya=baru] #bnav button::before,html[data-gaya=baru] #bnav button::after{display:none!important}
html[data-gaya=baru] #bnav:not(#x),html[data-gaya=baru] .sa-menu:not(#x){background:transparent!important;box-shadow:none!important;border:0!important}
html[data-gaya=baru] #bnav .bar:not(#x){background:#14121f!important}
html[data-gaya=baru] #bnav .bar::before,html[data-gaya=baru] #bnav .bar::after{display:none!important}
html[data-gaya=baru] #bnav .bar *:not(button):not(svg):not(svg *){background:transparent!important;box-shadow:none!important;border-color:transparent!important}
html[data-gaya=baru] :is(.prod,.topik):not(.p1):not([data-k=instalasi]){background-image:none!important}
#bnav svg.ikon-baru{width:24px;height:24px;fill:none!important;stroke:currentColor!important;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}`;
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
  var IKON=[[/beranda|home/i,'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'],
    [/kategori|produk|menu|semua/i,'<rect x="4" y="4" width="6" height="6" rx="2"/><rect x="14" y="4" width="6" height="6" rx="2"/><rect x="4" y="14" width="6" height="6" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/>'],
    [/banding|statistik/i,'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 16v-4M12 16V8M16 16v-6"/>'],
    [/cari|search/i,'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'],
    [/scan|foto|kamera/i,'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'],
    [/advisor|tanya|bantu/i,'<path d="M4 5h16v11H9l-5 4z"/>'],
    [/profil|akun|admin/i,'<circle cx="12" cy="8" r="4"/><path d="M5 20c1-5 13-5 14 0"/>']];
  function ikonMenu(){
    if(root.getAttribute("data-gaya")!=="baru") return;
    document.querySelectorAll("#bnav button,#bnav a").forEach(function(el){
      var lama=el.querySelector("svg:not(.ikon-baru)"); if(!lama||el.querySelector(".ikon-baru")) return;
      var teks=el.textContent+" "+(el.getAttribute("aria-label")||"");
      var k=IKON.find(function(x){return x[0].test(teks)}); if(!k) return;
      var n=document.createElementNS("http://www.w3.org/2000/svg","svg");
      n.setAttribute("viewBox","0 0 24 24");n.setAttribute("class","ikon-baru");n.setAttribute("aria-hidden","true");
      n.innerHTML=k[1];lama.style.display="none";lama.parentNode.insertBefore(n,lama);
    });
  }
  /* hapus latar putih yang tersambung ke tepi gambar */
  function bersihkan(img){
    if(img.dataset.bersih) return;
    if(!img.complete||!img.naturalWidth){img.addEventListener("load",function(){bersihkan(img)},{once:true});return}
    img.dataset.bersih="1";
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
    document.querySelectorAll("img.kimg").forEach(bersihkan);
    ikonMenu();
  }
  function mulai(){
    var kini=root.getAttribute("data-ui")||mode;
    root.setAttribute("data-gaya",kini);
    /* tombol Tampilan diganti: muat ulang agar semuanya ikut */
    new MutationObserver(function(){
      if(root.getAttribute("data-ui")!==kini) location.reload();
    }).observe(root,{attributes:true,attributeFilter:["data-ui"]});
    if(kini!=="baru") return;
    statusBar();pasang();
    new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mulai); else mulai();
})();
