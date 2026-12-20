window.MECHANISMS = [
  {
    "zh": {
      "id": "CELL-001",
      "key": "CELL-001",
      "chapter": 1,
      "related": [
        "SCG2-001"
      ],
      "keywords": "UCP5 SLC25A14 UCP2 多纤毛细胞 线粒体 分化 呼吸道 输卵管 子宫内膜 附睾 氧化应激 airway mitochondria multiciliated differentiation oviduct",
      "status": "探索性猜想",
      "title": "多纤毛细胞成熟时，线粒体会优先增加 UCP5 吗？",
      "short": "多纤毛细胞的线粒体重塑",
      "topics": [
        "细胞分化",
        "线粒体",
        "运动纤毛"
      ],
      "significance": "气道纤毛下方聚集着为摆动供能的线粒体。它们靠近空气，也面临氧化压力。如果不直接接触空气的多纤毛上皮也会选择性增加线粒体载体 UCP5，就提示细胞在形成运动纤毛时，可能已同步调整线粒体组成。[2]",
      "summary": [
        "我们猜想，多纤毛分化后期会提高单位线粒体的 UCP5 蛋白丰度。这可能帮助细胞应对持续摆动带来的氧化负担。气道的氧暴露还可能进一步放大这一变化。[2][4]",
        "人类蛋白质图谱中，呼吸道、输卵管、子宫内膜和附睾输出小管的纤毛细胞，编码 UCP5 的 SLC25A14 转录本分别是同部位参照细胞的 6.64、4.06、6.21 和 3.02 倍。呼吸道成熟纤毛细胞也达到分化中间态的 3.07 倍。[1][3]",
        "这是 RNA 层面的线索。关键问题是，排除线粒体总量和组织环境的影响后，蛋白比例是否仍随纤毛成熟而上升。"
      ],
      "caption": "SLC25A14 转录本丰度，单位为 nCPM。前三组与分泌细胞比较，附睾输出小管与吸收细胞比较。数值为细胞类型汇总值。",
      "proofs": [
        [
          "气道已有明确先例",
          "Jain 等在人气道中观察到纤毛下方的线粒体聚集，报告了 UCP2、UCP5 和氧化保护之间的联系。[2]",
          "既有研究已比较过气道和输卵管的纤毛细胞，不能将这一差异视为新的发现。",
          "Jain 等论文关于亚细胞定位、UCP 表达与补图 S4 的说明。",
          "区分气道中已经观察到的定位和跨组织的推测。",
          "这里新增的预测是多个部位内部的蛋白比例随成熟升高。"
        ],
        [
          "三个非气道部位也有差异",
          "输卵管、子宫内膜、附睾输出小管的纤毛细胞分别为 27.6、24.2、24.8 nCPM，参照为 6.8、3.9、8.2。[1]",
          "没有匹配供体或氧浓度记录，局部环境仍可能影响结果。",
          "HPA v25 的细胞类型表。",
          "在每个部位内部比较两类上皮细胞。",
          "三组均超过三倍。子宫内膜改用腔面细胞作参照仍为 4.65 倍。"
        ],
        [
          "分化中间态已有部分信号",
          "气道分泌细胞、正在扩增中心粒的中间态和成熟纤毛细胞分别为 6.7、14.5 和 44.5 nCPM。[1][3]",
          "三类细胞是横截面汇总，不能还原同一细胞的变化过程。",
          "图谱的呼吸道细胞注释。",
          "将成熟与中间态的差异同另一种载体 UCP2 对照。",
          "成熟相对中间态，UCP5 的 RNA 为 3.07 倍，UCP2 为 1.35 倍。"
        ],
        [
          "线粒体总量能解释这些倍数吗？",
          "分别以 CS、TOMM20、VDAC1 的 RNA 作分母，四个部位中纤毛细胞的比值仍较高。[1]",
          "三个分母也会受分化影响，不能代替实际线粒体质量。UCP5 还可转运阴离子，不能由表达量推定解偶联功能。[4]",
          "三种线粒体相关参照转录本。",
          "先在每类细胞内计算目标与参照之比，再比较两类细胞。",
          "12 个比值之比为 3.18 至 12.95，均来自同一图谱。"
        ]
      ],
      "questions": [
        [
          "同样多的线粒体，成熟细胞会有更多 UCP5 吗？",
          "在独立正常组织资料中，预测在三个非气道部位中，至少两个部位的纤毛细胞每单位线粒体质量所含 UCP5 蛋白，达到参照细胞的 1.5 倍。先在供体内算倍数，再取供体中位数。若至少两处上限低于该值，幅度预测失败。"
        ],
        [
          "这种差异是否必须等到持续摆动才出现？",
          "若分化程序提前调整线粒体，尚未持续摆动的晚期细胞应已高于早期中间态。若可比资料显示此前没有升高，差异只随摆动负荷出现，更支持按需适应。"
        ]
      ],
      "note": "来自 HPA v25 的探索性重分析。现有汇总数据无法估计个体差异、蛋白比例或氧化保护强度。1.5 倍为待检验的幅度预测。",
      "refs": [
        [
          "HPA v25 · Single Cell Type",
          "https://v25.proteinatlas.org/humanproteome/single%2Bcell/single%2Bcell%2Btype/data",
          "154 类细胞的 RNA 汇总值，按 CC BY 4.0 摘录、重排。"
        ],
        [
          "Jain et al. · PNAS 2024",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC10927548/",
          "已报道气道纤毛细胞富含 UCP5，并比较过气道与输卵管。"
        ],
        [
          "Ruiz García et al. · 2019",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC6826037/",
          "区分多纤毛分化中间态和成熟状态。"
        ],
        [
          "Gorgoglione et al. · 2019",
          "https://pubmed.ncbi.nlm.nih.gov/31356773/",
          "UCP5 具有阴离子转运能力，表达量不等同于质子泄漏。"
        ]
      ],
      "files": [
        [
          "证据核查材料",
          "cell.zip",
          "ZIP"
        ]
      ]
    },
    "en": {
      "id": "CELL-001",
      "key": "CELL-001",
      "chapter": 1,
      "related": [
        "SCG2-001"
      ],
      "keywords": "UCP5 SLC25A14 UCP2 多纤毛细胞 线粒体 分化 呼吸道 输卵管 子宫内膜 附睾 氧化应激 airway mitochondria multiciliated differentiation oviduct",
      "status": "Exploratory conjecture",
      "title": "Do maturing multiciliated cells preferentially enrich their mitochondria in UCP5?",
      "short": "Mitochondrial remodeling in multiciliated cells",
      "topics": [
        "Differentiation",
        "Mitochondria",
        "Motile cilia"
      ],
      "significance": "Mitochondria beneath airway cilia fuel their motion close to atmospheric oxygen. Selective enrichment of the mitochondrial carrier UCP5 in other epithelia could indicate that building motile cilia also changes mitochondrial composition. [2]",
      "summary": [
        "We propose that UCP5 protein per unit mitochondrial mass increases late in multiciliated differentiation. This could buffer the oxidative cost of sustained beating, with additional amplification in airways. [2][4]",
        "In the Human Protein Atlas, SLC25A14 RNA encoding UCP5 was 6.64, 4.06, 6.21 and 3.02 times as abundant in ciliated cells as in local epithelial comparators in airways, fallopian tubes, endometrium and efferent ducts, respectively. In airways the mature-to-intermediate ratio was 3.07. [1][3]",
        "The missing link is whether the protein fraction rises with maturation after accounting for mitochondrial mass and local environment."
      ],
      "caption": "SLC25A14 RNA in nCPM. The first three comparisons use secretory cells and the last uses absorptive cells. Each value represents a cell-type summary.",
      "proofs": [
        [
          "An airway precedent",
          "Jain and colleagues documented subapical mitochondrial clusters and linked UCP2 and UCP5 to oxidative protection in human airway ciliated cells. [2]",
          "Their work already compared airway and fallopian ciliated cells.",
          "The published account of localization, UCP expression and Fig. S4.",
          "Separate airway observations from cross-tissue inference.",
          "The additional prediction concerns protein enrichment with maturation within multiple tissues."
        ],
        [
          "Three sites beyond the airways",
          "Ciliated cells in the fallopian tube, endometrium and efferent duct had 27.6, 24.2 and 24.8 nCPM versus 6.8, 3.9 and 8.2 in local controls. [1]",
          "No matched donors or oxygen measurements are available.",
          "HPA v25 cell-type summaries.",
          "Compare two epithelial types at each site.",
          "All three ratios exceed three. Using endometrial luminal cells instead gives 4.65."
        ],
        [
          "An intermediate state",
          "Airway secretory, deuterosomal and mature ciliated cells had 6.7, 14.5 and 44.5 nCPM. [1][3]",
          "These snapshots do not trace the same cell through time.",
          "Respiratory cell annotations in HPA.",
          "Compare mature-to-intermediate ratios for two carriers.",
          "The ratio was 3.07 for UCP5 RNA and 1.35 for UCP2."
        ],
        [
          "Could more mitochondria explain the difference?",
          "Across all four sites the enrichment persisted after normalization to CS, TOMM20 or VDAC1 transcripts. [1]",
          "These proxies can vary during differentiation. UCP5 also transports anions, so abundance cannot specify uncoupling activity. [4]",
          "Three mitochondrial reference transcripts.",
          "Divide by each reference within cell type before comparing cell types.",
          "The twelve ratios ranged from 3.18 to 12.95 in one atlas."
        ]
      ],
      "questions": [
        [
          "Will protein enrichment persist at comparable mitochondrial mass?",
          "We predict a median within-donor ciliated-to-comparator ratio of at least 1.5 for UCP5 protein per mitochondrial mass at two or more of the three non-airway sites in independent normal tissue records. Upper bounds below 1.5 at two sites would challenge this magnitude."
        ],
        [
          "Must sustained beating precede enrichment?",
          "If differentiation prepares mitochondria in advance, late precursors should exceed early intermediates before sustained beating. A precise absence of an early rise followed by an increase only with workload would favor demand-driven adaptation."
        ]
      ],
      "note": "An exploratory reanalysis of HPA v25. Summaries cannot quantify donor variability, protein fractions or protection. The 1.5-fold target is a prediction.",
      "refs": [
        [
          "HPA v25 · Single Cell Type",
          "https://v25.proteinatlas.org/humanproteome/single%2Bcell/single%2Bcell%2Btype/data",
          "RNA summaries for 154 cell types, extracted and rearranged under CC BY 4.0."
        ],
        [
          "Jain et al. · PNAS 2024",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC10927548/",
          "Previously reported airway UCP5 enrichment and an airway–oviduct comparison."
        ],
        [
          "Ruiz García et al. · 2019",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC6826037/",
          "Distinguishes intermediate and mature multiciliated states."
        ],
        [
          "Gorgoglione et al. · 2019",
          "https://pubmed.ncbi.nlm.nih.gov/31356773/",
          "UCP5 can transport anions. Expression alone cannot measure proton leak."
        ]
      ],
      "files": [
        [
          "Evidence files",
          "cell.zip",
          "ZIP"
        ]
      ]
    },
    "data": {
      "type": "paired-dot",
      "unit": "nCPM",
      "gene": "SLC25A14 (UCP5)",
      "description": "Paired dots on one 0–50 nCPM axis. Compare ciliated and comparison and label fold. The first three comparators are secretory, the fourth absorptive. These are cell type summaries, not paired donors.",
      "rows": [
        {
          "zh": "呼吸道",
          "en": "Airway",
          "cell": "respiratory ciliated cells",
          "control": "respiratory secretory cells",
          "ciliated": 44.5,
          "comparison": 6.7,
          "fold": 6.641791044776119,
          "adjusted": {
            "CS": 10.66593503072871,
            "TOMM20": 10.316326023791193,
            "VDAC1": 12.94767541602333
          },
          "UCP2_fold": 1.629718875502008,
          "SLC25A30_fold": 1.0212765957446808
        },
        {
          "zh": "输卵管",
          "en": "Fallopian tube",
          "cell": "fallopian tube ciliated cells",
          "control": "fallopian secretory cells",
          "ciliated": 27.6,
          "comparison": 6.8,
          "fold": 4.058823529411765,
          "adjusted": {
            "CS": 10.175245098039218,
            "TOMM20": 7.978307602110612,
            "VDAC1": 4.950762527233115
          },
          "UCP2_fold": 2.4233193277310923,
          "SLC25A30_fold": 1.4193548387096775
        },
        {
          "zh": "子宫内膜",
          "en": "Endometrium",
          "cell": "endometrial ciliated cells",
          "control": "endometrial secretory cells",
          "ciliated": 24.2,
          "comparison": 3.9,
          "fold": 6.205128205128205,
          "adjusted": {
            "CS": 7.616402851059891,
            "TOMM20": 11.824974171128016,
            "VDAC1": 7.24238504653935
          },
          "UCP2_fold": 8.700854700854702,
          "SLC25A30_fold": 3.1923076923076925
        },
        {
          "zh": "附睾输出小管",
          "en": "Efferent duct",
          "cell": "epididymal efferent duct ciliated cells",
          "control": "epididymal efferent duct absorptive cells",
          "ciliated": 24.8,
          "comparison": 8.2,
          "fold": 3.0243902439024395,
          "adjusted": {
            "CS": 4.032520325203253,
            "TOMM20": 6.286780017020662,
            "VDAC1": 3.18288967167551
          },
          "UCP2_fold": 60.272727272727266,
          "SLC25A30_fold": 0.4375
        }
      ],
      "secondary": [
        {
          "zh": "呼吸道分化中间态",
          "en": "Airway intermediate",
          "cell": "respiratory ciliated cells",
          "control": "respiratory deuterosomal cells",
          "ciliated": 44.5,
          "comparison": 14.5,
          "fold": 3.0689655172413794,
          "adjusted": {
            "CS": 4.495131845841785,
            "TOMM20": 3.334499971312181,
            "VDAC1": 4.532897344431232
          },
          "UCP2_fold": 1.349966733200266,
          "SLC25A30_fold": 1.1707317073170733
        },
        {
          "zh": "内膜腔面参照",
          "en": "Luminal comparator",
          "cell": "endometrial ciliated cells",
          "control": "endometrial luminal cells",
          "ciliated": 24.2,
          "comparison": 5.2,
          "fold": 4.653846153846153,
          "adjusted": {
            "CS": 7.274784782004998,
            "TOMM20": 7.628557340095801,
            "VDAC1": 8.046412538994142
          },
          "UCP2_fold": 0.5925494761350407,
          "SLC25A30_fold": 1.2388059701492538
        }
      ]
    }
  },
  {
    "zh": {
      "id": "PHYS-001",
      "key": "PHYS-001",
      "chapter": 1,
      "related": [
        "SCG2-001",
        "CELL-001"
      ],
      "title": "先前看到的颜色，会改变熄灯后瞳孔收缩的保留比例吗？",
      "short": "视网膜的光照记忆与瞳孔恢复",
      "topics": [
        "视觉生理",
        "视网膜",
        "黑视素"
      ],
      "keywords": "视觉 生理 瞳孔 光反射 光照记忆 光适应 黑视素 视黑素 视网膜 神经节细胞 蓝光 红光 瞳孔恢复 human pupil post-illumination response PIPR retina melanopsin ipRGC OPN4 light history red blue adaptation",
      "status": "探索性猜想",
      "significance": "灯灭后，瞳孔还会收缩一段时间。若先前看到的颜色能改变收缩保留的比例，视网膜就可能通过调节不同感光细胞对持续信号的贡献，保留过去的光照信息。[1][2]",
      "summary": [
        "人眼面对同一种蓝光，反应会随此前的光照而变。一项研究发现，先前为红光时，后续蓝光引起的稳态收缩比各自的参考反应强 28.20%。先前为蓝光时，平均值低了 21.44%。另一项短时研究没有检出相同的颜色差异。[1][3]",
        "人视网膜中，有些含黑视素的神经节细胞在光灭后仍持续放电。研究者区分出的两类细胞，光灭后的反应时长分别为 47.0 秒和 23.9 秒。[2] 我们猜想，在持续光照的后段，此前的红光经历会让反应更持久的那一类信号占更大比重。",
        "具体预测是，同一个人经历红光后，相比经历蓝光后，后续蓝光引起的稳态收缩更强，光灭后第 30 至 60 秒仍保留的收缩比例也更高。若所有信号只按同一倍数增强，两者的保留比例应当相同。"
      ],
      "caption": "两种光照经历下，后续蓝光引起的瞳孔收缩相对各自参考反应的变化。正值表示收缩增强。早期和稳态的红蓝差分别为 7.48 和 49.64 个百分点。图中未测量光灭后的保留比例。[1]",
      "proofs": [
        [
          "红蓝差在持续光照后段更大",
          "Mure 等报告，收缩开始时两种光照经历的差异不显著。到了稳态，红光经历相对黑暗对照的差异显著，蓝光经历与黑暗对照的差异未达显著。[1]",
          "不同条件的人数不等，公开均值无法还原逐人的配对差，也无法据此检验早晚差异是否显著。",
          "文献 [1] 图 3 的组别数据。红光经历 10 人，蓝光和黑暗对照各 5 人。",
          "分别在最初 10 秒和第 3 至 5 分钟，用红光经历下的相对变化减去蓝光经历下的相对变化。",
          "早期为 1.01 − (−6.47) = 7.48，稳态为 28.20 − (−21.44) = 49.64。两者相差 42.16 个百分点。"
        ],
        [
          "人视网膜存在持续时间不同的信号",
          "离体人视网膜记录中，第 1 类内在光敏视网膜神经节细胞（ipRGC）更敏感，光灭后反应更长。在长时间光照中，这类细胞也能维持更久的响应。[2]",
          "这些时长来自细胞放电记录。尚不清楚各类细胞对在体瞳孔反射的实际权重，也未证实红光经历会改变权重。",
          "文献 [2] 图 2B、2C 和补图 S2，取两类细胞在同一条件下的反应时长。",
          "比较光灭后两类细胞的平均反应时长，另核对持续光照期间的反应方向。",
          "第 1 类为 47.0 秒，第 2 类为 23.9 秒，前者约为后者的 1.97 倍。"
        ],
        [
          "较短的瞳孔记录未检出红蓝差",
          "Hansen 等在 9 人中比较了两种光照经历。后续蓝光的总反应均增强，但红蓝两种经历的差异在明适应和暗适应状态下均未达显著。[3]",
          "研究间还存在背景、光照强度和间隔差异，无法把结论分歧单独归因于记录时长。",
          "文献 [3] 的 30 秒光照期曲线面积与文献 [1] 的第 3 至 5 分钟均值。",
          "核对两个指标是否覆盖同一反应阶段。",
          "短时研究报告明适应 P = 0.39、暗适应 P = 0.58。它没有覆盖数分钟后的稳态，也没有给出光灭后保留比例。"
        ],
        [
          "更强的收缩未必保留得更久",
          "已有研究把持续反应占总反应的比例与绝对反应量分开比较。[4] 黑视素的适应还可能影响视锥通路。[5] 因此，我们把光灭后的相对保留量作为区分两种解释的指标。",
          "视杆、视锥、脑内反射通路和虹膜动力学均可能改变比值。仅凭瞳孔记录无法确定黑视素的分子状态。[6]",
          "记 S 为稳态收缩量，P 为光灭后第 30 至 60 秒平均收缩量。两者均相对于同一基线的瞳孔面积计算。",
          "定义保留比例 Q = P/S。若两段信号都乘以同一个增益，Q 不变。若更持久的信号占比升高，且其他条件相当，Q 会增大。",
          "现有论文没有给出同一批参与者的两种光照经历下的 Q。此项判别仍待验证。"
        ]
      ],
      "questions": [
        [
          "强度差异能否延续到光灭之后？",
          "我们预测，分别计算每个人红光经历减蓝光经历的稳态收缩差与保留比例差，两项中位数均大于零。若稳态增强而保留比例稳定地更低，将直接挑战这一猜想。"
        ],
        [
          "哪些结果更符合整体增益变化？",
          "若稳态和光灭后收缩按相同倍数变化，且保留比例差能精确限定在接近零的范围，整体增益就足以解释结果。稳态信号接近零或估计误差大时，暂不判断。"
        ]
      ],
      "refs": [
        [
          "Mure et al. · PLOS ONE, 2009",
          "https://doi.org/10.1371/journal.pone.0005991",
          "图 3 提供早期和稳态的组别数据，另描述光灭后收缩的趋势。"
        ],
        [
          "Mure et al. · Science, 2019",
          "https://doi.org/10.1126/science.aaz0898",
          "人视网膜细胞在光敏感性和放电时长上存在功能差异。"
        ],
        [
          "Hansen et al. · J Clin Exp Ophthalmol, 2011",
          "https://doi.org/10.4172/2155-9570.1000152",
          "短时记录未发现红蓝经历之间的显著差异。"
        ],
        [
          "McAdams et al. · IOVS, 2018",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC6262648/",
          "图 4 分析持续成分的面积占比，分母和本文不同。"
        ],
        [
          "Pant et al. · Vision Research, 2021",
          "https://doi.org/10.1016/j.visres.2021.07.005",
          "说明黑视素适应和视锥信号之间的联系。"
        ],
        [
          "Emanuel & Do · Frontiers in Ophthalmology, 2023",
          "https://doi.org/10.3389/fopht.2023.1174255",
          "讨论黑视素多稳态证据及物种差异。"
        ]
      ],
      "note": "复核依据为公开论文中的组别汇总。7.48、49.64 和 42.16 均为相对变化之间的百分点差。细胞时长与瞳孔收缩来自不同研究，不作逐人配对。",
      "files": [
        [
          "证据核查材料",
          "physiology.zip",
          "ZIP"
        ]
      ]
    },
    "en": {
      "id": "PHYS-001",
      "key": "PHYS-001",
      "chapter": 1,
      "related": [
        "SCG2-001",
        "CELL-001"
      ],
      "title": "Does the color of earlier light change how long the pupil stays constricted?",
      "short": "Light history and pupil recovery",
      "topics": [
        "Visual physiology",
        "Retina",
        "Melanopsin"
      ],
      "keywords": "视觉 生理 瞳孔 光反射 光照记忆 光适应 黑视素 视黑素 视网膜 神经节细胞 蓝光 红光 瞳孔恢复 human pupil post-illumination response PIPR retina melanopsin ipRGC OPN4 light history red blue adaptation",
      "status": "Exploratory conjecture",
      "significance": "The pupil can stay constricted after light disappears. If earlier color changes the fraction of constriction that persists, the retina may retain information about past light by shifting the balance between cells with different response durations. [1][2]",
      "summary": [
        "The same blue light can elicit different pupil responses depending on earlier light. One study reported that steady constriction increased by 28.20% after a red history and decreased by 21.44% after a blue history, each relative to its own reference. A shorter study detected no differential effect of color. [1][3]",
        "Some human retinal ganglion cells containing melanopsin continue to fire after light offset. Two functional types showed responses lasting 47.0 and 23.9 seconds after offset. [2] We propose that after a red light history, the longer-lasting signal contributes a greater share of the response late in prolonged illumination.",
        "We predict two effects within the same person. Following red rather than blue light, steady constriction to a subsequent blue light should be stronger, and a larger fraction of it should remain 30 to 60 seconds after offset. A uniform gain across signals would leave the fraction unchanged."
      ],
      "caption": "Change in constriction to blue light relative to each history’s reference. Positive values mean stronger constriction. The red–blue contrast is 7.48 percentage points early and 49.64 at steady state. The proposed retention fraction is absent from these data. [1]",
      "proofs": [
        [
          "The color contrast grows late in the response",
          "Mure and colleagues reported no significant initial effect. At steady state, the red history differed significantly from the dark control. The blue history did not. [1]",
          "Condition sizes differ. The published means cannot reconstruct participant-level differences or establish a significant change between phases.",
          "Group results in Figure 3 of [1]. The history conditions include 10 participants for red, 5 for blue and 5 for darkness.",
          "Subtract the change after blue from the change after red for the first ten seconds and for minutes three to five.",
          "Early, 1.01 − (−6.47) = 7.48. At steady state, 28.20 − (−21.44) = 49.64. The contrast grows by 42.16 percentage points."
        ],
        [
          "Human retinal signals persist for different durations",
          "In donor retinas, type 1 intrinsically photosensitive retinal ganglion cells (ipRGCs) were more sensitive, responded longer after offset and maintained responses longer during extended illumination. [2]",
          "These durations describe cellular firing. The contribution of each type to the intact pupil reflex and its dependence on prior color remain unknown.",
          "Figures 2B, 2C and S2 in [2], comparing response duration under a common condition.",
          "Compare mean response durations after offset and check the ordering during sustained light.",
          "Type 1 lasted 47.0 seconds and type 2 lasted 23.9 seconds, a ratio of about 1.97."
        ],
        [
          "Shorter records show no detectable color difference",
          "Hansen and colleagues compared the two histories in nine people. The total response to subsequent blue light rose in both cases, with no significant difference between histories under either light or dark adaptation. [3]",
          "Background, intensity and timing also differed between studies. Duration alone cannot explain their disagreement.",
          "Area over 30 seconds of light in [3] and the late mean from minutes three to five in [1].",
          "Check whether the two summaries capture the same response phase.",
          "The short study reported P = 0.39 in light adaptation and P = 0.58 in dark adaptation. It did not capture the later plateau or report the retention fraction."
        ],
        [
          "A larger response need not retain a larger fraction",
          "Prior work separated the persistent share of a pupil response from its absolute magnitude. [4] Melanopsin adaptation can also affect cone signaling. [5] The relative amount left after offset could help distinguish competing explanations.",
          "Rod and cone input, central reflex pathways and iris dynamics can all affect the ratio. Pupil data alone cannot identify a molecular state of melanopsin. [6]",
          "Let S be steady constriction and P the average constriction 30 to 60 seconds after offset, both expressed relative to the same baseline pupil area.",
          "Define retention as Q = P/S. A common multiplier cancels in Q. Greater weight on a more persistent component would raise Q, all else equal.",
          "The cited studies do not report paired values of Q for the two histories. This prediction remains open."
        ]
      ],
      "questions": [
        [
          "Does the difference survive normalization after offset?",
          "We predict positive medians for both within-person red-minus-blue differences, in steady constriction and in retention. Stronger steady constriction with reliably lower retention would directly challenge the conjecture."
        ],
        [
          "What would favor a uniform change in gain?",
          "If steady and post-offset constriction scale together and the retention difference is tightly bounded near zero, common gain would suffice. Near-zero steady signals or wide uncertainty would leave the comparison unresolved."
        ]
      ],
      "refs": [
        [
          "Mure et al. · PLOS ONE, 2009",
          "https://doi.org/10.1371/journal.pone.0005991",
          "Figure 3 reports early and steady responses and describes a trend after offset."
        ],
        [
          "Mure et al. · Science, 2019",
          "https://doi.org/10.1126/science.aaz0898",
          "Human retinal cell types differ in sensitivity and firing duration."
        ],
        [
          "Hansen et al. · J Clin Exp Ophthalmol, 2011",
          "https://doi.org/10.4172/2155-9570.1000152",
          "Shorter records show no significant difference between red and blue histories."
        ],
        [
          "McAdams et al. · IOVS, 2018",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC6262648/",
          "Figure 4 examines the persistent fraction of total response area using a different denominator."
        ],
        [
          "Pant et al. · Vision Research, 2021",
          "https://doi.org/10.1016/j.visres.2021.07.005",
          "Connects melanopsin adaptation to cone signaling."
        ],
        [
          "Emanuel & Do · Frontiers in Ophthalmology, 2023",
          "https://doi.org/10.3389/fopht.2023.1174255",
          "Reviews melanopsin multistability and differences between species."
        ]
      ],
      "note": "Calculations use published summaries. The contrasts of 7.48, 49.64 and 42.16 are percentage-point differences between relative changes. Cell durations and pupil data come from separate studies with no individual matching.",
      "files": [
        [
          "Evidence review",
          "physiology.zip",
          "ZIP"
        ]
      ]
    },
    "data": {
      "id": "PHYS-001",
      "source": "Mure et al. 2009, Fig. 3A–B, https://doi.org/10.1371/journal.pone.0005991.g003",
      "unit": "% change from own reference",
      "plot": {
        "zh": "按早期和稳态分成两组，每组从零线画两条有正负方向的柱，红光经历与蓝光经历。差值单位为百分点。",
        "en": "Group by phase. Use two signed bars per group, one for each prior color. Differences are in percentage points."
      },
      "phases": [
        {
          "zh": "最初 10 秒",
          "en": "First 10 s",
          "red": 1.01,
          "blue": -6.47,
          "diff_pp": 7.48
        },
        {
          "zh": "第 3 至 5 分钟",
          "en": "Minutes 3–5",
          "red": 28.2,
          "blue": -21.44,
          "diff_pp": 49.64
        }
      ],
      "difference_of_differences_pp": 42.16,
      "retention_observed": false,
      "cell_source": "Mure et al. 2019, Fig. 2B, https://doi.org/10.1126/science.aaz0898",
      "cells": [
        {
          "zh": "第 1 类",
          "en": "Type 1",
          "seconds": 47
        },
        {
          "zh": "第 2 类",
          "en": "Type 2",
          "seconds": 23.9
        }
      ],
      "cell_note": "Separate study of isolated human retina. These values are cellular response durations, not pupil recovery times."
    }
  },
  {
    "zh": {
      "id": "PLANT-001",
      "key": "PLANT-001",
      "chapter": 1,
      "related": [
        "ECO-001"
      ],
      "title": "枝条供糖若赶不上花芽生长，樱花会提前落芽吗？",
      "short": "樱花芽脱落前的糖供应",
      "topics": [
        "植物生理",
        "花芽休眠",
        "碳代谢"
      ],
      "keywords": "植物 樱花 染井吉野樱 暖冬 落芽 休眠 子房原基 淀粉 可溶性糖 胼胝质 韧皮部 Yoshino cherry Prunus avium starch ovary phloem callose bud abscission dormancy",
      "status": "探索性猜想",
      "significance": "同样是春天少开了花，花芽可能一直没有发育，也可能已开始生长却没能开花。区分两种过程，才能理解暖冬之后，花芽从休眠到开放的哪一步最容易出问题。[1]",
      "summary": [
        "2024 年，日本鹿儿岛一处染井吉野樱观测点有 60 个花芽未能开花。其中 51 个脱落，7 个因断枝受损，只有 2 个仍保持休眠。脱落的花芽此前处于什么代谢状态？原始计数无法回答。[1]",
        "甜樱桃的子房原基细胞在冬季积累淀粉，恢复生长后淀粉逐渐减少。另一项研究发现，枝条与花芽之间的运输能力恢复，与花芽解除内休眠并不同步。[2][3]",
        "我们猜想，在一部分已经膨大的染井吉野樱花芽中，子房原基的淀粉储备已消耗较多，而韧皮部筛孔附近的胼胝质仍限制糖输入。若生长消耗超过补给，局部可溶性糖会先下降，随后花芽更易脱落。这个先后顺序尚无同一批花芽的记录支持。"
      ],
      "caption": "两处染井吉野樱样地在 2024 年曾经开放的花芽占比。鹿儿岛 KGS2 的 60 个未开花芽中，51 个脱落，占 85%。图中是花芽结局，糖含量和韧皮部输入均未知。[1]",
      "proofs": [
        [
          "未开花的芽去了哪里？",
          "熊本 KMT 有 96/98 个花芽开放，鹿儿岛 KGS2 为 69/129。后者的 60 个未开花芽中，脱落占 85%。[1]",
          "论文没有给出全部 51 个脱落芽此前的膨大状态。发育异常、低温损伤或其他因素也可能导致脱落。两个样地共享的环境和枝条背景会影响组内观测。",
          "Katsuki 等的 2024 年田间记录，结果中图 5 前的花芽计数。两地累计低温单位分别为 1,804 和 1,241。[1]",
          "以全部花芽为分母复算曾经开放的比例，再将未开放的 KGS2 花芽按记载结局拆分。",
          "两地开放比例为 97.96% 和 53.49%，相差 44.47 个百分点。排除 7 个断枝受损芽后，KGS2 的开放比例仍只有 56.56%。"
        ],
        [
          "花芽内部有一处随季节变化的淀粉储备",
          "在甜樱桃的 Bing 和 Burlat 两个品种、冷暖不同的两个年份中，子房原基细胞在外观发育停滞时仍积累淀粉。随后，随着组织继续生长，淀粉逐渐减少。[2]",
          "组织内淀粉减少可能来自正常生长中的动员或稀释。单凭淀粉信号无法判断可溶性糖是否短缺，也不清楚这部分储备对整芽生存有多重要。",
          "Fadón 等的甜樱桃花原基发育阶段与子房淀粉记录。[2]",
          "对照论文图 2 至图 4 所示器官位置、发育阶段及两种年份的变化方向。",
          "现有证据把储备定位到子房原基。关于染井吉野樱是否在脱落前耗用这部分储备，仍属跨物种推断。"
        ],
        [
          "枝条与芽之间的运输何时恢复？",
          "甜樱桃的一项多年研究将运输能力恢复的日期归在 2 月 5 至 24 日之间，而解除内休眠的日期跨越更长时段。韧皮部筛板附近的胼胝质也随发育减少。[3]",
          "运输能力指标不能直接量出糖通量。部分年份运输可能早于内休眠解除，恰好与本猜想要求的顺序相反。",
          "Fouché 等关于枝芽运输、内休眠时间与胼胝质分布的图 1、图 4 和讨论。[3]",
          "分开解读生长恢复、组织间连通性和实际碳输入三项指标。",
          "已有资料支持生理过程可以不同步。尚无记录把筛孔状态、子房糖库与同一花芽的脱落结局连在一起。"
        ],
        [
          "什么现象能把供糖不足与发育停滞区分开？",
          "淀粉开始减少时，局部可溶性糖也可能暂时升高。只有供应持续跟不上生长，才预期两者先后降低。单纯发育停滞则可能让花芽保留较多淀粉。[2][3]",
          "胼胝质残留可能只是发育迟缓的伴随现象。若糖下降发生在组织衰败之后，因果方向也可能相反。",
          "前述三项研究各自覆盖部分过程。没有一项提供计算这条联合预测所需的完整记录。[1][2][3]",
          "限定为发育阶段、初始储备及天气相近的已膨大花芽。比较淀粉下降幅度大与小两组的花前脱落率差，再看该差值在筛孔胼胝质残留多与少时如何变化。",
          "预测在残留多时，淀粉下降幅度大的一组脱落率更高，且两组的脱落率差比残留少时至少大 10 个百分点。此门槛是待检验的推断。"
        ]
      ],
      "questions": [
        [
          "淀粉减少在什么情况下才预示落芽？",
          "若记录足以区分先后，胼胝质残留多时，淀粉下降幅度大的一组应更常脱落。若方向相反，或两种残留水平下的脱落率差相差不足 10 个百分点，便不支持完整预测。"
        ],
        [
          "落芽之前真的出现过局部缺糖吗？",
          "在淀粉下降幅度同样大的已膨大芽中，预测组织出现衰败迹象前，胼胝质残留多的一组子房原基可溶性糖中位数至多为残留少组的 85%。若糖始终充足或只在衰败后下降，供糖不足的解释就会受挫。"
        ]
      ],
      "refs": [
        [
          "Katsuki 等 · International Journal of Biometeorology · 2026",
          "https://doi.org/10.1007/s00484-026-03185-6",
          "图 5 和相邻正文提供染井吉野樱花芽的开放及未开放结局。"
        ],
        [
          "Fadón 等 · Frontiers in Plant Science · 2018",
          "https://doi.org/10.3389/fpls.2018.00171",
          "甜樱桃花芽内子房原基淀粉的季节性变化。"
        ],
        [
          "Fouché 等 · Frontiers in Plant Science · 2023",
          "https://doi.org/10.3389/fpls.2023.1240642",
          "甜樱桃的枝芽运输、内休眠解除及筛孔胼胝质变化。"
        ]
      ],
      "note": "Scinetics 根据已发表的花芽计数复算比例。两个甜樱桃研究仅为机制提供间接线索。染井吉野樱的两地样地与 ECO-001 的气象站记录分开解读。没有直接糖通量数据，尚未确认首创性。文中的  10 个百分点和 85% 为探索性判断门槛，尚无实测依据。",
      "files": [
        [
          "证据核查材料",
          "plant.zip",
          "ZIP"
        ]
      ]
    },
    "en": {
      "id": "PLANT-001",
      "key": "PLANT-001",
      "chapter": 1,
      "related": [
        "ECO-001"
      ],
      "title": "Could a lag in sugar supply cause cherry buds to drop before opening?",
      "short": "Sugar supply before cherry bud drop",
      "topics": [
        "Plant physiology",
        "Bud dormancy",
        "Carbon metabolism"
      ],
      "keywords": "植物 樱花 染井吉野樱 暖冬 落芽 休眠 子房原基 淀粉 可溶性糖 胼胝质 韧皮部 Yoshino cherry Prunus avium starch ovary phloem callose bud abscission dormancy",
      "status": "Exploratory conjecture",
      "significance": "A sparse spring display can arise when buds remain dormant or when growth starts and then fails. Distinguishing those paths would help locate the vulnerable stage between winter rest and flower opening.[1]",
      "summary": [
        "At one Yoshino cherry site in Kagoshima in 2024, 60 flower buds failed to open. Of these, 51 dropped, seven suffered branch damage and just two remained dormant. The counts leave the metabolic state of the lost buds unresolved.[1]",
        "In sweet cherry, cells in the developing ovary accumulate starch through winter and draw down this reserve as growth resumes. A separate study found that transport between twig and bud can recover at a different time from the release of internal dormancy.[2][3]",
        "We propose that some swollen Yoshino cherry buds have already drawn heavily on ovary starch while callose around phloem sieve pores still restricts sugar input. If growth outpaces supply, soluble sugars should fall before the buds drop. No available record follows that entire sequence in the same buds."
      ],
      "caption": "Shares of Yoshino cherry buds that opened at any point in 2024. At KGS2 in Kagoshima, 51 of 60 unopened buds dropped (85%). The chart records bud outcomes. Sugar levels and phloem input remain unknown.[1]",
      "proofs": [
        [
          "What happened to the buds that never opened?",
          "In Kumamoto, 96 of 98 buds opened at KMT. In Kagoshima, 69 of 129 opened at KGS2. Dropped buds accounted for 85% of the 60 that never opened at KGS2.[1]",
          "The paper does not establish whether all 51 dropped buds had swollen. Developmental defects or frost injury could also cause loss. Buds on the same branches share conditions.",
          "Katsuki et al. report counts just before Figure 5 for two sites with 1,804 and 1,241 cumulative chill units, respectively.[1]",
          "We divided buds that ever opened by all buds and separated unopened KGS2 buds by their recorded fate.",
          "Opening rates were 97.96% and 53.49%, a gap of 44.47 percentage points. Excluding seven buds on damaged branches raises the KGS2 rate to 56.56%."
        ],
        [
          "The developing ovary holds a seasonal starch reserve",
          "In two sweet cherry cultivars, Bing and Burlat, over a cold and a mild year, cells in the ovary primordium accumulated starch while development appeared to pause. Starch then declined as tissue growth resumed.[2]",
          "Declining starch can reflect normal use or dilution during growth. It cannot by itself establish a shortage of soluble sugar or the importance of the ovary reserve for survival of the whole bud.",
          "Fadón et al. report flower development and starch in the ovary primordium of sweet cherry.[2]",
          "We compared tissue location, developmental stages and the direction of change across seasons in Figures 2–4.",
          "The observations locate the reserve in the developing ovary. Its depletion before bud drop in Yoshino cherry remains a cross-species inference."
        ],
        [
          "When does transport from the twig resume?",
          "A multiyear sweet cherry study placed recovery of transport capacity between February 5 and 24, while the timing of dormancy release varied more widely. Callose around phloem sieve plates also declined with development.[3]",
          "The transport indicator does not measure sugar flux directly. In some years, transport may recover before dormancy release, the opposite of the delay proposed here.",
          "Fouché et al., Figures 1 and 4 and discussion of transport, dormancy and callose distribution.[3]",
          "We distinguish growth resumption, tissue connectivity and actual carbon input.",
          "Timing can diverge. No evidence here connects sieve pore status, local sugar reserves and subsequent loss of the same bud."
        ],
        [
          "What separates a supply deficit from arrested growth?",
          "As starch begins to decline, soluble sugar may rise briefly. A sustained supply deficit predicts that soluble sugar will also fall. Arrested development alone could leave substantial starch unused.[2][3]",
          "Persistent callose may reflect slow development. If sugar falls only after tissue deterioration, the order of cause and effect may be reversed.",
          "The three papers cover separate parts of this process. None has the joint records needed to calculate this contrast.[1][2][3]",
          "Among swollen buds at similar stages, starting reserves and weather conditions, consider the drop rate for greater versus smaller starch declines. Compare that gap across high and low residual callose at sieve pores.",
          "We predict a higher drop rate with greater starch decline when residual callose is high. This gap should exceed the gap under low callose by at least 10 percentage points. This threshold remains untested."
        ]
      ],
      "questions": [
        [
          "When should a fall in starch predict bud loss?",
          "With clear temporal ordering and high residual callose, buds with greater starch loss should drop more often. A reversed association or a difference between the two gaps below 10 percentage points would count against the full prediction."
        ],
        [
          "Does a local sugar deficit precede bud loss?",
          "Among swollen buds with similarly large starch declines, median soluble sugar in the developing ovary before visible deterioration should be at most 85% as high with high residual callose as with low callose. Adequate sugar throughout, or a decline only after deterioration, would weaken the proposed mechanism."
        ]
      ],
      "refs": [
        [
          "Katsuki et al. · International Journal of Biometeorology · 2026",
          "https://doi.org/10.1007/s00484-026-03185-6",
          "Figure 5 and adjacent text report opened and unopened Yoshino cherry buds."
        ],
        [
          "Fadón et al. · Frontiers in Plant Science · 2018",
          "https://doi.org/10.3389/fpls.2018.00171",
          "Seasonal starch changes in the developing ovary of sweet cherry."
        ],
        [
          "Fouché et al. · Frontiers in Plant Science · 2023",
          "https://doi.org/10.3389/fpls.2023.1240642",
          "Twig-to-bud transport, dormancy release and sieve pore callose in sweet cherry."
        ]
      ],
      "note": "Scinetics recalculated proportions from published counts. The two sweet cherry studies supply indirect physiological evidence. The Yoshino cherry study sites are analyzed separately from the weather station records in ECO-001. Direct sugar flux and priority remain unresolved. The 10-point and 85% thresholds are proposed for testing and are not observed effects.",
      "files": [
        [
          "Evidence review",
          "plant.zip",
          "ZIP"
        ]
      ]
    },
    "data": {
      "id": "PLANT-001",
      "year": 2024,
      "source": "Katsuki et al. (2026), Development of dormant buds, Fig. 5, https://doi.org/10.1007/s00484-026-03185-6",
      "plot": {
        "zh": "主图用两条 100% 堆叠条比较两地开过与未开花芽，标明分子和分母。下方将 KGS2 未开花的 60 芽拆成 51、7、2。KMT 未开 2 芽不拆。不绘制推测的糖含量。",
        "en": "Two 100% bars for ever-opened versus unopened buds with counts. Split only KGS2's 60 unopened buds into 51, 7 and 2. Sugar levels were not reported."
      },
      "sites": [
        {
          "code": "KMT",
          "zh": "熊本",
          "en": "Kumamoto",
          "cCU": 1804,
          "buds": 98,
          "opened": 96,
          "unopened": 2,
          "opened_pct": 97.9592,
          "unopened_pct": 2.0408
        },
        {
          "code": "KGS2",
          "zh": "鹿儿岛",
          "en": "Kagoshima",
          "cCU": 1241,
          "buds": 129,
          "opened": 69,
          "unopened": 60,
          "opened_pct": 53.4884,
          "unopened_pct": 46.5116
        }
      ],
      "KGS2_unopened": [
        {
          "zh": "脱落",
          "en": "Dropped",
          "n": 51,
          "pct_of_unopened": 85.0,
          "pct_of_all": 39.5349
        },
        {
          "zh": "断枝受损",
          "en": "Branch damage",
          "n": 7,
          "pct_of_unopened": 11.6667,
          "pct_of_all": 5.4264
        },
        {
          "zh": "保持休眠",
          "en": "Still dormant",
          "n": 2,
          "pct_of_unopened": 3.3333,
          "pct_of_all": 1.5504
        }
      ],
      "KGS2_opened_pct_excluding_broken_branches": 56.5574,
      "KGS2_dropped_pct_of_unopened_excluding_broken_branches": 96.2264,
      "opening_difference_pp": 44.4708
    }
  }
];
