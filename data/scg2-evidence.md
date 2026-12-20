# SCG2-001　人胰岛里有哪些 SCG2 片段？

Scinetics Conjectures · 文献核对 · 2026 年 12 月 20 日

**结论仍为待验证。** 已发表的人胰岛数据可以把中段候选范围细化为三个具体片段。现有资料仍无法判断，正常成人胰岛的胰多肽细胞（PP 细胞）是否把这些片段更多地留在核内、把完整 manserin 更多地留在胞质，也无法对照同供体的 α、β 细胞。

## 从两个区间到三种中段片段

[Ives 等（2025）](https://doi.org/10.1002/pmic.70044)研究了六位无糖尿病供体的整体胰岛。正文第 3.3.3 节概括了两个分布区间。[补充图 S10B，第 13 页](https://pmc-oa-opendata.s3.amazonaws.com/PMC12716117.1/PMIC-25--s002.docx)逐行列出 18 种 SCG2 蛋白形式，共 15 组不同起止坐标。按端点和修饰与[补充表 S1 的 data 工作表](https://pmc-oa-opendata.s3.amazonaws.com/PMC12716117.1/PMIC-25--s001.xlsx)比对，可对应其中 9 种。下面摘出与命题直接相关的 5 种。坐标从人 SCG2 前体 [P13521](https://www.uniprot.org/uniprotkb/P13521/entry) 第一位开始，包含两端。

| 研究对象 | 图 S10B 从上到下的行号 | 端点 | 图示修饰 | S1 行号和记录名 |
|---|---:|---|---|---|
| 中段 M | 1 | 285–312 | 未标修饰 | 400 · SCG2_15 |
| 中段 M | 2 | 285–314 | 未标修饰 | 未列出 |
| 中段 M | 3 | 285–336 | 未标修饰 | 616 · SCG2_3 |
| 完整 manserin | 8 | 527–566 | 磷酸化，图示为 S532/533 | 未列出 |
| 完整 manserin | 9 | 527–566 | 未标修饰 | 97 · SCG2_2 |

285–336 既是中段范围，也是其中一种已报告的端点组合。将中段情况只归给最长的一种，会忽略另外两种短片段。图中另有 529–566 的截短型，不能与完整 manserin 混计。图例保留了可能的磷酸化位置，无法单凭颜色判定是哪一个残基发生了修饰。

### 在未处理的胰岛里也能看到吗？

[论文全文第 2.4 和 3.4 节](https://pmc.ncbi.nlm.nih.gov/articles/PMC12716117/)与[作者公开的分析代码，第 27–36 行](https://github.com/ashleyives/top_down_islets_cytokine/blob/f66043a5a79cb8648ab9bb879b9d0682aa371361/1_DEA.R#L27-L36)均要求，进入差异分析的形式需在至少两位供体的对照和处理组中都有记录。据此，表中 285–312、285–336 和未标修饰的 527–566 有对照组检出的间接依据。作者也使用了跨样本匹配，汇总表无法显示每位供体的原始谱图，或确认三种形式在同一位供体中同时检出。**285–314 和图中磷酸化的 527–566 只见于图 S10，所在组别仍不清楚。** 表中缺项不能解读为零。

配套文件 `scg2-forms.csv` 保留了 18 行图示端点与修饰。空白的 S1 列表示未找到对应行。谱计数列是作者报告的跨数据集中位数，无法据此计算核内或胞质的摩尔浓度。论文、图和表均来自同一项研究。本次未重分析[原始质谱数据](https://doi.org/10.25345/C51N7Z051)。

## 关于 PP 细胞，现有资料能说到哪一步？

- **能看到一种染色差异。** [人类蛋白质图谱 HPA v25 胰腺页](https://v25.proteinatlas.org/ENSG00000171951-SCG2/tissue/pancreas)把 HPA075062 在 PP 细胞中的信号标注为核内，在 α 和 β 细胞中的信号标注为胞质。页面上的 >75% 和 <25% 反映抗体信号与细胞标记的重叠分档。不能从中读出有多少 SCG2 位于核内。[Katona 等（2026），表 1](https://doi.org/10.1002/pro.70764)介绍了该平台如何用 PPY 标记 PP 细胞。
- **还无法确定染到的是哪一种分子。** [HPA 的抗体资料](https://v25.proteinatlas.org/ENSG00000171951-SCG2/summary/antibody)显示两支抗体在 43 个组织中的总体分布相似。常规染色对胰腺内分泌细胞的评分均为中等，但 PP 细胞的多重定位只列出 HPA075062。按已核对的 251–335 抗原坐标，285–312 和 285–314 都完全落在其中，285–336 也有 51 个残基落在其中。完整前体同样含有这一区域，抗原与片段重叠不足以鉴定实际结合对象。
- **已有相关先例。** [Stridsberg 等（2008），表 1 和图 8](https://pmc.ncbi.nlm.nih.gov/articles/PMC2408995/)记录了部分人 PP 细胞对某些 SCG2 区域的免疫反应，未区分本案的天然片段和核质分布。[Yoo 等（2007）](https://pubmed.ncbi.nlm.nih.gov/18020452/)曾报告核内储钙囊泡含 SCG2，不能据此认定人 PP 细胞中的游离核质含有特定片段。
- **动物结果提示要谨慎比较细胞类型。** [Tano 等（2010）](https://pubmed.ncbi.nlm.nih.gov/20495819/)在大鼠胰岛看到 manserin 免疫信号与 β、δ 细胞共定位，未见与 α 细胞共定位。这项研究无法断定人 α 细胞缺乏 manserin。如果某一细胞类型测不到足量片段，比较应保留为不确定。

## 核查范围与判断边界

本次定向检索了 PubMed、PubMed Central、期刊全文和 HPA v25 的公开页面。检索词包括 SCG2、secretogranin II、chromogranin C、manserin、PPY、pancreatic polypeptide、gamma cells、human islets、nuclear localization、proteoforms 和 HPA075062，并回看了相关论文的参考文献与补充资料。

直接检验这条猜想的研究需同时区分正常成人胰岛的细胞类型、天然片段身份、核内与胞质位置，并能在同一供体内比较 PP、α 和 β 细胞。本次查到的研究只满足部分条件。检索范围有限，无法据此确认文献首创。

**资料署名**　表格及 CSV 由 Scinetics 根据 [Ives 等的论文](https://doi.org/10.1002/pmic.70044)和 [PMC 公开存档列出的两份补充文件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12716117.1/PMC12716117.1.json)重排、对应，并加入行号。图谱注释来自 [Human Protein Atlas](https://www.proteinatlas.org/about/licence)，经中文整理。以上资料按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 注明来源。
