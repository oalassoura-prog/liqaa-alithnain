{
const $=(s,r=document)=>r.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
// مشغّل يوتيوب لا يُحمَّل قبل الضغط
document.addEventListener('click',e=>{const a=e.target.closest('[data-yt]');if(!a||location.protocol==='file:')return;e.preventDefault();
  const box=a.dataset.to?$(a.dataset.to):a.closest('.vid'),f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0&start='+(a.dataset.t||0);f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='فيديو اللقاء';box.replaceChildren(f);if(a.dataset.to)box.scrollIntoView({block:'center'})});
// معرض الصور
const shots=[...document.querySelectorAll('.shots a')];if(shots.length){const d=$('#box'),im=$('img',d);let i=0;const show=n=>{i=(n+shots.length)%shots.length;im.src=shots[i].href;im.alt=$('img',shots[i]).alt};shots.forEach((a,n)=>a.addEventListener('click',e=>{e.preventDefault();show(n);d.showModal()}));$('#nx').onclick=()=>show(i+1);$('#pv').onclick=()=>show(i-1);$('#cl').onclick=()=>d.close();d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i+1);if(e.key==='ArrowRight')show(i-1)})}
// الاستبيان: إجابة ثم تصحيح وشرح فوري، ثم نتيجة. لا يُحفظ شيء.
for(const root of document.querySelectorAll('.quiz[data-q]')){const D=JSON.parse($('#'+root.dataset.q).textContent);let n,res;
  const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const bar=()=>{const b=el('div','bar');D.q.forEach((_,i)=>b.append(el('i',i<res.length?(res[i]?'y':'n'):i===n?'now':'')));b.setAttribute('aria-hidden','true');return b};
  const ask=focus=>{const q=D.q[n],h=el('h3','',q.t);h.tabIndex=-1;root.replaceChildren(bar(),h);const w=el('div');w.setAttribute('aria-live','polite');
    const bs=mix(q.o.map((t,i)=>({t,ok:i===0}))).map(o=>{const b=el('button','opt',o.t);b.type='button';b.ok=o.ok;b.onclick=()=>{bs.forEach(x=>{x.disabled=true;if(x.ok)x.classList.add('y')});if(!o.ok)b.classList.add('n');res.push(o.ok);root.replaceChild(bar(),root.firstChild);
      const y=el('div','why');y.append(el('b','',o.ok?'إجابة صحيحة':'الأصح: '+q.o[0]),el('p','',q.w));if(q.h){const a=el('a','small','ارجع إلى موضعها في النص');a.href=q.h;y.append(a)}
      const nx=el('button','btn',n+1<D.q.length?'السؤال التالي':'اعرض النتيجة');nx.type='button';nx.onclick=()=>{n++;n<D.q.length?ask(1):end()};w.append(y,nx);nx.focus({preventScroll:true})};return b});
    root.append(...bs,w,el('p','small soft','السؤال '+(n+1)+' من '+D.q.length));if(focus)h.focus({preventScroll:true})};
  const end=()=>{const s=res.filter(Boolean).length,t=D.q.length,r=el('div','row'),m=s===t?'ممتاز. أحطت بالأفكار كلها.':s>=t*.6?'جيد جداً. راجع ما فاتك، فالشرح أمامك.':'بداية طيبة. اقرأ الشرح ثم أعد المحاولة.';
    root.replaceChildren(bar(),el('p','soft small','نتيجتك'),el('div','score',s+' من '+t),el('h3','',m));
    const miss=D.q.filter((_,i)=>!res[i]);if(miss.length){root.append(el('b','','أفكار تستحق المراجعة'));for(const q of miss){const y=el('div','why');y.append(el('b','',q.t),el('p','',q.o[0]+'. '+q.w));root.append(y)}}
    const a=el('button','btn','أعد المحاولة');a.onclick=start;const c=el('button','btn line','انسخ رابط الاستبيان');c.onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]+(root.dataset.hash||''));c.textContent='نُسخ الرابط'}catch{c.textContent='انسخه من شريط العنوان'}};r.append(a,c);root.append(r);root.scrollIntoView({block:'nearest'})};
  const start=()=>{n=0;res=[];ask()};start()}
