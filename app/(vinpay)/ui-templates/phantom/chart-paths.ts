/**
 * Source-measured Phantom chart geometry, selected 19 October 2026 snapshot.
 *
 * Reproducible extraction: read original RGB WebP at native 1180px width;
 * select only the documented chart region, R > 220, G < 45, B < 140,
 * R-G > 170; take median red-core Y for each occupied physical X column;
 * map coordinates by 393/sourceWidth and subtract the chart origin.
 * Ramer–Douglas–Peucker simplification tolerance: 0.35 logical pixels.
 * Coordinates below are editable vector geometry, never raster assets.
 *
 * Error reports compare this polyline against the extracted red centerline,
 * not every source pixel: antialiasing, stroke width, glow and rendering are
 * independent. Prediction terminal glow is excluded after logical X258.4;
 * its dot can be drawn separately at the exported endpoint. No Down-button
 * pixels are included. Clipping/axis/layout are the caller's responsibility.
 */
export const measuredTokenPath = "M0 28.764 L1.332 27.431 L4.33 21.769 L6.661 19.938 L9.992 19.938 L11.657 21.103 L13.988 24.101 L15.32 26.932 L17.985 45.583 L25.645 133.175 L27.976 146.83 L29.308 145.997 L31.973 139.003 L36.969 116.023 L38.967 109.695 L39.966 108.03 L43.297 105.365 L47.293 100.703 L48.625 97.539 L49.958 91.877 L52.289 75.89 L53.621 68.896 L54.287 67.731 L55.286 68.563 L55.953 71.394 L58.95 92.376 L59.949 96.04 L60.615 96.539 L61.281 95.707 L64.612 83.883 L65.611 81.552 L66.61 81.053 L69.275 83.55 L70.607 86.215 L74.936 101.702 L76.935 106.531 L78.267 106.697 L81.931 105.032 L84.595 107.197 L87.925 112.526 L91.589 122.85 L92.588 124.349 L93.92 123.683 L97.251 116.356 L98.25 115.19 L98.916 115.19 L104.245 122.018 L108.242 123.517 L114.569 123.85 L120.564 129.844 L124.561 132.675 L125.56 132.842 L129.557 128.679 L130.556 128.013 L131.222 128.179 L136.218 136.172 L137.55 137.172 L139.215 137.172 L140.881 138.004 L143.212 145.831 L148.208 174.14 L152.204 187.462 L152.537 187.962 L153.536 187.129 L157.533 175.139 L158.199 173.807 L159.198 173.474 L163.195 179.303 L168.524 194.956 L169.523 194.623 L170.522 192.125 L176.184 169.144 L178.848 160.985 L181.18 156.655 L184.51 155.489 L185.176 155.822 L190.838 162.483 L192.503 160.319 L195.501 153.824 L196.833 152.825 L198.165 153.824 L202.162 159.319 L205.492 158.82 L206.492 158.154 L207.824 155.822 L212.153 143 L213.819 139.669 L215.151 138.504 L218.481 137.005 L223.81 140.502 L227.807 140.835 L229.805 140.336 L234.801 137.005 L238.797 139.836 L241.129 140.336 L244.459 138.004 L245.458 136.506 L249.455 127.18 L251.12 124.849 L252.119 125.681 L255.45 132.842 L256.782 134.008 L257.781 132.842 L262.111 123.517 L264.442 120.019 L267.773 116.023 L269.771 115.523 L271.436 115.523 L272.769 116.689 L277.098 128.346 L279.097 138.67 L282.76 166.98 L284.758 174.973 L288.755 174.64 L289.754 176.139 L293.418 187.462 L295.083 190.793 L296.415 189.794 L299.413 185.131 L306.407 167.479 L314.733 152.992 L316.731 150.327 L318.064 149.494 L320.728 149.161 L321.727 147.663 L327.722 127.513 L328.388 127.014 L329.72 128.013 L330.719 130.677 L332.052 132.009 L335.382 132.176";

export const measuredPredictionPath = "M0.316 131.51 L6.977 129.345 L15.969 122.184 L29.292 118.021 L38.95 115.69 L46.277 111.027 L54.603 107.863 L75.253 92.043 L86.576 78.555 L90.573 75.224 L93.237 73.392 L102.896 73.059 L109.557 63.401 L120.214 55.241 L132.204 47.747 L139.198 44.75 L145.859 42.752 L155.185 38.089 L161.513 36.757 L169.173 36.757 L175.168 34.259 L182.162 32.427 L206.142 32.76 L217.798 34.758 L224.792 37.423 L234.784 42.918 L238.114 42.585";

export const chartMeasurementEvidence = {
  "token": {
    "sourceId": "1c0c2ba3-c343-4154-b022-3b611d26f99d",
    "sourceFile": "public/phantom-ref/1c0c2ba3-c343-4154-b022-3b611d26f99d.webp",
    "sourceWidth": 1180,
    "sourceHeight": 2676,
    "logicalScale": 0.33305084745762714,
    "sourceCropLogical": [
      0,
      260,
      337,
      455
    ],
    "chartOriginLogical": [
      0,
      250
    ],
    "viewBox": [
      0,
      0,
      393,
      250
    ],
    "redCoreSamples": 1008,
    "vertices": 131,
    "simplificationToleranceLogicalPx": 0.35,
    "centerlineDeviationLogicalPx": {
      "mean": 0.0842,
      "max": 0.3455
    },
    "endpoint": [
      335.382,
      132.176
    ]
  },
  "prediction": {
    "sourceId": "acd83f54-ce03-46f8-bb79-bc4542ce935e",
    "sourceFile": "public/phantom-ref/acd83f54-ce03-46f8-bb79-bc4542ce935e.webp",
    "sourceWidth": 1180,
    "sourceHeight": 2676,
    "logicalScale": 0.33305084745762714,
    "sourceCropLogical": [
      20,
      270,
      258.4,
      390
    ],
    "chartOriginLogical": [
      20,
      250
    ],
    "viewBox": [
      0,
      0,
      353,
      190
    ],
    "redCoreSamples": 715,
    "vertices": 27,
    "simplificationToleranceLogicalPx": 0.35,
    "centerlineDeviationLogicalPx": {
      "mean": 0.089,
      "max": 0.3179
    },
    "endpoint": [
      238.114,
      42.585
    ]
  }
} as const;
