/* Scinetics Conjectures · standalone charts. Load figures.css alongside this file.
   Human Protein Atlas, CC BY 4.0, https://www.proteinatlas.org/
   Transcribed HPA v22/v24/v25 tissue summaries and v25 SCG2 antigen coordinates.
   Percentages, intersections and comparisons are computed here from counts and bounds. */
(() => {
  'use strict';

  // A pair of [tissue enriched, group enriched, tissue enhanced] counts per release.
  const releases = ['v22', 'v24', 'v25'];
  const pairs = {
    'skin--tongue': {
      zh: ['皮肤', '舌'], en: ['Skin', 'Tongue'],
      rows: [
        [[188, 97, 327], [3, 232, 255]],
        [[184, 99, 319], [3, 226, 256]],
        [[187, 96, 321], [3, 211, 278]]
      ]
    },
    'placenta--pituitary-gland': {
      zh: ['胎盘', '垂体'], en: ['Placenta', 'Pituitary gland'],
      rows: [
        [[65, 52, 169], [21, 123, 150]],
        [[67, 47, 179], [25, 115, 139]],
        [[65, 50, 176], [26, 107, 156]]
      ]
    },
    'bone-marrow--skeletal-muscle': {
      zh: ['骨髓', '骨骼肌'], en: ['Bone marrow', 'Skeletal muscle'],
      rows: [
        [[103, 165, 632], [52, 274, 592]],
        [[115, 172, 655], [59, 269, 593]],
        [[109, 158, 659], [53, 255, 589]]
      ]
    },
    'liver--intestine': {
      zh: ['肝', '肠'], en: ['Liver', 'Intestine'],
      rows: [
        [[269, 171, 533], [121, 243, 577]],
        [[263, 178, 537], [128, 250, 571]],
        [[267, 176, 537], [123, 250, 574]]
      ]
    }
  };

  // Coordinates on the precursor include both boundaries. Each residue spans one unit.
  const full = [1, 100, 200, 300, 400, 500, 617];
  const regions = [
    {
      id: 'HPA075062', antigen: [251, 335], segment: [285, 336],
      zh: '中段候选区 M', en: 'Mid-region M',
      reported: [[285, 312], [285, 314], [285, 336]],
      ticks: [230, 250, 270, 290, 310, 330, 350]
    },
    {
      id: 'HPA011893', antigen: [438, 580], segment: [527, 566],
      zh: 'manserin C', en: 'Manserin C',
      reported: [[527, 566]],
      ticks: [420, 450, 480, 510, 540, 570, 600]
    }
  ];

  const tone = i => i ? 'sf-warm' : 'sf-cool';
  const length = ([a, b]) => b - a + 1;
  const spanStyle = ([a, b], start, n) =>
    `left:${100 * (a - start) / n}%;width:${100 * length([a, b]) / n}%`;

  function axis(ticks, display = n => n) {
    return `<div class="sf-axis" aria-hidden="true">${ticks.map(([x, label]) =>
      `<span style="left:${x}%"><span>${display(label)}</span></span>`
    ).join('')}</div>`;
  }

  const guides = ticks => ticks.map(([x]) => `<i class="sf-guide" style="left:${x}%"></i>`).join('');

  function proteinView(lang, focus) {
    const zh = lang === 'zh';
    const marks = focus ? regions[focus - 1].ticks : full;
    const start = marks[0], end = marks[marks.length - 1], n = end - start + 1;
    const ticks = marks.map(pos => [100 * (pos - start + 0.5) / n, pos]);
    const bounds = range => spanStyle(range, start, n);
    const label = (name, range, cls) =>
      `<div class="sf-site-label ${cls}"><span>${name}</span><span class="sf-range">${range.join('–')}</span></div>`;

    function trackPair(region, i) {
      if (focus && i !== focus - 1) return '';
      const { antigen, segment, id } = region;
      const common = [Math.max(antigen[0], segment[0]), Math.min(antigen[1], segment[1])];
      const count = length(common), total = length(segment);
      const overlap = zh
        ? `抗原与候选区重叠 ${count} 个残基，候选区共 ${total} 个残基。`
        : `The antigen overlaps ${count} of ${total} residues in the region.`;
      return `<div class="sf-map sf-pair ${tone(i)}">
        ${label(zh ? id + ' 抗原' : id + ' antigen', antigen, 'sf-site-a')}
        ${label(region[lang], segment, 'sf-site-b')}
        <span class="sf-sr">${overlap}</span>
        <div class="sf-map-field" aria-hidden="true">
          ${guides(ticks)}
          <div class="sf-bands">
            <i class="sf-common" style="${bounds(common)}"></i>
            <i class="sf-antigen" style="${bounds(antigen)}"></i>
            <i class="sf-segment" style="${bounds(segment)}"></i>
            <div class="sf-overlap" style="width:${100 * (common[0] - start) / n}%">
              <span>${zh ? '重叠' : 'Shared'}</span><b>${count}/${total}</b>
            </div>
          </div>
        </div>
      </div>`;
    }

    // The overview keeps the magnified window in context without implying a new sequence.
    const overview = !focus ? '' : `<div class="sf-map sf-context ${tone(focus - 1)}" aria-hidden="true">
      <span class="sf-axis-label">${zh ? '全长' : 'Full length'}</span>
      <div class="sf-mini">1<span>${regions.map(({segment}, i) =>
        `<i class="${tone(i)}" style="${spanStyle(segment, 1, 617)}"></i>`).join('')}
        <span style="${spanStyle([start, end], 1, 617)}"></span></span>617</div>
    </div>`;
    // Ives et al., Proteomics (2025), Fig. S10B, doi:10.1002/pmic.70044.
    // These are locations on the precursor in bulk islets, not cell-localization evidence.
    const reported = !focus ? '' : `<div class="sf-reported ${tone(focus - 1)}">
      <div class="sf-source">
        <span>${zh ? '整体人胰岛中报告的片段' : 'Fragments reported in bulk human islets'}</span>
        <span>${zh ? 'Ives 等 · 图 S10B' : 'Ives et al. · Fig. S10B'}</span>
      </div>
      ${regions[focus - 1].reported.map(range => `<div class="sf-map sf-observed">
        <span class="sf-range">${range.join('–')}</span>
        <div class="sf-observed-line" aria-hidden="true">
          ${guides(ticks)}<span style="${bounds(range)}"></span>
        </div>
      </div>`).join('')}
    </div>`;
    const detail = (zh ? [
      '按人 SCG2 前体编号，包含两个端点。重叠比例的分母为候选区的残基数。',
      'M 指两端都在 285–336 区间内的天然片段集合。第 336 位在抗原之外。整体胰岛数据无法判定片段在 PP 细胞中的位置。',
      'manserin 的 40 个残基都在该抗原区内。图 S10B 分列未标修饰与磷酸化两种形式，未区分细胞类型或核质分区。'
    ] : [
      'Human SCG2 precursor coordinates include both endpoints. Each fraction counts shared residues out of all residues in the candidate region.',
      'M includes natural fragments with both ends within 285–336. Residue 336 lies outside the antigen. Bulk islet data cannot locate these fragments in PP cells.',
      'All 40 manserin residues lie within this antigen. Figure S10B shows forms with and without annotated phosphorylation, with no cell type or compartment information.'
    ])[focus];
    return {
      html: `${overview}
        <div class="sf-map sf-map-axis">
          <span class="sf-axis-label">${zh ? '残基位置' : 'Residue position'}</span>${axis(ticks)}
        </div>
        ${regions.map(trackPair).join('')}${reported}
        <div class="sf-note">${detail}</div>`,
      summary: detail
    };
  }

  function tissueView(lang, pair, release) {
    const zh = lang === 'zh';
    const names = pair[lang];
    const measures = zh ? ['单组织富集', '成组富集', '条件占比'] :
      ['Tissue enriched', 'Group enriched', 'Conditional share'];
    const units = ['E/N', 'G/N', 'G/(G+H)'];
    const ratios = pair.rows[release].map(([e, g, h]) => {
      const n = e + g + h;
      return [[e, n], [g, n], [g, g + h]].map(([num, den]) =>
        ({ num, den, pct: 100 * num / den }));
    });

    // All shares in these four pairs fall below 50%. Keep one fixed, zero-based scale.
    const ticks = [0, 10, 20, 30, 40, 50].map(v => [2 * v, v]);
    const grid = guides(ticks);
    const summary = [`HPA ${releases[release]}`];
    const blocks = measures.map((measure, m) => {
      const delta = ratios[0][m].pct - ratios[1][m].pct;
      const higher = delta > 0 ? 0 : 1;
      const gap = Math.abs(delta).toFixed(2);
      const winner = names[higher];
      const comparison = zh ? `${winner}高出 ${gap} 个百分点` :
        `${winner} higher by ${gap} percentage points`;
      summary.push(measure + ' ' + comparison);
      const bars = ratios.map((data, i) => {
        const {num, den, pct} = data[m];
        return `<div class="sf-rna-grid sf-row ${tone(i)}">
          <span class="sf-name">${names[i]}</span>
          <div class="sf-track" aria-hidden="true">${grid}<i class="sf-bar" style="width:${2 * pct}%"></i></div>
          <span class="sf-count">${num} / ${den}</span>
          <span class="sf-percent">${pct.toFixed(2)}%</span>
        </div>`;
      }).join('');
      return `<div class="sf-measure">
        <div class="sf-measure-head">
          <div class="sf-measure-name"><span>${measure}</span><span class="sf-formula">${units[m]}</span></div>
          <div class="sf-delta ${tone(higher)}" aria-hidden="true">
            <span>${zh ? winner + '高出' : winner + ' higher by'}</span>
            <span><b>${gap}</b> ${zh ? '个百分点' : 'pp'}</span>
          </div>
          <span class="sf-sr">${comparison}</span>
        </div>${bars}
      </div>`;
    }).join('');
    const note = zh
      ? 'N 为该组织升高表达的基因总数，等于 E、G 和组织增强基因数 H 之和。差值按未舍入的占比计算。'
      : 'N counts all elevated genes in each tissue (E + G + H). H counts tissue-enhanced genes. Differences in percentage points (pp) use unrounded shares.';
    return {
      html: `<div class="sf-rna-grid sf-rna-head" aria-hidden="true">
          <span class="sf-axis-label">${zh ? '组织' : 'Tissue'}</span>
          ${axis(ticks, n => n + '%')}
          <span class="sf-axis-label">${zh ? '基因数' : 'Genes'}</span>
          <span class="sf-axis-label">${zh ? '占比' : 'Share'}</span>
        </div>${blocks}<div class="sf-note">${note}</div>`,
      summary: summary.join(zh ? '。' : '. ')
    };
  }

  function mount(el, entryId, lang = 'zh') {
    lang = lang === 'en' ? 'en' : 'zh';
    const zh = lang === 'zh', isMap = entryId === 'SCG2-001';
    if (!isMap && !Object.prototype.hasOwnProperty.call(pairs, entryId)) {
      el.replaceChildren();
      return false;
    }
    const title = isMap ? 'SCG2' : 'HPA';
    const subtitle = isMap ? 'P13521' : (zh ? '组织 RNA' : 'Tissue RNA');
    const action = isMap ? (zh ? '查看区间' : 'Region to display') : (zh ? '图谱版本' : 'Atlas release');
    const options = isMap ? (zh ? ['全长', 'M 区', 'C 区'] : ['Full', 'M', 'C']) : releases;
    const root = el.ownerDocument.createElement('div');
    root.className = 'sci-fig';
    root.lang = zh ? 'zh-Hans' : 'en';
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', isMap ? (zh ? 'SCG2 抗原与候选区的重叠' : 'SCG2 antigen and candidate regions') :
      (zh ? '组织 RNA 富集占比' : 'Tissue RNA enrichment shares'));
    root.innerHTML = `<div class="sf-tools">
        <div class="sf-title">${title}<span>${subtitle}</span></div>
        <div class="sf-options" role="radiogroup" aria-label="${action}">
          ${options.map(s => `<button type="button" role="radio">${s}</button>`).join('')}
        </div>
      </div>
      <div class="sf-body"></div>
      <span class="sf-sr" role="status" aria-atomic="true"></span>`;
    const buttons = Array.from(root.querySelectorAll('button'));
    const body = root.querySelector('.sf-body');
    const live = root.querySelector('[role="status"]');
    let selected = -1;
    function show(i, focus = false) {
      if (selected === i) return;
      const view = isMap ? proteinView(lang, i) : tissueView(lang, pairs[entryId], i);
      buttons.forEach((b, j) => {
        b.setAttribute('aria-checked', String(j === i));
        b.tabIndex = j === i ? 0 : -1;
      });
      body.innerHTML = view.html;
      if (selected >= 0) live.textContent = view.summary;
      selected = i;
      if (focus) buttons[i].focus({ preventScroll: true });
    }
    buttons.forEach((button, i) => {
      button.addEventListener('click', () => show(i));
      button.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const last = buttons.length - 1;
        const next = i === last ? 0 : i + 1, previous = i ? i - 1 : last;
        const keys = { ArrowRight: next, ArrowDown: next, ArrowLeft: previous, ArrowUp: previous, Home: 0, End: last };
        if (!Number.isInteger(keys[event.key])) return;
        event.preventDefault();
        event.stopPropagation();
        show(keys[event.key], true);
      });
    });
    show(isMap ? 0 : releases.length - 1);
    el.replaceChildren(root);
    return true;
  }

  window.ScienceFigures = Object.freeze({ mount });
})();
