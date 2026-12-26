import {games,awards} from './catalog.mjs'
const params=new URLSearchParams(location.search)
const game=games.find(g=>g.slug===params.get('game'))
const view=params.get('view')
const page=document.querySelector('#page')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const link=g=>'?game='+g.slug
const share=g=>'https://mentalinsanity.com/gaming.html'+link(g)
async function api(action,data={}){
 const res=await fetch('/api/mig',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({...data,action,game:game?.id})})
 if(!res.ok)throw Error()
 return res.json()
}
let state
// Static Pages release. Member services are unavailable.
let registering=false
function member(){
 const mode=registering?'Create account':'Sign in'
 if(!state)return '<section id="account">Member services are offline. Registration, alpha enrollment and private feedback are unavailable.</section>'
 return `<section id="account">${state.preview?'<small>Local preview · fictional data only</small><p>Use a made-up password. Nothing here reaches the studio.</p>':''}
 ${state.name?`Signed in as <strong>${esc(state.name)}</strong> <button data-action="logout">Sign out</button>`:
 `<h2>${mode}</h2><form>
 <label>Username (3–32 lowercase letters, digits, _ or -)<input name="username" autocomplete="username" pattern="[a-z0-9_\\-]{3,32}" required></label>
 <label>Password (12–128 characters)<input name="password" type="password" autocomplete="${registering?'new':'current'}-password" minlength="12" maxlength="128" required></label>
 ${registering?'<label>Confirm password<input name="confirm" type="password" autocomplete="new-password" required></label>':''}
 <button value="${registering?'register':'login'}">${mode}</button>
 <button type="button" class="switch" data-mode>${registering?'Already registered? Sign in':'Create account'}</button>
 <output role="status"></output></form>`}</section>`
}
function releases(g){
 const rows=(state?.releases||[]).filter(r=>r.game===g.id)
 return `<section><h2>Downloads &amp; version history</h2>${rows.map(r=>{
 const url=URL.parse(r.url)
 return `<h3>${esc(r.version)} · ${esc(r.platform)}</h3><small>${esc(r.date)}</small>
 <p>${esc(r.changelog)}</p><strong>Installation</strong><p>${esc(r.install)}</p>
 ${url?.protocol==='https:'?`<a class="action" href="${esc(url.href)}">Download ${esc(r.version)}</a>`:''}`
 }).join('')||(state?'<p>No builds available yet. Each release will include installation steps and a list of changes.</p>':'<p>Release service offline. Availability is unknown.</p>')}</section>`
}
function product(g){
 const row=state?.stats.find(r=>r.id===g.id)
 document.title=g.title+' • Mental Insanity Gaming'
 return `<a href="gaming.html">← All games</a><div class="hero"><small>In development</small><h1>${g.title}</h1>
 ${g.id==='nine'?'<h2>Trial Grounds</h2><p>Swing through numbered gates in order. Carry speed around each corner to beat your time, or explore without a clock in Free Roam.</p><strong>Test platforms · Android &amp; Windows x64</strong>':''}</div>
 ${releases(g)}
 <div class="grid"><article><small>Playtesting</small><h2>Alpha enrollment</h2>
 ${row?.enrolled?'Enrollment recorded. Build access is separate.':row?'<button data-action="enroll">Enroll in alpha</button>':state?'<a class="action" href="#account">Sign in or create account</a>':'Enrollment offline'}</article>
 <article class="row"><img width="124" src="images/${g.slug}.png" alt="QR code for ${g.title}">
 <div><h3>Share this game</h3><button id="copy">Copy link</button> <a download href="images/${g.slug}.png">Save QR</a></div>
 <p>${share(g)}</p></article></div>
 ${member()}<section><h2>Private feedback</h2>
 ${row?`<p>${g.focus} Leave out personal information.</p><form>
 <label>Category<select name="kind"><option>Bug</option><option>Suggestion</option></select></label>
 <label>Details<textarea name="body" rows="5" required maxlength="3000"></textarea></label>
 <button value="report">Submit privately</button><output role="status"></output></form>`:state?'Sign in to send a bug or suggestion.':'Feedback offline.'}</section>`
}
function profile(){
 return `<h1>Tester profile</h1>${member()}${state?.name?`<h2>Across all games</h2>
 <p>${state.stats.filter(r=>r.enrolled).length} alpha enrollments · ${state.stats.reduce((n,r)=>n+r.reports,0)} submissions</p>
 <div class="grid">${games.map(g=>{
 const r=state.stats.find(s=>s.id===g.id)
 return `<article><a href="${link(g)}">${g.title}</a><p>${r.enrolled?'Enrolled':'No enrollment'} · ${r.reports} submissions</p>
 ${r.earned.map(a=>`<span class="badge earned">★ ${esc(a)}</span>`).join('')}</article>`
 }).join('')}</div>`:''}
 <h2>Permanent tester achievements</h2><p>Verified early participation can receive manual credit. Score resets leave recognition intact.</p>
 ${awards.map(a=>`<span class="badge">${a}</span>`).join('')}`
}
function render(){
 const accountLink=document.querySelector('#account-link')
 accountLink.hidden=view==='forums'&&!game
 accountLink.textContent=!state?'Services offline':state.name?'Account':'Sign in / Create account'
 page.innerHTML=(game?product(game):view==='profile'?profile():view==='forums'?
 `<small>Community preview · read only</small><h1>Forums</h1>
 ${['Studio news','Nine Below','Ball Game','Forum games','Browser arcade'].map(t=>`<details><summary>${t}</summary>No topics yet. Posting is closed.</details>`).join('')}
 <a href="gaming.html">Use a game page for private reports</a>`:
 `<div class="banner"><div><small>CJ Jordan presents</small><h1>Mental Insanity Gaming</h1><p>Games built from broken systems.</p><a class="action" href="#games">Explore games ↓</a></div>
 <img src="images/MainLogo1.png" alt="Mental Insanity"></div>
 <div id="games" class="grid">${games.map((g,i)=>`<article><small>Game 0${i+1}</small><h2>${g.title}</h2><a class="action" href="${link(g)}">View game →</a></article>`).join('')}</div>
 ${member()}<h2>Were you here from the beginning?</h2><a href="?view=profile">Explore tester recognition →</a>`)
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
 const next=page.querySelector('[data-action="enroll"],[data-action="logout"]')
 next?.focus()
 }
 }catch{form.querySelector('output').textContent='Could not complete request. Check your details and try again.'}
 finally{btn.disabled=false;if(toggle)toggle.disabled=false}
}
page.onclick=async e=>{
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
