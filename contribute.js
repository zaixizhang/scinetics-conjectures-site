'use strict'
function agentLink(){
 return '<a class="agent-link" href="https://agent.scinetics.ai/welcome" target="_blank" rel="noopener noreferrer">Scinetics Agent <span aria-hidden="true">↗</span></a>'
}
function invitation(e){
 const tail=e?'/'+e.id:''
 return `<section class="join-note"><h2>${t(e?'一起检验这条猜想':'参与研究',e?'Help test this conjecture':'Contribute to the collection')}</h2>
 <p>${t('欢迎试用我们的 ','Try our ')}${agentLink()}${t('，提出新的预测或补充反例。有湿实验验证能力的实验室也可以报名，我们会协助对接计算研究团队。',' to propose a prediction or contribute counterevidence. Wet labs can register to meet computational research partners.')}</p>
 <div><a href="#/contribute/idea${tail}">${t('贡献猜想','Submit a conjecture')} ${arrow()}</a><a href="#/contribute/lab${tail}">${t('实验室报名','Register a wet lab')} ${arrow()}</a></div></section>`
}
function joinDrawing(){
 return `<svg class="join-drawing" viewBox="0 0 330 93" fill="none" aria-hidden="true">
 ${[0,1].map(n=>`<g stroke="${n?'#ad502f':'#0a665d'}" ${n?'transform="translate(330 0) scale(-1 1)"':''}>
 ${Array.from({length:9},(_,i)=>`<path d="M5 ${6+i*10} C 72 ${6+i*10},91 ${62-i*4},165 46" stroke-opacity="${.42+i*.065}" stroke-width="1.15"/><path class="join-pulse" d="M5 ${6+i*10} C 72 ${6+i*10},91 ${62-i*4},165 46" stroke-width="1.7" stroke-dasharray="5 45" stroke-dashoffset="${i*7}"/><circle cx="5" cy="${6+i*10}" r="1.45" fill="currentColor"/>`).join('')}</g>`).join('')}
 <circle cx="165" cy="46" r="8" fill="var(--paper)" stroke="var(--green)"/><circle cx="165" cy="46" r="3" fill="var(--warm)"/></svg>`
}
function topicList(id,blank,selection=entries){
 return `<option value="">${blank}</option>`+selection.map(e=>`<option value="${esc(e.id)}" ${id===e.id?'selected':''}>${esc(e.id)}　${esc(e.short||e.title)}</option>`).join('')
}
const scienceLabels=()=>[
 ['title',t('标题','Title'),t('用一句话提出问题','Ask a question in one sentence'),150,4],
 ['claim',t('机制与预测','Mechanism and prediction'),t('你观察到了什么？哪一种机制能解释它，又能预测什么？','What did you observe? What mechanism could explain it, and what does it predict?'),1600,12],
 ['evidence',t('最近的前作与新意','Closest prior work and what is new'),t('请附 DOI、PMID 或公开链接，并说明前人尚未回答什么。','Cite a DOI, PMID or public link. What did that work leave open?'),1500,8],
 ['refute',t('什么结果会推翻猜想？','What would refute the conjecture?'),t('描述能让你改变判断的观察结果。','Describe a finding that would change your mind.'),800,6]]
const labLabels=()=>[
 ['lab',t('实验室与所属机构','Lab and institution'),t('研究组或平台的全称','Name of your group or facility'),180,2],
 ['focus',t('研究方向与验证能力','Expertise and validation capabilities'),t('概述研究体系、平台或可独立复核的观察类型。','Outline your research area, facilities or observations you can verify independently.'),1000,5],
 ['interest',t('希望参与什么问题？','What would you like to investigate?'),t('可以描述一个领域，或说明希望与哪类计算团队合作。','Describe a question or the type of computational partner you seek.'),900,4]]
