
'use strict'
const qs=(s,root=document)=>root.querySelector(s)
const qsa=(s,root=document)=>Array.from(root.querySelectorAll(s))
function readStore(k,def){try{return JSON.parse(localStorage.getItem('scinetics.'+k))??def}catch{return def}}
function save(k,v){try{localStorage.setItem('scinetics.'+k,JSON.stringify(v));return true}catch{return false}}
let lang=readStore('lang','zh')==='en'?'en':'zh'
let entries=[], page, active, currentSection='summary', saved=new Set(readStore('saved',[]))
const t=(a,b)=>lang==='zh'?a:b
const $main=qs('#main'), dialog=qs('#overlay')
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const iconPaths={
  search:'<circle cx="10.7" cy="10.7" r="7.2"/><path d="m16 16 5 5"/>',
  book:'<path d="M12 6.1Q8 3 2 4v15q5.7-1.1 10 1.6 4.3-2.7 10-1.6V4q-5.9-1-10 2.1v14"/>',
  save:'<path d="M5.5 4q0-1 1-1h11q1 0 1 1v17L12 16.4 5.5 21Z"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16H3V4q0-1 1-1h11v1"/>',
  data:'<ellipse cx="12" cy="5" rx="8.3" ry="3"/><path d="M3.7 5v14c0 4 16.6 4 16.6 0V5M3.7 12c0 4 16.6 4 16.6 0"/>',
  link:'<path d="m14.3 12.6 1.1-1.1a4.8 4.8 0 1 1 6.8 6.8l-4.5 4.5a4.8 4.8 0 0 1-6.8-6.8" transform="translate(-2 -3)"/><path d="M9.7 11.4 8.6 12.5A4.8 4.8 0 1 1 1.8 5.7L6.3 1.2a4.8 4.8 0 0 1 6.8 6.8" transform="translate(2 3)"/>',
  expand:'<path d="M3.5 9V3.5H9m6 0h5.5V9m0 6v5.5H15m-6 0H3.5V15"/>',
  print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM16.5 11h1"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  pages:'<path d="M6 2.5h8l4.5 4.6v14.4H6zM14 3v5h4m-9 4h6m-6 4h6"/>'
}
const icon=(name,w=18)=>`<svg class="ico" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`
const external=(url,txt)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(txt)}</a>`
const idUrl=e=>'#/c/'+e.id
const roman=['','I','II','III','IV','V','VI']
function volume(language){
 const [scg,...rna]=makeEntries(language)
 const added=NEW_STUDIES.map(item=>item[language])
 return [scg,...added.filter(e=>!e.draft),...mechanismEntries(language),...otherFields(language),...rna,...frontierEntries(language),...added.filter(e=>e.draft)]
}
const chapter=i=>t(['','细胞与分子机制','植物物候','行为生态学','人体组织的基因表达','待审问题','跨领域候选'][i],['','Cellular and molecular mechanisms','Plant phenology','Behavioral ecology','Gene expression across tissues','Under review','New inquiries'][i])
const contents=()=>t(['摘要与图解','支持证据','后续问题','数据来源','参考文献','相关猜想'],['Summary','Supporting evidence','Potential follow-ups','Data','References','Related'])
let sections=[]
const date=()=>t('2026 年 12 月 20 日','December 20, 2026')
function ornament(){return `<div class="ornament" aria-hidden="true"><i></i></div>`}
function logo(){return `<a class="logo" href="#/" aria-label="Scinetics Conjectures"><img src="assets/scinetics.svg" alt="Scinetics" width="161" height="21"></a>`}
function navlinks(){
 return [['catalog',t('猜想目录','Catalog')],['methods',t('研究方法','Methods')],['about',t('关于项目','About')],['contribute',t('参与研究','Contribute')]].map(([val,label])=>`<a href="#/${val}" ${page===val?'aria-current="page"':''}>${label}</a>`).join('')
}
function mast(){
 qs('#mast').innerHTML=`<div class="mast-inner">${logo()}<span class="sep"></span>
 ${active?`<nav class="crumbs"><a href="#/catalog">${t('第一卷','Catalog I')}</a><span>/</span><button data-act="chapters">${active.frontier?chapter(6):active.draft?chapter(5):t('第 '+roman[active.chapter]+' 章','Chapter '+roman[active.chapter])} ${icon('down',14)}</button><span>/</span><b>${active.id}</b></nav>`:`<nav class="main-nav">${navlinks()}</nav>`}
 <div class="reader"><button class="find" data-act="search" aria-label="${t('搜索猜想','Search conjectures')}">${icon('search',19)}<span>${t('搜索猜想','Search conjectures')}</span><kbd>/</kbd></button>
 <span class="sep"></span><button data-act="lang" class="language" title="${t('Switch to English','切换到中文')}" aria-label="${t('Switch to English','切换到中文')}"><span ${lang==='zh'?'class="chosen"':''}>中</span><em>/</em><span ${lang==='en'?'class="chosen"':''}>EN</span></button>
 <button data-act="menu" class="menubtn" aria-label="${t('菜单','Menu')}">${icon('menu',21)}</button></div></div>`
 qs('.skip').textContent=t('跳转到正文','Skip to content')
 qs('#end').innerHTML=`<div class="end-inner"><div class="end-title"><img src="assets/scinetics.svg" alt="Scinetics" width="126" height="17"> Conjectures</div>
 <nav>${navlinks()}<button data-act="saved">${t('我的收藏','Saved')}</button></nav>
 <span class="end-date">© 2026 Scinetics<button class="motion-switch" aria-pressed="${!!readStore('still',false)}">${motionText()}</button></span></div>`
}
function cover(){
 return `<figure class="cover"><div class="plate">
 <button class="art" data-act="art" aria-label="${t('放大封面插画','Enlarge cover illustration')}">
 <img src="assets/cover.webp" alt="${t('青绿色分泌细胞与橙红色颗粒构成的放射状组织插画','An illustration of teal secretory cells and vermilion granules arranged in a rosette')}" width="1254" height="1254" fetchpriority="high"><span class="zoom">${icon('expand',19)}</span></button>
 <figcaption><a href="#/catalog"><div class="eyebrow">Catalog I <i></i> Life Sciences</div>
 <div class="cover-name">${t('生命的尺度','Scales of Life')}</div><div class="cover-date">December 2026</div></a></figcaption></div></figure>`
}
function home(){
 return `<section class="home"><div class="preface"><div class="greeting">
 <h1>Scinetics<br>Conjectures</h1>${ornament()}
 <div class="intro">${t('<p>核糖体越过终止密码子，蛋白质的去向会改变吗？<br class="desktop-break">皮肤能自行纠正遗传缺陷，斑块边缘也会恢复吗？</p><p>我们从公开数据中寻找尚未解释的生命现象，追问背后的生物学机制。每条猜想都列出支持证据、其他可能的解释，以及什么结果会推翻它。</p>','<p>Can reading past a stop codon change where a protein ends up? When skin corrects a genetic defect, what happens at the boundary?</p><p>We look for unexplained patterns in public life science data and ask which mechanisms could explain them. Each entry sets out the evidence, competing explanations and what would change our minds.</p>')}</div>
 <div class="actions"><a href="#/catalog" class="btn solid">${icon('book',18)}${t('浏览猜想','Browse catalog')}</a><a class="btn" href="#/contribute">${t('参与研究','Contribute')} ${arrow()}</a></div></div></div>
 ${cover()}</section>`
}
function row(e,compact=false) {
 return `<a class="entry-row ${compact?'compact':''}" href="${idUrl(e)}"><div class="row-meta"><b>${e.id}</b><span class="small-bar"></span>${esc(e.status)}${saved.has(e.id)?icon('save',14):''}</div><div class="row-title">${esc(compact?e.short:e.title)}</div></a>`
}
function chapterList(list){
 return Array.from(new Set(list.map(e=>e.chapter))).map(n=>`<section class="chapter" id="chapter${n}"><header><span class="eyebrow">${n===6?'New inquiries':n===5?'Research notes':'Chapter '+roman[n]}</span><h2>${chapter(n)}</h2></header>${n===6?`<p class="candidate-intro">${t('四个生命科学方向的候选预测。图中将待检验的比较和已发表的测量分开呈现。','Four life science proposals. The figures separate each proposed comparison from published observations.')}</p>`:''}${n===5?`<p class="candidate-intro">${t('下列问题尚缺能区分机制的数据，单独列出供审阅。','The following question lacks decisive data. It is listed separately for review.')}</p>`:''}${list.filter(e=>e.chapter===n).map(e=>row(e)).join('')}</section>`).join('')
}
function catalog(){
 return `<div class="catalog"><aside>${cover()}</aside><div class="index"><div class="index-head"><h1>${t('猜想目录','Contents')}</h1><div class="index-tools"><button data-act="chapters">${t('章节','Chapters')}${icon('down',14)}</button><button data-act="saved">${icon('save',17)}${t('收藏','Saved')} <span class="m">${saved.size}</span></button><button data-act="search">${icon('search',18)}${t('搜索','Search')}</button></div></div>
 ${chapterList(entries)}
 <div id="community"></div>${invitation()}
 <div class="reading-note"><p>${t('这些猜想仍需独立检验。初筛与复核记录见','These conjectures await independent tests. See the ')}<a href="#/methods">${t('研究方法','screening methods')}</a>${t('。','.')}</p></div>
 </div></div>`
}
function prose(str){
 return esc(str).replace(/\[(\d+)\]/g,(full,i)=>`<sup><button class="cite" data-ref="${i}" aria-label="${t('参考文献','Reference')} ${i}">${i}</button></sup>`)
}
function files(list){return `<ul class="files">${list.map(([label,src,type])=>`<li><a href="data/${src}" download="${src}">${icon(type==='CSV'?'data':'pages',17)}<span>${esc(label)}</span><span class="m">${type}</span></a></li>`).join('')}</ul>`}
function references(refs){return `<ol class="refs">${refs.map(([title,url,note],i)=>`<li id="ref${i+1}"><span class="m">${String(i+1).padStart(2,'0')}</span><div>${external(url,title)}<p>${esc(note)}</p></div></li>`).join('')}</ol>`}
function contentsNav(){
 return `<nav class="toc" aria-label="${t('本篇目录','Contents')}">${sectionTitles().map((label,i)=>`<button class="toc-item" data-jump="${sections[i]}"><span class="m">0${i+1}</span>${label}</button>`).join('')}</nav>`
}
function articleTools(e){
 return `<div class="article-tools"><div class="rail-heading">${t('阅读工具','Reading tools')}</div>
 <button class="save" data-act="save">${saveText(e)}</button>
 <button data-act="cite">${icon('copy')}${t('引用本条','Cite')}</button>
 <button data-act="link">${icon('link')}${t('复制链接','Copy link')}</button>
 <button data-act="print">${icon('print')}${t('打印全文','Print')}</button>
 ${e.id==='SCG2-001'?`<a href="data/Conjecture_001_SCG2.pdf" download="Conjecture_001_SCG2.pdf">${icon('pages')}${t('简报 PDF','Brief · PDF')}</a>`:''}
 <a href="#/contribute/idea/${e.id}">${icon('link')}${t('参与研究','Contribute')}</a>
 <div class="rail-heading versions">${t('版本记录','Versions')}</div><p>${date()}</p>
 <small>${e.draft?t('单列待审','Held for review'):e.id==='SCG2-001'?t('补充核对图 S10B','Figure S10B reviewed'):e.chapter===4?t('补充筛选敏感性分析','Sensitivity review'):t('首次收录','First edition')}</small></div>`
}
function saveText(e){return saved.has(e.id)?icon('check')+t('已收藏','Saved'):icon('save')+t('收藏','Save')}
function artLinks(e){
 const n=entries.indexOf(e),prev=entries[n-1], next=entries[n+1]
 return `<div class="adjacent"><a href="${prev?idUrl(prev):'#/catalog'}" ${prev?'title="'+esc(prev.short)+'"':''}>${arrow(true)}${prev?t('上一篇','Previous conjecture'):t('全部猜想','All conjectures')}</a><a href="${next?idUrl(next):'#/catalog'}" ${next?'title="'+esc(next.short)+'"':''}>${next?t('下一篇','Next conjecture'):t('全部猜想','All conjectures')}${arrow()}</a></div>`
}
function evidence(proofs){
 return proofs.map(([title,obs,lim,input,method,output],i)=>`<details class="proof"><summary><span class="m">0${i+1}</span><span>${esc(title)}</span></summary><div class="proof-body">
 <p>${prose(obs)}</p><p><strong>${t('局限','Limitations')}</strong>　${prose(lim)}</p>
 ${input?`<dl>${[input,method,output].map((v,k)=>`<dt>${t(['输入','分析','输出'],['Inputs','Analysis','Outputs'])[k]}</dt><dd>${prose(v)}</dd>`).join('')}</dl>`:''}
 </div></details>`).join('')
}
function article(e){
 const h=i=>`<h2>${contents()[i]}</h2>`
 return `<div class="article-layout">
 <aside class="rail left"><div class="stay">${contentsNav()}<div class="rail-heading">${t('研究主题','Topics')}</div>
 <div class="topics">${e.topics.map(z=>`<button data-topic="${esc(z)}">${esc(z)}</button>`).join('')}</div></div></aside>
 <div class="narrow-bar"><button data-act="toc">${icon('menu',16)}<span id="now">${contents()[0]}</span></button><button data-act="tools">${t('阅读工具','Tools')}${icon('down',15)}</button></div>
 <article class="paper">
 ${artLinks(e)}
 <section id="summary" class="paper-top">
 <div class="kicker"><span class="m">${e.id}</span><i></i>${esc(e.status)}</div>
 <h1>${esc(e.title)}</h1>${ornament()}
 <details open class="meaning"><summary>${t('若成立，有何意义？','Significance if true')}</summary><p>${prose(e.significance)}</p></details>
 <div class="abstract">${e.summary.map(x=>`<p>${prose(x)}</p>`).join('')}</div>
 <figure class="plot"><div id="plot"></div><figcaption>${prose(e.caption)}</figcaption></figure>
 </section>
 <section id="evidence" class="piece"><header>${h(1)}<button class="toggle-all" data-act="expand">${t('全部展开','Open all')}</button></header>${evidence(e.proofs)}</section>
 ${priorityReview(e)}
 <section id="followups" class="piece">${h(2)}${e.questions.map(([q,ans])=>`<h3>${esc(q)}</h3><p>${prose(ans)}</p>`).join('')}</section>
 <section id="data" class="piece">${h(3)}<p>${prose(e.note)}</p>${files(e.files)}
 ${(e.id==='SCG2-001'||e.chapter===4)?`<p class="credit">${credit()} ${e.id==='SCG2-001'?external(SCG_SOURCES['11'],'MassIVE · MSV000097810')+'.':''}</p><a class="inline" href="#/methods">${t('查看组织筛选记录','View tissue screening records')}</a>`:''}</section>
 <section id="references" class="piece">${h(4)}${references(e.refs)}</section>
 <section id="related" class="piece">${h(5)}${(e.related.length?e.related.map(id=>entries.find(o=>o.id===id)).filter(Boolean):entries.filter(o=>o!==e&&o.chapter>=3)).map(o=>row(o,true)).join('')}<a class="inline" href="#/catalog">${t('返回全部猜想','View full catalog')}</a></section>
 ${invitation(e)}
 ${artLinks(e)}
 </article>
 <aside class="rail right"><div class="stay">${articleTools(e)}</div></aside></div>`
}

function prettyId(k){
 const v=k.split('--').map(s=>s.split('-').join(' ')).map(s=>s[0].toUpperCase()+s.slice(1))
 return v.map(s=>lang==='zh'?ATLAS.names[s]||s:s).join(' · ')
}
function credit(){return t('图谱数据来自 ','Atlas data from ')+external('https://www.proteinatlas.org/','Human Protein Atlas')+t('，依据 ',' under ')+external('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+t(' 整理、翻译并重算。',' with translated labels and recalculated summaries.')}
function methods(){
 const states=t({review:'待评审',overlap:'组织已入队',size_later:'规模超限',effect_later:'差值未通过',conditional:'条件占比未通过'},{review:'In review queue',overlap:'Overlapping tissue',size_later:'Count ratio',effect_later:'Gap threshold',conditional:'Conditional share'})
 const opts=(nums,def)=>nums.map(v=>`<option value="${v}" ${v===def?'selected':''}>${def<2?v.toFixed(2):v}</option>`).join('')
 return `<article class="editorial methods"><div class="eyebrow">Scinetics · Methods</div>
 <h1>${t('猜想从哪里来？','How we select conjectures')}</h1>${ornament()}
 <p class="lede">${t('一个反常的观察，往往容得下好几种解释。我们保留能提出具体预测的猜想，同时记录什么结果会让它站不住脚。','A surprising pattern can have several explanations. We keep conjectures with specific predictions and spell out which observations would weaken them.')}</p>
 <h2>${t('让不同机制给出不同预测','Where mechanisms make different predictions')}</h2>
 <p>${t('一张染色图可以告诉我们信号出现在哪里，却未必能说明是哪种分子留下的。我们从读数本身出发，列出能产生相似读数的其他过程，再寻找它们预测不同的情形。','A stain can tell us where a signal appears while leaving the identity of the molecule unresolved. We start with the measurement, identify other processes that could produce it and ask when those explanations predict different outcomes.')}</p>
 <p><a href="#/c/SCG2-001">SCG2</a>${t(' 就是一个例子。若核内信号来自特定片段的保留，来自同一前体的其他片段就未必也在核内富集。若信号主要来自完整前体，仅凭抗体在前体上的位置，就不能推出这种分离。',' is one example. Selective retention of one product need not enrich another product of the same precursor. If staining mainly detects the intact precursor, however, the location of the antigen alone cannot establish this separation.')}</p>
 ${reviewOverview()}
 <h2>${t('用后来的观测检验早期的解释','Checking a prediction against later observations')}</h2>
 <p>${t('我们按时间把历史记录分成两部分。先从早期记录提出问题，写下判断标准，再看保留的年份。两部分来自同一个项目，仍可能共享站点、测量偏差和选题时的判断。','We split historical observations by time. We use early records to formulate a question and write down a test before scoring the remaining years. Both periods come from a single project and may share sites, measurement biases and choices made during exploration.')}</p>
 <p><a href="#/c/ECO-001">${t('樱花的满开时差','Cherry flowering times')}</a>${t('以同日始花的跨岛站点作比较，按年份等权。后期记录达到两项点预测，但区间仍覆盖零。',' compare stations across islands with the same first flowering date, giving each comparable year equal weight. The later period met both point targets, but the interval still includes zero.')}</p>
 <p><a href="#/c/BIO-001">${t('企鹅巢伴的氮同位素','Penguin isotope differences')}</a>${t('以同物种、同岛、同日的其他巢作对照，按巢等权。最后一年没有达到 10% 的目标，我们保留了这项未通过的检验。',' use nests of the same species, island and observation date as comparisons, giving each nest equal weight. We retain the failure to meet the 10% target in the last year.')}</p>
 <h2>${t('从 36 种人体组织开始','Starting with 36 human tissues')}</h2>
 <p>${t('第一卷的组织 RNA 筛选使用人类蛋白质图谱（HPA）v22、v24、v25 中同名的 36 种组织。一对组织只比较一次，共 630 对。每种组织的升高表达基因分为单组织富集（E）、成组富集（G）和组织增强（H），总数 N = E + G + H。','Our tissue RNA screen uses the 36 tissues common to Human Protein Atlas (HPA) v22, v24 and v25. Comparing each pair once gives 630 pairs. The total number of elevated genes N is the sum of tissue-enriched (E), group-enriched (G) and tissue-enhanced (H) genes.')}</p>
 <p>${t('每个组织的 N 至少为 150。用 v22 中 E/N 较高的一方作甲，另一方作乙。跨版本依次比较 E/N（甲减乙）、G/N（乙减甲），再看去掉 E 后的 G/(G+H)（乙减甲）。三项差值均以百分点计。','Each N must be at least 150. In v22, A is the tissue with higher E/N. Keep that ordering for all releases. Compare E/N (A minus B), G/N (B minus A), then G/(G+H) (B minus A) after excluding E. All gaps are in percentage points.')}</p>
 <h2>${t('改变门槛，哪些组织仍会入选？','Which pairs survive a change in thresholds?')}</h2>
 <p>${t('基准要求较大 N 不超过较小 N 的 1.25 倍，九个差值均不低于 5 个百分点。按最小差值从高到低选取组织对，每种组织只进入一次评审队列。下方可切换 49 组条件，观察每一步保留下来的配对。','At baseline the larger N is at most 1.25 times the smaller N, and all nine gaps must reach five points. Pairs are ranked by their weakest gap. Each tissue enters the review queue only once. Compare 49 settings to see how selection changes.')}</p>
 <div class="lab">
 <div class="lab-form"><label>${t('规模比上限','Ratio cap')}<select id="ratio">${opts(SENS.ratios,1.25)}</select></label><label>${t('最小差值（百分点）','Minimum gap (pp)')}<select id="gap">${opts(SENS.gaps,5)}</select></label><button class="inline" data-act="reset">${t('恢复基准','Reset')}</button></div>
 <div id="lab-result" aria-live="polite"></div></div>
 <p>${t('改变门槛可以检验名单对筛选规则的依赖程度。49 种设置都用了同一批计数，入选次数无法估计猜想成立的概率。三个图谱版本也可能复用样本。','Changing the thresholds probes how the rules shape the shortlist. All 49 settings reuse the same counts. Selection frequency cannot estimate the probability that a conjecture is true. The three atlas releases may also share samples.')}</p>
 <h2>${t('从组织线索到分子问题','From a tissue pair to a molecular question')}</h2>
 <p>${t('胰腺与垂体在 49 组中有 35 次满足数值条件，每次都因垂体先与胎盘配对而暂缓。回看这些暂缓记录，我们沿既有文献找到了 SCG2。它的亚细胞定位是另一个问题，需要片段和细胞类型层面的证据。','Pancreas and pituitary cleared the numerical screen in 35 settings but were always deferred because the pituitary had already paired with the placenta. Revisiting this pair led us through earlier literature to SCG2. Its localization is a separate question requiring fragment- and cell-specific evidence.')}</p>
 <details class="source-table"><summary>${t('查看基准条件下的 19 条初筛记录','Review the 19 baseline leads')}</summary>
 <p class="credit">${t('下表显示乙减甲的成组富集占比差，单位为百分点。改变上方门槛不会改写基准记录。','Values are differences in G/N (B minus A) in percentage points. This table preserves the baseline screen.')}</p>
 <div class="scroll-table"><table><thead><tr><th>${t('甲 · 乙','A · B')}</th><th>v22</th><th>v24</th><th>v25</th><th>${t('处理','Decision')}</th></tr></thead>
 <tbody>${ATLAS.pairs.map(a=>`<tr><td>${prettyId(a.id)}</td>${Object.values(a.versions).map(v=>`<td>${v.g.toFixed(2)}</td>`).join('')}<td>${states[a.state]}</td></tr>`).join('')}</tbody></table></div></details>
 <h2>${t('数据与复算','Data and reproducibility')}</h2><p>${t('阈值在观察数据后选定。组织筛选没有使用 Scinetics 27B，没有完成独立供体验证或文献首创性认证。其他章节的分析方法和数据单列于各篇正文。','Thresholds were chosen after inspecting the data. This screen did not use Scinetics 27B. Independent replication and literature priority remain open. The other chapters document their methods and datasets in each article.')}</p>
 ${files(entries.find(e=>e.chapter===4).files)}<p class="credit">${credit()} ${Object.entries(ATLAS.sources).map(([n,u])=>external(u,n)).join(' · ')}</p>
 <div class="actions"><a class="btn solid" href="#/catalog">${t('浏览猜想','Browse catalog')}</a></div></article>`
}
function renderLab(){
 const v=SENS.grid.find(v=>v.max_ratio===+qs('#ratio').value&&v.min_pp===+qs('#gap').value)
 const labels=t(['全部配对','v22 规模可比','v22 差值达标','跨版本规模可比','跨版本差值达标','条件占比达标','去重后入队'],['All pairs','v22 count ratio','v22 gaps','Ratio across releases','Gaps across releases','Conditional share','Review queue'])
 const list=ids=>ids.map(id=>{
   const entry=entries.find(e=>e.key===id)
   return entry?`<a class="inline" href="${idUrl(entry)}">${prettyId(id)}</a>`:prettyId(id)
 }).join(t('、',', '))||t('无','None')
 qs('#lab-result').innerHTML=`<ol class="stages">${v.counts.map((n,i)=>`<li><span>${labels[i]}</span><div><i style="width:${100*Math.sqrt(n/630)}%"></i></div><b class="m">${n}</b></li>`).join('')}</ol>
 <p class="credit">${t('条长按数量的平方根缩放。','Bar lengths use a square-root scale.')}</p><p><b>${t('入队','Selected')}</b>　${list(v.selected)}</p><p><b>${t('因组织重复暂缓','Deferred for overlap')}</b>　${list(v.eligible.filter(id=>!v.selected.includes(id)))}</p>`
}
function about(){
 return `<article class="editorial"><div class="eyebrow">About the project</div><h1>Scinetics Conjectures</h1>${ornament()}
 <p class="lede">${t('同一个观察，可能支持几种解释。这本生命科学猜想集把它们放在一起，让读者判断哪一项新证据最能区分它们。','A single observation can support competing explanations. This catalog brings them together so readers can judge which new observation would best distinguish them.')}</p>
 <h2>${t('怎样读一条猜想','Reading an entry')}</h2>
 <p>${t('先读“若成立，有何意义”，再看摘要和图。第一章、跨领域候选与待审问题还列出最接近的文献、新增预测和主要疑点。正文中的上标数字可以打开带注释的出处。展开证据可查看观察与局限，部分条目还列出分析输入与输出。后续问题给出可以推翻预测的结果。','Start with the significance, summary and figure. Chapter I, new inquiries and the review note also compare prior work with the proposed predictions. Select a superscript to inspect the annotated source. Expand an evidence group to see observations, caveats and any available analysis steps. Follow-up questions specify results that would challenge the prediction.')}</p>
 <h2>${t('一条猜想需要走多远','What the labels mean')}</h2>
 <p>${t('机制类猜想会区分实际测得的现象与尚待检验的解释。“待评审”指由组织汇总筛选得到、尚待同行审阅的候选。SCG2 的“待独立验证”表示已查阅分子层面的文献，但仍缺直接定位的独立数据。樱花的“探索性猜想”给出了未来十年的预测。企鹅的“留出检验未达标”保留了一项未达到预期幅度的结果。我们不对任何条目作首创性声明。','Mechanistic entries distinguish measurements from proposed explanations. “Under consideration” identifies candidates from the tissue screen awaiting expert review. For SCG2, “Awaiting validation” indicates a molecular literature review with no direct independent localization data. The cherry study sets a ten-year forecast. The penguin entry retains a missed holdout target so readers can inspect a negative result. We make no claim of priority.')}</p>
 <p>${t('阅读结构参考了 ','The reading experience draws on ')}${external('https://conjectures.claude.com/','Claude Conjectures')} ${t('的公开目录和','and its ')}${external('https://conjectures.claude.com/genome-gazing/25',t('单篇示例','article format'))}${t('。本卷所有研究条目均由 Scinetics 独立整理。','. Scinetics curates its research independently.')}</p>
 <h2>${t('封面与数据','Cover and data')}</h2><p>${t('封面是以分泌组织为灵感的生成式插画。正文的数据图另据各篇列出的来源绘制。收藏、语言和动效偏好保存在当前浏览器。','The cover is a generated illustration inspired by secretory tissue. Article charts use the data sources cited in each entry. Language, motion preferences and saved items stay in this browser.')}</p><p class="credit">${credit()}</p>${invitation()}<div class="actions"><a class="btn solid" href="#/catalog">${t('浏览猜想','Browse catalog')}</a><a class="btn" href="#/methods">${t('研究方法','Methods')}</a></div></article>`
}

function modal(name,title,body){
 if(dialog.open)dialog.close()
 dialog.className=name
 dialog.innerHTML=`<header><h2 id="dialogTitle">${esc(title)}</h2><button data-act="close" aria-label="${t('关闭','Close')}">${icon('close',21)}</button></header>${body}`
 dialog.showModal()
}
function search(value='',onlySaved=false){
 modal('search-modal',onlySaved?t('我的收藏','Saved conjectures'):t('搜索猜想','Search conjectures'),`<label class="searchbox">${icon('search',21)}<input id="query" type="search" autocomplete="off" autofocus aria-label="${t('搜索','Search')}" placeholder="${t('输入编号、关键词或研究主题','ID, keyword or topic')}"></label><div class="search-status"><span id="total" role="status"></span><label><input type="checkbox" id="favorites" ${onlySaved?'checked':''}>${t('只看收藏','Saved only')}</label></div><div id="found"></div>`)
 const query=qs('#query')
 query.value=value
 const all=volume(lang==='zh'?'en':'zh')
 function lookup(){
  const terms=query.value.trim().toLowerCase().split(/\s+/)
  const found=entries.filter((e,i)=>{
    const text=[...([e,all[i]].filter(Boolean).map(a=>[a.id,a.title,a.short,a.keywords,a.topics,a.summary,a.status,a.significance,a.proofs,BOUNDARIES[a.id]?.[lang]].flat(Infinity).join(' '))),chapter(e.chapter)].join(' ').toLowerCase()
    return (!qs('#favorites').checked||saved.has(e.id))&&terms.every(k=>text.includes(k))
  })
  qs('#found').innerHTML=found.map(e=>row(e,true)).join('')||`<div class="empty">${qs('#favorites').checked&&!saved.size?t('还没有收藏。在猜想详情中选择“收藏”即可保存在本机。','Save an entry from its reading tools to find it here.'):t('没有匹配的条目。试试组织名称或基因符号。','No matches. Try a tissue name or gene symbol.')}</div>`
  qs('#total').textContent=t(`${found.length} 条猜想`,`${found.length} ${found.length===1?'conjecture':'conjectures'}`)
 }
 query.oninput=qs('#favorites').onchange=lookup
 query.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')qs('#found a')?.click()}
 lookup(); query.focus()
}
let timer
function say(s){
 qs('#notice').textContent=s
 qs('#notice').classList.add('shown')
 clearTimeout(timer);timer=setTimeout(()=>qs('#notice').classList.remove('shown'),2400)
}
async function copyValue(v){
 try{await navigator.clipboard.writeText(v)}
 catch {
  const elem=document.createElement('textarea');elem.value=v
  const area=dialog.open?dialog:document.body; area.append(elem);elem.select()
  const ok=document.execCommand('copy');elem.remove()
  if(!ok){modal('info',t('手动复制','Copy text'),`<textarea readonly>${esc(v)}</textarea>`);qs('textarea',dialog).select();return}
 }
 if(dialog.open) dialog.close()
 say(t('已复制','Copied'))
}
window.onlineSite=location.href.split("#")[0].split("?")[0]
const permalink=e=>(location.protocol==='file:'||location.hostname==='127.0.0.1'||location.hostname==='localhost'?window.onlineSite:location.href.split('#')[0])+idUrl(e)
function showRef(i){
 const r=active.refs[i-1]
 if(!r)return
 modal('info',t('参考文献 ','Reference ')+i,`<h3>${esc(r[0])}</h3><p>${esc(r[2])}</p><div class="actions"><a class="btn solid" target="_blank" rel="noopener noreferrer" href="${esc(r[1])}">${t('查看来源','Open source')}</a><button class="btn" data-jump="ref${i}">${t('在文中查看','Go to reference')}</button></div>`)
}
function cite(){
 const txt=`Scinetics. ${active.title} Scinetics Conjectures, ${active.id}. 2026-12-20. ${permalink(active)}`
 modal('info',t('引用本条','Cite this conjecture'),`<p class="citation">${esc(txt)}</p><div class="actions"><button class="btn solid" id="copy-citation">${icon('copy')}${t('复制引用','Copy citation')}</button><button class="btn" id="bib">BibTeX</button></div>`)
 qs('#copy-citation').onclick=()=>copyValue(qs('.citation').textContent)
 qs('#bib').onclick=()=>{
 qs('.citation').textContent=`@misc{Scinetics${active.id.replace('-','')},\n  author = {{Scinetics}},\n  title = {${active.title}},\n  year = {2026},\n  url = {${permalink(active)}},\n  note = {Scinetics Conjectures, ${active.id}}\n}`
 qs('#bib').hidden=true}
}
function jump(id,instant=false){
 if(dialog.open)dialog.close()
 const node=document.getElementById(id)
 if(!node)return
 node.scrollIntoView({block:'start',behavior:instant||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 if(id.startsWith('ref')){node.classList.add('highlight');setTimeout(()=>node.classList.remove('highlight'),2300)}
}
function syncTOC(){
 if(!active)return
 let i=sections.findLastIndex(s=>document.getElementById(s).getBoundingClientRect().top<Math.min(window.innerHeight*.32,235))
 if(scrollY+innerHeight+6>=document.documentElement.scrollHeight)i=sections.length-1
 i=Math.max(i,0)
 if(currentSection===sections[i])return
 currentSection=sections[i]
 qsa('.left .toc-item').forEach((n,k)=>{if(i===k)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')})
 qs('#now').textContent=sectionTitles()[i]
}
function render(keep=false){
 if(dialog.open)dialog.close()
 const old=keep&&active?{sect:currentSection,top:document.getElementById(currentSection)?.getBoundingClientRect().top,opened:qsa('details').map(d=>d.open),chart:qsa('#plot [role="radio"]').findIndex(b=>b.getAttribute('aria-checked')==='true')}:null
 const savedForm=keep&&qs('#participate')?new FormData(qs('#participate')):null
 const prevY=scrollY,r=location.hash.replace(/^#\/?/,'').split('/')
 entries=volume(lang)
 active=r[0]==='c'?entries.find(e=>e.id===r[1]):null
 sections=displaySections()
 page=active?'detail':['catalog','about','methods','contribute'].includes(r[0])?r[0]:'home'
 document.documentElement.lang=lang==='zh'?'zh-CN':'en'
 document.body.dataset.page=page
 mast()
 $main.innerHTML=active?article(active):({home,catalog,about,methods,contribute})[page]()
 if(page==='contribute')mountJoin(savedForm)
 
 if(page==='catalog')mountCommunity()
 document.title=page==='home'?'Scinetics Conjectures':(active?.short||qs('h1').textContent)+' · Scinetics Conjectures'
 if(active){
   if(active.frontier)mountFrontier(qs('#plot'),active)
   else if(active.id==='SCG2-001'||active.chapter===4)ScienceFigures.mount(qs('#plot'),active.key,lang)
   else if(NEW_STUDIES.some(d=>d[lang].id===active.id))renderStudy(qs('#plot'),active,lang)
   else if(active.chapter===1)renderMechanism(qs('#plot'),active,lang)
   else renderFieldFigure(qs('#plot'),active,lang)
   if(old){
    qsa('details').forEach((d,i)=>d.open=old.opened[i])
    if(old.chart>=0) qsa('#plot [role="radio"]')[old.chart]?.click()
   }
   qsa('.proof').forEach(p=>p.ontoggle=()=>{qs('.toggle-all').textContent=qsa('.proof').every(d=>d.open)?t('全部收起','Close all'):t('全部展开','Open all')})
 }
 if(page==='methods'){
  qs('#gap').onchange=qs('#ratio').onchange=renderLab
  renderLab()
 }
 mountMotion()
 if(!keep)$main.focus({preventScroll:true})
 window.scrollTo(0,keep?prevY:0)
 if(old?.sect){const node=document.getElementById(old.sect);if(node)scrollBy(0,node.getBoundingClientRect().top-old.top)}
 if(r[0]==='catalog'&&/^chapter[1-9]$/.test(r[1]))jump(r[1],true)
 currentSection=null
 syncTOC()
}
const actions={
 menu:()=>modal('menu-modal',t('目录','Menu'),`<nav><a href="#/">${t('首页','Home')}</a>${navlinks()}<button data-act="saved">${t('我的收藏','Saved')}</button></nav>`),
 chapters:()=>modal('menu-modal',t('第一卷 · 生命科学','Catalog I · Life Sciences'),`<nav>${[...new Set(entries.map(e=>e.chapter))].map(n=>`<a href="#/catalog/chapter${n}">${n>=5?'':roman[n]+'　'}${chapter(n)}</a>`).join('')}<a href="#/methods">${t('研究方法','Methods')}</a></nav>`),
 toc:()=>modal('menu-modal',t('本篇目录','Contents'),contentsNav()),
 tools:()=>modal('menu-modal',active.id,articleTools(active)),
 art:()=>modal('art-modal',t('第一卷 · 封面插画','Catalog I · Cover art'),`<img src="assets/cover.webp" alt="${t('分泌组织插画','Secretory tissue illustration')}"><p>${t('以分泌组织为灵感的艺术插画，仅用于封面。','An artistic interpretation of secretory tissue for the cover.')}</p>`),
 search:()=>search(), saved:()=>search('',true),
 save:()=>{
   const id=active.id
   saved.has(id)?saved.delete(id):saved.add(id)
   const ok=save('saved',[...saved])
   qsa('.save').forEach(b=>b.innerHTML=saveText(active))
   if(dialog.open)dialog.close()
   say(!ok?t('仅本次浏览有效','Saved for this session only'):saved.has(id)?t('已保存到本机收藏','Saved in this browser'):t('已取消收藏','Removed from saved'))
 },
 reset:()=>{qs('#ratio').value='1.25';qs('#gap').value='5';renderLab()},
 lang:()=>{lang=lang==='zh'?'en':'zh';save('lang',lang);render(true)},
 expand:()=>{const open=!qsa('.proof').every(n=>n.open);qsa('.proof').forEach(d=>d.open=open)},
 link:()=>copyValue(permalink(active)),cite,print:()=>{dialog.close();window.print()},close:()=>dialog.close()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 if(!el)return
 const data=el.dataset
 if(data.act&&Object.hasOwn(actions,data.act)){actions[data.act]();return}
 if(data.ref){showRef(Number(data.ref));return}
 if(data.topic){search(data.topic);return}
 if(data.jump){jump(data.jump);return}
 if(el.classList.contains('skip')){e.preventDefault();$main.focus();return}
 const loc=el.getAttribute('href')
 if(loc?.startsWith('#/')){
   dialog.close()
   if(loc===location.hash){e.preventDefault();const id=loc.split('/')[2];if(id?.startsWith('chapter'))jump(id);else window.scrollTo({top:0})}
 }
})
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.isComposing||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return
 if(e.key==='/'||(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
})
let printState=[]
window.addEventListener('beforeprint',()=>{printState=qsa('details:not([open])');printState.forEach(d=>d.open=true)})
window.addEventListener('afterprint',()=>{printState.forEach(d=>d.open=false)})
history.scrollRestoration='manual'
window.addEventListener('pagehide',()=>{if(page==='review')$main.replaceChildren()})
window.addEventListener('pageshow',e=>{if(e.persisted&&page==='review')render()})
window.addEventListener('hashchange',()=>render())
window.addEventListener('scroll',syncTOC,{passive:true})
window.addEventListener('resize',syncTOC)
render()


