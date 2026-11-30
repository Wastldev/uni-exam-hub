import { ExamTopic } from '../types';

export const topic07Differentialrechnung2: ExamTopic = {
  id: 'kotonski-07-differentialrechnung2',
  number: 7,
  title: 'Differentialrechnung II: Monotonie, Extrema & Kurvendiskussion',
  subtitle: 'Mittelwertsatz der Differentialrechnung, Monotoniekriterium, lokale und globale Extrema, Krümmungsverhalten & Wendepunkte',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_Kapitel6_7_v_23_11.pdf',
  slideRange: 'Folien 103–118',
  estimatedMinutes: 60,
  summary:
    'Satz von Rolle, Mittelwertsatz der Differentialrechnung, Kriterien für Monotonie, Bestimmung von lokalen Extrema (Kandidatensuche mit $f\'(x)=0$ und Hinreichende Bedingungen $f\'\'(x)$ oder Vorzeichenwechsel), globale Extrema auf kompakten Intervallen und Wendepunkte.',
  sections: [
    {
      id: 'k7-sec1',
      title: 'Satz von Rolle & Mittelwertsatz',
      badge: 'Definition',
      content:
        '**Satz von Rolle:**\nIst $f: [a, b] \\to \\mathbb{R}$ stetig auf $[a, b]$, differenzierbar auf $(a, b)$ und gilt $f(a) = f(b)$, dann gibt es mindestens ein $\\xi \\in (a, b)$ mit:\n$$f\'(\\xi) = 0$$\n\n**Mittelwertsatz der Differentialrechnung (MWS):**\nIst $f$ stetig auf $[a, b]$ und diffbar auf $(a, b)$, so existiert ein $\\xi \\in (a, b)$ mit:\n$$f\'(\\xi) = \\frac{f(b) - f(a)}{b - a}$$\nGeometrisch: An mindestens einer Stelle $\\xi$ ist die Tangentensteigung exakt gleich der Sekantensteigung zwischen den Intervall-Endpunkten.',
      keyTakeaway: 'Der Satz von Rolle ist der Spezialfall des Mittelwertsatzes für $f(a) = f(b)$.',
    },
    {
      id: 'k7-sec2',
      title: 'Monotoniekriterium über die 1. Ableitung',
      badge: 'Kernaussage',
      content:
        'Sei $f$ differenzierbar auf einem Intervall $I$:\n- $f\'(x) \\ge 0$ für alle $x \\in I \\iff f$ ist **monoton wachsend** auf $I$.\n- $f\'(x) > 0$ für alle $x \\in I \\implies f$ ist **streng monoton wachsend** auf $I$.\n- $f\'(x) \\le 0$ für alle $x \\in I \\iff f$ ist **monoton fallend** auf $I$.\n- $f\'(x) < 0$ für alle $x \\in I \\implies f$ ist **streng monoton fallend** auf $I$.',
      keyTakeaway: 'Gilt $f\'(x) = 0$ auf einem ganzen Intervall, so ist $f$ dort konstant.',
    },
    {
      id: 'k7-sec3',
      title: 'Kochrezept: Lokale & Globale Extrema bestimmen',
      badge: 'Kochrezept',
      content:
        '**1. Notwendige Bedingung für lokales Extremum im Inneren:**\n$$f\'(x_0) = 0$$\n(Punkte mit $f\'(x_0) = 0$ heißen **stationäre / kritische Punkte**).\n\n**2. Hinreichende Bedingung über die 2. Ableitung:**\n- $f\'\'(x_0) < 0 \\implies$ **strenges lokales Maximum** (Rechtskrümmung, Graph macht eine Kuppe).\n- $f\'\'(x_0) > 0 \\implies$ **strenges lokales Minimum** (Linkskrümmung, Graph macht eine Wanne).\n- $f\'\'(x_0) = 0 \\implies$ Keine Entscheidung möglich! $\\implies$ Vorzeichenwechselkriterium (VZW) von $f\'$ anwenden:\n  - VZW von $+$ nach $- \\implies$ lokales Maximum.\n  - VZW von $-$ nach $+ \\implies$ lokales Minimum.\n  - Kein VZW $\\implies$ Sattelpunkt (Terrassenpunkt).\n\n**3. Globale Extrema auf abgeschlossenem Intervall $[a, b]$:**\n1. Berechne $f(x)$ für alle kritischen Punkte $x_k \\in (a, b)$.\n2. Berechne die **Randwerte** $f(a)$ und $f(b)$!\n3. Der größte dieser Werte ist das globale Maximum, der kleinste das globale Minimum.',
      formula: 'f\'(x_0) = 0 \\quad \\wedge \\quad f\'\'(x_0) \\neq 0',
      keyTakeaway: 'Häufigster Fehler in Klausuren: Die Ränder $f(a)$ und $f(b)$ werden bei globalen Extrema vergessen!',
    },
    {
      id: 'k7-sec4',
      title: 'Krümmungsverhalten & Wendepunkte',
      badge: 'Definition',
      content:
        '- **Konvex (Linkskrümmung):** $f\'\'(x) \\ge 0$ auf $I$.\n- **Konkav (Rechtskrümmung):** $f\'\'(x) \\le 0$ auf $I$.\n- **Wendepunkt:** Ein Punkt, an dem der Graph sein Krümmungsverhalten ändert (von links nach rechts oder umgekehrt).\n  - Notwendige Bedingung: $f\'\'(x_W) = 0$.\n  - Hinreichende Bedingung: $f\'\'\'(x_W) \\neq 0$ (oder Vorzeichenwechsel von $f\'\'$).',
      keyTakeaway: 'Ein Wendepunkt mit horizontaler Tangente ($f\'(x_W) = 0$) ist ein Sattelpunkt.',
    },
  ],
  flashcards: [
    {
      id: 'k7-fc1',
      question: 'Welche Bedingungen müssen für die Existenz eines globalen Maximums einer Funktion auf $[a, b]$ geprüft werden?',
      answer: 'Die Funktionswerte an allen inneren kritischen Punkten mit $f\'(x) = 0$, an Stellen, wo $f$ nicht differenzierbar ist, UND zwingend die beiden Randwerte $f(a)$ und $f(b)$!',
      tag: 'GlobaleExtrema',
    },
    {
      id: 'k7-fc2',
      question: 'Was bedeutet $f\'(x_0) = 0$ und $f\'\'(x_0) < 0$ für das Kurvenverhalten?',
      answer: 'Die Steigung ist 0 und die Funktion ist rechtsgekrümmt (konkav). An der Stelle $x_0$ liegt ein strenges lokales Maximum vor.',
      tag: 'Kriterien',
    },
  ],
  quiz: [
    {
      id: 'k7-q1',
      question: 'Wo liegt das globale Maximum der Funktion $f(x) = x^2$ auf dem Intervall $[-1, 3]$?',
      options: ['Bei x = 0 (Wert 0)', 'Bei x = -1 (Wert 1)', 'Bei x = 3 (Wert 9)', 'Es existiert kein globales Maximum'],
      correctIndex: 2,
      explanation: 'Kritischer Punkt $f\'(x) = 2x = 0 \\implies x=0$ mit $f(0)=0$ (Minimum). Ränder: $f(-1) = 1$, $f(3) = 9$. Das globale Maximum liegt am Rand bei $x=3$ mit Wert 9.',
    },
  ],
  mathProblems: [
    {
      id: 'k7-p1',
      title: 'Kurvendiskussion: Lokale Extrema bestimmen',
      difficulty: 'Klausurniveau',
      question:
        'Gegeben sei die Funktion $f(x) = 2x^3 - 9x^2 + 12x + 1$.\nBestimme alle lokalen Extremstellen (Minima und Maxima).',
      hints: {
        approach: '1. Bilde die 1. Ableitung $f\'(x)$ und setze sie gleich 0, um die kritischen Punkte zu finden.\n2. Bilde die 2. Ableitung $f\'\'(x)$, um die Art der Extrema zu bestimmen.',
        intermediateStep: '$f\'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2) = 0$.\nKritische Stellen: $x_1 = 1$ und $x_2 = 2$.\n$f\'\'(x) = 12x - 18$.',
        fullSolution:
          'Prüfung der 2. Ableitung:\n- Bei $x_1 = 1$: $f\'\'(1) = 12(1) - 18 = -6 < 0 \\implies$ **lokales Maximum** bei $x = 1$ mit $f(1) = 2 - 9 + 12 + 1 = 6$.\n- Bei $x_2 = 2$: $f\'\'(2) = 12(2) - 18 = 6 > 0 \\implies$ **lokales Minimum** bei $x = 2$ mit $f(2) = 16 - 36 + 24 + 1 = 5$.',
        finalResult: 'Lokales Maximum bei $x = 1$ ($y = 6$), lokales Minimum bei $x = 2$ ($y = 5$).',
      },
    },
    {
      id: 'k7-p2',
      title: 'Mittelwertsatz der Differentialrechnung anwenden',
      difficulty: 'Knifflig',
      question:
        'Bestimme die Zwischenstelle $\\xi \\in (0, 2)$, die der Mittelwertsatz der Differentialrechnung für die Funktion $f(x) = x^2$ auf $[0, 2]$ garantiert.',
      shortAnswer: '1',
      hints: {
        approach: 'Der Mittelwertsatz besagt: $f\'(\\xi) = \\frac{f(b) - f(a)}{b - a}$. Setze $a = 0$ und $b = 2$ ein.',
        intermediateStep: 'Sekantensteigung: $\\frac{f(2) - f(0)}{2 - 0} = \\frac{2^2 - 0^2}{2} = \\frac{4}{2} = 2$.\nAbleitung: $f\'(x) = 2x$.',
        fullSolution: 'Gleichsetzen: $f\'(\\xi) = 2\\xi = 2 \\iff \\xi = 1$.\nDa $\\xi = 1 \\in (0, 2)$, ist dies die gesuchte Zwischenstelle.',
        finalResult: '$\\xi = 1$.',
      },
    },
  ],
};
