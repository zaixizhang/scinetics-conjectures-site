
function otherFields(language){
 return [FIELD_DATA.ecology[language],FIELD_DATA.animal[language]]
}
function renderFieldFigure(box,entry,language){
 const zh=language==='zh', ecology=entry.id==='ECO-001'
 const l=(z,e)=>zh?z:e
 const data=ecology?FIELD_DATA.cherry:FIELD_DATA.penguin
 const title=ecology?l('满开日差 · 九州减本州','Full bloom · Kyushu minus Honshu'):l('同巢与异巢的氮同位素差距','Nitrogen isotope gaps')
 const opts=ecology?l(['逐年','分时段'],['Annual','Periods']):l(['绝对差','相对降幅'],['Gaps','Reduction'])
 const signed=(v,n=2)=>(v>0?'+':'')+v.toFixed(n).replace('-','−')
 const held=l('留出检验','Holdout')
 const dot=l('同巢','Same nest'),match=l('异巢','Different nests')
 const unit=l(' 天',' d')
 box.className='field-plot'
 box.innerHTML=`<div class="field-top"><strong>${title}</strong><div role="radiogroup" aria-label="${l('图表视图','Chart view')}">${opts.map((label,i)=>`<button role="radio" data-n="${i}">${label}</button>`).join('')}</div></div><div class="field-inner"></div>`
 const inner=box.querySelector('.field-inner')
 function annual(){
  const one=(v)=>v.days===null?l('无配对','No pairs'):signed(v.days)+unit+'  ·  '+v.pair_years+l(' 次配对',' pairs')
  inner.innerHTML=`<div class="annual"><div class="rise-grid">${[5,2.5,0,-2.5,-5].map((v,i)=>`<div style="top:${i*25}%" class="scale-tick ${!v?'zero':''}"><span>${v>0?'+':''}${v}</span></div>`).join('')}
  <div class="annual-bands">${data.periods.map(p=>`<span style="flex:${p.to-p.from+1}" class="${p.holdout?'holdout':''}"></span>`).join('')}</div>
  <div class="annual-columns">${data.annual.map(a=>`<i title="${a.year} · ${one(a)}" style="--bar:${Math.abs(a.days)*10}%;--origin:${a.days>0?50-a.days*10:50}%;--tone:${a.days>0?'var(--green)':'var(--warm)'}" class="${a.days===null?'missing':''}"></i>`).join('')}</div></div>
  <div class="time-axis"><span>1971</span><span>1991</span><span>2006</span><span>2025</span></div></div>
  <label class="year-scan"><span class="m" id="annual-val" aria-live="polite"></span><input aria-label="${l('查看年份','Inspect year')}" type="range" min="1971" max="2025" step="1" value="2025"></label>
  <p class="field-note">${l('单位为天。绿色表示九州较晚，橙色表示较早。底色标出 2006–2025 年的留出期。','Days to full bloom. Green indicates later flowering in Kyushu, orange earlier. Shading marks the 2006–2025 holdout.')}</p>`
  const input=inner.querySelector('input'),bars=Array.from(inner.querySelectorAll('.annual-columns i'))
  const set=i=>{
   const v=data.annual[i]
   input.value=v.year
   bars.forEach((b,j)=>b.classList.toggle('marked',i===j))
   inner.querySelector('#annual-val').innerText=v.year+'   '+one(v)
  }
  input.oninput=()=>set(+input.value-1971)
  bars.forEach((b,i)=>{b.onpointerenter=()=>set(i);b.onclick=()=>set(i)})
  set(54)
 }
 function paired(){
  inner.innerHTML=`<div class="field-key"><span><i></i>${dot}</span><span><i class="warm"></i>${match}</span><b>δ¹⁵N · ‰</b></div>
  ${data.rows.map(r=>`<section class="paired"><div class="period-label"><b>${r.year} ${r.holdout?' · '+held:''}</b><span>${r.n}${l(' 巢',' nests')}</span><strong>${l('缩小 ','Reduction ')}${r.reduction_pct.toFixed(1)}%</strong></div>
  <div class="paired-lines"><span style="width:${r.within*250}%"><i></i><em>${r.within.toFixed(3)}</em></span><span class="warm" style="width:${r.between*250}%"><i></i><em>${r.between.toFixed(3)}</em></span></div></section>`).join('')}
  <div class="metric-axis">${['0','0.10','0.20','0.30','0.40'].map(v=>`<span>${v}</span>`).join('')}</div>
  <p class="field-note">${l('分组依据为物种、岛屿与观测日期。线越短，雌雄的氮同位素信号越相近。','Matched on species, island and date. Shorter lines indicate more similar isotope signatures.')}</p>`
 }
 function intervals(){
  const steps=ecology?[-2,-1,0,1,2,3]:[-20,-10,0,10,20,30,40,50]
  const x=v=>(v-steps[0])*100/(steps.at(-1)-steps[0])
  const fmt=v=>signed(v,ecology?2:1)+(ecology?unit:'%')
  inner.innerHTML=`<div class="uncertainty">${(ecology?data.periods:data.rows).map(r=>{
   const [lo,hi]=ecology?r.bootstrap_95_days:r.day_bootstrap_95_pct
   const n=ecology?r.mean_annual_days:r.reduction_pct
   return `<div class="band"><div class="period-label"><b>${ecology?r.from+'–'+r.to:r.year}${r.holdout?' · '+held:''}</b><strong>${fmt(n)}</strong></div>
   <div class="band-scale"><div class="zero-line" style="left:${x(0)}%"></div>${ecology?'':`<div class="target-line" style="left:${x(10)}%"></div>`}
   <div class="interval" style="left:${x(lo)}%;width:${x(hi)-x(lo)}%"></div><i class="band-point" style="left:${x(n)}%"></i></div>
   <div class="band-text">${l('95% 区间','95% interval')}　${fmt(lo)} ${l('至','to')} ${fmt(hi)}</div></div>`}).join('')}
   <div class="metric-axis">${steps.map(v=>`<span>${v}</span>`).join('')}</div></div>
   <p class="field-note">${ecology?l('点表示年均满开日差，横线为按年份重抽的 95% 区间。正值表示九州较晚。','Dots show mean differences in days. Lines show 95% year-bootstrap intervals. Positive values mean later full bloom in Kyushu.'):l('点表示同巢相对异巢的降幅，横线为按观测日重抽的 95% 区间。橙色虚线是 10% 目标，2009 年未达标。','Dots show relative reductions and lines show 95% date-bootstrap intervals. The 2009 point falls short of the dashed 10% target.')}</p>`
 }
 const buttons=Array.from(box.querySelectorAll('button'))
 function view(index){
  buttons.forEach((b,i)=>{b.setAttribute('aria-checked',String(i===index));b.tabIndex=i===index?0:-1})
  if(index===1)intervals();else if(ecology)annual();else paired()
 }
 buttons.forEach((b,i)=>{
  b.onclick=()=>view(i)
  b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();view(1-i);buttons[1-i].focus()}}
 })
 view(0)
}

