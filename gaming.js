;(async()=>{
const params=new URLSearchParams(location.search)
const game=games.find(g=>g.slug===params.get('game'))
if(game)return location.replace('play/'+game.slug+'/')
const view=params.get('view')
const page=document.querySelector('#page')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const link=g=>'play/'+g.slug+'/'
const share=g=>'https://mentalinsanity.com/'+link(g)
async function api(action,data={}){
 const res=await fetch('/api/mig',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({...data,action,game:game?.id})})
 if(!res.ok)throw Error()
 return res.json()
}
let state
// Static Pages release. Member services are unavailable.
let registering=state?.preview&&params.get('join')==='1'
const alphaLabel=status=>({pending:'Request pending approval',approved:'Approved',denied:'Request declined',revoked:'Access revoked',unavailable:'Applications closed'})[status]||'No request'
function member(){
 const mode=registering?'Create account':'Sign in'
 if(!state)return '<a class="action" href="account.html">My account</a>'
 return `<section id="account">${state.preview?'<small>Local preview · fictional data only</small><p>Use a made-up password. Email verification is simulated. Joining Mental Insanity does not grant alpha access.</p>':''}
 ${state.name?`Signed in as <strong>${esc(state.name)}</strong> ${state.memberNumber?" · Mental Insanity member #"+esc(state.memberNumber):""} <button data-action="logout">Sign out</button>`:
 `<h2>${mode}</h2><form>
 <label>Username (3–32 lowercase letters, digits, _ or -)<input name="username" autocomplete="username" pattern="[a-z0-9_\\-]{3,32}" required></label>
 <label>Password (12–128 characters)<input name="password" type="password" autocomplete="${registering?'new':'current'}-password" minlength="12" maxlength="128" required></label>
 ${registering?'<label>Confirm password<input name="confirm" type="password" autocomplete="new-password" required></label>':''}
 <button value="${registering?'register':'login'}">${mode}</button>
 <button type="button" class="switch" data-mode>${registering?'Already registered? Sign in':'Create account'}</button>
 <output role="status"></output></form>`}</section>`
}
function releases(g){
 if(!state)return ''
 const rows=(state?.releases||[]).filter(r=>r.game===g.id)
 return `<section><h2>Downloads &amp; version history</h2>${rows.map(r=>{
 const url=URL.parse(r.url)
 return `<h3>${esc(r.version)} · ${esc(r.platform)}</h3><small>${esc(r.date)}</small>
 <p>${esc(r.changelog)}</p><strong>Installation</strong><p>${esc(r.install)}</p>
 ${url?.protocol==='https:'?`<a class="action" target="_blank" rel="noopener noreferrer" href="${esc(url.href)}">Download ${esc(r.version)}</a>`:''}`
 }).join('')||(state?'<p>No builds available yet. Each release will include installation steps and a list of changes.</p>':'<p>Release service offline. Availability is unknown.</p>')}</section>`
}
function shot(g,i){
 const [id,alt]=i==='cover' ? (g.cover||g.shots[0]) : g.shots[i]
 return '<img src="images/'+g.slug+'-'+id+'.jpg" alt="'+esc(alt)+'">'
}
function gallery(g){
 return '<div class="shots">'+g.shots.map((_,i)=>'<button data-shot="'+i+'" aria-haspopup="dialog">'+shot(g,i)+'</button>').join('')+'</div>'
}
const viewer=document.querySelector('#viewer')
let current=0
function showShot(i){
 const count=game.shots.length
 current=(i+count)%count
 viewer.querySelector('img').outerHTML=shot(game,current)
 viewer.querySelector('span').textContent=(current+1)+' / '+count
 if(!viewer.open)viewer.showModal()
}
viewer.querySelector('[aria-label^="Previous"]').onclick=()=>showShot(current-1)
viewer.querySelector('[aria-label^="Next"]').onclick=()=>showShot(current+1)
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft')showShot(current-1)
 if(e.key==='ArrowRight')showShot(current+1)
}
function product(g){
 const row=state?.stats.find(r=>r.id===g.id)
 document.title=g.title+' • Mental Insanity Gaming'
 return `<a href="gaming.html">← All games</a><div class="game-title"><small>In development</small><h2>${g.title}</h2>
 ${g.id==='nine'?'<h3>Trial Grounds</h3><p>'+esc(g.summary)+'</p><strong>Test platforms · Android &amp; Windows x64</strong>':'<p>'+esc(g.summary)+'</p>'}</div>
 ${gallery(g)}
 ${releases(g)}
 <div class="grid"><article><small>Playtesting</small><h2>Closed alpha</h2>
 ${g.id!=='nine'?'Applications closed':row?(row.alpha==='none'?'<p>Access requires approval.</p><button data-action="request_alpha">Request closed alpha access</button>':alphaLabel(row.alpha)):state?'<a class="action" href="#account">Sign in or create account</a>':'<a class="action" href="account.html?to=Games">Manage your Nine Below request</a>'}</article>
 <article class="row"><img width="124" src="images/${g.slug}.png" alt="QR code for ${g.title}">
 <div><h3>Share this game</h3><button id="copy">Copy link</button> <a download href="images/${g.slug}.png">Save QR</a></div>
 <p>${share(g)}</p></article></div>
 ${member()}
 ${state?`<section><h2>Private feedback</h2>
 ${row?`<p>${g.focus} Leave out personal information.</p><form>
 <label>Category<select name="kind"><option>Bug</option><option>Suggestion</option></select></label>
 <label>Details<textarea name="body" rows="5" required maxlength="3000"></textarea></label>
 <button value="report">Submit privately</button><output role="status"></output></form>`:state?'Sign in to send a bug or suggestion.':''}</section>`:''}`
}
function profile(){
 return `<h2>Tester profile</h2>${member()}${state?.name?`<h2>Across all games</h2>
 <p>${state.stats.filter(r=>r.alpha==="approved").length} alpha approvals · ${state.stats.reduce((n,r)=>n+r.reports,0)} submissions</p>
 <div class="grid">${games.map(g=>{
 const r=state.stats.find(s=>s.id===g.id)
 return `<article><a href="${link(g)}">${g.title}</a><p>${alphaLabel(r.alpha)} · ${r.reports} submissions</p>
 ${r.earned.map(a=>`<span class="badge earned">★ ${esc(a)}</span>`).join('')}</article>`
 }).join('')}</div>`:''}
 <h2>Permanent tester achievements</h2><p>Verified early participation can receive manual credit. Score resets leave recognition intact.</p>
 ${awards.map(a=>`<span class="badge">${a}</span>`).join('')}`
}
function bindPreviewHeader(){
 if(!state?.preview)return
 const login=document.querySelector('#login'),join=document.querySelector('#join')
 join.hidden=!!state.name
 login.querySelector('span').textContent=state.name?'My account':'Log in'
 function open(create){
   const account=page.querySelector('#account')
   if(!account){
     location.href='?view=profile'+(create?'&join=1':'')+'#account'
     return
   }
   registering=create
   account.outerHTML=member()
   page.querySelector('#account')?.scrollIntoView({block:'center'})
   page.querySelector('#account input,#account button')?.focus()
 }
 login.onclick=()=>open(false)
 join.onclick=()=>open(true)
}
function render(){
 bindPreviewHeader()
 const current=game?'games':view||'games'
 for(const el of document.querySelectorAll('.subnav a')){
   if((new URL(el.href).searchParams.get('view')||'games')===current)el.setAttribute('aria-current','page')
 }
 const cards='<div id="games" class="grid">'+games.map((g,i)=>
   '<article><a class="cover" href="'+link(g)+'">'+shot(g,'cover')+'</a><small>Game 0'+(i+1)+'</small><h3>'+esc(g.title)+'</h3><a class="action" href="'+link(g)+'">View game →</a></article>'
 ).join('')+'</div>'
 if(game)page.innerHTML='<a class="action" href="'+link(game)+'">Open '+esc(game.title)+' →</a>'+product(game)
 else if(view==='profile')page.innerHTML=profile()
 else if(view==='alpha')page.innerHTML='<h2>Alpha testing</h2><p>'+(state?'Choose a game to check application status.':'<a class="action" href="account.html?to=Games">Manage your Nine Below request</a> Explore the games below.')+'</p>'+cards
 else if(view==='forums')page.innerHTML='<small>Read-only preview</small><h2>Forums</h2>'+
   ['Studio news',...games.map(g=>esc(g.title)),'Forum games','Browser arcade'].map(t=>'<details><summary>'+t+'</summary>No topics yet. Posting is closed.</details>').join('')
 else page.innerHTML=cards+member()+'<h2>Were you here from the beginning?</h2><a class="action" href="?view=profile">Explore tester recognition →</a>'
 page.querySelector('#copy')?.addEventListener('click',async e=>{
 const btn=e.target
 try{await navigator.clipboard.writeText(share(game));btn.textContent='Copied'}catch{btn.textContent='Select the link below'}
 })
}
page.onsubmit=async e=>{
 e.preventDefault()
 const form=e.target,btn=e.submitter
 const data=new FormData(form)
 if(data.has('confirm') && data.get('confirm')!==data.get('password')){
 form.querySelector('output').textContent='Passwords do not match.'
 form.elements.confirm.focus()
 return
 }
 data.delete('confirm')
 btn.disabled=true
 const toggle=form.querySelector('[data-mode]')
 if(toggle)toggle.disabled=true
 try{
 state=await api(btn.value,Object.fromEntries(data))
 if(btn.value==='report'){form.reset();form.querySelector('output').textContent='Saved privately.'}
 else {
 registering=false
 render()
 const next=page.querySelector('[data-action="request_alpha"],[data-action="logout"]')
 next?.focus()
 }
 }catch{form.querySelector('output').textContent='Could not complete request. Check your details and try again.'}
 finally{btn.disabled=false;if(toggle)toggle.disabled=false}
}
page.onclick=async e=>{
 const thumb=e.target.closest("[data-shot]")
 if(thumb)return showShot(Number(thumb.dataset.shot))
 if(e.target.matches('[data-mode]')){
 const username=e.target.form.elements.username.value
 registering=!registering
 page.querySelector('#account').outerHTML=member()
 const field=page.querySelector('[name=username]')
 field.value=username
 field.focus()
 return
 }
 const action=e.target.dataset.action
 if(!action)return
 try{state=await api(action);render()}catch{e.target.textContent='Request failed. Retry'}
}
render()

})()
