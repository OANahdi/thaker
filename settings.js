const en=localStorage.lang324==='en',root=document.documentElement,initialSource=sessionStorage.start324||'A',initialSize=+sessionStorage.size324||4,initialEdges=JSON.parse(sessionStorage.edges324||'null')||edges
lessons[1].frames=graph(false,initialSource,initialEdges);lessons[2].frames=graph(true,initialSource,initialEdges);lessons[10].frames=queens(initialSize)
function switchLang(){Object.assign(sessionStorage,{resume:i,mode:tab,start324:start,size324:n,edges324:JSON.stringify(E)});localStorage.lang324=en?'ar':'en';location.reload()}
function toggleTheme(change=true){let dark=localStorage.theme324?localStorage.theme324==='dark':matchMedia('(prefers-color-scheme:dark)').matches;if(change)dark=!dark;root.classList.toggle('dark',dark);let b=document.querySelector('#theme');b.textContent=dark?'☀':'☾';b.title=en?(dark?'Light mode':'Dark mode'):(dark?'الوضع النهاري':'الوضع الليلي');if(change)localStorage.theme324=dark?'dark':'light'}
toggleTheme(false)
if(en){
root.dir='ltr';root.lang='en';document.title='Thaker | ذاكر — CPCS 324'
document.querySelector('.brand').childNodes[1].textContent='Thaker'
for(let [k,v] of Object.entries({'#language':'العربية','#menu':'☰ Chapters','header .ai':'✦ Ask tutor','aside strong':'Chapters','aside summary':'Excluded topics','dialog strong':'✦ Study assistant','form button':'Send'}))document.querySelector(k).textContent=v
document.querySelector('#search').placeholder='Search algorithms…';document.querySelector('#q').placeholder='Ask about this step…'
document.write('<script src="english.js"><\/script>')}
document.write('<script src="app'+(en?'-en':'')+'.js"><\/script>')
