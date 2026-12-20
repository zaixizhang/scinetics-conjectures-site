window.SENS = {
  "attribution": "Human Protein Atlas (proteinatlas.org), CC BY 4.0. Retrieved 2026-12-20. Transcribed counts from the linked tissue tables, reorganized by named tissue. Added Chinese labels. No individual-level data.",
  "licence": "https://creativecommons.org/licenses/by/4.0/",
  "sources": {
    "v22": "https://v22.proteinatlas.org/humanproteome/tissue/tissue%2Bspecific",
    "v24": "https://v24.proteinatlas.org/humanproteome/tissue/tissue%2Bspecific",
    "v25": "https://v25.proteinatlas.org/humanproteome/tissue/tissue%2Bspecific"
  },
  "min_n": 150,
  "shared_tissues": 36,
  "steps": [
    "all",
    "size22",
    "effect22",
    "size_later",
    "effect_later",
    "conditional",
    "non_overlapping"
  ],
  "ratios": [
    1.05,
    1.1,
    1.15,
    1.2,
    1.25,
    1.3,
    1.35
  ],
  "gaps": [
    3,
    4,
    5,
    6,
    7,
    8,
    10
  ],
  "baseline": {
    "max_ratio": 1.25,
    "min_pp": 5,
    "counts": [
      630,
      60,
      19,
      17,
      14,
      11,
      4
    ],
    "eligible": [
      "skin--tongue",
      "placenta--pituitary-gland",
      "pancreas--pituitary-gland",
      "placenta--fallopian-tube",
      "epididymis--pituitary-gland",
      "placenta--salivary-gland",
      "heart-muscle--tongue",
      "kidney--tongue",
      "bone-marrow--skeletal-muscle",
      "liver--skeletal-muscle",
      "liver--intestine"
    ],
    "selected": [
      "skin--tongue",
      "placenta--pituitary-gland",
      "bone-marrow--skeletal-muscle",
      "liver--intestine"
    ]
  },
  "pairs": {
    "skin--tongue": {
      "a": "Skin",
      "b": "Tongue",
      "floor_pp": 20.12770152,
      "floor_release": "v25",
      "floor_metric": "cond",
      "max_ratio": 1.24897959,
      "ratio_release": "v22",
      "a_zh": "皮肤",
      "b_zh": "舌",
      "eligible": 21,
      "selected": 21
    },
    "placenta--pituitary-gland": {
      "a": "Placenta",
      "b": "Pituitary gland",
      "floor_pp": 13.34022997,
      "floor_release": "v25",
      "floor_metric": "e",
      "max_ratio": 1.05017921,
      "ratio_release": "v24",
      "a_zh": "胎盘",
      "b_zh": "垂体",
      "eligible": 42,
      "selected": 42
    },
    "bone-marrow--skeletal-muscle": {
      "a": "Bone marrow",
      "b": "Skeletal muscle",
      "floor_pp": 5.77995643,
      "floor_release": "v22",
      "floor_metric": "e",
      "max_ratio": 1.03232999,
      "ratio_release": "v25",
      "a_zh": "骨髓",
      "b_zh": "骨骼肌",
      "eligible": 21,
      "selected": 21
    },
    "liver--intestine": {
      "a": "Liver",
      "b": "Intestine",
      "floor_pp": 5.34437361,
      "floor_release": "v22",
      "floor_metric": "cond",
      "max_ratio": 1.03484688,
      "ratio_release": "v25",
      "a_zh": "肝",
      "b_zh": "肠",
      "eligible": 21,
      "selected": 18
    }
  },
  "settings": 49,
  "grid": [
    {
      "max_ratio": 1.05,
      "min_pp": 3,
      "counts": [
        630,
        21,
        11,
        6,
        4,
        2,
        2
      ],
      "eligible": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.05,
      "min_pp": 4,
      "counts": [
        630,
        21,
        9,
        5,
        4,
        2,
        2
      ],
      "eligible": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.05,
      "min_pp": 5,
      "counts": [
        630,
        21,
        8,
        5,
        4,
        2,
        2
      ],
      "eligible": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.05,
      "min_pp": 6,
      "counts": [
        630,
        21,
        5,
        3,
        2,
        0,
        0
      ],
      "eligible": [],
      "selected": []
    },
    {
      "max_ratio": 1.05,
      "min_pp": 7,
      "counts": [
        630,
        21,
        4,
        3,
        2,
        0,
        0
      ],
      "eligible": [],
      "selected": []
    },
    {
      "max_ratio": 1.05,
      "min_pp": 8,
      "counts": [
        630,
        21,
        4,
        3,
        2,
        0,
        0
      ],
      "eligible": [],
      "selected": []
    },
    {
      "max_ratio": 1.05,
      "min_pp": 10,
      "counts": [
        630,
        21,
        1,
        0,
        0,
        0,
        0
      ],
      "eligible": [],
      "selected": []
    },
    {
      "max_ratio": 1.1,
      "min_pp": 3,
      "counts": [
        630,
        44,
        23,
        16,
        10,
        6,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 4,
      "counts": [
        630,
        44,
        18,
        12,
        8,
        6,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 5,
      "counts": [
        630,
        44,
        15,
        10,
        8,
        6,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 6,
      "counts": [
        630,
        44,
        11,
        8,
        6,
        2,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 7,
      "counts": [
        630,
        44,
        9,
        7,
        6,
        2,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 8,
      "counts": [
        630,
        44,
        9,
        7,
        6,
        2,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "placenta--fallopian-tube"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.1,
      "min_pp": 10,
      "counts": [
        630,
        44,
        6,
        4,
        3,
        1,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 3,
      "counts": [
        630,
        49,
        25,
        23,
        17,
        13,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland",
        "choroid-plexus--tongue",
        "esophagus--tongue",
        "placenta--stomach"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 4,
      "counts": [
        630,
        49,
        20,
        18,
        13,
        10,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 5,
      "counts": [
        630,
        49,
        16,
        15,
        12,
        9,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 6,
      "counts": [
        630,
        49,
        12,
        12,
        9,
        5,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 7,
      "counts": [
        630,
        49,
        10,
        10,
        9,
        5,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 8,
      "counts": [
        630,
        49,
        10,
        10,
        9,
        5,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.15,
      "min_pp": 10,
      "counts": [
        630,
        49,
        6,
        6,
        5,
        2,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 3,
      "counts": [
        630,
        54,
        27,
        25,
        18,
        14,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland",
        "choroid-plexus--tongue",
        "esophagus--tongue",
        "placenta--stomach"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "heart-muscle--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 4,
      "counts": [
        630,
        54,
        22,
        20,
        14,
        11,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "heart-muscle--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 5,
      "counts": [
        630,
        54,
        17,
        16,
        13,
        10,
        4
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "heart-muscle--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 6,
      "counts": [
        630,
        54,
        13,
        13,
        10,
        6,
        2
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue"
      ],
      "selected": [
        "placenta--pituitary-gland",
        "heart-muscle--tongue"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 7,
      "counts": [
        630,
        54,
        11,
        11,
        9,
        5,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 8,
      "counts": [
        630,
        54,
        10,
        10,
        9,
        5,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.2,
      "min_pp": 10,
      "counts": [
        630,
        54,
        6,
        6,
        5,
        2,
        1
      ],
      "eligible": [
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland"
      ],
      "selected": [
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 3,
      "counts": [
        630,
        60,
        29,
        27,
        20,
        15,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland",
        "choroid-plexus--tongue",
        "esophagus--tongue",
        "placenta--stomach"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 4,
      "counts": [
        630,
        60,
        24,
        22,
        16,
        12,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 5,
      "counts": [
        630,
        60,
        19,
        17,
        14,
        11,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 6,
      "counts": [
        630,
        60,
        15,
        14,
        11,
        7,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 7,
      "counts": [
        630,
        60,
        13,
        12,
        10,
        6,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 8,
      "counts": [
        630,
        60,
        12,
        11,
        10,
        6,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.25,
      "min_pp": 10,
      "counts": [
        630,
        60,
        8,
        7,
        6,
        3,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 3,
      "counts": [
        630,
        64,
        30,
        28,
        21,
        16,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland",
        "choroid-plexus--tongue",
        "esophagus--tongue",
        "placenta--adrenal-gland",
        "placenta--stomach"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 4,
      "counts": [
        630,
        64,
        25,
        23,
        17,
        12,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 5,
      "counts": [
        630,
        64,
        20,
        18,
        15,
        11,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "bone-marrow--skeletal-muscle",
        "liver--intestine"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 6,
      "counts": [
        630,
        64,
        16,
        15,
        11,
        7,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 7,
      "counts": [
        630,
        64,
        14,
        13,
        10,
        6,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 8,
      "counts": [
        630,
        64,
        12,
        11,
        10,
        6,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.3,
      "min_pp": 10,
      "counts": [
        630,
        64,
        8,
        7,
        6,
        3,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "pancreas--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 3,
      "counts": [
        630,
        71,
        33,
        31,
        23,
        18,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland",
        "choroid-plexus--tongue",
        "esophagus--tongue",
        "placenta--adrenal-gland",
        "placenta--stomach"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina",
        "bone-marrow--skeletal-muscle"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 4,
      "counts": [
        630,
        71,
        27,
        25,
        19,
        14,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine",
        "salivary-gland--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina",
        "bone-marrow--skeletal-muscle"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 5,
      "counts": [
        630,
        71,
        22,
        20,
        17,
        13,
        4
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue",
        "kidney--tongue",
        "bone-marrow--skeletal-muscle",
        "liver--skeletal-muscle",
        "liver--intestine"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina",
        "bone-marrow--skeletal-muscle"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 6,
      "counts": [
        630,
        71,
        18,
        17,
        13,
        9,
        3
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland",
        "heart-muscle--tongue"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 7,
      "counts": [
        630,
        71,
        16,
        15,
        12,
        8,
        3
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 8,
      "counts": [
        630,
        71,
        14,
        13,
        12,
        8,
        3
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland",
        "liver--retina",
        "placenta--fallopian-tube",
        "epididymis--pituitary-gland",
        "placenta--salivary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "liver--retina"
      ]
    },
    {
      "max_ratio": 1.35,
      "min_pp": 10,
      "counts": [
        630,
        71,
        10,
        9,
        7,
        4,
        2
      ],
      "eligible": [
        "skin--tongue",
        "placenta--pituitary-gland",
        "skin--retina",
        "pancreas--pituitary-gland"
      ],
      "selected": [
        "skin--tongue",
        "placenta--pituitary-gland"
      ]
    }
  ],
  "stability": {
    "domain": {
      "max_ratio": [
        1.05,
        1.35
      ],
      "min_pp": [
        3,
        10
      ]
    },
    "contenders": 18,
    "cap_bands": 17,
    "gap_bands": 15,
    "regions": 255,
    "bounds": {
      "ratio_min_inclusive": 1.24897959,
      "ratio_max_exclusive": 1.3077957,
      "gap_min_inclusive": 3,
      "gap_max_inclusive": 5.34437361
    },
    "exact": {
      "ratio_min_inclusive": "306/245",
      "ratio_max_exclusive": "973/744",
      "gap_min_inclusive": "3",
      "gap_max_inclusive": "38565/7216"
    }
  }
}
;
