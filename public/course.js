import {lessonFor,dayLabel} from './data.js';
import {icon} from './ui.js';

export const branches=['Accounting','Valuation','Investing','Corporate finance','Markets','Finance math'];
const subjects=['cash','layers','chart','pricing','bar','comparison'];
// Each row is a self-contained lesson, application, hint and worked answer.
export const topics=[
  ['Profit basics','Revenue is what customers pay. Subtract expenses from revenue to find profit. A business can sell more and still earn less if costs rise faster.','A café sells $500 of drinks and spends $380. How many dollars of profit remain?',120,'USD','Subtract the cost of running the café.','$500 − $380 = $120.'],
  ['Profit margin','A margin expresses profit as a share of sales. Divide profit by revenue and multiply by 100.','A store keeps $60 from $400 in sales. What is its profit margin?',15,'%','Use revenue as the denominator.','60 ÷ 400 × 100 = 15%.'],
  ['Gross profit','Cost of goods sold covers what you spent on products sold. Gross profit subtracts this cost from sales before overhead.','A retailer sells $900 of stock that cost $540. Rent was $80. Find gross profit in dollars.',360,'USD','Leave rent out at this step.','$900 − $540 = $360 before rent.'],
  ['Operating income','An income statement moves from gross profit to operating income by subtracting operating expenses such as rent, wages and depreciation.','Gross profit is $600. Wages are $180 and rent is $70. What is operating income in dollars?',350,'USD','Deduct both operating costs.','$600 − $180 − $70 = $350.'],
  ['EBITDA','EBITDA is earnings before interest, taxes, depreciation and amortization. Here operating income equals EBIT. Add back depreciation and amortization already expensed to estimate EBITDA. Cash spending on equipment still matters.','Operating income is $350 after $40 depreciation and $10 amortization. Find EBITDA in dollars.',400,'USD','Add both noncash charges back once.','$350 + $40 + $10 = $400.'],
  ['Time value','A dollar invested today can grow. Multiply today’s value by one plus the annual return as a decimal to find its value after one year.','What is $200 worth after one year at 5%?',210,'USD','Use a growth factor of 1.05.','$200 × 1.05 = $210.'],
  ['Present value','Discounting reverses growth. Divide a future payment by one plus the discount rate for each year you wait.','At a 10% annual discount rate, what is $121 due in two years worth today?',100,'USD','Divide by 1.10 twice.','$121 ÷ 1.10² = $100.'],
  ['Free cash flow','In a simplified business with no debt, subtract spending on long-lived assets from operating cash flow to estimate free cash flow.','A debt-free firm generates $185 from operations and spends $64 on equipment. Find free cash flow.',121,'USD','Equipment purchases use cash.','$185 − $64 = $121 available after reinvestment.'],
  ['DCF valuation','A discounted cash flow model adds the present values of expected future cash flows. For a finite project with no resale value, discount each year separately and add the results.','A project pays $110 in year one and $121 in year two, then ends. At 10%, what is its value today?',200,'USD','Divide $110 by 1.1 and $121 by 1.1².','$100 + $100 = $200. The later cash flow needs another year of discounting.'],
  ['Share ownership','Each ordinary share represents part of a company. Divide your shares by the total outstanding and multiply by 100.','You own 20 of 500 shares. What percentage do you own?',4,'%','Divide 20 by 500.','20 ÷ 500 × 100 = 4%.'],
  ['Market cap','Market capitalization measures the market value of equity. Multiply the share price by shares outstanding.','A company has 1,000 shares at $18 each. What is its market cap in dollars?',18000,'USD','Use all outstanding shares.','1,000 × $18 = $18,000.'],
  ['Earnings per share','Basic EPS divides earnings available to common shareholders by weighted average common shares outstanding.','Earnings available to common holders are $900 and shares stayed at 300. Find EPS.',3,'USD','Spread earnings over all 300 shares.','$900 ÷ 300 = $3 per share.'],
  ['P/E multiple','The price-to-earnings ratio compares share price with annual earnings per share. A higher multiple means paying more for each dollar of earnings.','A stock trades at $36 with $3 annual EPS. What is its P/E multiple?',12,'×','Divide price by EPS.','$36 ÷ $3 = 12 times earnings.'],
  ['Cash runway','Runway is how long cash lasts when spending exceeds receipts. Divide cash on hand by the monthly shortfall.','A firm has $800 and uses $200 net per month. How many months can it operate?',4,'months','Divide reserves by monthly net cash use.','$800 ÷ $200 = 4 months.'],
  ['Capital structure','A company can finance assets through debt and equity. Divide debt by the sum of debt and equity to find the debt weight.','A company uses $300 of debt and $700 of equity. What percent is debt?',30,'%','Total financing is $1,000.','$300 ÷ $1,000 × 100 = 30%.'],
  ['Cost of debt','If interest is fully deductible, multiply the interest rate by one minus the tax rate to find the after-tax cost of debt.','A firm borrows at 8% with a 25% tax rate and full deductibility. Find its after-tax cost of debt.',6,'%','Keep 75% of the interest rate.','8% × 0.75 = 6%.'],
  ['WACC','The weighted average cost of capital combines the required equity return and after-tax cost of debt using their market-value weights.','A firm is 60% equity costing 10% and 40% debt costing 5% after tax. Find WACC.',8,'%','Weight each rate before adding.','0.60 × 10% + 0.40 × 5% = 8%.'],
  ['Market balance','At the current price, excess demand equals quantity demanded minus quantity supplied. A positive gap is a shortage.','Buyers want 150 units. Sellers offer 115. How many units is the shortage?',35,'units','Subtract supply from demand.','150 − 115 = 35 unfilled orders.'],
  ['Bond coupons','The annual coupon rate applies to a bond’s face value. A change in market price does not change a fixed coupon.','A $1,000 face-value bond has a 6% fixed annual coupon. Find the annual payment.',60,'USD','Multiply face value by 0.06.','$1,000 × 0.06 = $60.'],
  ['Current yield','Current yield compares annual coupon income with the price you pay. It excludes gains or losses at maturity.','A bond pays $60 a year and trades for $750. What is its current yield?',8,'%','Divide the annual coupon by market price.','$60 ÷ $750 × 100 = 8%.'],
  ['Yield curve','A yield curve compares similar bonds across maturities. The 10-year minus 2-year spread is often quoted in basis points. One percentage point equals 100 basis points.','The 10-year yield is 4.5% and the 2-year yield is 3.8%. Find the spread in basis points.',70,'bp','Subtract the shorter yield first.','4.5 − 3.8 = 0.7 percentage points, or 70 basis points.'],
  ['Percent change','Measure the difference against the original value. Divide the change by the starting amount and multiply by 100.','Revenue grew from $80 to $100. What was the growth rate?',25,'%','Use $80 as the base.','20 ÷ 80 × 100 = 25%.'],
  ['Weighted average','Multiply each outcome by its share of the total, then add the results. Larger groups carry more weight.','Three tickets sell for $8 and one sells for $16. What is the average price?',10,'USD','Divide total revenue by four tickets.','($24 + $16) ÷ 4 = $10.'],
  ['Compounding','When returns stay invested, each year starts from the previous year’s ending balance. Multiply by the growth factor once per year.','Invest $100 for two years at 10% compounded annually. Find the final balance.',121,'USD','Multiply by 1.1 twice.','$100 grows to $110, then $121.'],
  ['Net present value','Net present value subtracts the initial investment from the present value of future cash flows. Positive NPV indicates value above the assumed required return.','Pay $90 now to receive $121 in two years. Using 10% annual discounting, what is NPV?',10,'USD','Discount twice before deducting $90.','$121 ÷ 1.1² − $90 = $10.']
];
const credit={'Profit margin':1,'Cash runway':13,'Percent change':21,'Weighted average':22,'Friday case · Rising sales':3};
export function progress(state) {
  const complete=new Set();
  const activity=new Map();
  for(const [key,item] of Object.entries(state)) {
    const tree=key.startsWith('s');
    if(!item.play) continue;
    const title=tree?topics[Number(key.slice(1))]?.[0]:lessonFor(Number(key)).title;
    if(!title) continue;
    if(item.done) {
      if(tree) complete.add(Number(key.slice(1)));
      else if(credit[title]!==undefined) complete.add(credit[title]);
      if(title==='Profit margin'||title==='Friday case · Rising sales') complete.add(0);
    }
    const start=item.started??(tree?null:Number(key));
    const finish=item.done?(item.finished??start):null;
    for(const d of new Set([start,finish])) {
      if(d==null) continue;
      if(!activity.has(d)) activity.set(d,[]);
      activity.get(d).push({title,done:d===finish,tries:item.tries});
    }
  }
  const scores=branches.map((_,b)=>topics.slice(1+4*b,5+4*b).filter((_,i)=>complete.has(1+4*b+i)).length);
  return {complete,activity,scores};
}
export function prerequisite(n,done) {
  if(!n) return null;
  if(!done.has(0)) return 0;
  for(let i=n-(n-1)%4;i<n;i++) if(!done.has(i)) return i;
  return null;
}
function point(i,r) {
  const theta=i*Math.PI/3;
  return [Math.sin(theta)*r,-Math.cos(theta)*r];
}
function polygon(radii) {
  return radii.map((r,i)=>point(i,r).join(',')).join(' ');
}
export function dashboard(today,state) {
  const {activity,complete,scores}=progress(state);
  const days=[...activity.keys()].filter(d=>activity.get(d).some(v=>v.done)).sort((a,b)=>a-b);
  let streak=0,best=0,previous;
  for(const d of days) {
    streak=d===previous+1?streak+1:1;
    best=Math.max(best,streak);
    previous=d;
  }
  if(previous<today-1) streak=0;
  const solved=Object.values(state).filter(v=>v.done);
  const accuracy=solved.length?Math.round(100*solved.filter(v=>v.tries===1).length/solved.length)+'%':'—';
  const end=today+6-((today+4)%7);
  const cells=Array.from({length:112},(_,i)=>{
    const d=end-111+i;
    const list=activity.get(d)||[];
    const count=list.filter(v=>v.done).length;
    const label=dayLabel(d,{month:'short',day:'numeric'})+' · '+(list.map(v=>v.title+(v.done?' ('+v.tries+' '+(v.tries===1?'try':'tries')+')':' started')).join(', ')||'No activity');
    return `<button class="day level${Math.min(3,count?count+1:list.length)}" ${d>today?'disabled':''} title="${label}" aria-label="${label}" ${d===today?'aria-current="date"':''}></button>`;
  }).join('');
  const radar=`<section class="panel block radar"><div class="panel-head"><h2>Knowledge radar</h2><a class="small-link" href="#tree">Skill tree ↗</a></div>
    <svg viewBox="-170 -114 340 228" aria-label="Completed skills by branch" role="group">
    ${[20,40,60,80].map(r=>`<polygon points="${polygon(scores.map(()=>r))}" class="web"/>`).join('')}
    ${branches.map((_,i)=>`<path class="web" d="M0 0L${point(i,80)}"/>`).join('')}
    <polygon points="${polygon(scores.map(v=>v*20))}" fill="#b2efb533" stroke="#cef2c3" stroke-width="2"/>
    ${branches.map((name,i)=>{
      const [x,y]=point(i,94), [px,py]=point(i,scores[i]*20);
      return `<circle cx="${px}" cy="${py}" r="3" fill="#ddf4d8"/><a data-branch="${i}" href="#tree/${1+i*4}" aria-label="${name}, ${scores[i]} of 4"><text x="${x}" y="${y}" text-anchor="${Math.abs(x)<1?'middle':x>0?'start':'end'}">${name}<tspan x="${x}" dy="12">${scores[i]}/4</tspan></text></a>`;
    }).join('')}</svg></section>`;
  return {streak,best,radar,heat:`<section class="panel block heat"><div class="panel-head"><h2>Practice activity</h2><span>16 weeks</span></div>
    <div class="calendar"><div class="weekdays"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div><div class="squares">${cells}</div></div>
    <div class="legend-days"><span>Started</span><i class="level1"></i><span>Completed</span><i class="level2"></i><span>2+</span><i class="level3"></i></div>
    <p id="day-info" role="status">Select a day to see your practice history.</p>
    <div class="mini-stats"><span><b>${complete.size}/25</b>Tree skills</span><span><b>${solved.length}</b>Challenges solved</span><span><b>${accuracy}</b>First try</span></div></section>`};
}
export function treePage(state,selected) {
  const {complete}=progress(state);
  const branch=Math.floor((selected-1)/4);
  const [title,method,question,,unit,hint,solution]=topics[selected];
  const need=prerequisite(selected,complete);
  const done=complete.has(selected);
  const next=selected===0?1:selected%4?selected+1:null;
  const buttons=[],paths=[];
  function node(index,x,y) {
    const finished=complete.has(index);
    const locked=prerequisite(index,complete)!==null && !finished;
    const sym=finished?'check':locked?'lock':index?subjects[Math.floor((index-1)/4)]:'spark';
    buttons.push(`<a class="node ${finished?'finished':locked?'locked':'ready'}" href="#tree/${index}" style="left:${50+x}%;top:${50+y}%" ${index===selected?'aria-current="step"':''} data-skill="${index}" aria-label="${topics[index][0]}, ${finished?'complete':locked?'locked':'available'}">${icon(sym)}</a>`);
  }
  node(0,0,0);
  branches.forEach((name,b)=>{
    let last=[0,0];
    for(let j=0;j<4;j++){
      const n=1+4*b+j;
      const pos=point(b+[0,.055,-.045,0][j],11+j*9.5);
      paths.push(`<path d="M${last} L${pos}" class="${complete.has(j?n-1:0)?'lit':''}"/>`);
      node(n,...pos);
      last=pos;
    }
    const [x,y]=point(b,46);
    buttons.push(`<a class="branch-label" data-branch="${b}" href="#tree/${1+b*4}" style="left:${50+x}%;top:${50+y+(b%3===0?0:Math.sign(y)*6)}%">${name}</a>`);
  });
  const action=done?`<p>${method}</p><p>${question}</p><div class="worked-result"><span>${solution}</span></div>
    <a class="btn primary" href="#tree/${next??0}">${next?'Next skill':'Back to core'}</a>`:
    need!==null?`<p>Start with <b>${topics[need][0]}</b> and complete the earlier skills in this branch.</p><a class="btn primary" href="#tree/${need}">Go to prerequisite</a>`:
    `<p>${method}</p><h3>Try it</h3><p>${question}</p><form id="tree-answer"><label>Answer (${unit})<input required inputmode="decimal" type="number" step="any" min="0" name="value"></label><button class="btn primary">Check answer</button></form><p role="status" class="feedback"></p><details class="hint"><summary>Hint</summary><p>${hint}</p></details>`;
  const first=branch<0?0:branch*4+1;
  return `<div class="page-head"><div><h1 tabindex="-1">Skill tree</h1><p>Start at the center, then follow a branch. Matching daily challenges count here too.</p></div><span class="date-chip">${complete.size} of 25 complete</span></div>
    <div class="tree-layout"><section class="panel atlas"><div class="map-tools" role="group" aria-label="Skill tree zoom">
      <button data-zoom="-1" aria-label="Zoom out"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h12"/></svg></button>
      <button data-zoom="0"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M7 3H4Q3 3 3 4V7M13 3h3q1 0 1 1v3M3 13v3q0 1 1 1h3M17 13v3q0 1-1 1h-3"/></svg>Fit</button>
      <button data-zoom="1" aria-label="Zoom in"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h12M10 4v12"/></svg></button>
    </div>
    <div class="viewport"><div class="map"><svg viewBox="-50 -50 100 100" aria-hidden="true">
    ${[11,20.5,30,39.5].map(r=>`<circle r="${r}"/>`).join('')}${paths.join('')}</svg>${buttons.join('')}</div></div>
    <div class="map-key"><span>● Completed</span><span>◉ Available</span><span>${icon('lock')} Locked</span></div></section>
    <section class="panel block study"><div class="panel-head"><span>${branches[branch]||'Core'}</span><span class="topic-chip">${done?'Completed':need!==null?'Locked':selected && selected%4===0?'Analyst':'Foundations'}</span></div>
    <h2>${title}</h2>${action}
    <div class="path-list">${(branch<0?branches.map((_,i)=>1+4*i):[first,first+1,first+2,first+3]).map(n=>`<a href="#tree/${n}" class="${n===selected?'selected':''}">${icon(complete.has(n)?'check':prerequisite(n,complete)!==null?'lock':'target')}${branch<0?branches[(n-1)/4]:topics[n][0]}</a>`).join('')}</div></section></div>`;
}
export function bindTree(main,selected,state,change,refresh) {
  const view=main.querySelector('.viewport');
  const map=view.querySelector('.map');
  let drag, frame, target;
  function stopZoom() {
    cancelAnimationFrame(frame);
    target=null;
  }
  main.querySelectorAll('[data-zoom]').forEach(button=>button.onclick=()=>{
    const delta=Number(button.dataset.zoom);
    const start=map.getBoundingClientRect().width/view.clientWidth;
    const base=target??start;
    stopZoom();
    target=delta?Math.min(2.5,Math.max(1,base+delta*.5)):1;
    const centerX=(view.scrollLeft+view.clientWidth/2)/map.clientWidth;
    const centerY=(view.scrollTop+view.clientHeight/2)/map.clientHeight;
    const begin=performance.now();
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:340;
    if(duration && button.animate) {
      button.getAnimations().filter(a=>a.id==='zoom-pop').forEach(a=>a.cancel());
      button.animate([
        { transform:'scale(.9)' },
        { transform:'scale(1.075) rotate('+ (delta||1)*3 +'deg)', offset:.34 },
        { transform:'scale(.985) rotate('+ (delta||1)*-1.5 +'deg)', offset:.68 },
        { transform:'none' }
      ],{id:'zoom-pop',duration:310,easing:'ease-out'});
    }
    function step(now) {
      if(!view.isConnected) return;
      const t=duration?Math.min(1,Math.max(0,(now-begin)/duration)):1;
      const eased=1-(1-t)**3;
      const zoom=start+(target-start)*eased;
      map.style.width=zoom*100+'%';
      const size=view.clientWidth*zoom;
      view.scrollTo(centerX*size-view.clientWidth/2,centerY*size-view.clientHeight/2);
      if(t<1) frame=requestAnimationFrame(step);
      else target=null;
    }
    frame=requestAnimationFrame(step);
  });
  view.addEventListener('wheel',stopZoom,{passive:true});
  view.onpointerdown=e=>{
    stopZoom();
    if(e.target.closest('a')||e.pointerType==='touch') return;
    drag=[e.clientX+view.scrollLeft,e.clientY+view.scrollTop];
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove=e=>{if(drag)view.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY);};
  view.onlostpointercapture=()=>drag=null;
  const form=main.querySelector('#tree-answer');
  if(!form) return;
  const key='s'+selected;
  const input=form.elements.value;
  if(Number.isFinite(state[key]?.last))input.value=state[key].last;
  input.oninput=()=>{
    if(!state[key]?.play) change(key,()=>({play:true}));
    main.querySelector('.feedback').textContent='';
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const value=input.valueAsNumber;
    const done=value===topics[selected][3];
    change(key,old=>old.done?{}:{play:true,done,last:value,tries:old.tries+1});
    if(done) {
      refresh();
      main.querySelector('.study .btn')?.focus({preventScroll:true});
    } else main.querySelector('.feedback').textContent='Try again. '+topics[selected][5];
  };
}

