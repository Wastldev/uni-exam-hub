import { ExamTopic } from '../types';

export const topic06Differentialrechnung1: ExamTopic = {
  id: 'kotonski-06-differentialrechnung1',
  number: 6,
  title: 'Differentialrechnung I: Differenzierbarkeit & Ableitungsregeln',
  subtitle: 'Differenzenquotient, Tangente, Produkt-, Quotienten- & Kettenregel, Ableitung der Umkehrfunktion und l\'Hospital',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_Kapitel6_7_v_23_11.pdf',
  slideRange: 'Folien 84–102',
  estimatedMinutes: 60,
  summary:
    'Definition der Ableitung über den Grenzwert des Differenzenquotienten, geometrische Interpretation als Tangentensteigung, fundamentale Ableitungsregeln und Grenzwertberechnung mit der Regel von de l\'Hospital.',
  sections: [
    {
      id: 'k6-sec1',
      title: 'Differenzierbarkeit & Differenzenquotient',
      badge: 'Definition',
      content:
        'Sei $f: D \\to \\mathbb{R}$ und $x_0 \\in D$ ein Häufungspunkt. $f$ heißt **differenzierbar in $x_0$**, wenn der Grenzwert\n$$f\'(x_0) := \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$$\nexistiert und endlich ist. Der Wert $f\'(x_0)$ heißt **Ableitung (lokale Änderungsrate)** von $f$ in $x_0$.\n\n**Zusammenhang Stetigkeit & Differenzierbarkeit:**\n$$f \\text{ differenzierbar in } x_0 \\implies f \\text{ stetig in } x_0$$\nDie Umkehrung gilt nicht (Gegenbeispiel: $f(x) = |x|$ ist in $x=0$ stetig, aber wegen Knick nicht differenzierbar!).',
      keyTakeaway: 'Differenzierbarkeit ist eine stärkere Eigenschaft als Stetigkeit.',
    },
    {
      id: 'k6-sec2',
      title: 'Kochrezept: Tangentengleichung aufstellen',
      badge: 'Kochrezept',
      content:
        '**Aufgabe:** Bestimme die Gleichung der Tangente an den Graphen von $f$ an der Stelle $x_0$.\n\n1. **Berührpunkt berechnen:** Setze $x_0$ in $f$ ein: $y_0 = f(x_0)$. Der Punkt ist $P(x_0, y_0)$.\n2. **Steigung bestimmen:** Bilde die 1. Ableitung $f\'(x)$ und berechne die Steigung $m = f\'(x_0)$.\n3. **Punkt-Steigungs-Form nutzen:**\n$$t(x) = f\'(x_0) \\cdot (x - x_0) + f(x_0)$$\n4. **In Normalform $t(x) = m x + t_0$ umformen.**',
      formula: 't(x) = f\'(x_0)(x - x_0) + f(x_0)',
      keyTakeaway: 'Für die Normale (Senkrechte zur Tangente) lautet die Steigung $m_{\\text{norm}} = -\\frac{1}{f\'(x_0)}$ (sofern $f\'(x_0) \\neq 0$).',
    },
    {
      id: 'k6-sec3',
      title: 'Fundamentale Ableitungsregeln',
      badge: 'Kernaussage',
      content:
        '- **Produktregel:** $(u \\cdot v)\' = u\' \\cdot v + u \\cdot v\'$\n- **Quotientenregel:** $\\left(\\frac{u}{v}\\right)\' = \\frac{u\' v - u v\'}{v^2}$\n- **Kettenregel:** $(g(h(x)))\' = g\'(h(x)) \\cdot h\'(x)$ (äußere mal innere Ableitung)\n- **Ableitung der Umkehrfunktion:** $(f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)}$ mit $f(x_0) = y_0$',
      keyTakeaway: 'Kettenregel ist die fehleranfälligste Regel: Immer die innere Ableitung als Multiplikator dahinter setzen!',
    },
    {
      id: 'k6-sec4',
      title: 'Kochrezept: Regel von de l\'Hospital',
      badge: 'Kochrezept',
      content:
        '**Ziel:** Berechnung von Grenzwerten des Typs $\\left[\\frac{0}{0}\\right]$ oder $\\left[\\frac{\\pm\\infty}{\\pm\\infty}\\right]$.\n\n1. **Voraussetzung zwingend prüfen:** Setze $x_0$ ein. Nur wenn Zähler und Nenner **beide gegen 0** oder **beide gegen $\\pm\\infty$** streben, darf l\'Hospital angewandt werden!\n2. **Zähler und Nenner separat ableiten:**\n$$\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\lim_{x \\to x_0} \\frac{f\'(x)}{g\'(x)}$$\n*Achtung:* Niemals die Quotientenregel anwenden, sondern $f$ und $g$ getrennt ableiten!\n3. **Erneut Limes bilden.** Entsteht wieder $\\left[\\frac{0}{0}\\right]$, darf die Regel mehrfach hintereinander angewandt werden.\n4. **Produkte $0 \\cdot \\infty$ umformen:** Schreibe $f(x) \\cdot g(x) = \\frac{f(x)}{1/g(x)}$, um wieder $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$ zu erhalten.',
      formula: '\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\lim_{x \\to x_0} \\frac{f\'(x)}{g\'(x)}',
      keyTakeaway: 'Wenn kein unbestimmter Fall $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$ vorliegt, führt l\'Hospital zu falschen Ergebnissen!',
    },
  ],
  flashcards: [
    {
      id: 'k6-fc1',
      question: 'Darf die Regel von de l\'Hospital auf $\\lim_{x \\to 0} \\frac{\\cos(x)}{x}$ angewendet werden?',
      answer: 'Nein! Für $x \\to 0$ geht $\\cos(0) = 1$ und der Nenner gegen 0. Es liegt der Typ $\\frac{1}{0}$ vor, kein $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$. Die Anwendung wäre mathematisch falsch.',
      tag: 'lHospital',
    },
    {
      id: 'k6-fc2',
      question: 'Wie lautet die Ableitung von $f(x) = \\ln(x^2 + 1)$?',
      answer: 'Nach der Kettenregel: Äußere Ableitung $\\frac{1}{x^2+1}$ mal innere Ableitung $2x$, also $f\'(x) = \\frac{2x}{x^2 + 1}$.',
      tag: 'Kettenregel',
    },
  ],
  quiz: [
    {
      id: 'k6-q1',
      question: 'Was ergibt der Grenzwert $\\lim_{x \\to 0} \\frac{\\sin(2x)}{x}$ mit der Regel von de l\'Hospital?',
      options: ['0', '1', '2', 'existiert nicht'],
      correctIndex: 2,
      explanation: 'Es liegt $\\frac{0}{0}$ vor. Ableiten: $\\lim_{x \\to 0} \\frac{2\\cos(2x)}{1} = 2 \\cos(0) = 2$.',
    },
  ],
  mathProblems: [
    {
      id: 'k6-p1',
      title: 'Kettenregel & Produktregel kombiniert',
      difficulty: 'Klausurniveau',
      question:
        'Bestimme die 1. Ableitung der Funktion:\n$$f(x) = x^3 \\cdot e^{-2x}$$\nKlammere das Ergebnis so weit wie möglich aus.',
      shortAnswer: 'x^2*(3-2x)*e^(-2x)',
      hints: {
        approach: 'Wende die Produktregel $(u \\cdot v)\' = u\' v + u v\'$ an mit $u(x) = x^3$ und $v(x) = e^{-2x}$. Beachte bei $v(x)$ die Kettenregel!',
        intermediateStep: '$u\'(x) = 3x^2$.\n$v\'(x) = e^{-2x} \\cdot (-2) = -2e^{-2x}$.',
        fullSolution:
          '$f\'(x) = 3x^2 \\cdot e^{-2x} + x^3 \\cdot (-2e^{-2x}) = 3x^2 e^{-2x} - 2x^3 e^{-2x}$.\nKlammere $x^2 e^{-2x}$ aus: $f\'(x) = x^2 (3 - 2x) e^{-2x}$.',
        finalResult: '$f\'(x) = x^2 (3 - 2x) e^{-2x}$.',
      },
    },
    {
      id: 'k6-p2',
      title: 'Regel von de l\'Hospital bei unbestimmtem Typ',
      difficulty: 'Klausurniveau',
      question:
        'Berechne den Grenzwert:\n$$\\lim_{x \\to 0} \\frac{e^x - x - 1}{x^2}$$',
      shortAnswer: '0.5',
      hints: {
        approach: 'Setze $x=0$ ein: Zähler $e^0 - 0 - 1 = 0$, Nenner $0^2 = 0$. Es liegt $\\frac{0}{0}$ vor $\\implies$ l\'Hospital anwenden.',
        intermediateStep: '1. Ableitung von Zähler und Nenner: $\\lim_{x \\to 0} \\frac{e^x - 1}{2x}$. Dies ist erneut vom Typ $\\frac{0}{0}$!',
        fullSolution: 'Wende l\'Hospital ein zweites Mal an: $\\lim_{x \\to 0} \\frac{e^x}{2} = \\frac{e^0}{2} = \\frac{1}{2} = 0{,}5$.',
        finalResult: 'Der Grenzwert ist $\\frac{1}{2} = 0{,}5$.',
      },
    },
  ],
};
