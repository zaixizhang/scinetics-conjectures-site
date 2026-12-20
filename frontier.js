'use strict'
function frontierEntries(language){
 const zh=language==='zh'
 const reference={
   GENETICS:['GENOME-001','CENTRAL-001'],PALEO:['BIO-001','PLANT-001'],
   CLINICAL:['PHYS-001','PHARM-001'],SPATIAL:['GENOME-001','RNA-003']
 }
 return window.FRONTIER.map(d=>{
   const a=d[language],k=d.id.split('-')[0]
   const labels={
    GENETICS:zh?['染色体融合','重组']:['Chromosome fusion','Recombination'],
    PALEO:zh?['菊石','壳体修复']:['Ammonites','Shell repair'],
    SPATIAL:zh?['糖尿病肾病','空间邻域']:['Diabetic kidney disease','Cellular neighborhoods'],
    CLINICAL:zh?['睡眠医学','心电图']:['Sleep medicine','ECG']
   }
   const extra=k==='CLINICAL'?(zh?'研究问题不用于诊断、治疗或评估个人风险。':'This question does not guide diagnosis, treatment or personal risk assessment.'):
    k==='SPATIAL'?(zh?'随附复算展示一个反例，即使最大空段缩短，信号总覆盖率也可以降低。':'A worked counterexample shows that a shorter maximum gap can coexist with less total coverage.'):
    k==='PALEO'?(zh?'两项相关前作仅核到摘要。':'Two related sources were assessed at abstract level only.'):
    (zh?'若要重查补充表，核对脚本需要 pypdf 和联网访问 Europe PMC。':'The table audit uses pypdf and downloads supplementary files from Europe PMC.')
   return {id:d.id,key:k.toLowerCase(),chapter:6,frontier:true,source:d,details:a,short:a.title,title:a.title,
    topics:[a.field,...labels[k]],status:a.field+(zh?' · 候选预测':' · Candidate'),significance:a.significance,
    summary:[a.claim],caption:a.chartNote,proofs:a.proofs,questions:a.questions,refs:a.refs,related:reference[k],
    note:(zh?'资料包收录中英条目、定向查重记录和数字核对脚本。尚无独立数据验证预测。':'The download contains the bilingual entry, search notes and a numerical check. Independent validation is pending.')+' '+extra,
    files:[[zh?'候选稿、查重记录与复核脚本':'Candidate, search notes and checks',k.toLowerCase()+'.zip','ZIP']]}
 })
}
function frontierReview(e){
 const a=e.details
 return `<section class="piece prior" id="review"><h2>${t('文献查重','Prior work')}</h2>
 <dl><div><dt>${t('新增判断','What is new')}</dt><dd>${prose(a.delta)}</dd></div><div><dt>${t('推翻条件','Falsification')}</dt><dd>${prose(a.falsify)}</dd></div></dl>
 <details class="query-notes"><summary>${t('查看检索式','Review the searches')}<span class="hit-count">${e.source.queries.length} ${t('组定向检索','targeted searches')}</span></summary>
 <p class="credit">${t('2026 年 12 月 20 日。检索范围见下方资料包。点击可用同一关键词在 Google Scholar 补查。遗漏的论文、预印本及未发表工作仍可能包含相同预测。','20 December 2026. See the study pack for coverage. Select a query to extend the search in Google Scholar. Unindexed papers, preprints and unpublished work can still overlap.')}</p>
 ${e.source.queries.map((q,i)=>`<div class="query-log"><span>Q${i+1}</span>${external('https://scholar.google.com/scholar?q='+encodeURIComponent(q),q)}</div>`).join('')}</details></section>`
}
function comparison(e){
 const g='#145f56',w='#a2472a',ash='#dedfd6'
 const label=(x,y,v,c=g)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${v}</text>`
 const line=(x,y,u,v)=>`<path class="flow-path" d="M${x} ${y}L${u} ${v}" stroke="${g}" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/>`
 const box=(x,y,b,h,fill)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${Math.min(7,b/3)}" fill="${fill}"/>`
 let title,detail,svg
 if(e.key==='genetics'){
  title=t('同源区段的排序会翻转吗？','Will the two windows switch rank?')
  detail=t('示意图把两段长度相加，中点 M 与连接处长侧 J 相隔约 2.40 Mb。精确位置仍需重新比对。','An idealized join puts midpoint M about 2.40 Mb from the junction next to J. The actual positions require alignment.')
  svg=label(85,34,t('瑞典 · 融合','Sweden · fused'))+box(36,50,322,17,ash)+box(358,50,200,17,'#c5d8d2')+box(291,43,13,31,g)+box(345,43,13,31,w)+label(295,32,'M')+label(353,32,'J',w)+label(480,34,'J > M',w)+
  line(297,79,297,127)+line(351,79,351,127)+box(36,131,322,17,ash)+box(291,124,13,31,g)+box(345,124,13,31,w)+label(139,177,t('加泰罗尼亚 · 未融合','Catalonia · unfused'))+label(480,146,'J < M',w)
 }else if(e.key==='paleo'){
  title=t('缺口深度相同，宽度不同','Same depth, different widths')
  detail=t('虚线表示受伤前的壳口。比较规则壳肋向缺口底部延伸的距离，图中未画出预测的修复结果。','Dashed lines mark the former aperture. The question is how far the ribs reach into each notch. Repair outcomes are unmeasured.')
  svg=[42,121].map((span,i)=>{
    const x=150+298*i,a=x-span/2,b=x+span/2
    return `<path d="M${x-115} 42H${a}V110Q${x} 141 ${b} 110V42H${x+115}V145H${x-115}Z" fill="#dbe9e3" stroke="${g}" stroke-width="2"/>`+
    line(a,42,b,42)+[62,80,98,116].map(y=>`<path d="M${x-107} ${y}Q${x-72} ${y+6} ${a-9} ${y} M${b+9} ${y}Q${x+72} ${y+6} ${x+107} ${y}" fill="none" stroke="#7ba297" stroke-width="3"/>`).join('')+
    `<path d="M${a} 31v-10M${a} 26H${b}M${b} 31v-10" stroke="${w}" stroke-width="2"/>`+label(x,176,i?t('宽缺口','Wide notch'):t('窄缺口','Narrow notch'))
  }).join('')
 }else if(e.key==='spatial'){
  title=t('同样八个细胞，两种周向分布','Eight cells, two arrangements')
  detail=t('橙色弧线为最长空段。保持数量和距离相同，只改变周向排列。空段较短并不保证信号覆盖更多。','Orange marks the longest gap. Distance and cell count are fixed. A shorter gap need not imply greater signal coverage.')
  svg=[[0,20,40,60,80,100,120,140],[0,38,81,124,167,210,254,297]].map((arr,i)=>{
   const x=147+300*i,point=(r,a)=>[x+r*Math.cos(a*Math.PI/180),82+r*Math.sin(a*Math.PI/180)]
   return `<circle cx="${x}" cy="82" r="50" stroke="#c5dad0" stroke-width="19" fill="none"/><path d="M${point(59,arr[7]).join(' ')}A59 59 0 ${i?0:1} 1 ${point(59,360).join(' ')}" fill="none" stroke="${w}" stroke-width="5" stroke-linecap="round"/>`+
    arr.map(a=>{const [cx,cy]=point(71,a);return `<circle cx="${cx}" cy="${cy}" r="6" fill="${g}"/>`}).join('')+
    label(x,89,i?'63°':'220°',w)+label(x,181,i?t('分散','Dispersed'):t('单侧聚集','Clustered'))
  }).join('')
 }else{
  title=t('第二次事件前有多久的间隔？','How long is the interval between events?')
  detail=t('间隔从第一次呼吸事件结束算至第二次开始。比较第二次氧降结束后 15 秒内的 T 波偏移。','Measure from the end of one respiratory event to the start of the next. Compare T-wave shifts in the 15 seconds after the second desaturation ends.')
  svg=[55,245].map((gap,i)=>{
   const y=55+i*90
   return box(30,y,126,20,g)+line(156,y+10,156+gap,y+10)+box(156+gap,y,126,20,w)+label(94,y-10,t('事件一','Event 1'))+label(218+gap,y-10,t('事件二','Event 2'),w)+label(156+gap/2,y-32,i?'60 ≤ Δt < 80 s':'10 ≤ Δt < 20 s','#444')
  }).join('')
 }
 return `<h3>${title}</h3><svg class="fc-drawing" viewBox="0 0 600 196" role="img" aria-label="${esc(title)}">${svg}</svg><p>${detail}</p>`
}
function mountFrontier(node,e){
 const d=e.source.chart,labels=t(d.labelsZh,d.labelsEn),unit=t(d.unitZh,d.unitEn),max=unit==='%'?100:Math.max(...d.values)
 const bars=`<h3>${esc(e.details.chartTitle)}</h3>${d.values.map((v,i)=>`<div class="fc-bar"><span>${esc(labels[i])}</span><div><i style="width:${100*v/max}%"></i></div><b>${v} ${esc(unit)}</b></div>`).join('')}<p>${t('每条从零起绘。图中数字仅对应已发表的观察。','Bars start at zero and show published observations only.')}</p>`
 node.innerHTML=`<div class="fc"><div class="fc-tabs" role="group" aria-label="${t('查看图解','Figure view')}"><button type="button" aria-pressed="true">${t('预测示意','Proposed contrast')}</button><button type="button" aria-pressed="false">${t('论文数据','Published data')}</button></div><div class="fc-view"></div></div>`
 const buttons=qsa('button',node)
 const set=i=>{
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
   qs('.fc-view',node).innerHTML=i?bars:comparison(e)
   node.nextElementSibling.innerHTML=i?prose(e.caption):t('示意图用于说明比较方法。选择“论文数据”可查看最接近的实测结果和出处。','The diagram illustrates the proposed comparison. Select “Published data” for contextual measurements and sources.')
 }
 buttons.forEach((b,i)=>b.onclick=()=>set(i));set(0)
}
