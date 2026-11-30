import { ExamTopic } from '../types';

export const topic03Folgen: ExamTopic = {
  id: 'kotonski-03-folgen',
  number: 3,
  title: 'Folgen & Konvergenz',
  subtitle: 'Folgenbegriff, Monotonie, Beschränktheit, Grenzwertdefinition (Epsilon-Schlauch), Grenzwertsätze und Sandwich-Theorem',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_v_24_11.pdf',
  slideRange: 'Folien 39–53',
  estimatedMinutes: 55,
  summary:
    'Zahlenfolgen $(a_n)_{n \\in \\mathbb{N}}$, formale $\\varepsilon$-Definition des Grenzwerts, Monotone Konvergenz (jede beschränkte monotone Folge konvergiert), Rechenregeln für Grenzwerte und Sandwich-/Einschnürungssatz.',
  sections: [
    {
      id: 'k3-sec1',
      title: 'Folgenbegriff & Grenzwertdefinition',
      badge: 'Definition',
      content:
        'Eine reelle Folge ist eine Abbildung $a: \\mathbb{N} \\to \\mathbb{R}, n \\mapsto a_n$.\n\n**Grenzwert (Limes):**\nEine Zahl $a \\in \\mathbb{R}$ heißt Grenzwert von $(a_n)$, falls in **jeder** noch so kleinen $\\varepsilon$-Umgebung um $a$ fast alle Folgenglieder liegen:\n$$\\forall \\varepsilon > 0 \\; \\exists N(\\varepsilon) \\in \\mathbb{N} \\; \\forall n \\ge N: \\quad |a_n - a| < \\varepsilon$$\nMan schreibt dann: $\\lim_{n \\to \\infty} a_n = a$ oder $a_n \\to a$.\nEine Folge mit Grenzwert 0 heißt **Nullfolge**.',
      keyTakeaway: 'Konvergiert eine Folge, so ist ihr Grenzwert eindeutig bestimmt und die Folge ist beschränkt.',
    },
    {
      id: 'k3-sec2',
      title: 'Kochrezept: Grenzwert rationaler Folgen berechnen',
      badge: 'Kochrezept',
      content:
        '**Aufgabentyp:** Bestimme $\\lim_{n \\to \\infty} \\frac{P(n)}{Q(n)}$ für zwei Polynome in $n$.\n\n1. **Höchste Potenz im Nenner identifizieren:** Sei $n^k$ die höchste Potenz im Nenner.\n2. **Klammern / Kürzen:** Teile Zähler und Nenner durch $n^k$ (oder klammere $n^k$ in Zähler und Nenner aus).\n3. **Nullfolgen nutzen:** Alle Terme der Form $\\frac{c}{n^p}$ mit $p > 0$ gehen für $n \\to \\infty$ gegen $0$.\n4. **Ergebnis ablesen:**\n   - $\\operatorname{Grad}(P) < \\operatorname{Grad}(Q) \\implies \\text{Grenzwert } 0$.\n   - $\\operatorname{Grad}(P) = \\operatorname{Grad}(Q) \\implies \\text{Quotient der Leitkoeffizienten } \\frac{a_k}{b_k}$.\n   - $\\operatorname{Grad}(P) > \\operatorname{Grad}(Q) \\implies \\text{bestimmte Divergenz } \\pm \\infty$.',
      formula: '\\lim_{n \\to \\infty} \\frac{3n^2 - 5n + 2}{7n^2 + 4} = \\lim_{n \\to \\infty} \\frac{3 - 5/n + 2/n^2}{7 + 4/n^2} = \\frac{3}{7}',
      keyTakeaway: 'Niemals einfach $\\infty$ einsetzen („$\\frac{\\infty}{\\infty}$ ist unbestimmt“), sondern immer höchste Nennerpotenz ausklammern!',
    },
    {
      id: 'k3-sec3',
      title: 'Monotoniekriterium & Sandwich-Theorem',
      badge: 'Kernaussage',
      content:
        '**1. Monotone Konvergenz:**\nJede monoton wachsende und nach oben beschränkte reelle Folge konvergiert gegen ihr Supremum:\n$$a_n \\le a_{n+1} \\quad \\wedge \\quad a_n \\le S \\implies \\lim_{n \\to \\infty} a_n = \\sup\\{a_n \\mid n \\in \\mathbb{N}\\}$$\n\n**2. Sandwich-Theorem (Einschnürungssatz):**\nSeien $(a_n), (b_n), (c_n)$ Folgen mit:\n$$a_n \\le b_n \\le c_n \\quad \\forall n \\ge N$$\nGilt nun $\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} c_n = L$, so konvergiert auch die mittlere Folge und es gilt:\n$$\\lim_{n \\to \\infty} b_n = L$$',
      keyTakeaway: 'Hervorragend geeignet bei Ausdrücken mit Sinus/Kosinus (z. B. $\\frac{\\sin(n)}{n} \\to 0$, da $-\\frac{1}{n} \\le \\frac{\\sin(n)}{n} \\le \\frac{1}{n}$).',
    },
    {
      id: 'k3-sec4',
      title: 'Wichtige Standard-Grenzwerte',
      badge: 'Merksatz',
      content:
        '- $\\lim_{n \\to \\infty} \\frac{1}{n^p} = 0$ für jedes $p > 0$\n- $\\lim_{n \\to \\infty} q^n = 0$ für $|q| < 1$\n- $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$\n- $\\lim_{n \\to \\infty} \\sqrt[n]{c} = 1$ für jedes $c > 0$\n- $\\lim_{n \\to \\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x$',
      keyTakeaway: 'Wachstumsordnung: $(\\ln n)^k \\ll n^p \\ll a^n \\ll n! \\ll n^n$.',
    },
  ],
  flashcards: [
    {
      id: 'k3-fc1',
      question: 'Wann konvergiert eine monotone reelle Folge garantiert?',
      answer: 'Wenn sie beschränkt ist (monoton wachsend + nach oben beschränkt oder monoton fallend + nach unten beschränkt).',
      tag: 'Kriterien',
    },
    {
      id: 'k3-fc2',
      question: 'Was besagt das Sandwich-Theorem für Folgen?',
      answer: 'Gilt $a_n \\le b_n \\le c_n$ und streben $a_n$ und $c_n$ gegen denselben Grenzwert $L$, so strebt auch die eingesperrte Folge $b_n$ gegen $L$.',
      tag: 'Sandwich',
    },
  ],
  quiz: [
    {
      id: 'k3-q1',
      question: 'Was ist der Grenzwert von $a_n = \\frac{4n^3 + 2n}{2n^3 - 5n^2 + 1}$ für $n \\to \\infty$?',
      options: ['0', '2', '4', '$\\infty$'],
      correctIndex: 1,
      explanation: 'Zähler und Nenner haben denselben Grad 3. Der Grenzwert ist der Quotient der Leitkoeffizienten: $\\frac{4}{2} = 2$.',
    },
  ],
  mathProblems: [
    {
      id: 'k3-p1',
      title: 'Grenzwert mit Wurzel-Differenz berechnen (3. Binomische Formel)',
      difficulty: 'Klausurniveau',
      question:
        'Berechne den Grenzwert der Folge:\n$$a_n = \\sqrt{n^2 + 4n} - n$$\nfür $n \\to \\infty$.',
      shortAnswer: '2',
      hints: {
        approach: 'Es liegt die unbestimmte Form $\\infty - \\infty$ vor. Erweitere mit dem konjugierten Ausdruck $\\sqrt{n^2 + 4n} + n$ (3. Binomische Formel).',
        intermediateStep: 'Multipliziere mit $\\frac{\\sqrt{n^2 + 4n} + n}{\\sqrt{n^2 + 4n} + n}$: Im Zähler entsteht $(n^2 + 4n) - n^2 = 4n$.',
        fullSolution:
          'Zähler: $4n$.\nNenner: $\\sqrt{n^2 + 4n} + n = n\\sqrt{1 + \\frac{4}{n}} + n = n\\left(\\sqrt{1 + \\frac{4}{n}} + 1\\right)$.\nKürze $n$: $\\frac{4}{\\sqrt{1 + 4/n} + 1}$.\nFür $n \\to \\infty$ geht $4/n \\to 0$, also $\\frac{4}{\\sqrt{1} + 1} = \\frac{4}{2} = 2$.',
        finalResult: 'Der Grenzwert ist $2$.',
      },
    },
    {
      id: 'k3-p2',
      title: 'Sandwich-Theorem anwenden',
      difficulty: 'Klausurniveau',
      question:
        'Bestimme den Grenzwert der Folge:\n$$b_n = \\frac{(-1)^n \\cdot \\cos(n^2)}{3n + 1}$$',
      shortAnswer: '0',
      hints: {
        approach: 'Schätze den Zähler mit den Schranken der Kosinusfunktion ab: $-1 \\le \\cos(x) \\le 1$.',
        intermediateStep: 'Es gilt stets: $|(-1)^n \\cos(n^2)| \\le 1$. Folglich: $-\\frac{1}{3n+1} \\le b_n \\le \\frac{1}{3n+1}$.',
        fullSolution:
          'Da $\\lim_{n \\to \\infty} \\left(-\\frac{1}{3n+1}\\right) = 0$ und $\\lim_{n \\to \\infty} \\left(\\frac{1}{3n+1}\\right) = 0$, folgt nach dem Sandwich-Theorem unmittelbar $\\lim_{n \\to \\infty} b_n = 0$.',
        finalResult: 'Der Grenzwert ist $0$.',
      },
    },
  ],
};