export function glossaryPage() {
  return `<div class="page-head"><h1 tabindex="-1">Finance glossary</h1></div><section class="panel block glossary">
    <input type="search" aria-label="Search terms" placeholder="Search terms or definitions">
    ${topics.map(([name,definition],i)=>`<details><summary>${name}</summary><p>${definition}</p><a class="small-link" href="#tree/${i}">View skill ↗</a></details>`).sort().join('')}
    <p hidden>No matches. Try a shorter term.</p></section>`;
}

const definitions = [
  'Accounting records what a business earns, spends, owns and owes. Its financial statements tell you how the business is doing.',
  'Valuation estimates what a business or investment is worth today from the cash it could generate in the future.',
  'Investing means putting money into assets such as stocks or bonds and weighing potential returns against the risk of loss.',
  'Corporate finance is how companies decide which projects to fund and how much to borrow or raise from investors.',
  'Financial markets bring buyers and sellers together to trade assets. Their trades help set prices and interest rates.',
  'Finance math uses percentages, averages and compounding to compare amounts of money across time.'
];

export function bindPreviews(main) {
  const card = document.createElement('aside');
  card.id='concept-preview';
  card.hidden=true;
  card.innerHTML='<b></b><p></p><a class="small-link"></a>';
  main.append(card);
  let current, dismiss, touch=false;
  function hide() {
    clearTimeout(dismiss);
    current?.removeAttribute('aria-describedby');
    current=null;
    card.hidden=true;
  }
  function leave() {
    clearTimeout(dismiss);
    dismiss=setTimeout(()=>{
      if (!card.matches(':hover,:focus-within') && !current?.matches(':focus-visible,:hover')) hide();
    },150);
  }
  function show(link) {
    clearTimeout(dismiss);
    if(current===link) return;
    hide();
    current=link;
    const branch=link.dataset.branch;
    const topic=topics[link.dataset.skill];
    card.querySelector('b').textContent=topic?topic[0]:branches[branch];
    card.querySelector('p').textContent=topic?topic[1].split('. ')[0].replace(/\.?$/,'.'):definitions[branch];
    const more=card.querySelector('a');
    more.href=link.getAttribute('href');
    more.textContent=topic?'View skill →':'Explore branch →';
    card.hidden=false;
    current.setAttribute('aria-describedby',card.id);
    const rect=link.getBoundingClientRect();
    const left=Math.min(innerWidth-card.offsetWidth-14,Math.max(14,rect.left+(rect.width-card.offsetWidth)/2));
    const top=rect.top>card.offsetHeight+26?rect.top-card.offsetHeight-10:rect.bottom+10;
    card.style.left=left+'px';
    card.style.top=Math.max(8,Math.min(innerHeight-card.offsetHeight-8,top))+'px';
  }
  for(const link of main.querySelectorAll('[data-branch],[data-skill]')) {
    link.onpointerenter=e=>{if(e.pointerType==='mouse') show(link);};
    link.onpointerleave=e=>{if(e.pointerType==='mouse') leave();};
    link.onfocus=()=>{if(link.matches(':focus-visible')) show(link);};
    link.onblur=leave;
    link.onpointerdown=e=>touch=e.pointerType==='touch' && current!==link;
    link.onclick=e=>{
      if(touch) {
        e.preventDefault();
        touch=false;
        show(link);
      } else hide();
    };
  }
  card.onpointerenter=()=>clearTimeout(dismiss);
  card.onpointerleave=leave;
  card.onfocusout=leave;
  card.onclick=hide;
  main.onpointerdown=e=>{if(!e.target.closest('[data-skill],[data-branch],#concept-preview')) hide();};
  main.onkeydown=e=>{if(e.key==='Escape') hide();};
  main.querySelector('.viewport')?.addEventListener('scroll',hide);
  return hide;
}
