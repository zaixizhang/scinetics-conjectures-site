'use strict'
function displaySections(){
 const ids=['summary','evidence','followups','data','references','related']
 if(active?.frontier||BOUNDARIES[active?.id])ids.splice(2,0,'review')
 return ids
}
function sectionTitles(){
 const titles=contents()
 if(active?.frontier||BOUNDARIES[active?.id])titles.splice(2,0,t('文献查重','Prior work'))
 return titles
}
function auditFile(){
 return files([[t('检索式、题录与审阅记录','Queries, records and review notes'),'literature.zip','ZIP']])
}
function priorityReview(e){
 if(e.frontier)return frontierReview(e)
 const v=BOUNDARIES[e.id]
 if(!v)return ''
 const labels=t(['已有研究','新增预测','主要疑点'],['Prior work','Prediction','Main caveat'])
 return `<section class="piece prior" id="review">
 <h2>${t('文献查重','Prior work')}</h2>
 <dl>${v[lang].map((p,i)=>`<div><dt>${labels[i]}</dt><dd>${prose(p)}</dd></div>`).join('')}</dl>
 <details class="query-notes"><summary>${t('查看检索式','Review searches')}<span class="hit-count">PubMed · ${v.count} ${t('条题录','records')}</span></summary>
 <p class="credit">${t('检索于 2026 年 12 月 20 日。同一编号只计一次。命中数指初筛范围，不能证明首创。点击检索式可在 PubMed 重查。','Retrieved December 20, 2026. Counts cover unique PubMed IDs in this screen. They do not establish priority. Select a query to rerun it in PubMed.')}</p>
 ${v.q.map(([q,c],i)=>`<div class="query-log"><span>Q${i+1} · ${c} ${t('条','results')}</span>${external('https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(q),q)}</div>`).join('')}
 <p class="credit">${t('题录以统一检索口径计算。定向补查、原始数据及勘误单列于正文和资料包。','The common index counts only the displayed queries. Further sources, corrections and separate searches appear in the article and study pack.')}</p>
 ${auditFile()}</details></section>`
}
function reviewOverview(){
 const chosen=entries.filter(e=>BOUNDARIES[e.id]&&!e.draft)
 const held=entries.find(e=>e.draft)
 return `<h2 id="review-methods">${t('一条猜想，新在哪里？','What does a conjecture add?')}</h2>
 <p>${t('查重从最接近的论文开始。先写出前人已经解释的现象，再看两种机制会在哪项具体读数上给出不同预测。若已有研究已经回答了这个问题，或只换一个名称就能得到同一结论，就把题目放回审阅记录。','We start with the closest papers and identify what they already explain. We then look for a specific observation that competing mechanisms predict differently. We set aside questions that earlier work has already answered, including results that differ only in terminology.')}</p>
 <p>${t(`本轮对第一章的七篇猜想和一篇待审问题做了 ${REVIEW_TOTALS.nq} 次 PubMed 检索。按 PMID 去重后共 ${REVIEW_TOTALS.np} 条题录。重点阅读最接近的研究和反例，补查原始数据、预印本及勘误。没有逐篇阅读全文，也无法排除尚未收录的先例。`,`Across seven mechanistic conjectures and one candidate, ${REVIEW_TOTALS.nq} PubMed queries returned ${REVIEW_TOTALS.np} unique identifiers. We focused on the nearest studies and potential counterexamples, including data supplements, preprints and corrections. We did not review every full text or exclude unpublished precedents.`)}</p>
 <div class="review-links">${chosen.map(e=>`<a href="${idUrl(e)}"><b>${e.id}</b><span>${esc(e.short)}</span></a>`).join('')}</div>
 ${auditFile()}
 <h3>${t('为什么有一篇还在审阅？','Why hold one question back?')}</h3>
 <p>${t('基因编辑治疗随访中，关于脾功能和网织红细胞计数的解释已有先例。后来提出的红细胞年龄问题，也有一部分被模型研究覆盖。我们只保留一个仍缺配对数据的比较，供继续审阅。','Existing studies already discuss splenic function and reticulocyte counts after gene editing therapy. A model also anticipates part of the red cell age effect. We retain a narrower comparison that lacks paired data for further review.')}</p>
 ${row(held,true)}`
}
function renderStudy(el,e,lang){
 const d=NEW_STUDIES.find(it=>it[lang].id===e.id).data
 if(e.id==='CENTRAL-001'||e.id==='PHARM-001')return renderModelFigure(el,e,lang,d)
 const skin=e.id==='GENOME-001'
 const tabs=skin?t(['包膜厚度','回复斑'],['Thickness','Spots']):t(['空泡比例','细胞寿命'],['Pit counts','Lifespan'])
 const heading=skin?t('两项皮肤研究','Two skin studies'):t('两项独立的血液研究','Separate blood studies')
 const btns=tabs.map((name,i)=>`<button role="radio" type="button" aria-checked="${!i}">${name}</button>`).join('')
 el.className='field-plot mechanisms observations'
 el.innerHTML=`<div class="field-top"><strong>${heading}</strong><div role="radiogroup" aria-label="${t('图表视图','Chart view')}">${btns}</div></div><div class="field-inner" aria-live="polite"></div>`
 const buttons=qsa('button',el)
 function set(n){
   buttons.forEach((b,i)=>{b.setAttribute('aria-checked',String(n===i));b.tabIndex=i===n?0:-1})
   let chart='',note='',cap=''
   const bars=(vals,names,unit,max,dec=1)=>vals.map((v,i)=>`<div class="comp-line ${i?'warm-line':''}"><span>${esc(names[i])}</span><div class="comp-track"><i style="width:${100*v/max}%"></i></div><b>${v.toFixed(dec)}${unit}</b></div>`).join('')
   if(skin&&n===0){
     cap=t('患病皮肤的角质细胞蛋白包膜厚度','Cornified envelope thickness in affected skin')
     chart=bars(d.layers.map(v=>v.nm),t(['角质层内层','角质层外层'],['Lower layer','Outer layer']),' nm',10,2)
     note=t('横轴从 0 到 10 nm。两层相差 3.05 nm，这项研究没有分别标出回复与未回复细胞。[2]','Bars run from 0 to 10 nm. The 3.05 nm difference compares two depths in affected skin. This study did not classify cells by reversion.[2]')
   }else if(skin){
     const r=d.mosaicism_cohort
     cap=t('携带 1q 拷贝数中性杂合性丢失的回复斑','Revertant spots with copy-neutral loss of heterozygosity on 1q')
     chart=r.spots_by_proband.map((count,i)=>`<div class="spots"><span>${t('患者 ','Subject ')}${i+1}</span><span aria-hidden="true">${'<i></i>'.repeat(count)}</span><b>${count} / ${count}</b></div>`).join('')
     note=t('每个圆代表一块被分析的回复斑。6 个斑块来自两位患者，尚无逐一标记的混合细胞边界资料。[1]','Each circle denotes a sampled spot. The six spots came from two individuals. No paired cell-boundary observations were reported.[1]')
   }else if(!n){
     cap=t('脾切除者不同密度的红细胞','Red cell fractions after splenectomy')
     chart=bars(d.density.map(v=>v.pct),t(['低密度组','高密度组'],['Less dense','Denser']),'%',50)
     note=t('刻度范围为 0–50%。两组相差 14.6 个百分点。密度受脱水等因素影响，不能直接换算成细胞年龄。[4][5]','Scale 0–50%. The groups differ by 14.6 percentage points. Hydration affects density, so it cannot be translated directly into cell age.[4][5]')
   }else{
     cap=t('同种异体移植研究中的平均红细胞寿命','Mean red cell lifespan in an allogeneic transplant study')
     chart=bars(d.survival.map(v=>v.days),t(['移植前组','移植后组'],['Before','After']),t(' 天',' d'),120)
     note=t('刻度范围为 0–120 天。移植前组 6 人，移植后组 5 人。不能把两组均值之差视为基因编辑治疗的效果。[6]','Scale 0–120 days. Six people were studied before transplantation and five after. This contrast does not estimate an effect of gene editing.[6]')
   }
   qs('.field-inner',el).innerHTML=`<div class="comp-group"><b>${cap}</b>${chart}</div><p class="field-note">${prose(note)}</p>`
 }
 buttons.forEach((b,i)=>{
   b.onclick=()=>set(i)
   b.onkeydown=event=>{
     if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return
     event.preventDefault()
     const n=event.key==='Home'?0:event.key==='End'?1:1-i
     set(n);buttons[n].focus()
   }
 })
 set(0)
}

