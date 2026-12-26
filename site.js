// Shared navigation for static pages. The homepage alone uses in-place selection.
;(() => {
 const active=document.body.dataset.page
 const home=active==='home'
 const divisions=['Records','Gaming','Productions','Press','Art']
 const links=divisions.map(name=>{
   const key=name.toLowerCase()
   const href=home?'#'+key:key+'.html'
   return '<a href="'+href+'"'+(active===key?' aria-current="page"':'')+'><i aria-hidden="true" data-icon="'+key+'"></i><span><img src="images/type-mi.svg" alt="MI"> <img src="images/type-'+key+'.svg" alt="'+name+'"></span></a>'
 }).join('')
 document.currentScript.insertAdjacentHTML('beforebegin',`
 <svg aria-hidden="true" width="0" height="0" style="position:absolute">
<defs>
<linearGradient id="scarlet" x2=".2" y2="1"><stop stop-color="#5d0204"/><stop offset=".32" stop-color="#c91805"/><stop offset=".6" stop-color="#a00e08"/><stop offset="1" stop-color="#770803"/></linearGradient>
<pattern id="chips" width="19" height="21" patternUnits="userSpaceOnUse"><path fill="#080300" opacity=".67" d="M1 8l8-5-6 5ZM11 14l6-2-5 3ZM6 19l2-3 1 2Z"/><path fill="#ff8074" opacity=".45" d="M1 14l5-3-3 3ZM12 5l5-4-2 3Z"/></pattern>
<g id="rim" fill="#a00e08"><path d="M54 5C19 1 0 28 5 59L8 51Q9 86 45 95C13 82 4 49 19 28Q27 11 54 5M60 6Q92 15 94 44L91 40Q100 90 49 96Q85 88 88 56Q95 23 60 6M9 72L2 62 13 84ZM82 14L96 36 93 22Z"/></g>
<symbol id="hood" viewBox="0 0 100 100">
<path d="M50 4Q23 10 18 52L4 77L30 73L50 95L69 74L96 78L82 52Q76 11 50 4Z"/>
<path fill="#070303" d="M50 17L70 37L78 65L63 60L50 82L36 60L21 67L31 34Z"/>
<path fill="#ed3526" d="M20 49L33 22L48 13L32 31ZM54 13L72 26L79 46L66 27ZM12 72L32 62L41 80L30 70Z"/>
<path class="ivory" d="M30 46L38 51L38 56ZM39 52L45 54L44 62ZM46 54H53L50 65ZM55 54L62 51L57 61ZM64 50L72 45L64 56Z"/></symbol>
</defs></svg>

 <header><a class="brand" href="${home?'#top':'index.html'}" aria-label="Mental Insanity home"><img src="images/mi-emblem.png" alt=""></a>
 <nav id="divisions" aria-label="Divisions">${links}</nav>
 <div class="member">
<button id="login"><svg aria-hidden="true" viewBox="0 0 100 100"><use href="#rim"/><use href="#hood"/><circle cx="50" cy="50" r="45" fill="url(#chips)"/></svg><span>Log in</span></button>
<button id="join">Join the Insanity</button></div></header>
 <dialog id="membership" aria-labelledby="account-title">
 <form method="dialog"><button>Close ×</button></form>
 <h2 id="account-title">Membership</h2>
 <p>Accounts are in development. You can explore all five divisions without signing in.</p>
 </dialog>`)
 const panel=document.getElementById('membership')
 for(const button of document.querySelectorAll('.member button'))button.onclick=()=>panel.showModal()
 document.addEventListener('DOMContentLoaded',()=>{
   document.body.insertAdjacentHTML('beforeend',`<footer><a href="big-grinn.html">Big Grinn</a><a href="mental-health.html">Mental Health</a><a href="mailto:mentalinsanity2023@gmail.com">Contact</a><a href="https://paypal.me/cj248324">Support the Madness</a><span>Stay sane… or don’t.</span><a href="#top">Back to top ↑</a></footer>`)
 })
})()
