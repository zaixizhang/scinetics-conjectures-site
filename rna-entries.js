/* Human Protein Atlas, CC BY 4.0. Counts, contrasts and sensitivity are
   supplied by atlas.js and robustness.js. Reference numbers are local to each entry. */
function makeRNAEntries(t, lang, atlasRefs) {
  'use strict';
  const versions = ['v22', 'v24', 'v25'];
  const byKey = new Map(ATLAS.pairs.map(row => [row.id, row]));
  const fixed = n => n.toFixed(2);
  const hpa = 'https://v25.proteinatlas.org/humanproteome/tissue/';
  const files = () => [
    [t('19 条初筛记录', '19 shortlisted pairs'), 'shortlist.csv', 'CSV'],
    [t('49 组参数复核', '49 screening settings'), 'sensitivity.csv', 'CSV'],
    [t('组织计数', 'Tissue counts'), 'tissues.json', 'JSON'],
    [t('复算脚本与报告', 'Reanalysis and report'), 'rna-study.zip', 'ZIP']
  ];
  const panel = [
    {
      id: 'RNA-001', key: 'skin--tongue', related: ['RNA-004', 'RNA-003'],
      title: t('细胞组成能解释皮肤与舌之间多大的表达差异？', 'How much of the expression gap between skin and tongue comes from their mix of cells?'),
      short: t('皮肤与舌的细胞组成差异', 'Cell composition in skin and tongue'),
      topics: [t('组织 RNA', 'Tissue RNA'), t('细胞组成', 'Cell composition'), t('上皮', 'Epithelium')],
      terms: '皮肤 舌 舌肌 上皮 角质形成细胞 毛囊 口腔黏膜 skin tongue epithelium keratinocytes hair follicles oral mucosa',
      significance: t('皮肤和舌表面都有上皮，但整块组织还包含不同的细胞。若只比较相似的上皮细胞就能让两者的差距缩小一半，解读组织特异性时就需要先看样本中各类细胞占多少。', 'Skin and tongue both have an epithelial surface. If comparing similar epithelial cells halves the gap between whole tissues, the first question about a tissue-specific signal should be which cells contributed to the sample.'),
      lead: t('在 HPA v25 中，皮肤有 604 个升高表达基因，其中 187 个属于单组织富集。舌的 492 个升高表达基因中只有 3 个属于这一类。换看在少数组织中共同富集的基因，舌的占比却高出 26.99 个百分点。[3]', 'Of 604 genes with elevated expression in skin, HPA v25 classifies 187 as tissue enriched. In tongue, only 3 of 492 fall in that class. For genes enriched in a small group of tissues, tongue leads by 26.99 percentage points. [3]'),
      forecast: t('舌含大量肌纤维，皮肤还有毛囊等附属器。[4][5] 我们预测，在独立供体中重现整组织差异后，若只保留两边可比的上皮细胞并赋予相同权重，成组富集占比差的绝对值会至少减半。', 'Tongue contains abundant muscle fibers, while skin includes structures such as hair follicles. [4][5] If the whole-tissue gap recurs in independent donors, we predict that giving comparable epithelial cell types the same weights in both tissues will cut the absolute gap in group enrichment by at least half.'),
      caption: t('切换版本，比较前两组柱形。皮肤在单组织富集上占优，成组富集的次序则相反。', 'Switch releases and compare the first two sets of bars. Skin leads in tissue enrichment and tongue in group enrichment.'),
      first: t('两个富集类别的次序相反', 'The two enrichment classes reverse the ranking'),
      second: t('排除单组织富集类后，舌仍领先', 'Tongue still leads after excluding tissue-enriched genes'),
      conditional: t('皮肤的单组织富集基因较多，会压低其余类别的占比。把这类基因从两边分母中都去掉，舌的成组富集占比仍高出至少 20 个百分点。[1][2][3]', 'The large tissue-enriched class in skin leaves less room for the other categories. Even when that class is excluded from both denominators, tongue leads by at least 20 percentage points in every release. [1][2][3]'),
      sensitivity: [
        t('差值很大，规模比却接近上限', 'A large gap sits near the size cutoff'),
        t('v22 的规模比为 612 ÷ 490，约 1.24898。保持差值门槛为 5 个百分点，若把规模比上限从 1.25 收紧到 1.20，皮肤与舌退出，心肌与舌入队。[1]', 'The v22 ratio of elevated-gene counts is 612 ÷ 490, or about 1.24898. With a five-point minimum, reducing the ratio cap from 1.25 to 1.20 removes this pair and brings heart muscle and tongue into the queue. [1]'),
        t('这个变化只说明入选受规模限制。两种组织的实测计数没有改变。', 'The count ratio affects selection. The observed gene counts stay the same.')
      ],
      prior: [
        t('同类上皮细胞也可能存在差异', 'Comparable epithelial cells may still differ'),
        t('HPA 记录了皮肤毛囊的表达和舌与骨骼肌共享的信号。[4][5] 同供体的口腔黏膜与皮肤研究还观察到角质形成细胞本身的差异。[6]', 'HPA describes expression in hair follicles and genes shared by tongue and skeletal muscle. [4][5] A paired study of skin and oral mucosa also found differences within keratinocytes. [6]'),
        t('口腔黏膜不能代表整舌。现有研究没有量出上皮细胞构成对本项差值的贡献。', 'Oral mucosa represents only part of the anatomy in question. The study did not measure how much epithelial composition explains this gap.'),
        t('两份组织图谱和同供体单细胞研究。', 'Two tissue profiles and a paired single-cell study.'),
        t('把整组织的共享表达与同类细胞间的表达差异分开考察。', 'Distinguish shared whole-tissue expression from variation within a cell type.'),
        t('细胞混合比例与上皮细胞自身的分化都可能影响差距。', 'Cell proportions and local epithelial differentiation could both contribute to the gap.')
      ],
      questions: [
        [t('只比较可比的上皮细胞，差距会减半吗？', 'Does comparing matched epithelial cells halve the gap?'),
         t('以独立数据中的整组织差距为基准。若统一上皮细胞类型和权重后，差距的绝对值仍超过原来的一半，就削弱了这个幅度预测。', 'Use the whole-tissue gap in independent data as the baseline. A residual absolute gap above half its original size would challenge the predicted reduction.')],
        [t('差异会保留在相同类型的细胞中吗？', 'Does the difference persist within comparable cell types?'),
         t('若相似的角质形成细胞仍反复显示较大差异，局部分化也可能起作用。若差异只在混合多类细胞时出现，细胞比例的解释更有说服力。', 'A persistent gap among comparable keratinocytes would favor local differentiation. A gap confined to mixtures of cell types would favor differences in cell proportions.')]
      ],
      references: [
        [t('HPA v25 · 皮肤', 'HPA v25 · Skin'), hpa + 'skin', t('列出毛囊等皮肤结构中的表达。', 'Describes expression in hair follicles and other skin structures.')],
        [t('HPA v25 · 舌', 'HPA v25 · Tongue'), hpa + 'tongue', t('与舌共享成组富集表达最多的组织是骨骼肌。', 'Skeletal muscle shares the most group-enriched expression with tongue.')],
        [t('Shi 等 · 口腔黏膜与皮肤的单细胞比较，2026', 'Shi et al. · Oral mucosa and skin at single-cell resolution, 2026'), 'https://doi.org/10.1007/s00018-025-06007-x', t('同供体样本中多种细胞存在组织间差异，研究范围限于口腔黏膜与皮肤。', 'Paired samples reveal differences across several cell types in oral mucosa and skin.')]
      ],
      limit: t('组织计数没有区分上皮、肌肉和附属器各自的贡献。', 'The counts cannot separate contributions from epithelium, muscle and skin appendages.')
    },
    {
      id: 'RNA-002', key: 'placenta--pituitary-gland', related: ['RNA-003', 'SCG2-001'],
      title: t('合并脑区会改变垂体与胎盘的表达差距吗？', 'Does grouping brain regions change the expression gap between pituitary and placenta?'),
      short: t('脑区划分与垂体、胎盘的表达差距', 'Brain regions and the pituitary–placenta gap'),
      topics: [t('组织 RNA', 'Tissue RNA'), t('参照组织', 'Reference tissues'), t('神经内分泌', 'Neuroendocrinology')],
      terms: '胎盘 垂体 脑区 神经内分泌 妊娠 组织面板 placenta pituitary gland brain regions neuroendocrine reference panel pregnancy',
      significance: t('一份图谱可以把脑列为一个组织，也可以把多个脑区分别列出。如果这项选择特别影响垂体与胎盘的比较，跨图谱解读组织特异性时就需要说明脑区如何归类。', 'An atlas can represent the brain as one tissue or list its regions separately. If that choice changes the pituitary–placenta comparison disproportionately, comparisons across atlases need to account for how brain regions were grouped.'),
      lead: t('在 HPA v25 中，胎盘与垂体的升高表达基因总数只差 2 个，分别为 291 和 289 个。垂体有 107 个成组富集基因，胎盘有 50 个，两者的占比相差 19.84 个百分点。[3]', 'HPA v25 lists 291 elevated genes in placenta and 289 in pituitary, a difference of just two. Yet 107 in pituitary and 50 in placenta are group enriched, a gap of 19.84 percentage points. [3]'),
      forecast: t('垂体的成组富集基因常与脑共享，胎盘的共享对象还包括睾丸。[4][5] 我们预测，在细分脑区的独立图谱里，合并脑区会比合并同等数量的非神经区域更明显地改变这一占比差。', 'Pituitary shares much of its group enrichment with brain. Placenta also shares genes with testis. [4][5] In an independent atlas with separate brain regions, we predict that pooling those regions will change the gap more than pooling the same number of non-neural regions typically does.'),
      caption: t('在 v25 中，两种组织的基因总数十分接近。切换到 v24，查看分母变化后两种富集类别的差距。', 'The totals nearly match in v25. Switch to v24 to see how both enrichment gaps look with different denominators.'),
      first: t('总数接近，富集类别比例不同', 'Similar totals conceal different class proportions'),
      second: t('垂体的优势在三个版本中都存在', 'The pituitary lead persists across releases'),
      conditional: t('只看成组富集和组织增强这两类，垂体的成组富集占比仍高出至少 18 个百分点。这说明胎盘单组织富集基因较多不足以解释全部差距。[1][2][3]', 'Among group-enriched and tissue-enhanced genes alone, the pituitary lead still exceeds 18 percentage points. The larger tissue-enriched class in placenta cannot fully explain the gap. [1][2][3]'),
      sensitivity: [
        t('最严格的规模限制改变了入选结果', 'The strictest size cap changes selection'),
        t('v24 的规模比为 293 ÷ 279，约 1.05018，刚好高于 1.05。其余六档规模比上限下，这对组织均通过全部七档差值门槛。[2]', 'The v24 count ratio is 293 ÷ 279, about 1.05018, just above 1.05. At each of the other six ratio caps, this pair passes all seven gap thresholds. [2]'),
        t('这里改变的是筛选门槛。合并脑区后基因分类会如何变化，仍需另外判断。', 'Changing the screening criteria leaves open how individual genes would be classified after pooling brain regions.')
      ],
      prior: [
        t('垂体与脑共享的表达提供线索', 'Expression shared with brain offers a clue'),
        t('HPA 将脑列为垂体共享成组富集表达的主要组织。胎盘与脑也有共享，且与睾丸共享较多。[4][5] 两项细胞图谱研究分别显示母胎界面和垂体内部含有不同的细胞群。[6][7]', 'Brain is a major partner in pituitary group enrichment. Placenta shares expression with brain and especially with testis. [4][5] Separate atlases describe diverse cell populations at the maternal–fetal interface and in pituitary. [6][7]'),
        t('孕期、细胞构成和取样差异都可能影响比较。现有三张汇总表均将脑列为一类。', 'Gestational stage, cell composition and sampling can all matter. Each of the three summary tables lists brain as a single tissue.'),
        t('两份组织条目、母胎界面单细胞图谱与垂体单核图谱。', 'Two tissue profiles, a single-cell atlas of the maternal–fetal interface and a single-nucleus atlas of pituitary.'),
        t('比较两种组织主要与哪些组织共享表达，核查样本构成的差异。', 'Compare the main partners in shared expression and review differences in cell populations.'),
        t('脑区划分和样本组成是两个有待区分的因素。', 'Brain-region grouping and sample composition remain separate candidate explanations.')
      ],
      questions: [
        [t('合并脑区的影响比其他合并更大吗？', 'Does pooling brain regions have an unusually large effect?'),
         t('比较成组富集占比差的绝对变化。若合并脑区引起的变化不超过合并等量非神经区域时的中位变化，就削弱了脑区划分这一解释。', 'Compare the absolute change in the group-enrichment gap. A change no larger than the median for equally sized sets of non-neural regions would weaken the proposed effect.')],
        [t('差异会随胎盘样本构成而变吗？', 'Does the gap depend on the placental samples?'),
         t('若在孕期相近、细胞构成相似的样本中仍能看到较强的脑区合并效应，原解释更可信。若效应只见于特定样本组合，结论就应限于这组样本。', 'An effect that persists within comparable gestational stages and cell mixtures would strengthen the interpretation. An effect confined to one sample mix would limit its scope.')]
      ],
      references: [
        [t('HPA v25 · 胎盘', 'HPA v25 · Placenta'), hpa + 'placenta', t('列出胎盘与睾丸、脑等组织共享的表达。', 'Describes expression shared with testis, brain and other tissues.')],
        [t('HPA v25 · 垂体', 'HPA v25 · Pituitary gland'), hpa + 'pituitary%2Bgland', t('说明垂体与脑的共享表达，列举 SCG2 等基因。', 'Describes expression shared with brain and gives SCG2 as an example.')],
        [t('Vento-Tormo 等 · 母胎界面的单细胞图谱，2018', 'Vento-Tormo et al. · The early maternal–fetal interface, 2018'), 'https://www.nature.com/articles/s41586-018-0698-6', t('描述妊娠早期母胎界面的不同细胞群。', 'Documents cell populations at the maternal–fetal interface in early pregnancy.')],
        [t('Zhang 等 · 人垂体单核图谱，2022', 'Zhang et al. · A single-nucleus atlas of human pituitary, 2022'), 'https://pubmed.ncbi.nlm.nih.gov/35263594/', t('提供人垂体不同细胞谱系的表达背景。', 'Characterizes expression across human pituitary cell lineages.')]
      ],
      limit: t('现有汇总表不能给出重新划分脑区后的基因类别。', 'These tables cannot recover gene classifications under different brain-region groupings.')
    },
    {
      id: 'RNA-003', key: 'bone-marrow--skeletal-muscle', related: ['RNA-002', 'RNA-001'],
      title: t('舌和心肌会影响骨骼肌与骨髓的表达比较吗？', 'Do tongue and heart muscle influence the comparison of skeletal muscle with bone marrow?'),
      short: t('横纹肌参照与骨髓、骨骼肌的比较', 'Muscle references in the marrow–muscle comparison'),
      topics: [t('组织 RNA', 'Tissue RNA'), t('横纹肌', 'Striated muscle'), t('参照组织', 'Reference tissues')],
      terms: '骨髓 骨骼肌 横纹肌 心肌 舌 造血 参照组织 bone marrow skeletal muscle striated muscle heart muscle tongue hematopoiesis reference tissues',
      significance: t('同一个基因是否归入成组富集类，取决于图谱里还有哪些组织。若舌和心肌的影响格外大，比较骨骼肌与其他组织时，图谱对横纹肌的覆盖程度就会影响结果。', 'A gene’s enrichment class depends on which tissues appear alongside it. If tongue and heart muscle have an outsized influence, the coverage of striated muscle in an atlas would shape comparisons involving skeletal muscle.'),
      lead: t('HPA v25 列出骨髓 926 个、骨骼肌 897 个升高表达基因。其中分别有 158 个和 255 个属于成组富集，骨骼肌的占比高出 11.37 个百分点。在单组织富集这一类中，骨髓则高出 5.86 个百分点。[3]', 'HPA v25 lists 926 elevated genes in marrow and 897 in skeletal muscle. Of these, 158 and 255 are group enriched, giving muscle an 11.37 percentage point lead. Marrow leads by 5.86 points for tissue enrichment. [3]'),
      forecast: t('骨骼肌与舌、心肌共享许多成组富集信号。[5] 我们预测，在独立图谱中分别移去舌或心肌，成组富集占比差的平均绝对变化会大于逐一移去其他参照组织时的中位绝对变化。', 'Skeletal muscle shares many group-enriched signals with tongue and heart muscle. [5] In an independent atlas, we predict that removing each of these two references in turn will produce a mean absolute shift in the gap above the median shift from removing other references one at a time.'),
      caption: t('成组富集的差距在各版都超过 10 个百分点。比较第一组柱形，可以看到哪项指标更接近 5 个百分点的门槛。', 'The group-enrichment gap exceeds ten points in all three releases. The first set of bars shows which comparison approaches the five-point cutoff.'),
      first: t('骨骼肌的成组富集占比更高', 'Skeletal muscle has a larger group-enriched share'),
      second: t('改变分母对差距影响有限', 'Changing the denominator leaves a similar gap'),
      conditional: t('从分母中排除单组织富集基因后，两种组织的成组富集占比仍相差 10 个百分点以上。仅靠骨髓的单组织富集占比较高，难以解释这一差距。[1][2][3]', 'After excluding tissue-enriched genes, the gap still exceeds ten percentage points. The larger tissue-enriched share in marrow alone cannot account for this pattern. [1][2][3]'),
      sensitivity: [
        t('起限制作用的是骨髓的单组织富集占比', 'Tissue enrichment in marrow sets the limit'),
        t('v22 中，骨髓的单组织富集占比仅高出 5.78 个百分点。[1] 即使两边的基因总数很接近，只要把门槛从 5 提高到 6，这一对就不再入选。', 'In v22, marrow leads by only 5.78 percentage points for tissue enrichment. [1] Raising the cutoff from five to six points removes this pair despite the similar gene totals.'),
        t('这一门槛同时约束两类差值，未入选时成组富集的方向依然相同。', 'The same cutoff applies to both classes. The direction of the group-enrichment gap persists even when this pair falls below the cutoff.')
      ],
      prior: [
        t('两种组织有不同的共享对象', 'Marrow and muscle share expression with different tissues'),
        t('骨髓与淋巴组织共享的成组富集表达最多。骨骼肌则与舌、心肌有大量共享表达。[4][5] 多器官单细胞研究表明，同类细胞在不同组织中的表达也会变化。[6]', 'Marrow shares the most group-enriched expression with lymphoid tissue. Skeletal muscle shares extensively with tongue and heart muscle. [4][5] A multi-organ atlas also finds expression differences within cell types across tissues. [6]'),
        t('骨髓造血细胞组成的差异可能让淋巴组织等参照产生同等或更大的影响。', 'Variation in marrow cell populations could make lymphoid tissue or other references equally influential.'),
        t('两种组织的 HPA 共享表达说明和 Tabula Sapiens 多器官图谱。', 'Two HPA profiles of shared expression and the Tabula Sapiens multi-organ atlas.'),
        t('比较各自共享表达的主要对象，并检视细胞来源是否混杂。', 'Compare the main partners in shared expression and consider variation in cellular sources.'),
        t('舌与心肌是优先考察的参照，淋巴组织提供另一种解释。', 'Tongue and heart muscle are the leading candidates. Lymphoid tissue offers a competing explanation.')
      ],
      questions: [
        [t('分别移去舌或心肌会带来更大变化吗？', 'Does removing tongue or heart muscle matter more?'),
         t('若两次绝对变化的均值不高于其他单组织移除结果的中位数，就缺少证据说明这两种参照具有特殊影响。', 'If the mean absolute shift for these two references does not exceed the median for the other single-tissue omissions, their proposed special role lacks support.')],
        [t('骨髓一侧的影响会更大吗？', 'Could the marrow side drive the sensitivity?'),
         t('若去掉淋巴组织引起的变化更大，且这一现象随供体的造血细胞组成而变，骨髓一侧的解释就值得优先考虑。若不同供体组方向相反，应暂缓判断。', 'A larger shift after removing lymphoid tissue that tracks donor differences in marrow composition would favor the marrow explanation. Opposing results across donor groups would leave the issue open.')]
      ],
      references: [
        [t('HPA v25 · 骨髓', 'HPA v25 · Bone marrow'), hpa + 'bone%2Bmarrow', t('说明骨髓与淋巴组织共享表达的背景。', 'Details shared expression in marrow and lymphoid tissue.')],
        [t('HPA v25 · 骨骼肌', 'HPA v25 · Skeletal muscle'), hpa + 'skeletal%2Bmuscle', t('介绍骨骼肌与舌、心肌共享的基因。', 'Discusses genes shared with tongue and heart muscle.')],
        [t('Tabula Sapiens · 人体多器官单细胞图谱，2022', 'Tabula Sapiens · A human multi-organ single-cell atlas, 2022'), 'https://pubmed.ncbi.nlm.nih.gov/35549404/', t('比较多个器官的细胞组成和同类细胞表达差异。', 'Compares cell populations and expression within cell types across organs.')]
      ],
      limit: t('汇总计数无法判断移除一个参照组织后哪些基因会改变类别。', 'These counts cannot identify which genes would change class if a reference tissue were removed.')
    },
    {
      id: 'RNA-004', key: 'liver--intestine', related: ['RNA-001', 'RNA-003'],
      title: t('免疫细胞比例能解释肠与肝的表达差异吗？', 'Can immune cell proportions explain the expression gap between intestine and liver?'),
      short: t('肠与肝的免疫细胞组成', 'Immune cell composition in intestine and liver'),
      topics: [t('组织 RNA', 'Tissue RNA'), t('免疫细胞', 'Immune cells'), t('消化系统', 'Digestive system')],
      terms: '肝脏 肝 肠道 肠段 免疫细胞 淋巴组织 上皮 去卷积 liver intestine intestinal segments gut lymphoid immune cells epithelium deconvolution GTEx',
      significance: t('肠与淋巴组织共享一批基因的高表达。若免疫细胞比例能解释肠与肝之间的部分差距，就能更清楚地区分免疫细胞带来的信号和消化道上皮自身的表达特征。', 'Intestine and lymphoid tissue share a set of highly expressed genes. If immune cell proportions account for part of the intestinal lead over liver, it will be easier to distinguish immune signals from features of the digestive epithelium itself.'),
      lead: t('HPA v25 的 947 个肠道升高表达基因中，250 个为成组富集。肝中这一数字是 980 个中的 176 个。肠的成组富集占比高出 8.44 个百分点，而肝的单组织富集占比高出 14.26 个百分点。[3]', 'HPA v25 classifies 250 of 947 elevated genes in intestine as group enriched, compared with 176 of 980 in liver. Intestine leads by 8.44 percentage points in group enrichment, while liver leads by 14.26 points in tissue enrichment. [3]'),
      forecast: t('我们预测，在独立供体中把肝和肠的免疫细胞权重调到一致后，肠的成组富集占比优势会缩小，且缩小的幅度超过仅统一细胞总数时的变化。', 'In independent donors, we predict that equalizing the contribution of immune cells in the two tissues will narrow the intestinal lead more than matching total cell counts alone.'),
      caption: t('比较第二、三组柱形，观察分母去掉单组织富集基因后，肠的领先幅度还剩多少。', 'Compare the second and third sets of bars to see how much of the intestinal lead remains after excluding tissue-enriched genes.'),
      first: t('肠的成组富集占比持续领先', 'Intestine consistently leads in group enrichment'),
      second: t('调整分母后，差距接近筛选门槛', 'The adjusted gap approaches the cutoff'),
      conditional: t('在 v22 中，肠的成组富集占比原本高出 8.25 个百分点。排除单组织富集类后，差距缩小至 5.34 个百分点，略高于 5 个百分点的筛选门槛。[1]', 'In v22, intestine leads by 8.25 percentage points for group enrichment. Excluding tissue-enriched genes narrows this gap to 5.34 points, just above the five-point cutoff. [1]'),
      sensitivity: [
        t('放宽筛选条件，肝与肠反而暂缓', 'A looser size cap puts this pair on hold'),
        t('保持差值门槛为 5 个百分点，把规模比上限放宽到 1.35 后，肝与视网膜也达标。后者的最小差值为 9.82 个百分点，高于肝与肠的 5.34，因而先占用肝的评审名额。[1][2][3]', 'With a five-point minimum and a ratio cap of 1.35, liver and retina also qualify. Their smallest gap is 9.82 points, above the 5.34 for liver and intestine. They take the single place available for liver. [1][2][3]'),
        t('去重只改变评审次序。在这组条件下，肝与肠的数值仍达标。', 'The one-pair-per-tissue rule affects the review queue. Liver and intestine still meet the numerical criteria under this setting.')
      ],
      prior: [
        t('共享表达可能来自不同细胞群', 'Different cell populations could explain shared expression'),
        t('肠与淋巴组织共享的成组富集表达最多，肝也与肠和肾共享一部分表达。[4][5] GTEx 的组织去卷积研究说明，样本内细胞组成会影响解读整体表达数据。[6]', 'Intestine shares the most group-enriched expression with lymphoid tissue. Liver shares expression with intestine and kidney. [4][5] A GTEx deconvolution study shows how cell composition can affect the interpretation of bulk expression. [6]'),
        t('取样肠段、图谱的组织划分方式和上皮细胞的共同表达都能影响这一比较。', 'The intestinal segments sampled, tissue definitions and shared epithelial programs could all affect the comparison.'),
        t('肝与肠的 HPA 条目和 GTEx 组织去卷积研究。', 'HPA liver and intestine profiles and a GTEx tissue deconvolution study.'),
        t('对照组织共享表达记录与细胞组成研究的适用范围。', 'Compare the tissue annotations with what cell-composition studies can establish.'),
        t('免疫细胞比例是可检验的解释，其贡献大小仍未知。', 'Immune cell proportions offer a testable explanation. Their contribution remains unknown.')
      ],
      questions: [
        [t('免疫细胞权重比细胞总数更重要吗？', 'Do immune cell weights matter more than total cell counts?'),
         t('在整组织差异可复现的前提下，若统一免疫细胞权重未比仅统一细胞总数进一步缩小差距，就削弱了免疫细胞比例这一解释。', 'If the whole-tissue gap recurs, equalizing immune cell weights should narrow it more than matching total cell counts alone. No additional reduction would weaken the explanation.')],
        [t('肠段混合会放大差距吗？', 'Could pooling intestinal segments inflate the gap?'),
         t('若分开比较各肠段后仍普遍看到免疫权重调整带来的额外缩小，原解释更可信。若现象仅见于特定肠段的混合样本，应先考虑取样范围。', 'Extra narrowing across individual segments would strengthen the interpretation. A result confined to a particular mixture of segments would point to sampling as a competing explanation.')]
      ],
      references: [
        [t('HPA v25 · 肝', 'HPA v25 · Liver'), hpa + 'liver', t('介绍肝与肾、肠共享的表达。', 'Describes expression shared with kidney and intestine.')],
        [t('HPA v25 · 肠', 'HPA v25 · Intestine'), hpa + 'intestine', t('说明肠与淋巴组织共享的表达及其细胞定位。', 'Describes shared expression with lymphoid tissue and its cellular distribution.')],
        [t('Donovan 等 · GTEx 组织去卷积，2020', 'Donovan et al. · Deconvolution of GTEx tissues, 2020'), 'https://pubmed.ncbi.nlm.nih.gov/32075962/', t('讨论细胞组成对组织表达分析的影响，未直接检验肝与肠的这项预测。', 'Examines cell composition in bulk tissue analyses. The specific liver–intestine prediction remains untested.')]
      ],
      limit: t('汇总表没有各肠段的供体资料或免疫细胞比例。', 'The tables lack donor-level data by intestinal segment and measurements of immune cell proportions.')
    }
  ];

  return panel.map(item => {
    const pair = byKey.get(item.key);
    const stats = SENS.pairs[item.key];
    const [a, b] = pair[lang].map(name => lang === 'en'
      ? (['Pituitary gland', 'Tongue', 'Liver', 'Intestine', 'Placenta'].includes(name) ? 'the ' : '') + name.toLowerCase()
      : name);
    const [az, bz] = pair.zh;
    const data = versions.map(v => pair.versions[v]);
    const points = metric => {
      const [first, second, third] = data.map(row => fixed(row[metric]));
      return t(first + '、' + second + '、' + third + ' 个百分点',
               first + ', ' + second + ' and ' + third + ' percentage points');
    };
    const v25 = data[2];
    const share = row => row[1] + '/' + row[3];
    const {id, key, related, title, short, topics, significance, caption, questions} = item;
    return {
      id, key, chapter: 4, related, title, short, topics,
      keywords: item.terms + ' HPA RNA Human Protein Atlas 单组织富集 成组富集 组织增强 tissue enriched group enriched',
      status: t('待评审', 'Under consideration'),
      significance, summary: [item.lead, item.forecast], caption,
      proofs: [
        [
          item.first,
          t('在 v22、v24、v25 中，' + bz + '的成组富集占比依次比' + az + '高出 ' + points('g') + '。三个版本中，' + az + '的单组织富集占比都更高。[1][2][3]',
            'Across v22, v24 and v25, the group-enriched share in ' + b + ' exceeds that in ' + a + ' by ' + points('g') + ', respectively. The tissue-enriched share is higher in ' + a + ' in all three releases. [1][2][3]'),
          t('图谱版本可能复用数据，方向一致仍需独立供体验证。', 'Releases may reuse samples. Agreement across releases still requires confirmation in independent donors.'),
          t('三个版本中两种组织的升高表达基因分类计数。', 'Counts of elevated genes by class in both tissues across three releases.'),
          t('用 v22 固定比较方向，再比较各版单组织富集占比 E/N 和成组富集占比 G/N。', 'Set the direction in v22 and compare the tissue-enriched (E/N) and group-enriched (G/N) shares across releases.'),
          t('v25 成组富集基因占比为' + az + ' ' + share(v25.a) + '，' + bz + ' ' + share(v25.b) + '。', 'Group-enriched fractions in v25 are ' + share(v25.a) + ' for ' + a + ' and ' + share(v25.b) + ' for ' + b + '.')
        ],
        [
          item.second, item.conditional,
          t('两个占比都用到成组富集基因数，不能当作两份独立证据。', 'Both shares use the group-enriched count, so the comparisons are statistically linked.'),
          t('成组富集基因数 G 与组织增强基因数 H。', 'Counts of group-enriched genes (G) and tissue-enhanced genes (H).'),
          t('计算每种组织的 G/(G+H)，以' + bz + '减去' + az + '。', 'Compute G/(G+H) for each tissue and subtract the share in ' + a + ' from that in ' + b + '.'),
          t('v22、v24、v25 的差值依次为 ' + points('cond') + '。', 'Differences in v22, v24 and v25 are ' + points('cond') + ', respectively.')
        ],
        [
          ...item.sensitivity,
          t('36 种共同组织的 630 对组合，每种组织至少有 150 个升高表达基因才可入选。', 'All 630 pairs of 36 common tissues. Each tissue needs at least 150 elevated genes to qualify.'),
          t('把 7 档规模比上限（1.05 至 1.35）与 7 档差值门槛（3 至 10 个百分点）组合。按三版九个差值中的最小值从高到低排序，每种组织只入队一次。', 'Cross seven count-ratio caps (1.05 to 1.35) with seven gap thresholds (3 to 10 points). Rank pairs by their smallest gap across three metrics and three releases. Allow each tissue one place in the queue.'),
          t('在 ' + SENS.settings + ' 组设置中，数值达标 ' + stats.eligible + ' 次，去重后入队 ' + stats.selected + ' 次。次数不能解释为成立概率。', 'Across ' + SENS.settings + ' settings, this pair qualified ' + stats.eligible + ' times and entered the queue ' + stats.selected + ' times. These counts cannot estimate the probability that the conjecture is true.')
        ],
        item.prior
      ],
      questions, refs: [...atlasRefs, ...item.references],
      note: t('根据 Human Protein Atlas 组织汇总表重算。[1][2][3] 在分类和规模可比的独立供体中，预期' + az + '的单组织富集占比和' + bz + '的成组富集占比分别比另一方高至少 5 个百分点。' + item.limit,
              'Recalculated from Human Protein Atlas tissue tables. [1][2][3] With comparable classifications and gene totals in independent donors, we predict leads of at least five percentage points for ' + a + ' in tissue enrichment and ' + b + ' in group enrichment. ' + item.limit),
      files: files()
    };
  });
}
