function renderModelFigure(el,e,lang,data){
  const central = e.id === 'CENTRAL-001'
  if (!central && e.id !== 'PHARM-001') return
  const t = (zh,en) => lang === 'zh' ? zh : en
  // Accept a single chart, a chart keyed by article ID, or a named pair.
  const d = data[e.id] ?? data[central ? 'central' : 'pharm'] ?? data
  const pct = x => `${+x.toFixed(2)}%`
  const f2 = n => n.toFixed(2)
  const options = central ? [] : [...d.cases].sort((a,b) => a.f-b.f)
  const names = central ? t(['最外层','第二层','外两层'],['Outer','Second','Both']) : options.map(a => pct(a.f*100))
  const title = central ? t('AQP4 阵列位置','AQP4 lattice positions') : t('缬沙坦的 1B3 份额','Valsartan uptake via 1B3')
  const group = central ? t('计入哪些位置','Layers to count') : t('缬沙坦经两种载体摄取的部分中，1B3 所占份额','OATP1B3 share of valsartan uptake via the two carriers')
  el.className = 'field-plot model-fig'
  el.innerHTML = `<div class="field-top"><strong>${title}</strong>
    <div role="radiogroup" aria-label="${group}">${names.map((s,i) =>
      `<button type="button" role="radio" data-n="${i}">${s}</button>`).join('')}</div></div>
    <div class="field-inner"></div><div class="mf-sr" role="status" aria-atomic="true"></div>`
  const inner = el.querySelector('.field-inner')
  const announce = msg => { el.querySelector('.mf-sr').textContent = msg }
  const buttons = Array.from(el.querySelectorAll('[role=radio]'))
  const note = s => `<div class="field-note">${s}</div>`
  const headline = s => `<div class="mf-model"><b>${t('模型推演','Model only')}</b><span>${s}</span></div>`
  let zone = central ? 0 : d.zones.length-1

  function lattice(view){
    const first = view !== 1, second = view !== 0
    const count = a => (first ? a.rim : 0) + (second ? a.second : 0)
    const fractions = d.geometry.map(a => count(a)*100/a.total)
    const diff = +(fractions[1]-fractions[0]).toFixed(2)
    const summary = t(`长方形阵列多出 ${count(d.geometry[1])-count(d.geometry[0])} 个所选位置，占比高 ${diff} 个百分点。`,
      `The elongated array has ${count(d.geometry[1])-count(d.geometry[0])} more selected positions, a difference of ${diff} percentage points.`)
    const key = (display,css,label) => display ? `<span><i class="mf-cell ${css}"></i>${label}</span>` : ''
    const panel = (a,i) => {
      const cells = Array.from({length:a.total},(_,k) => {
        const x = k%a.cols, y = Math.floor(k/a.cols)
        const layer = Math.min(x,y,a.cols-1-x,a.rows-1-y)
        const css = first && layer === 0 ? 'mf-rim' : second && layer === 1 ? 'mf-next' : ''
        return `<i class="mf-cell ${css}"></i>`
      }).join('')
      return `<div class="mf-array" style="--cols:${a.cols}">
        <div class="mf-shape">${a.rows} × ${a.cols}</div>
        <div class="mf-mat" aria-hidden="true"><div class="mf-squares">${cells}</div></div>
        <div class="mf-total"><b>${pct(fractions[i])}</b><span>${count(a)} / ${a.total}</span></div></div>`
    }
    inner.innerHTML = headline(t('每格代表一个 AQP4 四聚体。','One square per AQP4 tetramer.')) +
      `<div class="mf-keys">
        ${key(first,'mf-rim',t('最外层','Outer layer'))}
        ${key(second,'mf-next',t('第二层','Second layer'))}
        ${key(true,'',t('未计入','Excluded'))}
      </div><div class="mf-arrays">${d.geometry.map(panel).join('')}</div>
      <div class="mf-result">${summary}</div>` +
      note(t('至少有一条边朝外的格子构成最外层。移除它们后露出第二层。百分比只统计位置，延长尾在哪里、多少与支架结合仍未知。',
        'Squares with an exposed side form the outer layer. Removing it reveals the second. Percentages count positions only. Tail locations and scaffold binding remain unknown.'))
    announce(`${names[view]} · ${fractions.map(pct).join(' / ')}. ${summary}`)
  }

  function clearance(i){
    const a = options[i], zones = d.zones
    const last = zones.length-1
    const high = Math.ceil(Math.max(...a.carrier,...a.mixed))
    const steps = high === 2 ? 4 : high-1
    const tx = j => j*100/last
    const ty = n => (high-n)*100/(high-1)
    const tick = j => {
      const v = high-(high-1)*j/steps
      return `<div class="mf-line" style="top:${j*100/steps}%"><span>${+v.toFixed(2)}</span></div>`
    }
    const ticks = Array.from({length:steps+1},(_,j)=>tick(j)).join('')
    const series = ['carrier','mixed']
    const labels = t(['仅按载体','加入被动扩散'],['Carriers only','With passive diffusion'])
    const points = key => a[key].map((n,j)=>`${tx(j)},${ty(n)}`).join(' ')
    const reduction = (100*(1-a.mixed[last]/a.carrier[last])).toFixed(1)
    const result = t(`第 6 区的比值从 ${f2(a.carrier[last])} 降至 ${f2(a.mixed[last])}，低 ${reduction}%。`,
      `In zone 6 the ratio falls from ${f2(a.carrier[last])} to ${f2(a.mixed[last])}, a ${reduction}% drop.`)
    const drugRatio = t('替米沙坦 / 缬沙坦初始摄取清除率之比，门周设为 1。',
      'Initial uptake clearance, telmisartan / valsartan. Zone 1 is set to 1.')
    const sliderName = t('查看肝小叶分区，左右方向键切换','Inspect liver zones using the left and right arrow keys')
    const caveat = a.lot === 'OJE' ? t('OJE 批次无法估计替米沙坦的载体份额，图中沿用上述假设。','The OJE study could not assign telmisartan to either carrier. This curve retains the assumption above.') : ''
    inner.innerHTML = headline(drugRatio) +
      `<div class="mf-read"><b></b>${series.map((key,k)=>`<span class="mf-${key}"><i aria-hidden="true"></i>${labels[k]}<strong></strong></span>`).join('')}</div>
       <div class="mf-frame">
         <div class="mf-slider" role="slider" tabindex="0" aria-label="${sliderName}" aria-valuemin="${zones[0]}" aria-valuemax="${zones[last]}" aria-orientation="horizontal">
           <div class="mf-graph" aria-hidden="true">
             ${ticks}<div class="mf-guide"></div>
             <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
               ${series.map(key=>`<polyline class="mf-${key}" vector-effect="non-scaling-stroke" points="${points(key)}"/>`).join('')}
             </svg>
             ${series.map(key=>a[key].map((v,j)=>`<i class="mf-dot mf-${key}" data-zone="${j}" style="left:${tx(j)}%;top:${ty(v)}%"></i>`).join('')).join('')}
             ${zones.map((z,j)=>`<span class="mf-index" data-zone="${j}" style="left:${tx(j)}%">${z}</span>`).join('')}
           </div>
         </div>
         <div class="mf-direction"><span>${t('门周','Periportal')}</span><span class="mf-hint" aria-hidden="true">${t('点选分区查看数值','Select a zone to inspect')}</span><span>${t('中央静脉旁','Pericentral')}</span></div>
       </div>
       <div class="mf-result">${result}</div>` +
      note(t(`两条曲线都假设替米沙坦的主动摄取依赖 1B3。缬沙坦还经 1B1 摄取，按钮改变两者中 1B3 的份额（批次 ${a.lot}）。绿色实线把被动扩散均分到六区，因此在 1B3 稀少的门周影响更大。`,
        `Both curves assume active telmisartan uptake depends on 1B3. Valsartan also uses 1B1. The buttons vary the share via 1B3 (lot ${a.lot}). The solid line spreads passive clearance evenly across zones, so its contribution matters most near the portal tract where 1B3 is scarce.`) +
        (caveat ? ` <b>${caveat}</b>` : '') +
        t(' 纵轴随情景调整。',' The vertical scale adjusts to each scenario.'))
    const slider = inner.querySelector('.mf-slider')
    const graph = inner.querySelector('.mf-graph')
    const markers = Array.from(graph.querySelectorAll('[data-zone]'))
    const readouts = Array.from(inner.querySelectorAll('.mf-read strong'))
    const zoneLabel = inner.querySelector('.mf-read b')
    function select(j){
      zone = Math.max(0,Math.min(j,last))
      const label = t(`第 ${zones[zone]} 区`,`Zone ${zones[zone]}`)
      zoneLabel.textContent = label
      graph.style.setProperty('--mf-x',tx(zone)+'%')
      markers.forEach(m=>m.classList.toggle('mf-active',+m.dataset.zone===zone))
      slider.setAttribute('aria-valuenow',zones[zone])
      const values = series.map((key,k)=>{
        const value = f2(a[key][zone])
        readouts[k].textContent = value
        return `${labels[k]} ${value}`
      })
      slider.setAttribute('aria-valuetext',[label,...values].join(', '))
    }
    function atPointer(ev){
      const {left,width}=graph.getBoundingClientRect()
      if(width)select(Math.round(last*(ev.clientX-left)/width))
    }
    slider.onpointerdown = ev => {
      if(!ev.isPrimary || ev.button!==0)return
      slider.focus({preventScroll:true})
      atPointer(ev)
    }
    slider.onpointermove = ev => {
      if(ev.isPrimary && (ev.pointerType==='mouse' || ev.buttons===1))atPointer(ev)
    }
    slider.onkeydown = ev => {
      const target = {ArrowRight:zone+1,ArrowUp:zone+1,ArrowLeft:zone-1,ArrowDown:zone-1,Home:0,End:last}[ev.key]
      if(target===undefined)return
      ev.preventDefault()
      select(target)
    }
    select(zone)
    announce(`${names[i]} · ${result} ${caveat}`)
  }

  function show(i){
    buttons.forEach((button,n)=>{
      button.setAttribute('aria-checked',String(i===n))
      button.tabIndex = i===n ? 0 : -1
    })
    if(central)lattice(i)
    else clearance(i)
  }
  buttons.forEach((button,i)=>{
    button.onclick = ()=>show(i)
    button.onkeydown = ev => {
      const n = buttons.length
      const to = {ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:n-1}[ev.key]
      if(to===undefined)return
      ev.preventDefault()
      const j = (to+n)%n
      show(j)
      buttons[j].focus()
    }
  })
  show(central ? 0 : Math.max(0,options.findIndex(a=>a.f===0.49)))
}
