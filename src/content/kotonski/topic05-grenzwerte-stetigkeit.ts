import { ExamTopic } from '../types';

export const topic05GrenzwerteStetigkeit: ExamTopic = {
  id: 'kotonski-05-grenzwerte-stetigkeit',
  number: 5,
  title: 'Grenzwerte & Stetigkeit von Funktionen',
  subtitle: 'Häufungspunkte, Grenzwerte für x gegen x0, einseitige Grenzwerte, Stetigkeit, Zwischenwertsatz und Satz von Weierstraß',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_v_24_11.pdf',
  slideRange: 'Folien 71–83',
  estimatedMinutes: 50,
  summary:
    'Grenzwertdefinition nach Heine (Folgenkriterium) und Cauchy ($\\varepsilon$-$\\delta$-Definition), hebbare Unstetigkeiten, Sprungstellen, Pole, Zwischenwertsatz (Nullstellensatz von Bolzano) und Satz vom Minimum und Maximum.',
  sections: [
    {
      id: 'k5-sec1',
      title: 'Funktionsgrenzwert & einseitige Grenzwerte',
      badge: 'Definition',
      content:
        'Sei $f: D \\to \\mathbb{R}$ und $x_0$ ein Häufungspunkt von $D$.\n\n**Grenzwert $\\lim_{x \\to x_0} f(x) = L$:**\n$$\\forall \\varepsilon > 0 \\; \\exists \\delta > 0 \\; \\forall x \\in D: \\quad 0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon$$\n\n**Einseitige Grenzwerte:**\n- Linksseitiger Grenzwert: $x \\to x_0^-$ (nur $x < x_0$)\n- Rechtsseitiger Grenzwert: $x \\to x_0^+$ (nur $x > x_0$)\n\nDer beidseitige Grenzwert $\\lim_{x \\to x_0} f(x)$ existiert **genau dann**, wenn links- und rechtsseitiger Grenzwert existieren und übereinstimmen:\n$$\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = L$$',
      keyTakeaway: 'Häufiger Test in Klausuren bei abschnittsweise definierten Funktionen!',
    },
    {
      id: 'k5-sec2',
      title: 'Stetigkeit & Arten von Unstetigkeiten',
      badge: 'Kernaussage',
      content:
        'Eine Funktion $f$ heißt **stetig in $x_0 \\in D$**, falls:\n$$\\lim_{x \\to x_0} f(x) = f(x_0)$$\n(Der Grenzwert existiert, und er stimmt exakt mit dem tatsächlichen Funktionswert an der Stelle $x_0$ überein).\n\n**Klassifikation von Unstetigkeitsstellen:**\n1. **Hebbare Lücke:** $\\lim_{x \\to x_0} f(x)$ existiert, aber $f(x_0)$ ist nicht definiert oder weicht ab. (Z. B. $\\frac{x^2-4}{x-2}$ bei $x=2$).\n2. **Sprungstelle:** Links- und rechtsseitiger Grenzwert existieren, sind aber verschieden ($\\lim_{x \\to x_0^-} f(x) \\neq \\lim_{x \\to x_0^+} f(x)$).\n3. **Polstelle (Unendlichkeitsstelle):** Mindestens ein einseitiger Limes divergiert bestimmt gegen $\\pm \\infty$.\n4. **Wesentliche Unstetigkeit:** Oszillation ohne Grenzwert (z. B. $\\sin(1/x)$ bei $x=0$).',
      keyTakeaway: 'Polynome, Exponentialfunktion, Sinus und Kosinus sind auf ganz $\\mathbb{R}$ stetig.',
    },
    {
      id: 'k5-sec3',
      title: 'Kochrezept: Stetigkeit bei abschnittsweise definierten Funktionen',
      badge: 'Kochrezept',
      content:
        '**Aufgabe:** Gegeben ist $f(x) = \\begin{cases} g(x) & x \\le x_0 \\\\ h(x) & x > x_0 \\end{cases}$. Bestimme Parameter $a, b$ so, dass $f$ überall stetig ist.\n\n1. **Funktionswert berechnen:** $f(x_0) = g(x_0)$.\n2. **Linksseitigen Limes bilden:** $\\lim_{x \\to x_0^-} f(x) = g(x_0)$.\n3. **Rechtsseitigen Limes bilden:** $\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^+} h(x)$.\n4. **Gleichsetzen:** Setze $g(x_0) = \\lim_{x \\to x_0^+} h(x)$ und löse die resultierende Gleichung nach den Parametern auf.',
      keyTakeaway: 'Wenn linksseitiger Wert, rechtsseitiger Wert und Funktionswert identisch sind, ist $f$ in $x_0$ stetig.',
    },
    {
      id: 'k5-sec4',
      title: 'Zentrale Sätze: Zwischenwertsatz & Satz von Weierstraß',
      badge: 'Definition',
      content:
        '**1. Zwischenwertsatz (ZWS):**\nIst $f: [a, b] \\to \\mathbb{R}$ stetig und liegt $y$ zwischen $f(a)$ und $f(b)$, so existiert mindestens ein $\\xi \\in [a, b]$ mit $f(\\xi) = y$.\n*Sonderfall (Nullstellensatz von Bolzano):* Haben $f(a)$ und $f(b)$ unterschiedliche Vorzeichen ($f(a) \\cdot f(b) < 0$), so besitzt $f$ mindestens eine Nullstelle in $(a, b)$.\n\n**2. Satz vom Minimum und Maximum (Weierstraß):**\nJede auf einem **abgeschlossenen und beschränkten Intervall $[a, b]$** stetige Funktion nimmt dort ihr absolutes Maximum und ihr absolutes Minimum an!',
      keyTakeaway: 'Für den Satz von Weierstraß ist das Intervall $[a, b]$ zwingend kompakt (abgeschlossen + beschränkt). Auf $(0, 1)$ gilt der Satz nicht zwingend (z. B. $f(x)=1/x$).',
    },
  ],
  flashcards: [
    {
      id: 'k5-fc1',
      question: 'Wann heißt eine Funktion $f$ stetig an der Stelle $x_0$?',
      answer: 'Wenn der Grenzwert $\\lim_{x \\to x_0} f(x)$ existiert und mit dem Funktionswert $f(x_0)$ übereinstimmt.',
      tag: 'Stetigkeit',
    },
    {
      id: 'k5-fc2',
      question: 'Welche Voraussetzung muss erfüllt sein, damit der Zwischenwertsatz eine Nullstelle garantiert?',
      answer: '$f$ muss auf dem abgeschlossenen Intervall $[a, b]$ stetig sein und $f(a)$ sowie $f(b)$ müssen entgegengesetzte Vorzeichen haben ($f(a) \\cdot f(b) < 0$).',
      tag: 'Nullstellensatz',
    },
  ],
  quiz: [
    {
      id: 'k5-q1',
      question: 'Was für eine Unstetigkeit liegt bei $f(x) = \\frac{x^2 - 1}{x - 1}$ an der Stelle $x=1$ vor?',
      options: [
        'Eine hebbare Lücke (da $\\lim_{x \\to 1} \\frac{(x-1)(x+1)}{x-1} = 2$ existiert)',
        'Eine Sprungstelle',
        'Eine Polstelle mit Vorzeichenwechsel',
        'Eine wesentliche Unstetigkeit',
      ],
      correctIndex: 0,
      explanation: 'Der Grenzwert existiert und ist 2. Durch Setzen von $f(1) = 2$ wird die Funktion stetig fortgesetzt.',
    },
  ],
  mathProblems: [
    {
      id: 'k5-p1',
      title: 'Parameter für stetige Fortsetzung bestimmen',
      difficulty: 'Klausurniveau',
      question:
        'Für welchen Wert des Parameters $a \\in \\mathbb{R}$ ist die Funktion $f: \\mathbb{R} \\to \\mathbb{R}$ stetig?\n$$f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & x \\neq 3 \\\\ a & x = 3 \\end{cases}$$',
      shortAnswer: '6',
      hints: {
        approach: 'Damit $f$ bei $x=3$ stetig ist, muss gelten: $\\lim_{x \\to 3} f(x) = f(3) = a$.',
        intermediateStep: 'Faktoriere den Zähler mit der 3. Binomischen Formel: $x^2 - 9 = (x - 3)(x + 3)$. Kürze $(x - 3)$ für $x \\neq 3$.',
        fullSolution: '$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$. Also muss $a = 6$ gewählt werden.',
        finalResult: '$a = 6$.',
      },
    },
    {
      id: 'k5-p2',
      title: 'Nullstellennachweis mit dem Zwischenwertsatz',
      difficulty: 'Klausurniveau',
      question:
        'Beweise, dass die Gleichung $x^3 - 3x + 1 = 0$ mindestens eine reelle Lösung im Intervall $[0, 1]$ besitzt.',
      hints: {
        approach: 'Definiere die Hilfsfunktion $f(x) = x^3 - 3x + 1$ und prüfe die Voraussetzungen des Zwischenwertsatzes (Stetigkeit & Vorzeichenwechsel).',
        intermediateStep: 'Als Polynom ist $f$ auf ganz $\\mathbb{R}$ stetig, insbesondere auf $[0, 1]$. Berechne $f(0)$ und $f(1)$.',
        fullSolution: '$f(0) = 0^3 - 3(0) + 1 = 1 > 0$.\n$f(1) = 1^3 - 3(1) + 1 = -1 < 0$.\nDa $f(0) > 0$ und $f(1) < 0$ und $f$ stetig auf $[0, 1]$ ist, existiert nach dem Zwischenwertsatz ein $\\xi \\in (0, 1)$ mit $f(\\xi) = 0$.',
        finalResult: 'Da $f(0) = 1 > 0$ und $f(1) = -1 < 0$ ist, garantiert der Zwischenwertsatz eine Nullstelle $\\xi \\in (0, 1)$.',
      },
    },
  ],
};
