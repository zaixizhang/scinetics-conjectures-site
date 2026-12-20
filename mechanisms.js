
/* Figures based on the published observations, separate from conjectured effects. */
function mechanismEntries(lang){
 return MECHANISMS.map(m=>m[lang])
}
function renderMechanism(el,e,lang){
 const data=MECHANISMS.find(m=>m[lang].id===e.id).data
 const tr=(z,en)=>lang==='zh'?z:en
 const sign=v=>(v>0?'+':'')+v.toFixed(2).replace('-','−')
 const note=s=>`<p class="field-note">${s}</p>`
 const track=(label,value,frac,style='')=>`<div class="comp-line ${style}"><span>${label}</span><div class="comp-track"><i style="width:${frac}%"></i></div><b>${value}</b></div>`
 const fields={
 'CELL-001':{
   title:'SLC25A14 · UCP5', controls:tr(['表达量','参照基因校正'],['Expression','Ratios']),
   view:i=>{
     const names=tr(['纤毛细胞','对照细胞'],['Ciliated','Comparator'])
     return (i?`<div class="gene-table"><div class="gene-line"><b>${tr('组织','Tissue')}</b><span>CS</span><span>TOMM20</span><span>VDAC1</span></div>
     ${data.rows.map(r=>`<div class="gene-line"><b>${r[lang]}</b>${['CS','TOMM20','VDAC1'].map(g=>`<span>${r.adjusted[g].toFixed(2)}×</span>`).join('')}</div>`).join('')}</div>`:
      data.rows.map(r=>`<div class="comp-group"><div class="period-label"><b>${r[lang]}</b><strong>${r.fold.toFixed(2)}×</strong></div>
      ${track(names[0],r.ciliated.toFixed(1),r.ciliated*2)}${track(names[1],r.comparison.toFixed(1),r.comparison*2,'warm-line')}</div>`).join(''))+
     note(i?tr('每列分别以一种参照基因作分母，再比较纤毛细胞与对照细胞的比值。转录本比值不能替代线粒体数量或功能测量。','Each column normalizes SLC25A14 to a different reference gene before comparing cell types. RNA ratios do not measure mitochondrial number or function.'):tr('横条共用 0–50 nCPM 刻度。前三组与相应分泌细胞比较，最后一组与吸收细胞比较。','Bars share a 0–50 nCPM scale. Comparators are secretory cells for the first three tissues and absorptive cells for the last.'))
    }},
 'PHYS-001':{
  title:tr('既往光照与视觉反应','Prior light and visual responses'),
  controls:tr(['瞳孔收缩','视网膜细胞'],['Pupil','Retinal cells']),
  view:i=>{
   if(i)return `<div class="comp-group"><b>${tr('光灭后，细胞反应持续多久？','How long do cells respond after light offset?')}</b>${data.cells.map((c,k)=>track(c[lang],c.seconds.toFixed(1)+' s',c.seconds*2,k?'warm-line':'')).join('')}</div>`+note(tr('另一项研究中的离体人视网膜放电记录。两类细胞的反应时长之比约 1.97，无法直接换算为瞳孔恢复时间。[2]','Isolated human retina from a separate study. The response duration ratio of 1.97 does not establish a pupil recovery time.[2]'))
   return data.phases.map(r=>`<div class="comp-group"><div class="period-label"><b>${r[lang]}</b><strong>${tr('相差 ','Gap ')}${r.diff_pp.toFixed(2)}${tr(' 个百分点',' pp')}</strong></div>
    ${['red','blue'].map((key,k)=>`<div class="comp-line signed ${key}"><span>${tr(k?'先前蓝光':'先前红光',k?'Prior blue':'Prior red')}</span><div class="comp-track"><i style="left:${50+Math.min(0,r[key])/0.6}%;width:${Math.abs(r[key])/0.6}%"></i></div><b>${sign(r[key])}%</b></div>`).join('')}</div>`).join('')+note(tr('中线为零，两端为 −30% 和 +30%。各自以先前的参考反应为基准。光灭后的保留比例还没有实测值。','The center line marks zero, with a range of −30% to +30%. Each group has its own reference response. The proposed retention ratio remains unmeasured.'))
  }},
 'PLANT-001':{
   title:tr('花芽的去向 · 2024','Bud outcomes · 2024'),
   controls:tr(['两地比较','未开花芽'],['Sites','Unopened buds']),
   view:i=>{
    if(i)return `<div class="comp-group"><b>${tr('鹿儿岛 KGS2 · 60 个未开花芽','Kagoshima KGS2 · 60 unopened buds')}</b>
    ${data.KGS2_unopened.map((item,k)=>track(item[lang],item.n+' / 60',item.pct_of_unopened,k?'':'warm-line')).join('')}</div>`+note(tr('51 个芽脱落，占未开花芽的 85%，占全部 129 个花芽的 39.5%。这两种比例回答不同的问题。','The 51 dropped buds represent 85% of unopened buds and 39.5% of all 129 buds.'))
    return `<div class="field-key"><span><i></i>${tr('曾开放','Opened')}</span><span><i class="warm"></i>${tr('未开放','Unopened')}</span></div>`+data.sites.map(r=>`<div class="comp-group"><div class="period-label"><b>${r[lang]} · ${r.code}</b><strong>${tr('开放率 ','Opened ')}${r.opened_pct.toFixed(1)}%</strong></div><div class="stacked"><div style="width:${r.opened_pct}%"></div></div><div class="stack-label"><span>${r.opened} / ${r.buds}</span><span>${r.unopened} / ${r.buds}</span></div></div>`).join('')+note(tr('两地的花芽开放率相差 44.47 个百分点。观测点只有两处，无法据此分离温度和其他地点差异。','Opening rates differed by 44.47 percentage points. Two sites cannot disentangle temperature from other local differences.'))
   }}
 }
 const f=fields[e.id]
 el.className='field-plot mechanisms'
 el.innerHTML=`<div class="field-top"><strong>${f.title}</strong><div role="radiogroup" aria-label="${tr('图表视图','Chart view')}">${f.controls.map(label=>`<button role="radio">${label}</button>`).join('')}</div></div><div class="field-inner"></div>`
 const buttons=Array.from(el.querySelectorAll('button'))
 const view=n=>{
   buttons.forEach((b,i)=>{b.setAttribute('aria-checked',String(n===i));b.tabIndex=i===n?0:-1})
   el.querySelector('.field-inner').innerHTML=f.view(n).replace(/\[(\d+)\]/g,token=>prose(token))
 }
 buttons.forEach((b,i)=>{
   b.onclick=()=>view(i)
   b.onkeydown=event=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return
    event.preventDefault()
    const n=event.key==='Home'?0:event.key==='End'?1:1-i
    view(n);buttons[n].focus()
   }
 })
 view(0)
}

