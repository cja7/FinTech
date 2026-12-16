import {lessonFor} from './data.js'
import {topics} from './course.js'
const $=s=>document.querySelector(s),form=$('form'),view=$('#view'),msg=$('#msg'),out=$('#out')
let days=30,seq=0,timer
function lock(){seq++;view.replaceChildren();form.hidden=false;out.hidden=true;clearTimeout(timer)}
async function call(path,body){
 const r=await fetch('/api/admin/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'})
 const data=await r.json()
 if(!r.ok){if(r.status===401)lock();throw Error(data.error)}
 return data
}
form.onsubmit=async e=>{
 e.preventDefault()
 try{await call('login',{password:$('input').value});form.reset();load()}catch(e){msg.textContent=e.message}
}
out.onclick=async()=>{lock();try{await call('logout',{});msg.textContent='Signed out.'}catch{msg.textContent='Could not end the session. Reconnect and sign out again.'}}
const iso=n=>new Date(n).toISOString().slice(0,10)
const pct=(a,b)=>b?Math.round(100*a/b)+'%':'—'
function title(k){
 try{return k.startsWith('s')?topics[+k.slice(1)][0]:lessonFor(+k).title+' · Day '+k}catch{return 'Lesson '+k}
}
async function load(){
 const id=++seq
 msg.textContent='Loading…'
 try{
 const r=await call('report?days='+days)
 if(id!==seq)return
 msg.textContent='';form.hidden=true;out.hidden=false
 clearTimeout(timer);timer=setTimeout(lock,Math.min(3600000,r.expires-r.now))
 const {stats:s,totals:t,activity,lessons,funnel:f}=r
 const dates=Array.from({length:days},(_,i)=>{const d=iso(r.start+i*86400000);return r.daily.find(x=>x.d===d)||{d,people:0,signups:0,solves:0}})
 const max=Math.max(1,...dates.map(x=>x.people))
 const hot=Math.max(1,...activity.map(x=>x.n))
 const card=(label,n,sub)=>`<section><span>${label}</span><strong>${n}</strong><small>${sub}</small></section>`
 const bar=(label,n,total)=>`<div class=row><span>${label}</span>${n} · ${pct(n,total)}</div><i><u style="width:${total?100*n/total:0}%"></u></i>`
 const retention=[1,7,30].map(n=>r.retention.find(x=>x.n===n)||{n,eligible:0,returned:0})
 view.innerHTML=`<nav><div><h1>Learning activity</h1><p>${iso(r.start)} – ${iso(r.now)} · UTC</p></div><aside>${[7,30,90].map(n=>'<button data-days="'+n+'" class="'+(days===n?'on':'')+'">'+n+' days</button>').join('')}<button id=csv>Export CSV ↓</button></aside></nav>
 <div class=cards>${card('Visitors',s.visitors,s.returning_count+' seen before this period')}${card('New accounts',s.signups,t.accounts+' accounts overall')}${card('Correct answers',s.solves,t.completed+' saved solves all time')}${card('Visits',s.visits,s.visits?Math.round(s.seconds/s.visits)+'s visible per visit':'No visits recorded')}</div>
 <article><section><h2>Daily visitors</h2><div class=bars>${dates.map(x=>`<b title="${x.d} · ${x.people} visitors" style="height:${100*x.people/max}%"></b>`).join('')}</div><div class=row><small>${dates[0].d}</small><small>Peak · ${Math.max(...dates.map(x=>x.people))}</small><small>Today</small></div></section>
 <section><h2>Where visits began</h2>${r.sources.map(x=>bar(x.label,x.n,s.visits)).join('')||'<p>No visits yet.</p>'}</section>
 <section><h2>From signup to return</h2>${bar('Registered browsers',f.registered,f.registered)+bar('Solved after signup',f.completed,f.registered)+bar('Visited on a later day',f.back,f.registered)}</section>
 <section><h2>Visitor retention</h2>${retention.map(x=>bar('Day '+x.n+' · '+x.eligible+' eligible',x.returned,x.eligible)).join('')}<small>Exact return day after first visit. Only full days count.</small></section>
 <section><h2>Lesson activity</h2><div class=heat>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>'<small>'+d+'</small>'+Array.from({length:24},(_,h)=>{const n=activity.find(x=>+x.dow===(i+1)%7&&+x.hour===h)?.n||0;return `<div title="${d} ${h}:00 · ${n}" style="opacity:${.08+.92*n/hot}"></div>`}).join('')).join('')}</div><div class=row><small>00:00 UTC</small><small>Starts and attempts</small><small>23:00</small></div></section>
 <section><h2>Saved progress</h2><strong>${t.completed}</strong><p>Completed lessons across all accounts, including earlier progress.</p><small>${t.converted} of ${t.accounts} accounts use a password.</small></section></article>
 <section><h2>Lesson performance</h2>${lessons.length?'<table><tr><th>Lesson</th><th>Visitors</th><th>Attempts</th><th>Accuracy</th></tr>'+lessons.map(x=>`<tr><td>${title(x.skill)}</td><td>${x.people}</td><td>${x.attempts}</td><td>${pct(x.solved,x.attempts)}</td></tr>`).join('')+'</table>':'<p>Results appear after the first tracked lesson.</p>'}</section>
 <footer>Visitors are distinct browsers. Visits include reopened tabs. Opted-out activity is excluded from browser counts. Tracking begins at deployment. <button id=refresh>Refresh</button></footer>`
 view.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>{days=+b.dataset.days;load()})
 $('#refresh').onclick=load
 $('#csv').onclick=()=>{
 const lines=[['From UTC','Through UTC'],[iso(r.start),iso(r.now)]]
 for(const [name,list] of Object.entries({daily:dates,period:[s],all_time:[t],funnel:[f],retention,sources:r.sources,lessons:lessons.map(x=>({...x,title:title(x.skill)})),activity})){
 if(list.length)lines.push([],[name],Object.keys(list[0]),...list.map(x=>Object.values(x)))
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}));a.download='Fiscaily-'+iso(r.now)+'-'+days+'d.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 }catch(e){msg.textContent=e.message}
}
window.addEventListener('pagehide',lock)
window.addEventListener('pageshow',e=>{if(e.persisted)load()})
load()
