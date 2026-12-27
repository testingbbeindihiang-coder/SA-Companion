/* SA-Companion: gambar kartu + gaya tampilan baru (bisa kembali ke klasik) */
(function(){
  var KUNCI="sa_gaya", root=document.documentElement;
  function baca(){try{return localStorage.getItem(KUNCI)||"baru"}catch(e){return "baru"}}
  root.setAttribute("data-gaya",baca());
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
html[data-gaya=baru] :is(.prod,.topik,#navSheet .pilih button,.mcard .p1,.mcard .p2,.mcard .p3){background:#ffc15c!important;color:#15131f!important}
html[data-gaya=baru] :is(.prod:nth-child(2),.topik:nth-child(2),#navSheet .pilih button:nth-child(4n+2),.mcard .p2){background:#a9cdfb!important}
html[data-gaya=baru] :is(.prod:nth-child(3),.topik:nth-child(3),#navSheet .pilih button:nth-child(4n+3),.mcard .p3){background:#fba6f4!important}
html[data-gaya=baru] :is(.prod:nth-child(4),.topik:nth-child(4),#navSheet .pilih button:nth-child(4n)){background:#c9bbfa!important}
html[data-gaya=baru] :is(.prod,.topik,#navSheet .pilih button,.mcard .pilih>*) :is(b,small,span){color:#15131f!important}
html[data-gaya=baru] .chip{border-radius:99px;background:#fff}
html[data-gaya=baru] .chip[aria-pressed=true]{background:#15131f!important;color:#fff!important}
html[data-gaya=baru] #bnav .bar{background:#14121f!important;border-radius:99px!important}
html[data-gaya=baru] #bnav button{color:#fff!important}
html[data-gaya=baru] #bnav button[aria-current=page]{background:#fff!important;color:#14121f!important;border-radius:99px}`;
  var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);

  function pasang(){
    document.querySelectorAll(".prod,.topik,.chip,#navSheet .pilih button,.mcard a,.mcard button").forEach(function(el){
      var ic=el.querySelector("svg.ic"); if(!ic) return;
      var b=el.querySelector("b"), teks=(b||el).textContent;
      var g=G.find(function(x){return x[0].test(teks)}); if(!g) return;
      var i=document.createElement("img");i.className="kimg";i.alt="";i.src=g[1]+".webp";
      ic.replaceWith(i);
    });
  }
  function tombol(){
    var menu=document.getElementById("menuPanel"); if(!menu) return;
    var t=document.createElement("button");t.type="button";t.className="mitem";
    function label(){t.textContent="🎨 Gaya: "+(root.getAttribute("data-gaya")==="baru"?"Baru (ketuk untuk Klasik)":"Klasik (ketuk untuk Baru)")}
    t.onclick=function(){
      var n=root.getAttribute("data-gaya")==="baru"?"klasik":"baru";
      root.setAttribute("data-gaya",n);try{localStorage.setItem(KUNCI,n)}catch(e){} label();
    };
    label();menu.insertBefore(t,menu.firstChild);
  }
  function mulai(){
    tombol();pasang();
    new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mulai); else mulai();
})();
