{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],zz=ms=>new Promise(r=>setTimeout(r,ms));
const fill=(e,x)=>{String(x).split(/(\d+(?:[:.]\d+)*%?|[A-Za-z][A-Za-z ]*)/).forEach((p,i)=>{if(!p)return;if(i%2){const b=document.createElement('bdi');b.textContent=p;e.append(b)}else e.append(p)});return e};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)fill(e,x);if(t==='button')e.type='button';return e};
const btn=(x,f,c='pill')=>{const b=el('button',c,x);b.onclick=f;return b};
const raw=(c,h)=>{const e=el('span',c);e.innerHTML=h;return e.firstElementChild};
const KEY='alithnain-games-2';let mem={};try{mem=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}};
// الصفحة الجامعة: علامات الإنجاز
for(const a of $$('[data-st]')){const [s,g]=a.dataset.st.split(':'),r=mem[s]?.[g];if(r?.done){a.textContent='نتيجتك';a.classList.add('ok')}else if(r?.g?.length)a.textContent='أكمل'}
for(const a of $$('[data-dot]')){const [s,g]=a.dataset.dot.split(':');if(mem[s]?.[g]?.done)a.classList.add('ok')}
const st0=$('#start');if(st0){const m=mem[st0.dataset.slug]||{},n=['rawabit','khuyut','kalima'].find(g=>!m[g]?.done);if(n){st0.href=`g-${st0.dataset.no}-${n}.html`;if(Object.keys(m).length)st0.textContent='تابع العدد'}else st0.textContent='أكملت العدد'}
for(const x of $$('[data-until]'))if(Date.now()>Date.parse(x.dataset.until))x.hidden=true;

const J=$('#data');if(J){
const D=JSON.parse(J.textContent),app=$('#app'),S=((mem[D.slug]??={})[D.game]??={g:[]});S.g??=[];
const T=['var(--t0)','var(--t1)','var(--t2)','var(--t3)'],SQ=['🟨','🟩','🟦','🟪'];
let tt;const toast=(x,ms=1600)=>{let e=$('.toast');if(!e){e=el('div','toast');e.setAttribute('role','status');document.body.append(e)}const h=$('dialog[open]');(h||document.body).append(e);e.replaceChildren();fill(e,x);void e.offsetWidth;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),ms)};
const X='<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="2.4"/></svg>';
const sheet=(nodes,cls='',onclose)=>{const d=el('dialog',cls.includes('full')?'':'sheet'),w=el('div','sh2 '+cls),x=btn('',()=>d.close(),'x');x.setAttribute('aria-label','إغلاق');x.innerHTML=X;w.append(x);const b=el('div',cls);b.append(...nodes);w.className='sh2';w.append(b);$$(':scope>*',b).forEach((e,i)=>e.style.animationDelay=i*70+'ms');d.append(w);d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>{d.remove();onclose?.()};d.tabIndex=-1;document.body.append(d);d.showModal();d.focus();return d};
const miss=n=>n===1?'خطأ واحد':n===2?'خطأين':n+' أخطاء';
const ul=a=>{const u=el('ul');a.forEach(x=>u.append(el('li','',x)));return u};

