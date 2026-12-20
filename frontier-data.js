window.FRONTIER = [
  {
    "id": "GENETICS-001",
    "tier": "candidate",
    "zh": {
      "field": "遗传学",
      "title": "染色体融合后，哪里更少发生交换？",
      "short": "两条长短不等的染色体融合后，旧末端和新中点会分开。我们预测，同一对区段的重组率高低会对调。",
      "claim": "以蝴蝶 Leptidea sinapis 的瑞典 14 号染色体为例。取融合点偏长片段一侧的半百万碱基为 J，取整条染色体中点两侧各 25 万碱基为 M。预测雄性遗传图谱上，瑞典融合型的 J 比 M 更常发生交换，而在加泰罗尼亚未融合型的 13 号染色体上，同源的 J 比 M 更少发生交换。",
      "significance": "一个区段可能因为保留了旧末端的局部特征而很少重组，也可能因为处在现有长染色体的中央而很少重组。如果两个区段的排序翻转，单靠稳定的局部特征就难以解释两张图谱。",
      "delta": "Boman 等（2025）已发现融合点附近的重组率在两种结构中都低于全基因组水平 [1]。这里增加一个有方向的预测，把偏离中点的融合点和新中点放在同一条染色体上比较，再追踪未融合时对应的两个区段。",
      "falsify": "设 D 为 J 减 M 的重组率差。若独立高分辨率图谱中，瑞典 D 的同时 95% 置信区间上限不大于零，或加泰罗尼亚 D 的下限不小于零，便否定这项双向预测。区间跨零、两窗共用同一标记间隔或无法可靠定位时，结论待定。",
      "proofs": [
        [
          "最接近的前作也给出反证线索",
          "Boman 等在瑞典分支的 5 起简单融合中，报告融合型和未融合型整条相关染色体的平均重组率约为 2.98 和 4.15 cM/Mb。断点两侧各 1 Mb 的区域在两张图谱中都偏低 [1]。",
          "这使旧末端的抑制效应可能持续存在。研究比较的是断点邻域与全基因组或其他末端，没有直接比较 J 和 M。"
        ],
        [
          "两个位置可以相距多远",
          "Höök 等的补充表 6 将瑞典 14 号对应到加泰罗尼亚 13 号和 40 号 [2]。后两者长 12.72 和 7.92 Mb [3]。若长度完全保留，融合点距新中点约 2.40 Mb。",
          "瑞典 14 号实长 21.00 Mb，与两者之和并不完全相等。2.40 Mb 只用于选例，正式比较要依照实际共线区段定位。"
        ],
        [
          "末端效应和中央低谷都有限度",
          "家系图谱显示，该物种约 18 Mb 以上的染色体平均在中央及两端重组较少 [3]。另一项群体分析在 58 个末端中发现 50 个重组率显著降低 [4]。",
          "群体连锁不平衡反映历史过程。另一属蝴蝶 Heliconius 的末端也偏低，中央却没有一致下降 [5]。这种排序翻转不能推广到所有蝴蝶。"
        ]
      ],
      "questions": [
        [
          "怎样避免先看到低谷再挑位置？",
          "先依据 [2] 的同源关系锁定瑞典 14 号、长侧和物理中点，再把两个窗口投射到加泰罗尼亚 13 号。排除倒位及结构混杂，按可比的标记覆盖估计窗口内遗传距离除以物理长度，不跨接缝计算。"
        ],
        [
          "什么算独立检验？",
          "[1] 沿用了 [2][3] 的家系图谱。应另用独立家系汇总图谱复核，并在两地结构相同、标记密度相近的常染色体上放置同间距对照窗口。若对照也普遍翻转，融合机制的解释就减弱。"
        ],
        [
          "为什么不拿瑞典 8 号作同样的检验？",
          "它对应的两条染色体长 12.42 和 12.20 Mb [2][3]，理想化间距只有 0.11 Mb。两个半百万碱基窗口可能重叠，不能算作一次独立验证。"
        ]
      ],
      "chartTitle": "发生简单融合的染色体组平均重组率",
      "chartNote": "Boman 等（2025），图 3B 与正文 [1]。两组是同源染色体的近似均值。图中没有 J 和 M 的局部测量。",
      "refs": [
        [
          "Evolution of Hybrid Inviability Associated With Chromosome Fusions",
          "https://doi.org/10.1111/mec.17672",
          "Boman 等（2025），方法 2.8–2.9、图 3B、补充图 S9 和表 S10。最接近的直接比较。"
        ],
        [
          "High-density linkage maps and chromosome level genome assemblies unveil direction and frequency of extensive structural rearrangements in wood white butterflies (Leptidea spp.)",
          "https://doi.org/10.1007/s10577-023-09713-z",
          "Höök 等（2023），补充表 6 第 31 页，瑞典参考组装的染色体对应关系。"
        ],
        [
          "Nascent evolution of recombination rate differences as a consequence of chromosomal rearrangements",
          "https://doi.org/10.1371/journal.pgen.1010717",
          "Näsvall 等（2023），图 1B、补充表 S1。染色体长度、群体合并图谱与分辨率限制。"
        ],
        [
          "The fine-scale recombination rate variation and associations with genomic features in a butterfly",
          "https://doi.org/10.1101/gr.277414.122",
          "Palahí i Torres 等（2023），图 2A、补充表 1。瑞典群体连锁不平衡估计。"
        ],
        [
          "Recombination rate variation shapes barriers to introgression across butterfly genomes",
          "https://doi.org/10.1371/journal.pbio.2006288",
          "Martin 等（2019），图 5G。其他蝴蝶的中央重组率并不一致下降。"
        ]
      ]
    },
    "chart": {
      "labelsZh": [
        "瑞典融合型",
        "加泰罗尼亚未融合型"
      ],
      "labelsEn": [
        "Sweden, fused",
        "Catalonia, unfused"
      ],
      "values": [
        2.98,
        4.15
      ],
      "unitZh": "cM/Mb",
      "unitEn": "cM/Mb"
    },
    "queries": [
      "Leptidea \"fusion points\" \"center\" chromosomes bimodal recombination rate long short ancestral asymmetry rearrangements",
      "\"recombination\" \"fusion points\" asymmetry butterfly chromosome centre longer shorter fusion ancestral ends crossover trough",
      "\"fusion breakpoint\" vs \"chromosome midpoint\" crossover Lepidoptera fusions recombination reversal unequal size ancestral butterfly",
      "\"Leptidea sinapis\" \"breakpoint\" \"recombination\" midpoint ancestry longer chromosome fusion rearrangements site:biorxiv.org",
      "\"Leptidea\" \"recombination\" fusion junction direction \"midpoint\" site:pubmed.ncbi.nlm.nih.gov OR site:pmc.ncbi.nlm.nih.gov",
      "\"Evolution of Hybrid Inviability Associated\" Boman genome public supporting PMC Fusion SWE chromosomes data recombination Table S10",
      "butterfly \"recombination\" \"fusion point\" chromosome length asymmetric longer arm homologous region suppression 2026"
    ],
    "en": {
      "field": "Genetics",
      "title": "After chromosome fusion, where are crossovers rarer?",
      "short": "When unequal chromosomes fuse, the old end and the new midpoint lie apart. We predict a reversal in which of two corresponding regions recombines more often.",
      "claim": "Consider chromosome 14 in the Swedish wood white butterfly, Leptidea sinapis. Define J as the half megabase beside the junction on the longer segment, and M as the half megabase centred on the fused chromosome’s physical midpoint. We predict higher male recombination at J than M in the Swedish fused form and lower recombination at the homologous J than M on unfused Catalan chromosome 13.",
      "significance": "A local deficit could reflect features left at an ancestral chromosome end or the position of a region near the centre of a long chromosome today. A reversal would be difficult to explain through stable local features alone.",
      "delta": "Boman et al. (2025) found below-genome-average recombination near the junction in both arrangements [1]. We predict the direction of a comparison between an off-centre junction and the new midpoint on one chromosome, then track the same two blocks in the unfused arrangement.",
      "falsify": "Let D be the rate at J minus that at M. Reject the paired prediction if independent high-resolution maps give a simultaneous 95% upper confidence limit at or below zero for Sweden, or a lower limit at or above zero for Catalonia. An interval spanning zero, shared marker intervals or unreliable alignment leaves the relevant contrast unresolved.",
      "proofs": [
        [
          "The closest prior study gives reason for doubt",
          "For five simple fusions assigned to the Swedish lineage, Boman et al. reported mean rates of about 2.98 and 4.15 cM/Mb across the relevant fused and unfused chromosomes. Rates within 1 Mb of either side of the breakpoint were low in both maps [1].",
          "Suppression near former ends could persist. The comparisons used genome-wide rates and other ends as references. They did not directly contrast J with M."
        ],
        [
          "How far apart could the positions be?",
          "Supplementary Table 6 of Höök et al. links Swedish chromosome 14 to Catalan chromosomes 13 and 40 [2]. Their lengths are 12.72 and 7.92 Mb [3]. Exact length conservation would place the junction 2.40 Mb from the midpoint.",
          "The Swedish chromosome measures 21.00 Mb, slightly more than the sum. The 2.40 Mb estimate guides case selection. The actual comparison requires aligned blocks."
        ],
        [
          "Limits to both positional patterns",
          "In pedigree maps, chromosomes longer than roughly 18 Mb in this species show lower average recombination at centres and ends [3]. A population analysis found significantly lower rates at 50 of 58 ends [4].",
          "Population linkage disequilibrium reflects historical processes. In Heliconius butterflies, rates fall at the ends with no consistent central decline [5]. The prediction is specific to the proposed case."
        ]
      ],
      "questions": [
        [
          "How can we avoid picking regions after seeing the trough?",
          "Fix Swedish chromosome 14, the longer side and the physical midpoint using [2] before inspecting the local rates. Align both windows to Catalan chromosome 13. Exclude inversions and mixed arrangements. Use comparable marker coverage and divide within-window genetic distance by physical length without crossing the junction."
        ],
        [
          "What would count as an independent test?",
          "Study [1] reused pedigree maps from [2] and [3]. Check the prediction in independent aggregate pedigree maps. Place control windows the same distance apart on autosomes with matched marker densities and unchanged structure in both populations. Frequent reversals there would weaken the interpretation based on fusion."
        ],
        [
          "Why exclude Swedish chromosome 8 from the same test?",
          "Its two counterparts measure 12.42 and 12.20 Mb [2][3], giving an idealized offset of just 0.11 Mb. The half-megabase windows could overlap, so this comparison cannot serve as independent confirmation."
        ]
      ],
      "chartTitle": "Mean recombination rates of chromosomes involved in simple fusions",
      "chartNote": "Approximate means for corresponding chromosomes in Boman et al. (2025), Fig. 3B and text [1]. Local rates for J and M are unmeasured here.",
      "refs": [
        [
          "Evolution of Hybrid Inviability Associated With Chromosome Fusions",
          "https://doi.org/10.1111/mec.17672",
          "Boman et al. (2025), Methods 2.8–2.9, Fig. 3B, Fig. S9 and Table S10. Closest direct comparison."
        ],
        [
          "High-density linkage maps and chromosome level genome assemblies unveil direction and frequency of extensive structural rearrangements in wood white butterflies (Leptidea spp.)",
          "https://doi.org/10.1007/s10577-023-09713-z",
          "Höök et al. (2023), Supplementary Table 6, p. 31. Chromosome correspondence in the Swedish reference assembly."
        ],
        [
          "Nascent evolution of recombination rate differences as a consequence of chromosomal rearrangements",
          "https://doi.org/10.1371/journal.pgen.1010717",
          "Näsvall et al. (2023), Fig. 1B and Table S1. Chromosome lengths, composite linkage maps and resolution limits."
        ],
        [
          "The fine-scale recombination rate variation and associations with genomic features in a butterfly",
          "https://doi.org/10.1101/gr.277414.122",
          "Palahí i Torres et al. (2023), Fig. 2A and Supplemental Table 1. Linkage disequilibrium estimates in Sweden."
        ],
        [
          "Recombination rate variation shapes barriers to introgression across butterfly genomes",
          "https://doi.org/10.1371/journal.pbio.2006288",
          "Martin et al. (2019), Fig. 5G. No consistent central decline in a different butterfly genus."
        ]
      ]
    }
  },
  {
    "id": "PALEO-001",
    "tier": "candidate",
    "zh": {
      "field": "古生物学",
      "title": "菊石壳口伤得一样深，缺口越宽，壳肋能修得越深吗？",
      "short": "同种指菊石的壳口若留下等深的槽形缺口，较宽的缺口应能在更靠近伤底的位置重新长出规则壳肋。",
      "claim": "在同种、同生长阶段的指菊石（Dactylioceras）中，比较深度和位置相近、两边近乎平行的已愈合缺口。预测缺口越宽，规则壳肋从原壳口向伤底连续延伸的距离上限越大，直到抵达伤底。浅伤若已普遍修复到底，宽度效应应随之消失。",
      "significance": "古生物学家曾用修复壳饰最深的位置推断菊石能把身体缩进壳内多远。若同样深的伤随宽度而呈现不同修复范围，单凭壳肋就难以区分全身回缩与分泌壳体的外套膜局部伸展。",
      "delta": "Keupp 已描述外套膜局部伸展，Kröger 已用规则壳饰估算回缩深度。新增检验是固定伤深后，观察规则壳肋可达的深度是否随缺口宽度增加，并在浅伤中到顶。若两侧组织受限于完整壳缘，宽缺口间能参与伸展的组织也更长。",
      "falsify": "在独立馆藏中，以伤前螺环高度统一尺度，用条件第 80 百分位衡量修复可达深度。若未普遍修复到底的深伤组中，宽度斜率的 95% 置信区间上界不大于零，放弃正向预测。若同样的斜率也出现在健侧模拟缺口，撤回局部伸展解释。样本不足或区间过宽时保留未决。",
      "proofs": [
        [
          "深伤中的反差",
          "Kröger 检视的 415 件受伤指菊石中，38 件伤深超过壳口后方 45°，仅 2 件正常壳饰延至伤底。283 件受伤旋菊石科标本中的 37 处同级深伤全部延至伤底。[1]",
          "两组跨时代、跨产地，也跨分类层级。原文未按缺口宽度分组，不能据此估算宽度效应。"
        ],
        [
          "伸展有力学依据",
          "Keupp 描述外套膜伸展及移位，Moulton 等用有弹性的外套膜边缘解释正常壳肋的形成。[2][3]",
          "完整壳缘能否固定两端、组织能否从旁边滑入缺口，都无法直接从化石读出。"
        ],
        [
          "原有壳饰也会影响缺口",
          "壳形和壳饰与破损类型相关。日本另一个样本的 35 处腹侧破损均无修复痕迹，指菊石的内外壳层还可能呈现不同肋形。[4][5]",
          "须核实生前修补及外壳层保存，匹配伤前肋距、肋高和壳形。无修复破口不能算作修复深度为零。"
        ]
      ],
      "questions": [
        [
          "怎样排除窄缺口内的壳肋更难看清？",
          "把同宽同深的轮廓移到健侧及同层位无伤壳面，用相同分辨率和固定宽度的中央窄带盲评。排除压扁、剥蚀、仅存内模和靠镜像补齐的部位。三维壳口研究允许保留真实不对称。[2][6]"
        ],
        [
          "只数愈合的伤会漏掉什么？",
          "致死的损伤没有后续修补，醒目的大伤又更容易进入馆藏。须报告连续筛查的入选与剔除数量，结论只限能确认已愈合的缺口。[1][5]"
        ],
        [
          "这项预测是否已被检验？",
          "截至 2026 年 12 月 20 日，已核对的资料未给出同种等深缺口的宽度斜率。相关论文 [4] 和德文博士论文 [7] 仅核到摘要，优先权未定。"
        ]
      ],
      "chartTitle": "伤深超过 45° 时，规则壳饰延至伤底的比例",
      "chartNote": "按 Kröger（2002）第 201 页的 2/38 与 37/37 复算。角度沿螺环从受伤时壳口向后量取。图中比较的是两个馆藏类群，缺口宽度尚未检验。[1]",
      "refs": [
        [
          "Kröger (2002) · On the Ability of Withdrawing of Some Jurassic Ammonoids",
          "https://www.zobodat.at/pdf/AbhGeolBA_57_0199-0204.pdf",
          "第 200–203 页，尤其第 201 页正文及图 2–5。原始计数、深度和回缩解释。"
        ],
        [
          "Keupp (1998) · Mundsaumverletzungen bei Pleuroceras (Ammonoidea)",
          "https://eurekamag.com/research/107/751/107751766.pdf",
          "第 37–39 页。讨论局部外套膜伸展和错位，并指出内模可能误导修复判读。"
        ],
        [
          "Moulton, Goriely & Chirat (2015) · The morpho-mechanical basis of ammonite form",
          "https://goriely.com/wp-content/uploads/2014-JTBammonites.pdf",
          "第 2 节。外套膜边缘力学模型研究正常壳肋发生，未标定修补组织的伸展极限。"
        ],
        [
          "Kröger (2002) · Antipredatory traits of the ammonoid shell — Indications from Jurassic ammonoids with sublethal injuries",
          "https://link.springer.com/article/10.1007/BF02989859",
          "公开摘要。破损类型随壳形和壳饰而变，与 [1] 馆藏来源重合。"
        ],
        [
          "Takeda & Tanabe (2015) · Low durophagous predation on Toarcian (Early Jurassic) ammonoids in the northwestern Panthalassa shelf basin",
          "https://www.app.pan.pl/archive/published/app60/app001312014.pdf",
          "第 785 页及讨论。无修补的腹侧破损和双层壳结构提醒我们分清损伤类型与保存层位。"
        ],
        [
          "Doriath-Döhler et al. (2026) · Longitudinal capture of aperture shape as a new development-based, morphometric descriptor of ammonite shells: introducing the AmmoniTools R package",
          "https://palaeo-electronica.org/content/2026/5993-ammonite-morphometric-descriptor",
          "三维壳口分析中的生长线、缺失与可选对称化处理。其参照集未检验本预测。"
        ],
        [
          "Kröger (2000) · Schalenverletzungen an jurassischen Ammoniten",
          "https://doi.org/10.23689/fidgeo-6088",
          "1999 年德文博士论文的出版版。已核对德英摘要，讨论长住室类群回缩，未取得全文。"
        ]
      ]
    },
    "en": {
      "field": "Paleobiology",
      "title": "At equal injury depth, can ammonites restore ribs farther into a wider notch?",
      "short": "In a single species of Dactylioceras, regular ribs should extend closer to the back of a wide, healed notch than a narrow one of the same depth.",
      "claim": "Compare healed, nearly parallel-sided notches at similar positions and depths in a single species and growth stage of Dactylioceras. I predict that the upper range of continuous, regular ribbing from the former aperture into a notch increases with notch width until the ribs reach the back. The width effect should fade in shallow injuries where repair routinely reaches the back.",
      "significance": "Palaeontologists have used the deepest regular ornament in a repair to infer how far an ammonite could withdraw into its shell. A width effect would make it difficult to separate whole-body withdrawal from local stretching of the shell-secreting mantle using ribs alone.",
      "delta": "Keupp described local mantle stretching. Kröger inferred withdrawal from the reach of normal ornament. The additional test asks whether reach increases with width at fixed depth and levels off in shallow injuries. If intact shell constrains both ends of the mantle segment, a wider gap gives a longer segment room to stretch.",
      "falsify": "In an independent collection, scale distances by pre-injury whorl height and estimate the conditional 80th percentile of rib reach. Reject the positive prediction if the upper 95% confidence limit on the width slope is at or below zero in deep injuries without widespread full repair. Withdraw the stretching interpretation if control outlines on intact flanks yield the same slope. Wide intervals or inadequate samples leave the test unresolved.",
      "proofs": [
        [
          "A contrast among deep injuries",
          "Of 415 injured Dactylioceras, 38 had damage extending more than 45° behind the aperture. Only two had normal ornament down to the back of the break. All 37 such deep injuries among 283 injured perisphinctids showed full extension. [1]",
          "Age, locality and taxonomic rank differ between samples. The original counts are not stratified by notch width."
        ],
        [
          "Why stretching is plausible",
          "Keupp described mantle stretching and displacement. Moulton and colleagues modelled normal rib formation with an elastic mantle edge. [2][3]",
          "Fossils cannot establish whether both ends were fixed or whether adjacent tissue slid into the gap."
        ],
        [
          "Pre-existing ribs also affect breakage",
          "Break type varies with shell form and ornament. A separate Japanese sample had 35 ventral breaks without repair. The inner and outer shell of Dactylioceras can also differ in rib shape. [4][5]",
          "Verify repair in life and outer shell preservation. Match pre-injury rib spacing, relief and shell form. Unrepaired breaks cannot be scored as zero reach."
        ]
      ],
      "questions": [
        [
          "Could regular ribs simply be harder to see in a narrow gap?",
          "Place matched outlines on the intact flank and on uninjured shells from the same bed. Score a fixed-width central strip blindly at matched resolution. Exclude compressed, eroded, internal-mould-only or mirrored surfaces. Three-dimensional aperture analysis allows real asymmetry to be retained. [2][6]"
        ],
        [
          "What does a sample of healed injuries miss?",
          "Fatal damage precludes later repair, and collectors may favour conspicuous wounds. Report consecutive screening and exclusions. Inferences concern identifiable healed notches only. [1][5]"
        ],
        [
          "Has this prediction already been tested?",
          "As of 20 December 2026, the sources checked did not report a within-species width slope at fixed injury depth. For [4] and the German dissertation [7], only abstracts were available. Priority remains open."
        ]
      ],
      "chartTitle": "Regular ornament reaching the back of injuries deeper than 45°",
      "chartNote": "Calculated from 2/38 and 37/37 on p. 201 of Kröger (2002). Depth is measured around the whorl behind the aperture at injury. These are taxonomic samples. The width prediction remains untested. [1]",
      "refs": [
        [
          "Kröger (2002) · On the Ability of Withdrawing of Some Jurassic Ammonoids",
          "https://www.zobodat.at/pdf/AbhGeolBA_57_0199-0204.pdf",
          "Pages 200–203, especially p. 201 and figs. 2–5. Counts, depths and the withdrawal interpretation."
        ],
        [
          "Keupp (1998) · Mundsaumverletzungen bei Pleuroceras (Ammonoidea)",
          "https://eurekamag.com/research/107/751/107751766.pdf",
          "Pages 37–39. Local mantle stretching and displacement, with examples of misleading internal moulds."
        ],
        [
          "Moulton, Goriely & Chirat (2015) · The morpho-mechanical basis of ammonite form",
          "https://goriely.com/wp-content/uploads/2014-JTBammonites.pdf",
          "Section 2 models normal rib formation through mantle mechanics. It does not calibrate tissue strain during repair."
        ],
        [
          "Kröger (2002) · Antipredatory traits of the ammonoid shell — Indications from Jurassic ammonoids with sublethal injuries",
          "https://link.springer.com/article/10.1007/BF02989859",
          "Public abstract. Break type covaries with shell shape and ornament. The collection overlaps with [1]."
        ],
        [
          "Takeda & Tanabe (2015) · Low durophagous predation on Toarcian (Early Jurassic) ammonoids in the northwestern Panthalassa shelf basin",
          "https://www.app.pan.pl/archive/published/app60/app001312014.pdf",
          "Page 785 and discussion. Unrepaired ventral breaks and double shell structure help identify classification risks."
        ],
        [
          "Doriath-Döhler et al. (2026) · Longitudinal capture of aperture shape as a new development-based, morphometric descriptor of ammonite shells: introducing the AmmoniTools R package",
          "https://palaeo-electronica.org/content/2026/5993-ammonite-morphometric-descriptor",
          "Growth lines, missing data and optional symmetrisation in 3D reconstruction. The reference set does not test this prediction."
        ],
        [
          "Kröger (2000) · Schalenverletzungen an jurassischen Ammoniten",
          "https://doi.org/10.23689/fidgeo-6088",
          "Published version of the 1999 dissertation. German and English abstracts address withdrawal in forms with long body chambers. Full text unavailable."
        ]
      ]
    },
    "chart": {
      "labelsZh": [
        "指菊石属",
        "旋菊石科"
      ],
      "labelsEn": [
        "Dactylioceras",
        "Perisphinctids"
      ],
      "values": [
        5.3,
        100
      ],
      "unitZh": "%",
      "unitEn": "%"
    },
    "queries": [
      "Kröger ammonites shell withdrawal aperture injured width length 2002 stretching mantle apertural injuries width depth",
      "Dactylioceras shell-breakage healing peristome width depth Regeneration Kröger 2002 injury retreat sculpture injury shell shape",
      "Ammonoid pathologies width of injury partial repair peristome mantle stretched ornamentation regenerated shell injury geometry Buckman Keupp",
      "ammonite paleopathology healed shell injury lesion width shape width-to-depth shell aperture scallop retraction geometry withdrawal body chamber cephalopod morphology width mantle",
      "ammonite repair scar 'aspect ratio' notch aperture width maximum healed injuries shell sculpture depth reach width strain peristome Kröger",
      "ammonoid shell fractures 'width' 'depth' regenerated sculpture slit-like dactylioceratid cracks injury pattern shell morphology depth width mollusk peristome",
      "Ammoniten Skulptur Reparatur Schalenverletzungen Tiefe Breite Dehnung Mantelrand Rückzug Dactylioceras Regeneration Kröger Keupp Schlitzförmige",
      "\"Mundsaumverletzungen\" Pleuroceras Dehnung Mantelrand Gehäuseverlust Keupp 1998 Mundsaumverletzungen"
    ]
  },
  {
    "id": "SPATIAL-001",
    "tier": "candidate",
    "zh": {
      "field": "空间组学",
      "title": "肾小管周围的肌成纤维细胞聚在一侧，还是分布在四周？",
      "short": "即使邻近细胞的总量相同，沿管壁留下的最长空段也可能区分两种受损上皮状态。",
      "claim": "在糖尿病肾病的皮质近端小管横切面中，匹配管周 25 微米内 FAP 阳性肌成纤维细胞的数量、面积和距离分布后，预测这些细胞沿管壁留下的最长空段越短，VCAM1 阳性上皮中同时表达 ICAM1 的比例越高。",
      "significance": "如果局部信号的作用范围有限，细胞分散在管壁四周时，可能有更多上皮细胞处于其影响范围。若上皮状态主要取决于同一肾单位上游的损伤，周围细胞如何排列可能几乎无关。",
      "delta": "Reck 等已发现炎症型小管附近有更多肌成纤维细胞 [1]。糖尿病肾病图谱也已按周边细胞组成区分微环境 [2]。新增判断是，固定邻近总量和远近后，管壁周向分布仍能区分两种状态。",
      "falsify": "在独立人群内先按供者配对，比较最长空段占周长比例最低与最高的四分位组。若双阳性比例之差（短空段组减长空段组）的供者层面 95% 置信区间上限不高于零，方向预测被推翻。区间跨零则待定。",
      "proofs": [
        [
          "已知的邻近关系",
          "Reck 等在梗阻人肾中分析 6,304 个小管轮廓周围 25 微米内的信号。双阳性小管附近的 FAP 和 CD68 阳性信号更丰富 [1]。",
          "轮廓数远多于供者数。相同面积的信号可以集中在单侧，也可以分散于四周。"
        ],
        [
          "两种状态很少混在同一管内",
          "人肾图像中，受损和炎症表型在单个小管内很少混杂 [1]。糖尿病肾病空间图谱另区分出五类受损小管微环境 [2]。",
          "整管状态的一致性也可能源于共同的管腔环境。两项研究涉及不同病因。"
        ],
        [
          "被纤维组织围住的完整小管",
          "Löwen 等展示了被纤维组织包围、上皮结构仍完好的近端小管。其 162 处连接部观察也提示要考虑上游肾小球损伤 [3]。",
          "纤维组织和 FAP 阳性活跃细胞的分布可以不同。结构完好也无法判定 ICAM1 状态。"
        ]
      ],
      "questions": [
        [
          "如何量化最长空段？",
          "把管周 FAP 阳性肌成纤维细胞的中心投到最近的外壁点。按周长排序，最长相邻弧长除以总周长，首尾也算相邻。只纳入轮廓完整且有至少三个投影点的横切面。"
        ],
        [
          "怎样排除切面几何和局部病变的影响？",
          "在同一供者内匹配管径、椭圆度、萎缩、局部纤维化、CD68 阳性细胞和可用间质面积。有上游连接资料时按其损伤分层 [3]。在可用间质内保持距离和数量、随机重排方向作对照。"
        ],
        [
          "能断言是哪一类细胞先变化吗？",
          "不能。上皮变化也可能反过来使肌成纤维细胞聚集。已发表汇总值尚不能算出这里的组间差。"
        ]
      ],
      "chartTitle": "糖尿病肾病中 162 处肾小球与小管连接部的观察",
      "chartNote": "原文 [3] 中，病变跨过连接部的 87 处伴小管间质损伤，未见延伸的 75 处小管间质完好。计数单位为连接部。该图说明上游损伤可能混杂周向关系，未测量最长空段。",
      "refs": [
        [
          "Multiomic analysis of human kidney disease identifies a tractable inflammatory and pro-fibrotic tubular cell phenotype",
          "https://doi.org/10.1038/s41467-025-59997-4",
          "Reck 等，2025，图 2k、3e–l。仅引用人肾梗阻组的观察。图 3l 量化邻近面积，未给出沿管壁的最大空段。"
        ],
        [
          "Spatial atlas of diabetic kidney disease reveals a B cell-rich subgroup",
          "https://doi.org/10.1038/s41586-026-10363-4",
          "2026，图 2、3。人肾跨平台空间图谱区分受损小管的细胞邻域。"
        ],
        [
          "Pathomorphological sequence of nephron loss in diabetic nephropathy",
          "https://doi.org/10.1152/ajprenal.00669.2020",
          "Löwen 等，2021，图 11 后正文及图 12B。162 处连接部的计数及结构完好的反例。"
        ]
      ]
    },
    "en": {
      "field": "Spatial omics",
      "title": "Do myofibroblasts cluster on one side of a kidney tubule or surround it?",
      "short": "At a fixed local cell count, the longest gap around the tubule may distinguish two states of injured epithelium.",
      "claim": "In cortical proximal tubule cross-sections from people with diabetic kidney disease, match the number, area and distance distribution of FAP-positive myofibroblasts within 25 µm of the wall. We predict that a shorter maximum gap around the wall accompanies a larger share of VCAM1-positive epithelial cells coexpressing ICAM1.",
      "significance": "If local signals have a limited range, distributed sources could reach more epithelial cells. If upstream injury to the same nephron governs the epithelial state, the arrangement outside the tubule may carry little information.",
      "delta": "Reck et al. found more myofibroblasts near inflammatory tubules [1]. A diabetic kidney atlas classified microenvironments by neighboring cell types [2]. The added prediction concerns spacing around a tubule at fixed abundance and radial distances.",
      "falsify": "In an independent cohort, pair profiles within donors and compare the lowest and highest quartiles of the largest gap as a fraction of circumference. An upper donor-level 95% confidence limit at or below zero for the difference in coexpression (short minus long gaps) refutes the direction. An interval spanning zero is inconclusive.",
      "proofs": [
        [
          "Proximity is established",
          "Reck et al. assessed the 25 µm neighborhood of 6,304 tubule profiles in obstructed human kidneys. FAP and CD68 signals were enriched near double-positive tubules [1].",
          "Profiles greatly outnumber donors. The same area of signal can lie on one side or extend around a tubule."
        ],
        [
          "States rarely mix within a tubule",
          "Human images showed little mixing of injured and inflammatory states within individual tubules [1]. A diabetic kidney atlas identified five injured tubular microenvironments [2].",
          "A shared luminal environment could also explain a uniform state. The two studies address different diseases."
        ],
        [
          "Intact epithelium surrounded by fibrosis",
          "Löwen et al. showed a structurally intact proximal tubule surrounded by fibrotic tissue. Observations at 162 junctions also implicate upstream glomerular injury [3].",
          "Fibrotic tissue and active FAP-positive cells can have different distributions. Intact morphology cannot establish ICAM1 status."
        ]
      ],
      "questions": [
        [
          "How is the longest gap measured?",
          "Project each nearby FAP-positive myofibroblast centroid to the nearest point on the outer wall. Divide the longest arc between consecutive projections, including the wraparound arc, by the perimeter. Include complete profiles with at least three projections."
        ],
        [
          "How can local anatomy be controlled?",
          "Match caliber, ellipticity, atrophy, local fibrosis, CD68-positive cells and available interstitial area within donors. Stratify by upstream damage where linkage permits [3]. Shuffle angular positions within available interstitium while preserving radial distances and counts."
        ],
        [
          "Can we infer which cells changed first?",
          "No. Epithelial changes could also recruit myofibroblasts. Published aggregates do not estimate the proposed contrast."
        ]
      ],
      "chartTitle": "Observations at 162 glomerulotubular junctions in diabetic nephropathy",
      "chartNote": "In [3], all 87 sites with injury extending across the junction showed tubulointerstitial damage. The tubulointerstitium was intact at 75 sites without extension. These counts highlight potential upstream confounding. No gap was measured.",
      "refs": [
        [
          "Multiomic analysis of human kidney disease identifies a tractable inflammatory and pro-fibrotic tubular cell phenotype",
          "https://doi.org/10.1038/s41467-025-59997-4",
          "Reck et al., 2025, Figs. 2k and 3e–l. Only observations in obstructed human kidneys are used. Fig. 3l measures nearby area without reporting the largest gap around the profile."
        ],
        [
          "Spatial atlas of diabetic kidney disease reveals a B cell-rich subgroup",
          "https://doi.org/10.1038/s41586-026-10363-4",
          "2026, Figs. 2 and 3. Cross-platform human kidney atlas of cellular neighborhoods around injured tubular cells."
        ],
        [
          "Pathomorphological sequence of nephron loss in diabetic nephropathy",
          "https://doi.org/10.1152/ajprenal.00669.2020",
          "Löwen et al., 2021, text following Fig. 11 and Fig. 12B. Source for the 162 junctions and the structurally intact counterexample."
        ]
      ]
    },
    "chart": {
      "labelsZh": [
        "病变延伸",
        "未见延伸"
      ],
      "labelsEn": [
        "Extension",
        "No extension"
      ],
      "values": [
        87,
        75
      ],
      "unitZh": "处",
      "unitEn": "junctions"
    },
    "queries": [
      "\"same tubule\" \"myofibroblast\" kidney spatial injured PT human VCAM1 ICAM1 patchy KIM-1 markers cell gradient distance",
      "\"tubule\" \"circumferential\" \"myofibroblasts\" kidney fibrosis spatial collagen angular distribution encirclement proximal tubular injury ICAM1 human",
      "renal tubule fibrosis \"circumference\" percent surrounded peritubular fibroblasts tubular damage human kidney FAP immunostaining tubules scar spatial morphology features",
      "\"ICAM1\" \"FAP\" \"VCAM1\" human kidney tubule spatial arrangement coverage ring periphery arc fibroblast diabetic nephropathy clustering 2026",
      "\"tubular\" \"spatial\" \"circumferential\" \"angular\" myofibroblast kidney FAP distribution nephron diabetic histology spatial renal fibrosis site:biorxiv.org OR site:medrxiv.org",
      "kidney \"angular distribution\" \"peritubular\" human fibrosis \"tubule\" fibroblast \"shape\" spatial peritubular coverage FAP renal morphometrics tubular perimeter",
      "human diabetic nephropathy \"162\" \"87\" \"75\" glomerulotubular junction fibrotic Kriz type I type II diabetes tubulointerstitial damage encroachment"
    ]
  },
  {
    "id": "CLINICAL-001",
    "tier": "candidate",
    "zh": {
      "field": "临床医学",
      "title": "两次相邻的呼吸暂停，会放大第二次的心电反应吗？",
      "short": "把两次孤立事件的 T 波变化按实际间隔相加，能否解释相邻事件后的全部变化？",
      "claim": "在成人阻塞性睡眠呼吸暂停中，比较同一人两次连续、均伴可区分血氧下降的阻塞性呼吸事件。预测间隔 10 至不足 20 秒时，第二次氧降结束后 15 秒内的平均 T 波振幅，在第二次单独发生时的变化方向上超出线性叠加值，且超出量大于间隔 60 至不足 80 秒时。",
      "significance": "血氧回升时，调节心跳及心室复极的过程可能尚未恢复。扣除第一次反应的余波后若仍有放大，才有理由进一步考察短暂的生理状态变化。单靠 T 波不能推断心律失常风险。",
      "delta": "单次氧降后的 T 波变化已有报道 [1]。成串事件的心搏间期反应 [3] 和多种生理信号的时间轨迹 [5] 也已有研究。新增判断是，第二次事件后的 T 波仍有方向明确、随间隔变化的额外偏移。",
      "falsify": "在独立人群中，按人汇总短间隔组的超出量及短减长的差值。若任一项经多重比较校正的 95% 置信区间上限不高于零，联合预测被推翻。两项下限均高于零才支持该预测，其余情况待定。",
      "proofs": [
        [
          "氧降结束后仍见偏移",
          "492 人的 9,137 次氧降中，深度至少 7.5 个百分点时，男性与女性在氧降结束后平均 T 波振幅变化量的中位数分别为 24 和 21 微伏 [1]。",
          "研究排除了伴微觉醒的事件。前一次的恢复窗与下一次基线窗重叠时，后一次也被排除 [1]。"
        ],
        [
          "成串事件已经有人比较",
          "一项预印本在三个队列中均发现，成串事件伴随更大的 RR 间期变化 [3]。另一项预印本比较了反复事件后的多种生理轨迹 [5]。",
          "RR 间期反映心搏间隔，无法直接给出相邻事件的 T 波能否线性相加。两项预印本部分队列重叠。"
        ],
        [
          "微觉醒和呼吸本身也会改变心电图",
          "一项对 129 人、4,310 次事件的研究发现，既无氧降也无微觉醒时，事件前后 RR 和校正 QT 间期差异不显著 [2]。健康人正常呼吸时，T 波振幅也有变化 [4]。",
          "前者测量间期，后者使用多导联。两者都不能直接给出睡眠期间的额外振幅。"
        ]
      ],
      "questions": [
        [
          "如何区分放大与两次反应简单重叠？",
          "从同一人其他孤立事件估计两条带正负号的振幅变化曲线，按真实时差相加。从实测值中减去这个预测，再按独立样本中第二次孤立反应的方向确定正负。不能把图中的中位数相加。"
        ],
        [
          "如何控制两次事件本身的差异？",
          "间隔从第一次呼吸事件结束算到第二次开始。按睡眠分期、体位、微觉醒、事件类型、持续时间、氧降深度及基线心率匹配。检查心搏间期、呼吸运动和 R 波振幅能否解释结果 [2][4]。"
        ],
        [
          "怎样发现分析方法制造的放大？",
          "用留出的孤立反应构造已知能线性相加的对照。若仍测出相同的短间隔放大，应先否定该分析的解释力。现有公开汇总值无法计算预测中的差值。"
        ]
      ],
      "chartTitle": "深度氧降期间及结束后的 T 波平均振幅变化",
      "chartNote": "原文 [1] 表 2 和图 2a。血氧下降至少 7.5 个百分点的事件共 1,012 次，男性 585 次、女性 427 次。各柱为相对基线的变化量中位数，按性别与时窗分组，未比较事件间隔。",
      "refs": [
        [
          "Hypoxaemic load in sleep apnoea is associated with acute changes in T-wave amplitude",
          "https://doi.org/10.1183/23120541.00341-2024",
          "Sillanmäki 等，2024，心电分析方法和图 2a。图中数字取自正文报告的中位数。"
        ],
        [
          "Hypoxemia and arousals modulate cardiac responses to respiratory events in obstructive sleep apnea",
          "https://doi.org/10.1093/sleep/zsaf382",
          "Sleep，2026，图 4 及局限讨论。提示须区分微觉醒、氧降和心率反应。"
        ],
        [
          "Temporal clustering of respiratory events is associated with major adverse cardiovascular events and cardiovascular mortality in patients with obstructive sleep apnea",
          "https://www.medrxiv.org/content/10.64898/2026.11.24.26368729v1",
          "Ebrahimian 等，2026，medRxiv 预印本，未通过同行评议。最近的成串事件与 RR 间期比较。"
        ],
        [
          "Intra- and interpersonal variation in body surface potentials of healthy subjects",
          "https://doi.org/10.1016/j.hroo.2025.01.016",
          "van der Schaaf 等，2025，表 3。仅作正常呼吸时体表信号变化的对照。"
        ],
        [
          "T-MOSS: Temporal responses to recurrent perturbations provide new dimensions of sleep",
          "https://www.medrxiv.org/content/10.64898/2026.12.14.26370163v1",
          "Fan 等，2026，medRxiv 预印本，未通过同行评议。已有对齐反复事件、比较多种生理反应的方法。"
        ]
      ]
    },
    "en": {
      "field": "Clinical medicine",
      "title": "Can closely spaced breathing pauses amplify the second ECG response?",
      "short": "Can two isolated T-wave responses, added at the actual time lag, account for the full response to a pair?",
      "claim": "Compare pairs of consecutive obstructive breathing events with distinct oxygen desaturations in the same adult with obstructive sleep apnea. For gaps of 10 to under 20 seconds, we predict that mean T-wave amplitude in the 15 seconds after the second desaturation ends shifts beyond the additive prediction in the direction of the isolated second response. This excess should exceed that for gaps of 60 to under 80 seconds.",
      "significance": "As oxygen saturation recovers, processes that regulate heart rate and ventricular repolarization may still be changing. Amplification after accounting for the first response could motivate work on transient physiological changes. T-wave amplitude alone cannot establish arrhythmia risk.",
      "delta": "Prior work covers individual T-wave responses [1], beat intervals during clusters [3] and multiple physiological trajectories around repeated events [5]. The added prediction is a gap-dependent excess in a specified direction after adding the two isolated T-wave responses.",
      "falsify": "Estimate the short-gap excess and the short-minus-long difference by participant in an independent cohort. An upper multiplicity-adjusted 95% confidence limit at or below zero for either refutes the joint prediction. Both lower limits must exceed zero for support. Other results are inconclusive.",
      "proofs": [
        [
          "Changes persist after desaturation",
          "A study of 9,137 desaturations in 492 people reported median changes in mean T-wave amplitude of 24 µV in men and 21 µV in women after oxygen drops of at least 7.5 percentage points [1].",
          "Events with arousals were excluded. When the recovery window of one event overlapped the baseline window of the next, the later event was excluded [1]."
        ],
        [
          "Clustering has already been studied",
          "A preprint found larger RR interval changes with clustered events in three cohorts [3]. A second preprint studied multiple physiological responses around recurrent events [5].",
          "RR intervals measure time between heartbeats. They cannot establish T-wave additivity. The preprints share some cohorts."
        ],
        [
          "Arousal and breathing can also change ECG signals",
          "Across 4,310 events in 129 people, RR and corrected QT intervals showed no significant pre-to-post difference without desaturation or arousal [2]. T-wave amplitude also varies with normal breathing in healthy people [4].",
          "One analysis measured intervals and the other used multiple leads. Neither estimates excess T-wave amplitude during sleep."
        ]
      ],
      "questions": [
        [
          "How can amplification be distinguished from overlap?",
          "Estimate signed response curves from other isolated events in the same person. Add the curves at the observed lag and subtract this prediction from the measured change. Orient the residual by the isolated second response estimated in a separate sample. The chart medians cannot be added."
        ],
        [
          "How can event differences be controlled?",
          "Measure gaps from the end of the first breathing event to the start of the second. Match sleep stage, posture, arousals, event type, duration, desaturation depth and baseline heart rate. Check whether beat intervals, respiratory movement and R-wave amplitude explain the result [2][4]."
        ],
        [
          "Could the analysis itself create amplification?",
          "Test held-out isolated responses combined by known linear addition. Finding the same short-gap excess in this control would undermine the interpretation. Published summaries cannot estimate the proposed contrast."
        ]
      ],
      "chartTitle": "Change in mean T-wave amplitude during and after deep desaturation",
      "chartNote": "Table 2 and Fig. 2a in [1]. Oxygen saturation fell at least 7.5 percentage points in 1,012 events, 585 in men and 427 in women. Bars show median changes from baseline by sex and time window. Event spacing was not compared.",
      "refs": [
        [
          "Hypoxaemic load in sleep apnoea is associated with acute changes in T-wave amplitude",
          "https://doi.org/10.1183/23120541.00341-2024",
          "Sillanmäki et al., 2024, ECG analysis and Fig. 2a. Chart medians are reported in the Results."
        ],
        [
          "Hypoxemia and arousals modulate cardiac responses to respiratory events in obstructive sleep apnea",
          "https://doi.org/10.1093/sleep/zsaf382",
          "Sleep, 2026, Fig. 4 and limitations. Separates contributions of arousal and desaturation to cardiac responses."
        ],
        [
          "Temporal clustering of respiratory events is associated with major adverse cardiovascular events and cardiovascular mortality in patients with obstructive sleep apnea",
          "https://www.medrxiv.org/content/10.64898/2026.11.24.26368729v1",
          "Ebrahimian et al., 2026, medRxiv preprint, not peer reviewed. Direct precedent for event spacing and RR responses."
        ],
        [
          "Intra- and interpersonal variation in body surface potentials of healthy subjects",
          "https://doi.org/10.1016/j.hroo.2025.01.016",
          "van der Schaaf et al., 2025, Table 3. Normal breathing observations serve as a measurement control."
        ],
        [
          "T-MOSS: Temporal responses to recurrent perturbations provide new dimensions of sleep",
          "https://www.medrxiv.org/content/10.64898/2026.12.14.26370163v1",
          "Fan et al., 2026, medRxiv preprint, not peer reviewed. Related work on event-aligned responses across physiological signals."
        ]
      ]
    },
    "chart": {
      "labelsZh": [
        "男性·期间",
        "男性·结束后",
        "女性·期间",
        "女性·结束后"
      ],
      "labelsEn": [
        "Men during",
        "Men after",
        "Women during",
        "Women after"
      ],
      "values": [
        21,
        24,
        15,
        21
      ],
      "unitZh": "微伏",
      "unitEn": "µV"
    },
    "queries": [
      "\"T-wave amplitude\" \"desaturations\" consecutive clustering additive carry-over paired sleep apnea temporal clusters repolarisation 2026 Sillanmäki",
      "\"T-wave\" \"clustered\" respiratory events interevent interval apnea hypopnea ventricular repolarization superposition hypoxic load site:medrxiv.org OR site:biorxiv.org OR site:pubmed.ncbi.nlm.nih.gov",
      "\"ventricular repolarization\" \"isolated\" \"repetitive\" obstructive sleep apnea T wave variability consecutive apneas events QT RR adaptation interevent duration",
      "\"respiratory event clusters\" \"heart rate response\" sleep apnea respiratory clustered pulse rate variation inter event interval response desaturation blunting apnea sleep 2026",
      "\"If the post-desaturation and baseline\" \"overlapped\" \"T-wave\" \"arousal\" respiratory events ECG 10 s 15 s 9137",
      "\"T-wave amplitude\" \"respiration\" body position respiratory ECG changes posture ECG human observational T amplitude respiration R-wave modulation ventricular repolarization",
      "\"T-MOSS\" apnea ECG respiration T-wave \"consecutive\" \"overlapping\" hypoxemia temporal stressor multi-organ sleep recurrent 2026 26370163"
    ]
  }
]
