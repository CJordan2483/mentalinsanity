for(const button of document.querySelectorAll('[data-share],[data-copy]')){
 if(button.dataset.share&&!navigator.share)button.hidden=true
 button.onclick=async()=>{
  const status=button.closest('article').querySelector('[role=status]')
  try{
   if(button.dataset.share)await navigator.share({title:document.title,url:button.dataset.share})
   else{await navigator.clipboard.writeText(button.dataset.copy);status.textContent='Link copied.'}
  }catch(e){if(e.name!=='AbortError')status.textContent='Select the address above to copy it.'}
 }
}

const contact=document.getElementById('contactForm')
if(contact){
 contact.hidden=false
 contact.addEventListener('submit',async e=>{
  e.preventDefault()
  const button=contact.querySelector('button'),status=contact.querySelector('[role=status]')
  if(button.disabled)return
  const body=JSON.stringify(Object.fromEntries(new FormData(contact)))
  button.disabled=true
  status.textContent='Sending…'
  try{
   const result=await fetch('https://esmmfhhrxxqdvqhpvpsn.supabase.co/functions/v1/mi-contact',{
    method:'POST',headers:{'Content-Type':'application/json'},body,credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)
   })
   if(result.status===202){
    if(body===JSON.stringify(Object.fromEntries(new FormData(contact))))contact.reset()
    status.textContent='Message sent. Thanks for getting in touch.'
   }else if(result.status===429)status.textContent='Please wait a few minutes or email us directly below.'
   else if(result.status===400)status.textContent='Check your name, email and message, then try again.'
   else throw Error()
  }catch{status.textContent='We couldn’t confirm delivery. Your message is still here. Try again or email us directly below.'}
  finally{button.disabled=false}
 })
}
