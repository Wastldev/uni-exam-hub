import { ExamTopic } from '../types';

export const topic04Reihen: ExamTopic = {
  id: 'kotonski-04-reihen',
  number: 4,
  title: 'Reihen & Konvergenzkriterien',
  subtitle: 'Unendliche Reihen, Partialsummen, geometrische Reihe, Nullfolgen-, Quotienten-, Wurzel- und Leibniz-Kriterium',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_v_24_11.pdf',
  slideRange: 'Folien 54–70',
  estimatedMinutes: 55,
  summary:
    'Definition unendlicher Reihen als Grenzwerte der Partialsummenfolge $s_n = \\sum_{k=1}^n a_k$, absolute Konvergenz, Konvergenzkriterien für Reihen mit positiven Gliedern und alternierende Reihen.',
  sections: [
    {
      id: 'k4-sec1',
      title: 'Reihenbegriff & Nullfolgenkriterium',
      badge: 'Definition',
      content:
        'Eine unendliche Reihe $\\sum_{k=1}^{\\infty} a_k$ ist definiert als Grenzwert der Folge ihrer Partialsummen:\n$$s_n := \\sum_{k=1}^{n} a_k, \\qquad \\sum_{k=1}^{\\infty} a_k := \\lim_{n \\to \\infty} s_n$$\n\n**Nullfolgenkriterium (Notwendige Bedingung):**\nWenn eine Reihe $\\sum_{k=1}^{\\infty} a_k$ konvergiert, dann muss $(a_k)$ eine Nullfolge sein:\n$$\\sum_{k=1}^{\\infty} a_k \\text{ konvergiert} \\implies \\lim_{k \\to \\infty} a_k = 0$$\n*Kontraposition:* Gilt $\\lim_{k \\to \\infty} a_k \\neq 0$ (oder existiert der Limes gar nicht), so ist die Reihe **sofort divergent**!',
      keyTakeaway: 'Umkehrung gilt NICHT: Auch wenn $a_k \\to 0$, kann die Reihe divergieren (Gegenbeispiel: Harmonische Reihe $\\sum \\frac{1}{k}$).',
    },
    {
      id: 'k4-sec2',
      title: 'Kochrezept: Welches Konvergenzkriterium wann anwenden?',
      badge: 'Kochrezept',
      content:
        '**Prüfschema in der Klausur:**\n\n1. **Check 1: Geht der Summand überhaupt gegen 0?**\n   - Wenn $\\lim_{k \\to \\infty} a_k \\neq 0 \\implies$ **Divergent** (Nullfolgenkriterium fertig!).\n2. **Check 2: Enthält $a_k$ den Faktor $(-1)^k$?**\n   - Alternierende Reihe $\\implies$ **Leibniz-Kriterium** prüfen: Ist $|a_k|$ monoton fallend und eine Nullfolge?\n3. **Check 3: Enthält $a_k$ Fakultäten $k!$ oder Produkte $a^k$?**\n   - $\\implies$ **Quotientenkriterium**: Berechne $L = \\lim_{k \\to \\infty} \\left|\\frac{a_{k+1}}{a_k}\\right|$.\n     - $L < 1 \\implies$ absolut konvergent.\n     - $L > 1 \\implies$ divergent.\n     - $L = 1 \\implies$ keine Aussage möglich (anderes Kriterium nötig!).\n4. **Check 4: Steht der gesamte Ausdruck in einer $k$-ten Potenz $(...)^k$?**\n   - $\\implies$ **Wurzelkriterium**: Berechne $L = \\lim_{k \\to \\infty} \\sqrt[k]{|a_k|}$.',
      formula: 'L = \\lim_{k \\to \\infty} \\left|\\frac{a_{k+1}}{a_k}\\right| < 1 \\implies \\text{Konvergenz}',
      keyTakeaway: 'Bei rationalen Brüchen $\\frac{P(k)}{Q(k)}$ versagen Quotienten- und Wurzelkriterium stets ($L=1$). Hier immer Majoranten-/Minorantenkriterium mit $\\sum \\frac{1}{k^\\alpha}$ nutzen!',
    },
    {
      id: 'k4-sec3',
      title: 'Geometrische & Harmonische Referenzreihen',
      badge: 'Kernaussage',
      content:
        '**1. Geometrische Reihe:**\n$$\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1 - q} \\quad \\Longleftrightarrow \\quad |q| < 1$$\nFür $|q| \\ge 1$ ist die geometrische Reihe divergent.\n\n**2. Allgemeine harmonische Reihe:**\n$$\\sum_{k=1}^{\\infty} \\frac{1}{k^\\alpha} \\quad \\text{konvergiert} \\iff \\alpha > 1$$\n- $\\alpha = 1$: $\\sum \\frac{1}{k}$ divergiert!\n- $\\alpha = 2$: $\\sum \\frac{1}{k^2} = \\frac{\\pi^2}{6}$ konvergiert.\n- $\\alpha = 1/2$: $\\sum \\frac{1}{\\sqrt{k}}$ divergiert.',
      keyTakeaway: 'Dient als Standard-Vergleichsreihe für das Majorantenkriterium.',
    },
  ],
  flashcards: [
    {
      id: 'k4-fc1',
      question: 'Wann liefert das Quotientenkriterium keine Entscheidung über die Konvergenz einer Reihe?',
      answer: 'Wenn der Grenzwert $L = \\lim_{k \\to \\infty} |\\frac{a_{k+1}}{a_k}| = 1$ ergibt. In diesem Fall kann die Reihe sowohl konvergieren als auch divergieren.',
      tag: 'Kriterien',
    },
    {
      id: 'k4-fc2',
      question: 'Konvergiert die Reihe $\\sum_{k=1}^{\\infty} \\frac{1}{\\sqrt{k}}$?',
      answer: 'Nein, sie divergiert, da $\\alpha = \\frac{1}{2} \\le 1$ ist (allgemeine harmonische Reihe konvergiert erst für $\\alpha > 1$).',
      tag: 'Harmonisch',
    },
  ],
  quiz: [
    {
      id: 'k4-q1',
      question: 'Was ist der Grenzwert der unendlichen Reihe $\\sum_{k=0}^{\\infty} \\left(\\frac{1}{3}\\right)^k$?',
      options: ['1', '3/2', '2', '3'],
      correctIndex: 1,
      explanation: 'Geometrische Reihe mit $q = 1/3$: $\\frac{1}{1 - 1/3} = \\frac{1}{2/3} = \\frac{3}{2}$.',
    },
  ],
  mathProblems: [
    {
      id: 'k4-p1',
      title: 'Quotientenkriterium bei Fakultät und Potenz anwenden',
      difficulty: 'Klausurniveau',
      question:
        'Untersuche die folgende Reihe mithilfe des Quotientenkriteriums auf Konvergenz:\n$$\\sum_{k=1}^{\\infty} \\frac{2^k}{k!}$$\nBerechne dazu den Grenzwert $L = \\lim_{k \\to \\infty} \\left|\\frac{a_{k+1}}{a_k}\\right|$.',
      shortAnswer: '0',
      hints: {
        approach: 'Stelle den Quotienten $\\frac{a_{k+1}}{a_k}$ auf, indem du mit dem Kehrwert multiplizierst. Kürze $(k+1)! = (k+1) \\cdot k!$ und $2^{k+1} = 2 \\cdot 2^k$.',
        intermediateStep: '$\\left|\\frac{a_{k+1}}{a_k}\\right| = \\frac{2^{k+1}}{(k+1)!} \\cdot \\frac{k!}{2^k} = \\frac{2}{k+1}$.',
        fullSolution: 'Berechne den Grenzwert für $k \\to \\infty$: $\\lim_{k \\to \\infty} \\frac{2}{k+1} = 0$. Da $L = 0 < 1$, konvergiert die Reihe absolut.',
        finalResult: 'Der Limes ist $L = 0 < 1 \\implies$ die Reihe konvergiert absolut.',
      },
    },
    {
      id: 'k4-p2',
      title: 'Leibniz-Kriterium prüfen',
      difficulty: 'Grundlagen',
      question:
        'Konvergiert die alternierende Reihe $\\sum_{k=1}^{\\infty} \\frac{(-1)^k}{\\sqrt{k+2}}$? Begründe mit den 3 Voraussetzungen des Leibniz-Kriteriums.',
      hints: {
        approach: 'Prüfe für $b_k = \\frac{1}{\\sqrt{k+2}}$: 1. Ist $b_k > 0$? 2. Ist $(b_k)$ monoton fallend? 3. Ist $(b_k)$ eine Nullfolge?',
        intermediateStep: '1. $b_k > 0$ für alle $k \\ge 1$ (offensichtlich). 2. Da $k+3 > k+2$, ist $\\sqrt{k+3} > \\sqrt{k+2} \\implies b_{k+1} < b_k$ (monoton fallend).',
        fullSolution: '3. $\\lim_{k \\to \\infty} \\frac{1}{\\sqrt{k+2}} = 0$ (Nullfolge). Alle 3 Voraussetzungen sind erfüllt, somit konvergiert die Reihe nach dem Leibniz-Kriterium.',
        finalResult: 'Die Reihe konvergiert nach dem Leibniz-Kriterium.',
      },
    },
  ],
};
