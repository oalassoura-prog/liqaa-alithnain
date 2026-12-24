/* وضع المراجعة: يُفعَّل برابط فيه ?review=1 ويبقى في هذا المتصفح. ?review=0 يُنهيه.
   عند كل فقرة زر «ملاحظة»، وإرساله يفتح واتساب برسالة جاهزة يختار المراجع محادثتها. لا يُحفظ شيء على الموقع. */
(function(){
  var K="lq-review",q=new URLSearchParams(location.search).get("review");
  try{ if(q==="1")localStorage.setItem(K,"1"); if(q==="0")localStorage.removeItem(K); if(localStorage.getItem(K)!=="1")return; }catch(e){ if(q!=="1")return; }
  var css=document.createElement("style");
  css.textContent=".rv-bar{position:sticky;top:0;z-index:60;background:#fff3c4;color:#4a3a00;font:15px/1.5 inherit;padding:8px 16px;text-align:center}.rv-bar a{color:#4a3a00;margin-inline-start:12px}"+
  ".rv-b{display:inline-block;margin-inline-start:8px;padding:1px 10px;border:1px solid #c9b25a;border-radius:999px;background:#fff8dc;color:#4a3a00;font:13px/1.6 inherit;cursor:pointer;vertical-align:middle}.rv-t{position:relative}"+
  ".rv-m{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px}.rv-m>div{background:#fff;color:#222;border-radius:12px;max-width:560px;width:100%;padding:18px}.rv-m blockquote{margin:0 0 10px;padding:8px 12px;background:#f4f1e6;border-radius:8px;font-size:15px;max-height:120px;overflow:auto}.rv-m textarea{width:100%;min-height:110px;font:16px/1.6 inherit;padding:8px;box-sizing:border-box}.rv-m .r{display:flex;gap:8px;margin-top:10px}.rv-m button{padding:8px 16px;border-radius:8px;border:0;font:16px inherit;cursor:pointer}.rv-m .go{background:#1f6f4a;color:#fff}.rv-m .no{background:#e6e6e6}";
  document.head.appendChild(css);
  var bar=document.createElement("div");bar.className="rv-bar";bar.innerHTML="وضع المراجعة: اضغط «ملاحظة» عند أي فقرة أو سيرة، واكتب ملاحظتك، ثم أرسلها عبر واتساب.<a href=\"?review=0\">إنهاء</a>";
  document.body.insertBefore(bar,document.body.firstChild);
  function section(el){var h2="",h3="",s=el.closest("section,li");var n=el;
    while(n&&n!==document.body){var p=n.previousElementSibling;while(p){if(!h3&&/^H3$/.test(p.tagName))h3=p.textContent.trim();if(/^H2$/.test(p.tagName)){h2=p.textContent.trim();break}p=p.previousElementSibling}if(h2)break;n=n.parentElement}
    if(!h2){var hh=(el.closest("section")||document).querySelector("h2");h2=hh?hh.textContent.trim():""}
    var li=el.closest("li");if(li&&li.querySelector("h2"))h2=li.querySelector("h2").textContent.trim();
    return [h2,h3].filter(Boolean).join(" › ")}
  function open(el){
    var txt=el.cloneNode(true);[].forEach.call(txt.querySelectorAll(".rv-b"),function(x){x.remove()});txt=txt.textContent.replace(/\s+/g," ").trim();
    var m=document.createElement("div");m.className="rv-m";m.setAttribute("role","dialog");
    m.innerHTML="<div><h3 style=\"margin:0 0 8px\">ملاحظة على هذا الموضع</h3><blockquote></blockquote><textarea placeholder=\"اكتب ملاحظتك: تصحيح، إضافة، حذف، أو سؤال\"></textarea><div class=\"r\"><button class=\"go\">أرسل عبر واتساب</button><button class=\"no\">إلغاء</button></div></div>";
    m.querySelector("blockquote").textContent=txt.length>220?txt.slice(0,220)+"…":txt;document.body.appendChild(m);
    var ta=m.querySelector("textarea");ta.focus();
    m.querySelector(".no").onclick=function(){m.remove()};
    m.querySelector(".go").onclick=function(){var note=ta.value.trim();if(!note){ta.focus();return}
      var url=location.origin+location.pathname+(el.id?"#"+el.id:location.hash);
      var msg="ملاحظة على موقع لقاء الاثنين\nالصفحة: "+document.title+"\nالموضع: "+section(el)+"\nالنص: «"+(txt.length>160?txt.slice(0,160)+"…":txt)+"»\nالملاحظة: "+note+"\nالرابط: "+url;
      window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank","noopener");m.remove()};
  }
  var sel="main .read p, main .facts>div, main .time li>div, main details>p, main .gl li>div>p, main .lead, main .reel figcaption";
  [].forEach.call(document.querySelectorAll(sel),function(el){
    if(el.querySelector(".rv-b"))return;var b=document.createElement("button");b.type="button";b.className="rv-b";b.textContent="ملاحظة";b.onclick=function(ev){ev.preventDefault();ev.stopPropagation();open(el)};
    el.classList.add("rv-t");el.appendChild(b)});
})();
