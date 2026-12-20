const $=x=>document.querySelector(x),groups=['الأساليب الجشعة','التحسين التكراري','التراجع والتفرّع','حدود الخوارزميات'],group=x=>groups[x.ch<19?0:x.ch<25?1:x.ch<27?2:3],done=JSON.parse(localStorage.progress324||'[]')
let id=1,L=lessons[id],i=0,tab=0,timer,speed=1,start=initialSource,E=initialEdges,n=initialSize
$('#out').innerHTML=['03 Brute Force','07 B-tree','08 Matrix Chain Multiplication','10 Knapsack','11 OBST','12 Floyd','14 Prim','18/19 Simplex + Examples'].map(x=>x+'<br><b>Not included</b>').join('<hr>')
function sidebar(q=''){$('#count').textContent=done.length+' / '+lessons.length
$('nav').innerHTML=groups.map(g=>{let a=lessons.map((x,k)=>group(x)==g&&(x.name+x.ar+x.ch+g).toLowerCase().includes(q.toLowerCase())?'<button dir=ltr class="'+(k==id?'sel':'')+'" onclick="openL('+k+')"><b>'+x.ch+'</b>'+x.name+(done.includes(k)?' ✓':'')+'</button>':'').join('');return a?'<label>'+g+'</label>'+a:''}).join('')||'لا توجد نتائج'}
function openL(k){stop();L=lessons[id=k];sessionStorage.lesson=k;i=tab=0;$('#search').value='';document.body.classList.remove('show');sidebar();render();scrollTo(0,0)}
function complete(){done.includes(id)?done.splice(done.indexOf(id),1):done.push(id);localStorage.progress324=JSON.stringify(done);sidebar();render()}
function render(){
$('#top').innerHTML='<div class=row><div class=muted>الفصل '+L.ch+' &nbsp; / &nbsp; '+group(L)+'</div><button class=tag onclick="complete()">'+(done.includes(id)?'✓ تمت المراجعة':'○ &nbsp; علّم كمكتمل')+'</button></div><h1 dir=ltr>'+L.name+'</h1><span class=muted>'+L.ar+'</span>'
$('#tabs').innerHTML=['التتبّع التفاعلي','الشرح','اختبر نفسك'].map((x,j)=>'<button class="'+(tab==j?'sel':'')+'" onclick="stop();tab='+j+';render()">'+x+'</button>').join('')
let f=L.frames,[v,t,w,g]=f[i],last=f.length-1,ans=L.quiz
$('section').innerHTML=tab==1?'<article class=card><h3>كيف تحل السؤال؟</h3><p>'+L.idea+'</p><h3>الحل خطوة بخطوة</h3>'+f.map(([v,t,w],j)=>'<details><summary>'+(j+1)+' · '+t+'</summary><div dir=ltr class=note>'+v+'</div>'+w+'</details>').join('')+'<h3 class=below>تحليل الزمن</h3>'+L.time+'<div class=note>انتبه في الاختبار — '+L.trap+'</div></article>':tab==2?'<article class=card><h3>'+ans[0]+'</h3>'+[1,2,3].sort(()=>Math.random()-.5).map(j=>'<button class=answer onclick="check('+j+',this)">'+ans[j]+'</button>').join('')+'<div id=feedback></div><details><summary>تدريب على التتبّع</summary>غطّ الإجابة واكتب الحالة التالية بعد هذه الخطوة.<div dir=ltr class=note>'+f[Math.min(i,last-1)][0]+'</div><details><summary>اكشف الحل</summary><div dir=ltr>'+f[Math.min(i+1,last)][0]+'</div>'+f[Math.min(i+1,last)][2]+'</details></details></article>':
`<div class=layout><article class="card visual"><div class=gridhead><strong>${g?.E?'الرسم البياني':g?'لوحة الملكات':'حالة الحل'}</strong>${g?.E?'<button class=tag onclick="randomize()">تغيير الأوزان</button>':g?'<button class=tag onclick="n=n==6?4:n+1;L.frames=queens(n);if(en)translate();jump(0)">N = '+n+' · تغيير</button>':'<small>مثال محلول</small>'}</div>
<div class=stage dir=ltr>${g?.E?svg(g):g?board(g):'<div class=formula>'+v.replaceAll(' / ','<br>')+'</div>'}</div>
<div class=line><small>${i+1}/${last+1}</small><input aria-label="الخطوة" type=range min=0 max=${last} value=${i} onchange="jump(+this.value)"></div>
<div class=controls><button title="إعادة" onclick="jump(0)">↻</button><button ${!i?'disabled':''} onclick="jump(i-1)">السابق</button><button class=green aria-label="تشغيل أو إيقاف" onclick="play()">${timer?'Ⅱ':'▶'}</button><button ${i==last?'disabled':''} onclick="jump(i+1)">التالي</button><button onclick="speed=speed==2?.5:speed*2;stop();render()">${speed}×</button></div></article>
<article class="card info"><div class=step>الخطوة ${i+1} من ${last+1}</div><h3>${t}</h3><p>${w}</p><div class=note><strong>${g?.E&&!g.d?'الوزن الإجمالي':'تذكّر'}</strong><br>${g?.E&&!g.d?v+' · '+g.chosen.length+' حواف':L.trap}</div><button class=ai onclick="chat()">✦ &nbsp; اشرح لي هذه الخطوة</button></article></div>
<article class="card below"><div class=row><h3>سجلّ التتبّع</h3>${g?.d?'<small>اضغط على عقدة لتغيير المصدر</small>':g?.E?'<button class=tag onclick="E=edges;refresh()">الأوزان الأصلية</button>':'<small>اختر صفًا لمراجعة الخطوة</small>'}</div>${g?.d?'<table dir=ltr><tr><th>Node</th>'+[...letters].map(a=>'<th>'+a+'</th>').join('')+'</tr><tr><td>d</td>'+g.dist.map(a=>'<td>'+(a==Infinity?'∞':a)+'</td>').join('')+'</tr><tr><td>Prev</td>'+[...letters].map(a=>'<td>'+(g.par[a]||'–')+'</td>').join('')+'</tr></table>':''}
<table><tr><th>#</th><th>القرار</th><th>${g?.E&&!g.d?'الحواف المختارة':'الحالة'}</th></tr>${f.slice(0,i+1).map(([v,t,w,h],j)=>'<tr class="'+(j==i?'current':'')+'" onclick="jump('+j+')"><td>'+(j+1)+'</td><td>'+t+'</td><td dir=ltr>'+(h?.E&&!h.d?h.chosen.map(e=>e.slice(0,2)).join(', ')||'∅':v)+'</td></tr>').reverse().join('')}</table></article>`}
function check(j,b){b.style.background=j==1?'#d7f6eb':'#ffe1dc';$('#feedback').innerHTML='<div class=note>'+(j==1?'صحيح! ':'راجع اختيارك. ')+L.quiz[4]+'</div>'}
function stop(){clearInterval(timer);timer=null}
function jump(j){stop();i=j;render()}
function play(){if(timer)return jump(i);if(i==L.frames.length-1)i=0;timer=setInterval(()=>{if(++i==L.frames.length-1)stop();render()},3200/speed);render()}
function refresh(){lessons[1].frames=graph(false,start,E);lessons[2].frames=graph(true,start,E);if(en)translate();jump(0)}
function randomize(){E=edges.map(e=>e.slice(0,2)+(1+Math.floor(Math.random()*12)));refresh()}
function board(g){return '<div class=board style="grid-template-columns:repeat('+n+',1fr)">'+Array.from({length:n*n},(_,k)=>'<span style="background:'+((Math.floor(k/n)+k%n)%2?'#91cab9':'white')+'">'+(g.board[Math.floor(k/n)]==k%n+1?'♛':'')+'</span>').join('')+'</div>'}
function svg(g){let coords={A:[55,145],B:[202,48],C:[202,242],D:[394,48],E:[394,242],F:[541,145]},lines='',labels=''
for(let e of g.E){let [a,b]=e,[x,y]=coords[a],[u,v]=coords[b],hot=e==g.active,sel=g.chosen.includes(e),color=hot?'#ed9716':sel?'#09856b':'#a1b0c2',X=(x+u)/2,Y=(y+v)/2
lines+=`<path d="M${x} ${y} L${u} ${v}" stroke="${color}" stroke-width="${hot||sel?5:2.5}"/>`
labels+=`<rect x="${X-16}" y="${Y-14}" width="32" height="28" rx="8" fill="${hot?'#ffe7b4':sel?'#ccf5e8':'#eef2f7'}"/><text x="${X}" y="${Y+1}" fill="#344455">${e.slice(2)}</text>`}
return '<svg viewBox="0 0 596 290">'+lines+labels+[...letters].map(a=>{let [x,y]=coords[a],on=g.visited.includes(a),hot=g.active?.includes(a);return `<g ${g.d?'style="cursor:pointer" onclick="start=\''+a+'\';refresh()"':''}><circle cx="${x}" cy="${y}" r="32" fill="${on?'#087b65':hot?'#fff3d7':'#eff6ff'}" stroke="${hot?'#ed9716':on?'#076451':'#58749a'}" stroke-width="3"/><text x="${x}" y="${y+1}" fill="${on?'white':'#233d60'}" style="font-size:23px">${a}</text></g>`}).join('')+'</svg><div class=legend dir=rtl><span style="color:#b56b00">●</span> قيد الفحص　<span style="color:teal">●</span> '+(g.d?'مسار حالي':'مختارة')+'　● غير مختارة</div>'}
openL(+(sessionStorage.lesson??1));if(sessionStorage.resume){i=Math.min(+sessionStorage.resume,L.frames.length-1);tab=+sessionStorage.mode;render();sessionStorage.removeItem("resume")}
let model,busy=false
function say(s){let p=document.createElement('p');p.className='note';p.textContent=s;$('#log').append(p);$('#log').scrollTop=1e6}
function chat(){stop();render();$('dialog').showModal();$('#log').textContent='';say(L.name+' · الخطوة '+(i+1)+'\n'+L.frames[i][1]);$('#chips').innerHTML=['ليش هذه الخطوة؟','كيف أحل؟','التعقيد الزمني','أخطاء الاختبار'].map(x=>'<button onclick="ask(this.textContent)">'+x+'</button>').join('')+(!model?'<button onclick="enableAI(this)">تفعيل نموذج AI محلي</button>':'');$('#status').textContent=model?'نموذج محلي · راجع الإجابات مع الشرح':'البحث في الشرح مفعّل. نموذج AI اختياري ويتطلب متصفحًا متوافقًا وتنزيلًا قد يتجاوز 500 MB من Hugging Face عبر jsDelivr.'}
async function enableAI(b){if(busy)return;busy=true;b.disabled=true;let status=$('#status');status.textContent='جارٍ تحميل النموذج على جهازك…'
try{let {pipeline}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/+esm');let pipe=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{dtype:'q4',device:'wasm',progress_callback:e=>{if(e.progress)status.textContent='تنزيل '+e.file+' '+Math.round(e.progress)+'%'}})
model=async p=>(await pipe([{role:'user',content:p}],{max_new_tokens:220,do_sample:false}))[0].generated_text.at(-1).content
status.textContent='نموذج Qwen محلي · راجع الإجابات مع الشرح';b.remove()
}catch(e){status.textContent='تعذر تحميل النموذج. البحث في الشرح متاح.';b.disabled=false}finally{busy=false}}
function retrieve(q){let [v,t,w]=L.frames[i],ctx=t+' — '+w+'\n'+v
if(/خطو|ليش|لماذا|step|why/.test(q))return ctx+'\n'+L.idea
if(/تعقيد|زمن|وقت|complex|time/.test(q))return L.time
if(/mistake|خطأ|خطا|أخطاء|اختبار|mistake/.test(q))return L.trap
if(/how do|solve|أحل|احل|شرح|فكره|فكرة/.test(q))return L.idea+'\n'+ctx
let tok=s=>s.toLowerCase().replace(/[إأآ]/g,'ا').split(/[^a-z0-9ء-ي]+/).map(x=>x.replace(/^ال/,'')).filter(x=>x.length>1&&!['كيف','ما','هو','هي','من','في','عن','متى','the','what'].includes(x))
let docs=lessons.flatMap(l=>[l.idea,l.time,l.trap,...l.frames.map(x=>x.slice(0,3).join(' '))].map(s=>({l,s,k:new Set(tok(l.name+' '+l.ar+' '+s))})))
for(let d of docs)d.score=d.l==L?.6:0
for(let a of tok(q)){let matches=docs.filter(d=>d.k.has(a));for(let d of matches)d.score+=Math.log(1+docs.length/matches.length)}
let d=docs.sort((a,b)=>b.score-a.score)[0];return d.score>.6?d.l.name+'\n'+d.s:'ما لقيت تطابقًا واضحًا. جرّب اسم المصطلح أو اختر سؤالًا مقترحًا.'}
async function ask(q){if(!q.trim()||busy)return;say(q);$('#q').value='';let r=retrieve(q)
if(!model)return say('من الشرح · '+r)
busy=true;try{say(await model('أنت مدرس خوارزميات. أجب بالعربية باختصار بناء على هذه المعلومات: '+L.name+' '+L.idea+' '+L.frames[i].slice(0,3).join(' ')+' '+r+'\nالسؤال: '+q))}catch{say('تعذر التوليد. من الشرح: '+r)}finally{busy=false}}
$('form').onsubmit=e=>{e.preventDefault();ask($('#q').value)}