const help=()=>{const N=[el('h2','','كيف تُلعب؟')];
 if(D.game==='rawabit'){const w=el('div','sw');['واضح','','','ماكر'].forEach((x,i)=>{const r=el('div'),c=el('i');c.style.background=T[i];r.append(c,x);w.append(r)});N.push(el('p','s','جد أربع كلمات يجمعها رابط واحد.'),ul(['اختر أربع كلمات ثم اضغط «تحقّق».','أمامك أربعة أخطاء فقط.']),el('h3','','مثال'),ul(['أنهار: العاصي، الفرات، بردى، الخابور','باب ___: هود، تدمر، السباع، الدريب']),el('p','','للأحجية حل واحد. وبعض الكلمات يبدو صالحاً لأكثر من مجموعة.'),el('p','','لكل مجموعة لون يظهر حين تجدها:'),w)}
 if(D.game==='khuyut')N.push(el('p','s','جد كلمات الموضوع واملأ الشبكة.'),ul(['اسحب إصبعك على الحروف، أو اضغطها واحداً واحداً ثم اضغط الأخير مرتين.','تتصل الحروف في كل اتجاه، وقد يتغير الاتجاه داخل الكلمة.','الكلمات تملأ الشبكة كلها، ولا يُستعمل حرف مرتين.']),el('h3','','الكلمة الجامعة'),el('p','','تلخّص الموضوع، وتصل طرفاً من الشبكة بالطرف المقابل، وتظهر بالأصفر. وقد تكون كلمتين.'),el('h3','','التلميح'),el('p','','كل ثلاث محاولات خاطئة من أربعة حروف أو أكثر تمنحك تلميحاً.'));
 if(D.game==='kalima'){const ex=(w,i,s,t)=>{const r=el('div','ex');[...w].forEach((c,j)=>{const e=el('span','',c);if(j===i)e.dataset.s=s;r.append(e)});return [r,el('p','',t)]};N.push(el('p','s','خمّن الكلمة في خمس محاولات.'),ul(['الكلمة من خمسة حروف، ولها صلة بموضوع اللقاء.','الهمزة على الألف أو تحتها تُكتب ألفاً.']),el('h3','','أمثلة'),...ex('مدينة',0,2,'حرف الميم في الكلمة، وفي مكانه.'),...ex('سلامة',2,1,'حرف الألف في الكلمة، وفي غير مكانه.'),...ex('مكتبة',3,0,'حرف الباء ليس في الكلمة.'))}
 const b=btn('هيا نلعب',()=>dd.close(),'pill solid');b.style.cssText='display:flex;margin:22px auto 0;min-width:150px';N.push(b);const dd=sheet(N)};

const stats=()=>{const a=D.issues.map(s=>mem[s]?.[D.game]).map(r=>r?.done?r:null),p=a.filter(Boolean);let cur=0,max=0;for(const r of a){if(r?.win)max=Math.max(max,++cur);else if(r)cur=0}
 const n=el('div','nums');[[p.length,'لُعبت'],[p.length?Math.round(p.filter(r=>r.win).length/p.length*100)+'%':0,'نسبة الفوز'],[cur,'فوز متتالٍ الآن'],[max,'أطول سلسلة']].forEach(([v,l])=>{const d=el('div');d.append(el('b','',v),el('span','',l));n.append(d)});
 const N=[el('h2','','إحصاءاتك في «'+D.name+'»'),n];if(D.game==='kalima'&&p.length){const b=el('div','bars'),c=[1,2,3,4,5].map(k=>p.filter(r=>r.win&&r.g.length===k).length),m=Math.max(1,...c);c.forEach((v,i)=>{const r=el('div'),k=el('i',S.win&&S.g.length===i+1?'me':'',v);k.style.width=v/m*80+'%';r.append(el('span','',i+1),k);b.append(r)});N.push(el('h3','','توزيع المحاولات'),b)}
 N.push(el('p','','محفوظة في متصفحك وحده، ولا تصل إلينا.'));sheet(N)};

