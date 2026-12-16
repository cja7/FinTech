let id
try{
 if(localStorage.getItem('metrics.off')!=='1'&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'){
  id=localStorage.getItem('metrics.id')||crypto.randomUUID()
  localStorage.setItem('metrics.id',id)
 }
}catch{}
export const visitor=id
const ref=document.referrer?new URL(document.referrer).hostname:''
const source=/^(ig|instagram)$/i.test(new URLSearchParams(location.search).get('utm_source'))||/(^|\.)instagram\.com$/.test(ref)?'Instagram':!ref||ref===location.hostname?'Direct':/google\.|bing\.|duckduckgo\./.test(ref)?'Search':'Other'
function send(kind,skill='',seconds=0){
 if(id)fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,source,skill:String(skill),seconds,visitor:id}),keepalive:true}).catch(()=>{})
}
let since
function visibility(){
 if(!document.hidden&&!since){since=Date.now();send('visit')}
 else if(document.hidden&&since){send('active','',(Date.now()-since)/1000);since=null}
}
visibility()
document.addEventListener('visibilitychange',visibility)
export function track(day,old,next){
 if(!old.play&&next.play)send('start',day)
 if(next.tries>old.tries)send(next.done?'correct':'incorrect',day)
}
const btn=document.createElement('button')
btn.className='small-link';btn.textContent='Privacy'
document.querySelector('footer').append(btn)
btn.onclick=()=>{
 const dlg=document.createElement('dialog');dlg.className='panel privacy'
 dlg.innerHTML='<h2>Learning analytics</h2><p>We use a random browser ID to count visits, referral categories, time visible, lesson starts and correct or incorrect attempts. We keep activity for about 125 days. No names or typed answers go into these reports. Account progress is saved separately.</p><button class="btn primary"></button> <button class="btn secondary">Close</button>'
 document.body.append(dlg);dlg.showModal()
 const toggle=dlg.querySelector('button')
 toggle.textContent=id?'Turn analytics off':'Allow analytics'
 if(!id&&(navigator.globalPrivacyControl||navigator.doNotTrack==='1')){toggle.disabled=true;toggle.textContent='Off in browser settings'}
 toggle.onclick=()=>{localStorage.setItem('metrics.off',id?'1':'0');localStorage.removeItem('metrics.id');location.reload()}
 dlg.lastElementChild.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove()
}
