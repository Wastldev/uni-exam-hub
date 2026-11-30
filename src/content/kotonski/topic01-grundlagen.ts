import { ExamTopic } from '../types';

export const topic01Grundlagen: ExamTopic = {
  id: 'kotonski-01-grundlagen',
  number: 1,
  title: 'Grundlagen: Reelle Zahlen, Summen & Schranken',
  subtitle: 'Summennotation, Indexverschiebung, geometrische/arithmetische Summen, Betrag, Intervalle & Schranken',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_v_24_11.pdf',
  slideRange: 'Folien 3–21',
  estimatedMinutes: 45,
  summary:
    'Zahlenmengen, Rechengesetze, exakter Umgang mit dem Summenzeichen Sigma, Indexverschiebungen, Doppel- und geometrische Summen sowie Schranken (Infimum, Supremum, Min, Max).',
  sections: [
    {
      id: 'k1-sec1',
      title: 'Zahlenmengen & Rechengesetze',
      badge: 'Definition',
      intuitiveIntro:
        'Reelle Zahlen füllen die Zahlengerade lückenlos aus: Von den Zählzahlen beim Bäcker über Brüche bis hin zu unendlichen, nicht-periodischen Zahlen wie Pi und Wurzel 2.',
      content:
        'Die Menge der reellen Zahlen $\\mathbb{R}$ umfasst alle Dezimalbrüche.\n\nEs gilt die Inklusionskette:\n$$\\mathbb{N} \\subset \\mathbb{N}_0 \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$\n- $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$\n- $\\mathbb{N}_0 = \\{0, 1, 2, 3, \\dots\\}$\n- $\\mathbb{Q} = \\{\\frac{p}{q} \\mid p \\in \\mathbb{Z}, q \\in \\mathbb{N}\\}$ (rationale Zahlen / periodische oder abbrechende Dezimalbrüche)\n- $\\mathbb{R} \\setminus \\mathbb{Q}$ sind die irrationalen Zahlen (z. B. $\\sqrt{2}, \\pi, e$).',
      deepDives: [
        {
          id: 'dd-k1-vollstaendigkeit',
          title: 'Das Vollständigkeitsaxiom von R (Dedekindsche Schnitte / Cauchy-Folgen)',
          badge: 'Beweis',
          content:
            'Der entscheidende Unterschied zwischen $\\mathbb{Q}$ und $\\mathbb{R}$ ist die **Vollständigkeit**: Jede nach oben beschränkte Teilmenge von $\\mathbb{R}$ besitzt ein Supremum in $\\mathbb{R}$. In $\\mathbb{Q}$ gilt dies nicht: Die Menge $\\{x \\in \\mathbb{Q} \\mid x^2 < 2\\}$ ist nach oben beschränkt, ihr Supremum $\\sqrt{2}$ liegt jedoch nicht in $\\mathbb{Q}$.'
        }
      ],
      examTraps: [
        'Klausurfalle: 0 gehört nach DIN 5473 **nicht** zu den natürlichen Zahlen $\\mathbb{N}$. Achte peinlich genau darauf, ob der Index bei $k \\in \\mathbb{N}$ oder $k \\in \\mathbb{N}_0$ startet!'
      ],
      bonusTips: [
        '1,0-Frage: Warum ist $\\sqrt{2}$ irrational? (Beweis durch Widerspruch via Teilbarkeit durch 2 / gerade Quadratzahlen).'
      ],
      quickCheck: {
        id: 'qc-k1-sec1',
        question: 'Welche der folgenden Aussagen über die Zahlenmengen ist formal korrekt?',
        options: [
          'Jede reelle Zahl lässt sich als Bruch zweier ganzer Zahlen darstellen.',
          'Die Menge der rationalen Zahlen Q ist vollständig lückenlos.',
          'Das Supremum einer nach oben beschränkten Menge aus Q muss nicht in Q liegen.',
          '0 ist das kleinste Element der Menge N.'
        ],
        correctIndex: 2,
        explanation: 'Q hat „Lücken“ (wie Wurzel 2). Erst R schließt diese durch das Vollständigkeitsaxiom.'
      },
      keyTakeaway: 'In $\\mathbb{R}$ gelten Kommutativ-, Assoziativ- und Distributivgesetze für Addition und Multiplikation.',
    },
    {
      id: 'k1-sec2',
      title: 'Kochrezept: Indexverschiebung bei Summen',
      badge: 'Kochrezept',
      content:
        '**Ziel:** Eine Summe $\\sum_{k=s}^{n} a_k$ so umformen, dass sie bei einem gewünschten Startwert $k = 0$ beginnt.\n\n**Schritt-für-Schritt-Algorithmus:**\n1. **Differenz bestimmen:** Berechne $c = s - 0 = s$. Der neue Zähler startet bei $0$, d. h. die Grenzen werden um $c$ reduziert: Untergrenze $s - c = 0$, Obergrenze $n - c$.\n2. **Kompensation im Summanden:** Ersetze im Term jedes Vorkommen der Laufvariable $k$ strikt durch $(k + c)$.\n3. **Klammern auflösen:** Vereinfache den neuen Term algebraisch.',
      formula: '\\sum_{k=s}^{n} a_k = \\sum_{k=s-c}^{n-c} a_{k+c}',
      keyTakeaway: 'Grenzen verringern $\\implies$ Index im Argument um den gleichen Wert erhöhen!',
    },
    {
      id: 'k1-sec3',
      title: 'Arithmetische und Geometrische Summe',
      badge: 'Kernaussage',
      content:
        'Zwei Summenformeln müssen für die Klausur auswendig sitzen:\n\n**1. Arithmetische Summe (kleiner Gauß):**\n$$\\sum_{k=1}^{n} k = 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$$\n\n**2. Endliche geometrische Summenformel:**\nFür $q \\in \\mathbb{R} \\setminus \\{1\\}$ gilt:\n$$\\sum_{k=0}^{n} q^k = 1 + q + q^2 + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$$\n*Achtung:* Der Exponent im Zähler ist stets $n+1$ (Anzahl der Summanden)!',
      keyTakeaway: 'Beginnt die geometrische Summe bei $k=1$, zieht man einfach den ersten Summanden $q^0 = 1$ ab.',
    },
    {
      id: 'k1-sec4',
      title: 'Schranken, Minimum, Maximum, Infimum & Supremum',
      badge: 'Definition',
      content:
        'Sei $M \\subset \\mathbb{R}$ eine nichtleere Teilmenge:\n- **Obere Schranke $S$:** Für alle $x \\in M$ gilt $x \\le S$.\n- **Untere Schranke $s$:** Für alle $x \\in M$ gilt $x \\ge s$.\n- **Maximum $\\max(M)$:** Eine obere Schranke, die **selbst in $M$** liegt ($S \\in M$).\n- **Minimum $\\min(M)$:** Eine untere Schranke, die **selbst in $M$** liegt ($s \\in M$).\n- **Supremum $\\sup(M)$:** Die kleinste aller oberen Schranken.\n- **Infimum $\\inf(M)$:** Die größte aller unteren Schranken.',
      keyTakeaway: 'Offene Intervalle wie $(0, 1)$ besitzen ein Infimum (0) und Supremum (1), aber weder Minimum noch Maximum!',
    },
    {
      id: 'k1-sec5',
      title: 'Typische Klausurfallen bei Grundlagen',
      badge: 'Klausurfalle',
      content:
        '- **Falle 1 (Geometrische Summe Startwert):** $\\sum_{k=1}^{n} q^k \\neq \\frac{1-q^{n+1}}{1-q}$. Es fehlt $q^0 = 1$! Korrekt: $\\frac{1-q^{n+1}}{1-q} - 1$.\n- **Falle 2 (Exponentenfehler):** Bei $\\sum_{k=0}^{n} 2^k$ steht oben $2^{n+1}$, nicht $2^n$.\n- **Falle 3 (Indexverschiebung Vorzeichen):** Beim Verschieben von $k=3$ auf $k=0$ muss $k$ durch $(k+3)$ ersetzt werden, nicht $(k-3)$!\n- **Falle 4 (Betragsungleichung):** $|x| < a \\iff -a < x < a$. Hingegen $|x| > a \\iff x > a \\text{ oder } x < -a$.',
      keyTakeaway: 'Immer prüfen, wie viele Terme tatsächlich aufsummiert werden: Termanzahl = Obergrenze - Untergrenze + 1.',
    },
  ],
  flashcards: [
    {
      id: 'k1-fc1',
      question: 'Wie lautet die Formel für die endliche geometrische Summe $\\sum_{k=0}^{n} q^k$ für $q \\neq 1$?',
      answer: '$\\frac{1 - q^{n+1}}{1 - q}$ (bzw. $\\frac{q^{n+1} - 1}{q - 1}$).',
      tag: 'Formel',
    },
    {
      id: 'k1-fc2',
      question: 'Welche Schranken, Minima und Maxima besitzt das halboffene Intervall $M = [2, 5)$?',
      answer: 'Untere Schranken: alle $s \\le 2$. Infimum: $\\inf(M) = 2$. Minimum: $\\min(M) = 2$ (da $2 \\in M$). Obere Schranken: alle $S \\ge 5$. Supremum: $\\sup(M) = 5$. Maximum: existiert nicht, da $5 \\notin M$.',
      tag: 'Schranken',
    },
    {
      id: 'k1-fc3',
      question: 'Wie lautet die Dreiecksungleichung für reelle Zahlen $a, b$?',
      answer: '$|a + b| \\le |a| + |b|$ und die umgekehrte Form: $||a| - |b|| \\le |a - b|$.',
      tag: 'Ungleichungen',
    },
  ],
  quiz: [
    {
      id: 'k1-q1',
      question: 'Was ergibt die Summe $\\sum_{k=0}^{4} 2^k$?',
      options: ['15', '31', '32', '63'],
      correctIndex: 1,
      explanation: 'Geometrische Summenformel mit $q=2, n=4$: $\\frac{1 - 2^5}{1 - 2} = \\frac{1 - 32}{-1} = 31$.',
    },
    {
      id: 'k1-q2',
      question: 'Welche Indexverschiebung führt $\\sum_{k=2}^{n} (k-1)^2$ auf einen Startwert bei $k=0$ über?',
      options: [
        '$\\sum_{k=0}^{n-2} (k+1)^2$',
        '$\\sum_{k=0}^{n-2} (k-3)^2$',
        '$\\sum_{k=0}^{n+2} (k+1)^2$',
        '$\\sum_{k=0}^{n-2} k^2$',
      ],
      correctIndex: 0,
      explanation: 'Untergrenze $2 - 2 = 0$, Obergrenze $n - 2$. Ersetze $k$ durch $(k+2)$: $((k+2)-1)^2 = (k+1)^2$.',
    },
  ],
  mathProblems: [
    {
      id: 'k1-p1',
      title: 'Geometrische Summe berechnen (Kotonski Blatt 1)',
      difficulty: 'Grundlagen',
      question: 'Berechne den exakten Wert der Summe:\n$$\\sum_{k=0}^{5} 3^k$$',
      shortAnswer: '364',
      hints: {
        approach: 'Nutze die endliche geometrische Summenformel $\\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q}$ mit $q = 3$ und $n = 5$.',
        intermediateStep: 'Einsetzen liefert: $\\frac{1 - 3^{5+1}}{1 - 3} = \\frac{1 - 3^6}{-2}$. Berechne $3^6 = 729$.',
        fullSolution: '$\\frac{1 - 729}{-2} = \\frac{-728}{-2} = 364$.\nAlternativ zu Fuß: $1 + 3 + 9 + 27 + 81 + 243 = 364$.',
        finalResult: 'Das Ergebnis ist $364$.',
      },
    },
    {
      id: 'k1-p2',
      title: 'Indexverschiebung durchführen (Kotonski Übungsblatt 1, Aufgabe 1c)',
      difficulty: 'Klausurniveau',
      question:
        'Führe bei der folgenden Summe eine Indexverschiebung durch, sodass die Summe bei $k=0$ beginnt:\n$$\\sum_{k=3}^{n+1} (2k + 1)$$\nWelcher Term steht anschließend im Summanden als Funktion von $k$?',
      shortAnswer: '2k+7',
      hints: {
        approach: 'Die Summe beginnt bei $k=3$. Um bei $k=0$ zu starten, muss der Zähler um $c=3$ verringert werden.',
        intermediateStep: 'Neue Obergrenze: $(n+1) - 3 = n - 2$. Im Summanden muss jedes $k$ durch $(k+3)$ ersetzt werden.',
        fullSolution: 'Summand: $2(k+3) + 1 = 2k + 6 + 1 = 2k + 7$.\nDamit lautet die gesamte Summe: $\\sum_{k=0}^{n-2} (2k + 7)$.',
        finalResult: 'Der neue Summand lautet $2k + 7$ (Obergrenze ist $n-2$).',
      },
    },
    {
      id: 'k1-p3',
      title: 'Infimum und Supremum einer Menge bestimmen',
      difficulty: 'Klausurniveau',
      question:
        'Gegeben sei die Menge $M = \\left\\{ 1 - \\frac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N} \\right\\}$.\nBestimme $\\inf(M)$ und $\\sup(M)$ und prüfe, ob Minimum bzw. Maximum existieren.',
      hints: {
        approach: 'Schreibe die ersten Elemente für $n=1, 2, 3, 4$ auf: $n=1 \\implies 0$, $n=2 \\implies 1/2$, $n=3 \\implies 2/3$. Untersuche das Monotonieverhalten und den Grenzwert für $n \\to \\infty$.',
        intermediateStep: 'Die Folge $a_n = 1 - \\frac{1}{n}$ ist streng monoton wachsend. Das kleinste Element ist $a_1 = 0$. Für $n \\to \\infty$ streben die Werte gegen $1$.',
        fullSolution:
          '1. **Infimum / Minimum:** Da $0 \\in M$ (für $n=1$) und für alle $n \\in \\mathbb{N}$ gilt $1 - \\frac{1}{n} \\ge 0$, ist $\\inf(M) = 0$ und gleichzeitig $\\min(M) = 0$.\n2. **Supremum / Maximum:** Für alle $n \\in \\mathbb{N}$ gilt $1 - \\frac{1}{n} < 1$. Also ist 1 eine obere Schranke. Da $\\lim_{n \\to \\infty} (1 - 1/n) = 1$, ist 1 die kleinste obere Schranke, also $\\sup(M) = 1$. Da $1 - 1/n = 1 \\iff 1/n = 0$ keine Lösung in $\\mathbb{N}$ hat, ist $1 \\notin M$. Daher existiert **kein Maximum**.',
        finalResult: '$\\inf(M) = 0$ (mit $\\min(M) = 0$) und $\\sup(M) = 1$ (kein Maximum existent).',
      },
    },
  ],
};