// النتيجة
const squares=()=>D.game==='rawabit'?S.g.map(g=>g.map(w=>D.groups.findIndex(x=>x.w.includes(w)))):D.game==='kalima'?S.g.map(g=>score(g)):[S.g];
const shareText=()=>{const h=`${D.name}، ألعاب الاثنين\nالعدد ${D.no}: ${D.title}`+(D.game==='kalima'?` ${S.win?S.g.length:'×'}/5`:'');const b=D.game==='khuyut'?S.g.map(x=>x==='h'?'💡':x===0?'🟡':'🔵').join('').replace(/((?:🔵|🟡|💡){4})/gu,'$1\n').trim():squares().map(r=>r.map(i=>D.game==='kalima'?['⬜','🟧','🟦'][i]:SQ[i]).join('')).join('\n');return h+'\n'+b+'\n'+location.href.split('#')[0]};
const results=()=>{let h,s,b;if(D.game==='rawabit'){const m=S.g.filter(g=>new Set(g.map(w=>D.groups.findIndex(x=>x.w.includes(w)))).size>1).length,first=S.g.find(g=>D.groups.some(x=>g.every(w=>x.w.includes(w)))),hard=S.win&&first&&D.groups[3].w.includes(first[0]);b=!S.win?'lose':m===0?'perfect':hard?'hard':'win';h=!S.win?'في المرة القادمة':m===0?'بلا أي خطأ!':hard?'الأصعب أولاً!':'أحسنت!';s=S.win?(hard&&!m?'وبدأت بأصعب مجموعة.':m?`وجدت الروابط الأربعة مع ${miss(m)}.`:'أربعة روابط من أربع محاولات.'):'الروابط الأربعة ظاهرة الآن على اللوحة.'}
 if(D.game==='khuyut'){const n=S.g.filter(x=>x==='h').length;b=n?'win':'perfect';h=n?'أحسنت!':'بلا أي تلميح!';s=`اكتملت الشبكة: «${D.span}»`+(n?`، بمساعدة ${n===1?'تلميح واحد':n===2?'تلميحين':n+' تلميحات'}.`:'.')}
 if(D.game==='kalima'){b=S.win?(S.g.length<3?'perfect':'win'):'lose';h=S.win?['من أول مرة!','مذهل!','رائع!','أحسنت!','في اللحظة الأخيرة!'][S.g.length-1]:'في المرة القادمة';s=`الكلمة: «${D.word}»`}
 const g=el('div','sg'+(D.game==='khuyut'?' dots':''));if(D.game==='khuyut')S.g.forEach(x=>{const i=el('i',x==='h'?'hnt':'');i.style.background=x===0?'#FFCF33':'#A8DDF0';g.append(i)});else squares().forEach(r=>{const w=el('div');r.forEach(i=>{const c=el('i');c.style.background=D.game==='kalima'?['#c9c9c9','#E98A00','#3D6FF0'][i]:T[i];w.append(c)});g.append(w)});
 const sh=btn('شارك نتيجتك',async()=>{const t=shareText();try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);toast('نُسخت النتيجة')}}catch(e){if(e.name!=='AbortError')toast('تعذّر النسخ')}},'pill solid');
 const why=el('div','why'),a=el('a','','اقرأها في نص اللقاء');a.href=D.h;why.append(el('b','','من اللقاء'),el('p','',D.why),a);
 const N=[raw('',D.badge[b]),el('h2','',h),el('p','s',s),g,sh],nx=D.games.find(x=>!mem[D.slug][x.k]?.done);
 if(nx){const l=el('a','nextg');l.href=nx.u;l.style.background=`var(--c-${nx.k})`;const t=el('span');t.append(el('b','',nx.n),el('span','','التالية في هذا العدد'));l.append(raw('',D.icons[nx.k]),t);N.push(l)}
 else{const q=el('div','ask');q.append(el('b','','أكملت العدد. سؤال تحمله إلى المجلس:'),el('p','',D.ask));if(Date.now()<Date.parse(D.next.iso))q.append(el('p','','اللقاء القادم: '+D.next.t+'، '+D.next.d));N.push(q)}
 N.push(why);sheet(N,'res')};
const finish=async(win,wait)=>{S.done=1;S.win=win;put();await zz(wait);results()};
const viewBtn=()=>{const a=el('div','acts');a.append(btn('عرض النتيجة',results));return a};