// اللقاء القادم يختفي بعد موعده
for(const x of document.querySelectorAll('[data-until]'))if(Date.now()>Date.parse(x.dataset.until))x.hidden=true;
// اقتراح ضيف: يُجهّز رسالة للنسخ أو المشاركة، ولا يرسل شيئاً من نفسه
const f=$('#suggest');if(f)f.addEventListener('submit',e=>{e.preventDefault();const v=new FormData(f),L=[['الضيف المقترح','guest'],['المجال','field'],['الموضوع','topic'],['لماذا هذا الضيف؟','why'],['سؤال أودّ طرحه عليه','ask'],['كيف نصل إليه','reach'],['الاسم','me']];
  $('#msg').textContent='اقتراح ضيف للقاء الاثنين\n\n'+L.filter(([,k])=>(v.get(k)||'').trim()).map(([a,k])=>a+': '+v.get(k).trim()).join('\n');$('#done').hidden=false;$('#done').scrollIntoView({block:'center'})});
const cp=$('#copy');if(cp){cp.onclick=async()=>{try{await navigator.clipboard.writeText($('#msg').textContent);cp.textContent='نُسخت الرسالة'}catch{const r=document.createRange();r.selectNodeContents($('#msg'));getSelection().removeAllRanges();getSelection().addRange(r);cp.textContent='حُدّد النص، انسخه الآن'}};const sh=$('#share');if(navigator.share)sh.onclick=()=>navigator.share({text:$('#msg').textContent}).catch(()=>{});else sh.hidden=true}
// حجم النص: خمس درجات محفوظة في المتصفح
{const Z=[.88,1,1.12,1.25,1.4],R=document.documentElement,B=[...document.querySelectorAll('[data-z]')];let i=Z.indexOf(+R.style.getPropertyValue('--z')||1);if(i<0)i=1;
const set=()=>{R.style.setProperty('--z',Z[i]);B[0].disabled=i===0;B[1].disabled=i===Z.length-1;try{localStorage.setItem('alithnain-z',Z[i])}catch{}};if(B.length===2){B.forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(Z.length-1,i+ +b.dataset.z));set()});B[0].disabled=i===0;B[1].disabled=i===Z.length-1}}
// قائمة الهاتف
{const h=$('header.top'),b=$('.mb');if(b){const t=o=>{h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};b.onclick=()=>t(!h.classList.contains('open'));document.addEventListener('keydown',e=>{if(e.key==='Escape')t(false)});document.addEventListener('click',e=>{if(!h.contains(e.target))t(false)})}}
// على الهاتف يُعرض أول النص ثم زر المتابعة. والروابط إلى داخله تفتحه.
{const a=$('#art'),m=matchMedia('(max-width:600px)');if(a&&m.matches){const b=el('button','btn line more','تابع القراءة');b.type='button';const open=()=>{a.classList.remove('clip');b.remove()};const inside=h=>{const x=h.length>1&&document.getElementById(decodeURIComponent(h.slice(1)));return x&&a.contains(x)};
if(!inside(location.hash)){a.classList.add('clip');a.after(b);b.onclick=open;document.addEventListener('click',e=>{const l=e.target.closest('a[href*="#"]');if(l&&inside(l.hash))open()},true);addEventListener('hashchange',()=>{if(inside(location.hash)){open();document.getElementById(decodeURIComponent(location.hash.slice(1))).scrollIntoView()}})}}}
// ملامح في صفحة الضيوف
{const d=$('#mal');if(d){const v=$('.vid',d),c=()=>v.replaceChildren();for(const a of document.querySelectorAll('.mal'))a.onclick=e=>{if(a.dataset.v&&location.protocol==='file:')return;e.preventDefault();let x;if(a.dataset.v){x=el('iframe');x.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0';x.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';x.allowFullscreen=true;x.referrerPolicy='strict-origin-when-cross-origin';x.title=a.getAttribute('aria-label')}else{x=el('video');x.src=a.href;x.controls=x.autoplay=x.playsInline=true}v.replaceChildren(x);d.showModal()};$('button',d).onclick=()=>d.close();d.onclose=c;d.onclick=e=>{if(e.target===d)d.close()}}}
}
