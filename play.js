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