// ───── روابط
const rawabit=()=>{const of=w=>D.groups.findIndex(g=>g.w.includes(w));let h=7;for(const c of D.slug)h=(h*31+c.charCodeAt(0))>>>0;const rnd=()=>(h=(h*1664525+1013904223)>>>0)/4294967296,mix=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 let ord=mix(D.groups.flatMap(g=>g.w),rnd),pick=[],solved=[],lock=false;const isWin=g=>new Set(g.map(of)).size===1;
 for(const g of S.g)if(isWin(g))solved.push(of(g[0]));let bad=S.g.filter(g=>!isWin(g)).length;if(S.done)for(let i=0;i<4;i++)if(!solved.includes(i))solved.push(i);ord=ord.filter(w=>!solved.includes(of(w)));
 const bd=el('div','bd'),mis=el('div','mis'),acts=el('div','acts'),tile={};app.append(el('p','lead','كوّن أربع مجموعات من أربع كلمات'),bd,mis,acts);
 const fit=b=>{const s=b.firstChild;let f=parseFloat(getComputedStyle(b).fontSize);while((s.scrollWidth>b.clientWidth-6||s.scrollHeight>b.clientHeight-8)&&f>11)b.style.fontSize=(f-=.5)+'px'};
 const row=(t,n)=>{const r=el('div','gr'+(n?' new':''));r.style.background=T[t];r.append(el('b','',D.groups[t].t),el('span','',D.groups[t].w.join('، ')));return r};
 const sync=()=>{for(const w of ord)tile[w].setAttribute('aria-pressed',pick.includes(w));ds.disabled=!pick.length||lock;go.disabled=pick.length<4||lock;sf.disabled=lock;go.classList.toggle('solid',pick.length===4)};
 const mk=w=>{const b=btn('',()=>{if(lock)return;if(pick.includes(w))pick=pick.filter(x=>x!==w);else if(pick.length<4)pick.push(w);sync()},'tl');b.append(el('span','',w));tile[w]=b;return b};
 const flip=async f=>{const a=new Map(ord.map(w=>[w,tile[w].getBoundingClientRect()]));f();bd.append(...ord.map(w=>tile[w]));for(const w of ord){const p=a.get(w),q=tile[w].getBoundingClientRect(),x=p.x-q.x,y=p.y-q.y;if(x||y){tile[w].style.zIndex=pick.includes(w)?3:2;tile[w].animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:500,easing:'cubic-bezier(.45,.05,.35,1)'})}}await zz(520);for(const w of ord)tile[w].style.zIndex=''};
 const solve=async t=>{await flip(()=>{const out=ord.slice(0,4).filter(w=>of(w)!==t);ord.forEach((w,i)=>{if(i>3&&of(w)===t){const o=out.shift();ord[ord.indexOf(o)]=w;ord[i]=o}})});const k=ord.splice(0,4);const r=row(t,1);tile[k[0]].before(r);k.forEach(w=>tile[w].remove());solved.push(t);pick=[];sync()};
 const over=()=>{mis.hidden=true;acts.replaceChildren(btn('عرض النتيجة',results))};
 const sf=btn('اخلط',()=>flip(()=>{ord=mix(ord,Math.random)})),ds=btn('ألغِ التحديد',()=>{pick=[];sync()}),go=btn('تحقّق',async()=>{const k=ord.filter(w=>pick.includes(w)),key=x=>x.slice().sort().join();if(S.g.some(g=>key(g)===key(k)))return toast('جرّبتها من قبل');
  lock=true;sync();S.g.push(k);put();k.forEach((w,i)=>setTimeout(()=>{tile[w].classList.add('bo');setTimeout(()=>tile[w].classList.remove('bo'),300)},i*100));await zz(1040);
  const c=k.map(of),m=Math.max(...[0,1,2,3].map(i=>c.filter(x=>x===i).length));
  if(m===4){await solve(c[0]);if(ord.length){lock=false;sync();return}toast(['مثالي!','رائع!','متين!','نجوت!'][bad]);over();return finish(true,1900)}
  k.forEach(w=>{tile[w].classList.add('sh');setTimeout(()=>tile[w].classList.remove('sh'),200)});bad++;const d=$$('i:not(.pop)',mis);d[d.length-1]?.classList.add('pop');mis.setAttribute('aria-label','الأخطاء الباقية: '+(4-bad));
  if(bad<4){if(m===3)toast('قريب! كلمة واحدة في غير مكانها');lock=false;sync();return}
  toast('في المرة القادمة');await zz(1300);pick=[];sync();for(let i=0;i<4;i++)if(!solved.includes(i)){pick=D.groups[i].w.slice();await solve(i);await zz(350)}over();finish(false,1200)});
 bd.append(...solved.map(t=>row(t)),...ord.map(mk));acts.append(sf,ds,go);mis.append('الأخطاء الباقية:');for(let i=0;i<4-bad;i++)mis.append(el('i'));sync();if(S.done)over();
 const fa=()=>ord.forEach(w=>fit(tile[w]));fa();document.fonts?.ready.then(fa);
 $('#b-bulb').onclick=()=>{if(S.done)return;const i=[0,1,2,3].find(i=>!solved.includes(i));S.h=1;put();sheet([el('h2','','تلميح'),el('p','s','في اللوحة مجموعة رابطها:'),Object.assign(row(i),{style:`background:${T[i]};height:64px`}).firstChild.parentNode].map((n,j)=>{if(j===2)n.lastChild.remove();return n}))}};

