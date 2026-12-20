/* Each [n] in the editorial text links to refs[n-1]. */
window.makeEntries = function makeEntries(lang) {
  const t = (zh,en) => lang === 'zh' ? zh : en
  const S = window.SCG_SOURCES
  const atlasRefs = Object.entries(ATLAS.sources).map(([v,url])=>[
    'Human Protein Atlas · '+v+' · '+(v==='v22'?'Table 2':'Table 3'),url,
    v==='v22' ? t('确定比较方向与初筛条件。','The release used to orient and screen pairs.') : t('回顾性复核同名组织的分类计数。','A retrospective check of category counts for shared tissues.')])
  const extra = MORE.map(r=>[r.title,r.url,r[lang]])
  const first = {
    id:'SCG2-001', key:'SCG2-001', chapter:1, related:['RNA-002','RNA-001'],
    title:t('胰岛 PP 细胞中的 SCG2 片段会分别富集在核内和胞质吗？','Do fragments of SCG2 partition differently between the nucleus and cytoplasm of human PP cells?'),
    short:t('胰岛 PP 细胞中的 SCG2 片段分选','The destinations of SCG2 fragments in pancreatic PP cells'),
    topics:t(['人胰岛','空间蛋白质组学','SCG2'],['Human islets','Spatial proteomics','SCG2']),
    keywords:'pancreas pituitary manserin secretogranin II PPY P13521 HPA075062 HPA011893 alpha beta 胰腺 胰多肽 细胞核 垂体 分泌颗粒蛋白 片段 核质 定位 α β',
    status:t('待独立验证','Awaiting validation'),
    significance:t('一个基因的表达量，能告诉我们它的蛋白产物去了哪里吗？如果同一前体的不同产物在同一个细胞里分开富集，那么要读懂一张蛋白定位图，就得先问抗体看见的是完整前体，还是其中一种加工产物。','A gene’s expression level gives little indication of where its protein products end up. If products of the same precursor accumulate in different compartments of one cell, interpreting a localization map would depend on knowing which product the antibody detected.'),
    summary:[
      t('在胰岛中，一支识别分泌颗粒蛋白 II（SCG2）的抗体给出了两种不同的图像。人类蛋白质图谱将胰多肽细胞（PP 细胞）的信号标在核内，却把 α 和 β 细胞的信号标在胞质。[1]','In human pancreatic islets, an antibody against secretogranin II (SCG2) gives two distinct patterns. The Human Protein Atlas annotates nuclear staining in pancreatic polypeptide (PP) cells and cytoplasmic staining in α and β cells.[1]'),
      t('我们猜想，在正常成人的 PP 细胞中，SCG2 的中段加工产物（M）偏向核内，同一前体产生的 manserin（C）偏向胞质。两者的分离程度应大于同一供体的 α 和 β 细胞。一个可能的机制是，核内的膜性区室选择性地保留了中段产物。已有研究曾在核内储钙囊泡中观察到 SCG2，但未确定它在这里的片段身份。[7]','We propose that in normal adult PP cells, middle-region products of SCG2 (M) are enriched in the nucleus, while manserin (C) favors the cytoplasm. This separation should be greater in PP cells than in either α or β cells from the same donor. A membrane-bound compartment inside the nucleus might selectively retain the middle products. SCG2 has been reported in nuclear calcium stores, but that observation does not resolve its fragment identity here.[7]'),
      t('Ives 等在整体人胰岛中报告了 18 种 SCG2 蛋白形式。补充图 S10B 列出三种中段片段，分别为 285–312、285–314 和 285–336。它们为这条猜想提供了可比较的分子，细胞类型和核质位置仍然未知。[2][3][4]','Ives and colleagues reported 18 SCG2 proteoforms in bulk human islets. Their supplementary figure S10B lists three middle-region spans, 285–312, 285–314 and 285–336. These give us molecular candidates, while their cell types and compartments remain unknown.[2][3][4]')
    ],
    caption:t('两支抗体的抗原覆盖不同区域，完整前体同时包含两区。图中位置不能说明抗体实际识别了哪种分子。[5][6]','The two antigens cover different regions of a precursor that contains both. Sequence coverage alone cannot identify the molecule bound by an antibody.[5][6]'),
    proofs:[
      [t('同一支抗体在三类胰岛细胞中呈现不同定位','One antibody marks different compartments across three islet cell types'),
       t('HPA075062 的多重染色注释把 PP 细胞列为主要位置，α、β 细胞列为附加位置。对应的位置分别是核内、胞质和胞质。[1][14]','The multiplex annotation for HPA075062 lists PP cells as the main location and α and β cells as additional locations. The recorded compartments are nuclear, cytoplasmic and cytoplasmic, respectively.[1][14]'),
       t('标记重叠分档不能换算成核内浓度、阳性细胞比例或供体数。核周颗粒投影、分割误差或抗体交叉反应都可能影响判读。','Marker overlap bins do not measure nuclear concentration, frequency of positive cells or donor counts. Perinuclear projection, segmentation error or cross-reactivity could affect the annotation.'),
       t('HPA v25 胰腺多重染色，HPA075062。[1]','HPA v25 pancreas multiplex staining, HPA075062.[1]'),
       t('按细胞类别核对定位和重叠分档。','Compare compartment and overlap bin for each cell class.'),
       t('三类细胞的定性注释。没有片段级核质浓度。','Qualitative annotations for three cell classes. No fragment-specific concentrations.')],
      [t('整体人胰岛中能区分多种 SCG2 加工产物','Several SCG2 products are distinguishable in whole islets'),
       t('图 S10B 的三条中段记录都从 285 开始。完整 manserin（527–566）分为未标修饰和标有磷酸化的两行，另列的 529–566 是截短形式。工作表可核对 285–312、285–336 和 527–566。[2][3][4]','All three middle products in S10B start at residue 285. Full-length manserin (527–566) appears both without a marked modification and with phosphorylation. The 529–566 product is truncated. Spans 285–312, 285–336 and 527–566 also appear in the supplementary worksheet.[2][3][4]'),
       t('285–314 只在图中核到。图与工作表出自同一研究，不能判断同一供体或同一个 PP 细胞是否同时含有这些片段。','We located 285–314 only in the figure. The figure and table are from one study. Neither establishes co-occurrence in one donor or PP cell.'),
       t('图 S10B 和补充表 data 页。[3][4]','Figure S10B and the data worksheet.[3][4]'),
       t('核对前体端点和修饰，区分完整与截短形式。','Cross-check endpoints and modifications, separating intact and truncated forms.'),
       t('18 行形式索引，9 行能在表中对应。','An index of 18 forms with nine worksheet matches.')],
      [t('两段抗原分别覆盖中段和 manserin 区域','The two antigens cover different candidate regions'),
       t('HPA075062 的抗原位于 251–335，与 M 区重合 51/52 个残基。HPA011893 的抗原位于 438–580，覆盖完整 manserin 的 40/40 个残基。两段抗原与对方的候选区均不重叠。[5][6]','The HPA075062 antigen spans 251–335 and overlaps 51 of the 52 residues in M. HPA011893 spans 438–580 and covers all 40 residues of manserin. Neither overlaps the other candidate region.[5][6]'),
       t('抗原不等于实际结合表位。常规组织染色的相似性无法补足另一支抗体在 PP 细胞的分区信息。','The antigen does not specify the bound epitope. Similar conventional tissue staining does not establish a second PP-cell compartment measurement.'),
       t('两支公开抗原与人 SCG2 全长前体 P13521。[5][6]','Both public antigens and the full human P13521 precursor.[5][6]'),
       t('用前体从 1 开始的闭区间计算交集长度。','Measure intersections using inclusive, one-based precursor coordinates.'),
       t('两组序列覆盖数，均不表示结合概率。','Two overlap counts. Neither is a binding probability.')],
      [t('已有核内定位报道，其他蛋白也有类似信号','Earlier nuclear observations and similar signals in other proteins complicate interpretation'),
       t('早期研究报道过核内 SCG2。不同区域的抗体在胰岛中标记的细胞群有差异。大鼠有 manserin 染色记录，人类图谱的 PCSK1 与 SLC30A8 也有 PP 细胞核内注释。[7][8][9][10][13]','Earlier work reported nuclear SCG2, region-specific staining in islet cell groups and manserin staining in rats. HPA also lists nuclear signal in PP cells for PCSK1 and SLC30A8.[7][8][9][10][13]'),
       t('共同的染色背景和共同的生物学机制都可能产生相似信号。动物研究无法确定人 PP 细胞的片段位置。','Shared staining artifacts and shared biology remain possible. Animal observations cannot locate the specified fragments in human PP cells.'),
       t('既有论文与同一图谱的两条胰腺记录。[7][8][9][10][13]','Earlier studies and two more pancreas records from the same atlas.[7][8][9][10][13]'),
       t('逐项区分物种、细胞、分子身份和亚细胞分区。','Check whether species, cell type, molecular identity and compartment are jointly resolved.'),
       t('保留竞争解释，直接定位证据仍缺失。','Competing interpretations remain open pending direct localization.')]
    ],
    questions:[
      [t('PP 细胞中的两类片段，真的分处核内和胞质吗？','Do the products favor opposite compartments in PP cells?'),
       t('M 指两端均落在 285–336 内、身份明确的天然 SCG2 片段的摩尔浓度之和。C 仅指完整的 527–566 manserin。修饰形式的纳入规则需在比较前写明。令 K 为核内与胞质的浓度比，预测 PP 细胞中 ln K(M) 和 −ln K(C) 的供体中位数均大于零。','M sums the molar concentrations of identified natural SCG2 products with both ends in 285–336. C refers to intact 527–566 manserin. Rules for modified forms must be set in advance. With K defined as nuclear divided by cytoplasmic concentration, the donor medians of ln K(M) and −ln K(C) in PP cells should both be positive.')],
      [t('这种分离是否在 PP 细胞中更明显？','Is separation stronger in PP cells?'),
       t('定义 D = ln K(M) − ln K(C)。先在同一供体内比较，再取供体中位数。预测 D(PP) − D(α) 和 D(PP) − D(β) 均为正。若测量足够精确，四个方向中任一个稳定相反都会挑战该猜想。低于定量限或核周信号无法分清时，保留“证据不足”。','Let D = ln K(M) − ln K(C). Within each donor, compare PP cells to α and β cells separately. The median differences D(PP) − D(α) and D(PP) − D(β) should both be positive. A precise, consistently reversed result for any of the four contrasts would challenge the claim. Unresolved perinuclear signal or values below quantification leave it open.')]
    ],
    refs:[
      ['Human Protein Atlas v25 · SCG2 / Pancreas',S['01'],t('HPA075062 的多重染色定位注释。','Multiplex compartment annotations for HPA075062.')],
      ['Ives et al. · Proteomics (2025)',S['02'],t('第 3.3.3 节，整体人胰岛的 SCG2 加工产物。','Section 3.3.3 describes SCG2 products in bulk human islets.')],
      ...extra.slice(0,2),
      ['Human Protein Atlas v25 · SCG2 / Antibodies',S['03'],t('两支抗体的抗原信息。','Antigens for HPA075062 and HPA011893.')],
      ['HMDBP07991 · UniProt P13521',S['04'],t('人源 SCG2 的 617 个残基前体坐标。','The 617-residue human SCG2 precursor.')],
      ['Yoo et al. · Biochemistry (2007)',S['05'],t('核内储钙囊泡的研究先例。','Earlier evidence concerning nuclear calcium stores.')],
      ['Stridsberg et al. · Journal of Anatomy (2008)',S['06'],t('人胰岛抗体识别区域和细胞类型的关系。','Regional immunoreactivity in human islet cell types.')],
      ['Human Protein Atlas v25 · PCSK1',S['07'],t('同平台 PP 细胞的附加核内信号。','Additional nuclear signal in PP cells on the same platform.')],
      ['Human Protein Atlas v25 · SLC30A8',S['08'],t('另一条需要考虑共同背景的记录。','Another record consistent with several explanations.')],
      ['GeneSpeed Beta Cell · Example 4',S['09'],t('从胰岛与垂体的已知交集中追踪 SCG2 的线索。','Historical islet–pituitary overlap that led to SCG2.')],
      ['Human Protein Atlas v25 · Pituitary gland',S['10'],t('垂体的成组富集注释，未将整胰腺列入同组。','The pituitary enriched group excludes the whole pancreas.')],
      ...extra.slice(2)
    ],
    note:t('选题来自胰腺与垂体的比较。两者通过数值筛选，但垂体已与胎盘配对。我们另行沿已知的胰岛与垂体共享基因追踪到 SCG2。[11][12] 组织统计只解释选题来源。当前可直接检验片段定位的独立供体数为 0。','The pancreas–pituitary pair passed the numerical screen but shared the pituitary with another pair. Historical islet–pituitary data then led us to SCG2.[11][12] The tissue comparison explains the choice of topic only. No independent donor here resolves the proposed fragment locations.'),
    files:[
      [t('SCG2 研究简报（初版）','Original research brief (Chinese)'),'Conjecture_001_SCG2.pdf','PDF'],
      [t('18 种形式与工作表核对','18 proteoforms and their worksheet matches'),'scg2-forms.csv','CSV'],
      [t('补充证据与文献核查','Evidence review (Chinese)'),'scg2-evidence.md','MD'],
      [t('多重染色定性注释','Qualitative multiplex annotations'),'annotations.csv','CSV'],
      [t('原始命题与四项预测','Original claim and predictions'),'claim.json','JSON'],
      [t('初版来源索引','Source register (Chinese)'),'sources.csv','CSV']
    ]
  }
  return [first,...makeRNAEntries(t,lang,atlasRefs)]
}
