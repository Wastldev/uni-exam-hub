import { FormulaItem } from '../types';

export const kotonskiFormulas: FormulaItem[] = [
  // Grundlagen
  {
    id: 'f-geo-sum',
    title: 'Endliche Geometrische Summenformel',
    category: 'Grundlagen',
    latex: '\\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q} \\quad (q \\neq 1)',
    description: 'Berechnet die Summe von Potenzen mit gleicher Basis $q$. Für $q=1$ ist die Summe schlicht $n+1$.',
    example: '$\\sum_{k=0}^{4} 2^k = \\frac{1 - 2^5}{1 - 2} = \\frac{-31}{-1} = 31$',
  },
  {
    id: 'f-arith-sum',
    title: 'Arithmetische Summenformel (Gauß)',
    category: 'Grundlagen',
    latex: '\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}',
    description: 'Summe der ersten $n$ natürlichen Zahlen von 1 bis $n$.',
    example: '$\\sum_{k=1}^{100} k = \\frac{100 \\cdot 101}{2} = 5050$',
  },
  {
    id: 'f-index-shift',
    title: 'Indexverschiebung bei Summen',
    category: 'Grundlagen',
    latex: '\\sum_{k=s}^{n} a_k = \\sum_{k=s-c}^{n-c} a_{k+c}',
    description: 'Wird der Zähler um $c$ verringert, muss der Index im Summanden um $c$ erhöht werden (und umgekehrt).',
    example: '$\\sum_{k=3}^{n+1} (2k+1) = \\sum_{k=0}^{n-2} (2(k+3)+1) = \\sum_{k=0}^{n-2} (2k+7)$',
  },
  {
    id: 'f-triangle-ineq',
    title: 'Dreiecksungleichung für reelle Zahlen',
    category: 'Grundlagen',
    latex: '|a + b| \\le |a| + |b| \\quad \\text{und} \\quad ||a| - |b|| \\le |a - b|',
    description: 'Zentrale Ungleichung für Abschätzungen, Grenzwerte und $\\varepsilon$-Umgebungen.',
    example: 'Für $a = 3, b = -5$: $|3 - 5| = 2 \\le |3| + |-5| = 8$',
  },

  // Folgen & Reihen
  {
    id: 'f-inf-geo-series',
    title: 'Geometrische Reihe (Grenzwert)',
    category: 'Folgen & Reihen',
    latex: '\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1-q} \\quad \\Longleftrightarrow \\quad |q| < 1',
    description: 'Konvergiert genau dann, wenn der Betrag von $q$ strikt kleiner als 1 ist. Für $|q| \\ge 1$ ist die Reihe divergent.',
    example: '$\\sum_{k=0}^{\\infty} \\left(\\frac{1}{2}\\right)^k = \\frac{1}{1 - 1/2} = 2$',
  },
  {
    id: 'f-harmonic-series',
    title: 'Harmonische & Allgemeine harmonische Reihe',
    category: 'Folgen & Reihen',
    latex: '\\sum_{k=1}^{\\infty} \\frac{1}{k^\\alpha} \\quad \\text{konvergiert} \\iff \\alpha > 1',
    description: 'Die normale harmonische Reihe $\\sum \\frac{1}{k}$ (mit $\\alpha=1$) divergiert bestimmt gegen $\\infty$. Erst ab $\\alpha > 1$ liegt Konvergenz vor.',
    example: '$\\sum \\frac{1}{k^2}$ konvergiert, $\\sum \\frac{1}{\\sqrt{k}}$ divergiert.',
  },
  {
    id: 'f-quotient-test',
    title: 'Quotientenkriterium (Reihen)',
    category: 'Folgen & Reihen',
    latex: 'L = \\lim_{k \\to \\infty} \\left| \\frac{a_{k+1}}{a_k} \\right|: \\quad L < 1 \\implies \\text{abs. konvergent}, \\quad L > 1 \\implies \\text{divergent}',
    description: 'Für $L = 1$ liefert das Kriterium keine Entscheidung (z. B. bei rationalen Ausdrücken $\\frac{1}{k}$). Ideal bei Fakultäten $k!$ und Potenzen $a^k$.',
  },
  {
    id: 'f-root-test',
    title: 'Wurzelkriterium (Reihen)',
    category: 'Folgen & Reihen',
    latex: 'L = \\lim_{k \\to \\infty} \\sqrt[k]{|a_k|}: \\quad L < 1 \\implies \\text{abs. konvergent}, \\quad L > 1 \\implies \\text{divergent}',
    description: 'Optimal anwendbar, wenn der gesamte Summand $a_k$ eine $k$-te Potenz enthält: $(...)^k$.',
  },
  {
    id: 'f-leibniz-test',
    title: 'Leibniz-Kriterium für alternierende Reihen',
    category: 'Folgen & Reihen',
    latex: '\\sum_{k=1}^{\\infty} (-1)^k b_k \\quad \\text{konvergiert, wenn } b_k \\ge 0, \\; b_{k+1} \\le b_k, \\; \\lim_{k \\to \\infty} b_k = 0',
    description: 'Eine alternierende Reihe konvergiert, wenn die Koeffizienten $b_k$ eine monotone Nullfolge bilden.',
    example: '$\\sum_{k=1}^{\\infty} \\frac{(-1)^{k+1}}{k} = \\ln(2)$ (alternierende harmonische Reihe konvergiert).',
  },

  // Grenzwerte & Stetigkeit
  {
    id: 'f-euler-limit',
    title: 'Eulersche Zahl $e$ als Grenzwert',
    category: 'Grenzwerte',
    latex: '\\lim_{n \\to \\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x',
    description: 'Häufig in Klausuren: Basistransformation bei Grenzwerten des Typs $1^\\infty$.',
    example: '$\\lim_{n \\to \\infty} \\left(1 + \\frac{3}{n}\\right)^n = e^3$',
  },
  {
    id: 'f-lhospital',
    title: 'Regel von de l\'Hospital',
    category: 'Grenzwerte',
    latex: '\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\lim_{x \\to x_0} \\frac{f\'(x)}{g\'(x)} \\quad \\text{bei } \\left[\\frac{0}{0}\\right] \\text{ oder } \\left[\\frac{\\pm\\infty}{\\pm\\infty}\\right]',
    description: 'Zähler und Nenner werden getrennt voneinander abgeleitet (keine Quotientenregel!). Voraussetzungen müssen zwingend vor Anwendung geprüft werden.',
    example: '$\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = \\lim_{x \\to 0} \\frac{\\cos(x)}{1} = 1$',
  },

  // Ableitungsregeln
  {
    id: 'f-product-rule',
    title: 'Produktregel',
    category: 'Ableitungsregeln',
    latex: '(u \\cdot v)\' = u\' \\cdot v + u \\cdot v\'',
    description: 'Für das Produkt zweier differenzierbarer Funktionen.',
    example: '$(x^2 \\cdot e^x)\' = 2x \\cdot e^x + x^2 \\cdot e^x = x(x+2)e^x$',
  },
  {
    id: 'f-quotient-rule',
    title: 'Quotientenregel',
    category: 'Ableitungsregeln',
    latex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\' \\cdot v - u \\cdot v\'}{v^2}',
    description: 'Merksatz: "Unten mal Ableitung oben minus oben mal Ableitung unten, durch unten zum Quadrat".',
    example: '$\\left(\\frac{x}{x+1}\\right)\' = \\frac{1(x+1) - x(1)}{(x+1)^2} = \\frac{1}{(x+1)^2}$',
  },
  {
    id: 'f-chain-rule',
    title: 'Kettenregel',
    category: 'Ableitungsregeln',
    latex: '(g(h(x)))\' = g\'(h(x)) \\cdot h\'(x) \\quad \\text{(äußere mal innere Ableitung)}',
    description: 'Zusammengesetzte Funktionen: Zuerst die äußere Hülle nach dem inneren Argument ableiten, dann mit der Ableitung des inneren Terms multiplizieren.',
    example: '$(\\sin(3x^2))\' = \\cos(3x^2) \\cdot 6x = 6x\\cos(3x^2)$',
  },
  {
    id: 'f-inverse-derivative',
    title: 'Ableitung der Umkehrfunktion',
    category: 'Ableitungsregeln',
    latex: '(f^{-1})\'(y_0) = \\frac{1}{f\'(f^{-1}(y_0))} = \\frac{1}{f\'(x_0)} \\quad \\text{mit } f(x_0) = y_0, \\; f\'(x_0) \\neq 0',
    description: 'Ermöglicht das Berechnen der Steigung der Umkehrfunktion, ohne die Umkehrfunktion explizit auflösen zu müssen.',
  },

  // Spezielle Ableitungen
  {
    id: 'f-derivatives-trig',
    title: 'Trigonometrische Ableitungen',
    category: 'Spezielle Ableitungen',
    latex: '(\\sin x)\' = \\cos x, \\quad (\\cos x)\' = -\\sin x, \\quad (\\tan x)\' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}',
    description: 'Vorzeichenwechsel bei Kosinus beachten!',
  },
  {
    id: 'f-derivatives-arc',
    title: 'Arkusfunktionen Ableitungen',
    category: 'Spezielle Ableitungen',
    latex: '(\\arcsin x)\' = \\frac{1}{\\sqrt{1-x^2}}, \\quad (\\arctan x)\' = \\frac{1}{1 + x^2}',
    description: 'Häufige Klausurfalle bei Integralen und Umkehrableitungen.',
  },
  {
    id: 'f-derivatives-exp-log',
    title: 'Exponential- & Logarithmusableitungen',
    category: 'Spezielle Ableitungen',
    latex: '(e^x)\' = e^x, \\quad (a^x)\' = a^x \\ln(a), \\quad (\\ln |x|)\' = \\frac{1}{x}, \\quad (\\log_a x)\' = \\frac{1}{x \\ln(a)}',
    description: 'Bei allgemeiner Basis $a>0$ tritt immer der Faktor $\\ln(a)$ hinzu.',
  },

  // Extrema & Kurvendiskussion
  {
    id: 'f-extrema-criteria',
    title: 'Lokale Extrema (Notwendige & Hinreichende Bedingung)',
    category: 'Extrema & Kurvendiskussion',
    latex: 'f\'(x_0) = 0 \\quad \\wedge \\quad \\begin{cases} f\'\'(x_0) < 0 \\implies \\text{lokales Maximum} \\\\ f\'\'(x_0) > 0 \\implies \\text{lokales Minimum} \\end{cases}',
    description: 'Ist $f\'(x_0) = 0$ und $f\'\'(x_0) = 0$, Vorzeichenwechselkriterium (VZW) der ersten Ableitung prüfen: $+ \\to -$ ist Maximum, $- \\to +$ ist Minimum, kein VZW ist Sattelpunkt.',
  },
  {
    id: 'f-mean-value-thm',
    title: 'Mittelwertsatz der Differentialrechnung',
    category: 'Extrema & Kurvendiskussion',
    latex: '\\exists \\xi \\in (a, b): \\quad f\'(\\xi) = \\frac{f(b) - f(a)}{b - a}',
    description: 'Voraussetzung: $f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$. Besagt, dass an mindestens einer Zwischenstelle $\\xi$ die Tangente parallel zur Sekante ist.',
  },
];