// ───── خيوط
const khuyut=()=>{const W=D.w,c=el('div','clue'),cur=el('div','cur'),web=el('div','web'),kf=el('div','kf'),cnt=el('p');c.append(el('small','','موضوع العدد'),el('b','',D.clue));
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 600 800');web.append(svg);const P=i=>`${i%6*100+50} ${Math.floor(i/6)*100+50}`,line=(a,col)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d','M'+a.map(P).join('L'));p.setAttribute('stroke',col);svg.append(p);return p};
 const B=[...D.g].map((ch,i)=>{const b=el('button','',ch);b.setAttribute('aria-label',`${ch}، صف ${Math.floor(i/6)+1} عمود ${6-i%6}`);web.append(b);return b});
 let path=[],live,tr=S.tr||0,hint=S.hint??-1,lock=false;const found=()=>S.g.filter(x=>x!=='h'),used=new Set();
 const hb=btn('تلميح',()=>{if(tr<3||S.done||lock)return;const i=W.findIndex((_,i)=>i&&!found().includes(i));hint=i<0?0:i;tr=0;S.g.push('h');W[hint][1].forEach(x=>B[x].classList.add('hint'));sv()},'pill hb');
 const sv=()=>{S.tr=tr;S.hint=hint;put();hb.style.setProperty('--f',Math.min(1,tr/3));hb.disabled=tr<3||!!S.done;cnt.replaceChildren();const b=el('b','',found().length);cnt.append(b,' من ',el('b','',W.length),' كلمات')};
 const paint=()=>{live?.remove();live=null;B.forEach((b,i)=>{b.classList.toggle('in',path.includes(i));b.classList.toggle('last',path[path.length-1]===i)});if(path.length>1)live=line(path,'#DCD9C9');cur.className='cur';cur.textContent=path.map(i=>D.g[i]).join('')};
 const mark=(i,anim)=>{const [w,p]=W[i],k=i?'th':'sp';p.forEach((x,j)=>{used.add(x);B[x].classList.remove('in','last','hint');B[x].classList.add(k);if(anim)setTimeout(()=>{B[x].classList.add('pulse');setTimeout(()=>B[x].classList.remove('pulse'),1000)},j*45)});line(p,i?'#A8DDF0':'#FFCF33')};
 const clear=(m,x)=>{cur.classList.add('no');if(m)cur.textContent=m;path=[];live?.remove();live=null;B.forEach(b=>b.classList.remove('in','last'));setTimeout(()=>{if(!path.length&&cur.classList.contains('no')){cur.className='cur';cur.textContent=''}},1100)};
 const submit=()=>{const w=path.map(i=>D.g[i]).join(''),i=W.findIndex(([x,p],i)=>(x===w||[...x].reverse().join('')===w)&&p.every(q=>path.includes(q))&&!found().includes(i));
  if(i>=0){path=[];live?.remove();live=null;B.forEach(b=>b.classList.remove('in','last'));if(i===hint)hint=-1;S.g.push(i);mark(i,1);cur.className='cur '+(i?'th':'sp');cur.textContent=i?w===W[i][0]?w:W[i][0]:D.span;if(!i)toast('الكلمة الجامعة!');if(found().length===W.length){S.done=1;sv();hb.disabled=true;kf.after(viewBtn());W.flatMap(x=>x[1]).forEach((x,j)=>setTimeout(()=>{B[x].classList.remove('pulse');void B[x].offsetWidth;B[x].classList.add('pulse')},1100+j*22));finish(true,3400)}else sv();return}
  if(w.length<4)return clear('قصيرة جداً');if(!(S.bad??=[]).includes(w)){S.bad.push(w);if(tr<3)tr++;if(tr===3)toast('صار لديك تلميح')}sv();clear()};
 const adj=(a,b)=>a!==b&&Math.abs(a%6-b%6)<2&&Math.abs(Math.floor(a/6)-Math.floor(b/6))<2;
 const step=i=>{const n=path.indexOf(i);if(used.has(i))return;if(n>=0)path=path.slice(0,n+1);else if(!path.length||adj(path[path.length-1],i))path.push(i);else return;B[i].classList.remove('tap');void B[i].offsetWidth;B[i].classList.add('tap');paint()};
 const at=e=>{const r=web.getBoundingClientRect(),s=r.width/6,x=(e.clientX-r.x)/s,y=(e.clientY-r.y)/s,cx=Math.floor(x),cy=Math.floor(y);if(cx<0||cy<0||cx>5||cy>7||Math.hypot(x-cx-.5,y-cy-.5)>.43)return -1;return cy*6+cx};
 let down=-1,moved=false;web.addEventListener('pointerdown',e=>{if(S.done)return;const i=at(e);if(i<0)return;e.preventDefault();web.setPointerCapture?.(e.pointerId);down=i;moved=false;if(path.length&&path[path.length-1]===i){down=-2;return}if(path.length&&!path.includes(i)&&!adj(path[path.length-1],i))path=[];step(i)});
 web.addEventListener('pointermove',e=>{if(down<0||!(e.buttons||e.pointerType==='touch'))return;const i=at(e);if(i>=0&&i!==path[path.length-1]){if(path.length>1&&i===path[path.length-2])path.pop(),paint();else step(i);moved=true}});
 const up=()=>{if(down===-2)submit();else if(down>=0&&moved)submit();down=-1};web.addEventListener('pointerup',up);web.addEventListener('pointercancel',()=>{down=-1});
 B.forEach((b,i)=>b.onkeydown=e=>{if(S.done)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();if(path.length&&path[path.length-1]===i)submit();else step(i)}const m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[e.key];if(m){e.preventDefault();B[i+m]?.focus()}});
 kf.append(hb,cnt);app.append(c,cur,web,kf);found().forEach(i=>mark(i));if(hint>=0&&!S.done)W[hint][1].forEach(x=>B[x].classList.add('hint'));sv();if(S.done)kf.after(viewBtn());$('#b-bulb').onclick=()=>tr>=3?hb.click():toast(S.done?'اكتملت الشبكة':`يظهر التلميح بعد ${3-tr===1?'محاولة واحدة':3-tr===2?'محاولتين':'ثلاث محاولات'}`)};