function formField([name,label,hint,max,min],value='',type='text'){
 const area=max>300
 const attrs=`name="${name}" minlength="${min}" maxlength="${max}" required placeholder="${esc(hint)}"`
 return `<label class="join-field"><span>${label}</span>${area?`<textarea rows="3" ${attrs}>${esc(value)}</textarea>`:`<input type="${type}" ${attrs} value="${esc(value)}">`}</label>`
}
function contribute(){
 const [,,mode,id]=location.hash.split('/'),lab=mode==='lab',key=lab?'lab':'idea'
 const valid=entries.some(e=>e.id===id)?'/'+id:''
 const file=location.protocol==='file:'
 const teaser=lab?t('我们会根据研究方向和验证能力，寻找合适的计算研究团队。双方确认合作意向后，我们再协助对接。','We’ll look for computational teams that fit your expertise and introduce you once both sides agree.'):t('我们欢迎有公开证据、可以被推翻的生命科学猜想，也欢迎你提供反例，修正已有判断。','We welcome testable life science predictions grounded in public evidence, including counterexamples to existing conjectures.')
 return `<div class="join-wrap">
 <aside class="join-copy"><div class="eyebrow">Scinetics <i></i> Contribute</div><h1>${t('参与研究','Contribute')}</h1>
 <p>${t('从数据里看见一个疑问，或在实验室里找到答案。','Bring a question from your data or help answer one in the lab.')}</p>
 ${joinDrawing()}<div class="join-side"><h2>${t('从一个想法开始','Start with a question')}</h2>
 <p>${t('欢迎试用我们的 ','Try our ')}${agentLink()}${t('，梳理已有证据，提出更多可检验的猜想。投稿前，请逐条核对原始文献。',' to explore evidence and develop new conjectures. Check the original sources before submitting.')}</p></div>
 <div class="join-side"><h2>Dry–wet match</h2><p>${t('欢迎有湿实验验证能力的实验室报名。Scinetics 会根据双方意愿，协助计算研究者和实验团队建立联系。','Wet labs are invited to register. Scinetics helps computational researchers and experimental groups find one another, with mutual consent.')}</p></div>
 </aside>
 <section class="join-body"><nav class="join-tabs" aria-label="${t('参与方式','Contribution type')}">
 ${[['idea',t('贡献猜想','Submit an idea')],['lab',t('实验室报名','Register a lab')]].map(([k,v],i)=>`<a href="#/contribute/${k}${valid}" ${key===k?'aria-current="page"':''}><span class="m">0${i+1}</span>${v}</a>`).join('')}</nav>
 <div id="join-pane"><p class="join-teaser">${teaser}</p>
 ${file?`<a class="btn solid" href="${window.onlineSite}#/contribute/${key}${valid}">${t('前往在线表单','Open the online form')} ↗</a>`:`<form id="participate" data-kind="${key}" autocomplete="off" method="post">
 <label class="join-field"><span>${t('关联猜想','Related conjecture')} <small>${t('选填','Optional')}</small></span>
 <select name="topic">${topicList(id,lab?t('愿意探索不同方向','Open to suggestions'):t('提出新猜想','Propose a new conjecture'))}</select></label>
 ${(lab?labLabels():scienceLabels()).map(d=>formField(d)).join('')}
 <div class="join-pair">${formField(['contact',t('联系人','Contact name'),t('姓名或称呼','Name'),100,1])}${formField(['email',t('联系邮箱','Contact email'),'name@institute.edu',254,3],'','email')}</div>
 <div hidden><input tabindex="-1" name="trap" aria-hidden="true" autocomplete="off"></div>
 <p class="small-note">${t('请勿提交患者资料、个人基因序列、未授权数据或详细实验步骤。联系方式只填在专用栏。','Omit patient data, personal sequences, restricted material and detailed protocols. Keep contact details in their own fields.')}</p>
 <label class="privacy-check"><input type="checkbox" name="consent" required><span>${lab?t('我获授权代表实验室报名，同意 Scinetics 私下联系我评估合作意向。报名信息不公开，双方同意后再引荐。','I am authorized to register this lab and agree to private follow-up from Scinetics. Details stay private. Introductions require mutual consent.'):t('我有权提交这些材料，同意 Scinetics 联系我，并在审核后公开经编辑的科学摘要。联系人和邮箱不公开。','I have permission to submit this material. Scinetics may contact me and publish an edited scientific abstract after review. My name and email stay private.')}</span></label>
 <p class="form-error" role="alert"></p>
 <button class="btn solid" type="submit">${lab?t('提交实验室报名','Register my lab'):t('提交猜想','Submit conjecture')} ${arrow()}</button>
 </form>`}</div></section></div>`
}
function isPublicEdition(){return document.querySelector('meta[name="scinetics-edition"]')?.content==='public'}
async function deskFetch(path,data){
 const gh=isPublicEdition()
 if(gh&&!['submit','community'].includes(path))throw Error('signin')
 const endpoint=gh?'https://scinetics-conjectures.zz8680.chatgpt.site/api/':'/api/'
 const r=await fetch(endpoint+path,{cache:'no-store',credentials:gh?'omit':'same-origin',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(24000),...(data?{method:'POST',headers:{'Content-Type':'application/json','X-Scinetics-Form':'1'},body:JSON.stringify(data)}:{})})
 const result=await r.json()
 if(!r.ok)throw Error(result.error||'unavailable')
 return result
}
function formMessage(e){
 const key=e.message
 const desc=[...scienceLabels(),...labLabels(),['contact',t('联系人','Contact name')],['email',t('联系邮箱','Contact email')]].find(x=>x[0]===key)
 return desc?t('请检查「'+desc[1]+'」的格式与长度。','Check the format and length of “'+desc[1]+'”.'):({
 rate:t('提交较为频繁，请一小时后重试。','Submission limit reached. Please retry in an hour.'),
 personal:t('摘要中可能还有联系方式，请移除后再发布。','Please remove possible contact details from the abstract.'),
 conflict:t('记录已更新或仍有关联的实验室。请刷新，必要时先解除匹配。','The record changed or a lab is still paired. Refresh and check links.'),
 transition:t('当前状态已变化，请刷新后重试。','This status has changed. Please refresh.'),
 origin:t('请从本站重新打开表单。','Please reopen the form on this site.')
 })[key]||t('暂时无法确认提交结果。请保留内容，检查网络后重试。','Unable to confirm receipt. Keep your text and check the connection.')
}
function mountJoin(prev){
 const form=qs('#participate')
 if(!form)return
 if(prev)for(const [name,value] of prev){
   const f=form.elements.namedItem(name)
   if(f&&f.name!=='trap'){if(f.type==='checkbox')f.checked=true;else f.value=value}
 }

 form.onsubmit=async event=>{
   event.preventDefault()
   const button=qs('button[type=submit]',form),alert=qs('.form-error',form),lab=form.dataset.kind==='lab'
   if(button.disabled)return
   const payload=Object.fromEntries(new FormData(form))
   button.disabled=true;alert.textContent=t('正在提交…','Sending…')
   try{
     const r=await deskFetch('submit',{...payload,consent:payload.consent==='on',kind:form.dataset.kind})
     if(!form.isConnected)return
     const pane=qs('#join-pane')
     pane.innerHTML=`<div class="join-thanks"><div class="eyebrow">${icon('check')} ${esc(r.receipt)}</div><h2>${lab?t('报名已收到','Registration received'):t('猜想已提交','Conjecture received')}</h2><p>${lab?t('我们会先核对研究方向。如有合适的团队，会通过你填写的邮箱联系你，征得双方同意后再引荐。','We will review your interests and contact you if there is a potential match. Both parties must agree to an introduction.'):t('稿件已进入私密审核。我们会核对文献与预测，只有审核并确认发布的摘要才会公开。','Your submission is in the private queue. Only a reviewed abstract explicitly selected for publication can appear on the site.')}</p><p>${t('请保存上方回执编号，方便后续沟通。','Save the receipt number above for future correspondence.')}</p><a href="#/catalog" class="btn">${t('返回目录','Back to catalog')}</a></div>`
     pane.scrollIntoView({block:'start'})
   }catch(e){alert.textContent=formMessage(e);button.disabled=false}
 }
}
async function mountCommunity(){
 const box=qs('#community')
 if(!box||location.protocol==='file:')return
 try{
   const {items}=await deskFetch('community')
   if(items.length&&box.isConnected)box.innerHTML=`<section class="chapter"><header><span class="eyebrow">Community</span><h2>${t('社区来稿','Community contributions')}</h2></header>
   <p class="candidate-intro">${t('以下为经编辑审核的来稿摘要，科学主张仍待独立验证。','These edited proposals await independent validation.')}</p>
   ${items.map(d=>`<details class="proof"><summary>${esc(d.title)}</summary><div class="proof-body">${scienceLabels().slice(1).map(([key,name])=>`<h3>${name}</h3><p>${esc(d[key])}</p>`).join('')}</div></details>`).join('')}</section>`
 }catch{}
}