// ───── كلمة
const norm=c=>({'أ':'ا','إ':'ا','آ':'ا','ى':'ي','ئ':'ي','ؤ':'و'}[c]||c);
const score=g=>{const a=[...D.word].map(norm),r=Array(5).fill(0),q=[...g];q.forEach((c,i)=>{if(c===a[i]){r[i]=2;a[i]=0}});q.forEach((c,i)=>{const j=a.indexOf(c);if(!r[i]&&j>=0){r[i]=1;a[j]=0}});return r};
const kalima=()=>{const wd=el('div','wd'),kb=el('div','kb'),rows=[];for(let r=0;r<5;r++){const w=el('div','wr');for(let i=0;i<5;i++)w.append(el('div','wt'));wd.append(w);rows.push(w)}let cur='',lock=!!S.done;const K={};
 const keys=()=>{const m={};for(const g of S.g)score(g).forEach((s,i)=>m[g[i]]=Math.max(m[g[i]]??0,s));for(const c in m)K[c].dataset.s=m[c]};
 const type=c=>{if(lock||cur.length>4)return;const t=rows[S.g.length].children[cur.length];cur+=c;t.textContent=c;t.classList.add('f')},del=()=>{if(lock||!cur)return;cur=cur.slice(0,-1);const t=rows[S.g.length].children[cur.length];t.textContent='';t.classList.remove('f')};
 const enter=async()=>{if(lock)return;const r=rows[S.g.length],bad=x=>{toast(x);r.classList.add('sh');setTimeout(()=>r.classList.remove('sh'),600)};if(cur.length<5)return bad('الحروف غير كافية');if(S.g.includes(cur))return bad('جرّبتها من قبل');lock=true;const g=cur,s=score(g);S.g.push(g);cur='';put();
  [...r.children].forEach((t,i)=>setTimeout(()=>{t.classList.add('fi');setTimeout(()=>{t.classList.remove('fi','f');t.dataset.s=s[i];t.classList.add('fo')},250)},i*300));await zz(5*300+300);keys();
  if(s.every(x=>x===2)){[...D.word].forEach((c,i)=>r.children[i].textContent=c);toast(['عبقري!','مذهل!','رائع!','أحسنت!','نجوت!'][S.g.length-1]);[...r.children].forEach((t,i)=>setTimeout(()=>{t.classList.remove('fo');t.classList.add('dn')},i*100));kb.after(viewBtn());return finish(true,2400)}
  if(S.g.length===5){toast(D.word,3000);kb.after(viewBtn());return finish(false,2400)}lock=false};
 [['ض','ص','ث','ق','ف','غ','ع','ه','خ','ح','ج'],['ش','س','ي','ب','ل','ا','ت','ن','م','ك','ط'],['+','ذ','ء','ر','ة','و','ز','ظ','د','-']].forEach(l=>{const d=el('div');l.forEach(c=>{const b=c==='+'?btn('أدخل',enter,'w'):c==='-'?btn('حذف',del,'w'):btn(c,()=>type(c),'');if(c!=='+'&&c!=='-')K[c]=b;d.append(b)});kb.append(d)});
 S.g.forEach((g,r)=>score(g).forEach((s,i)=>{const t=rows[r].children[i];t.textContent=s===2?[...D.word][i]:g[i];t.dataset.s=s}));app.append(wd,kb);keys();if(S.done)kb.after(viewBtn());
 document.addEventListener('keydown',e=>{if($('dialog[open]')||!$('#splash').hidden||e.ctrlKey||e.metaKey)return;if(e.key==='Enter'){if(document.activeElement?.closest('.kb'))return;enter()}else if(e.key==='Backspace')del();else if(K[norm(e.key)])type(norm(e.key))})};

$('#b-help').onclick=help;$('#b-stats').onclick=stats;
const pb=$('#play');pb.textContent=S.done?'نتيجتك':S.g.length?'أكمل':'العب';
pb.onclick=async()=>{app.hidden=false;({rawabit,khuyut,kalima})[D.game]();const s=$('#splash');s.classList.add('out');setTimeout(()=>s.hidden=true,300);if(S.done){await zz(500);results()}else if(!mem['?'+D.game]){mem['?'+D.game]=1;put();await zz(350);help()}};
}}
