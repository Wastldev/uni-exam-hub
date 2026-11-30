import { ExamTopic } from '../types';

export const topic01Algorithmen: ExamTopic = {
  id: 'inf-01-algorithmen',
  number: 1,
  title: 'Einführung & Algorithmen',
  subtitle: 'Informatikbegriff, Eigenschaften von Algorithmen, Euklidischer Algorithmus (ggT) & O-Notation',
  sourcePdf: 'einf1-1-intro-algorithmus (2).pdf',
  slideRange: 'Folien 18–53',
  estimatedMinutes: 50,
  summary:
    'Grundlagen der Informatik (Teilgebiete, Definition nach Dijkstra), formale Kriterien eines Algorithmus (Finitheit, Determinismus, Determiniertheit, Terminierung), Berechnung des größten gemeinsamen Teilers (ggT) mit dem Euklidischen Algorithmus und Einordnung der Laufzeit in Komplexitätsklassen (Groß-Oh-Notation).',
  sections: [
    {
      id: 'inf-01-s1',
      title: '1. Der Informatikbegriff & die 4 Teilgebiete',
      badge: 'Definition',
      intuitiveIntro:
        'Informatik ist nicht die Lehre von Tastaturen, Monitoren oder Excel-Tabellen, sondern die Wissenschaft von der Information selbst — wie man sie codiert, algorithmisch transformiert und physikalisch in Hardware umsetzt.',
      content:
        'Das Wort **Computer** geht über engl. *to compute* auf das lateinische *computare* („rechnen“) zurück. Informatik ist jedoch weit mehr als nur eine „Wissenschaft vom Rechner“.\n\n' +
        '> *„Referring to computing science as computer science is like referring to surgery as knife science.“* — **Edsger Wybe Dijkstra**\n\n' +
        '**Definition:** Informatik ist die Wissenschaft von der **systematischen Darstellung, Speicherung, Verarbeitung und Übertragung von Informationen**, wobei in der Regel die automatische Verarbeitung mit Computern betrachtet wird.',
      table: {
        headers: ['Teilgebiet', 'Fokus & Einordnung in der Vorlesung'],
        rows: [
          ['Theoretische Informatik', 'Fundament der Informatik (Formale Sprachen, Automatentheorie, Berechenbarkeit, Komplexität)'],
          ['Technische Informatik', 'Hardwarenahe Grundlagen (Halbleiter, Logikgatter, Schaltnetze, Rechnerarchitektur, Speicher)'],
          ['Praktische Informatik', 'Algorithmen, Datenstrukturen, Programmiersprachen, Betriebssysteme, Softwaretechnik'],
          ['Angewandte Informatik', 'Anwendung in spezifischen Domänen (KI, Medieninformatik, Wirtschaftsinformatik, Simulation)']
        ]
      },
      deepDives: [
        {
          id: 'dd-inf-01-dijkstra',
          title: 'Historischer Kontext: Dijkstras Messer-Vergleich',
          badge: 'Hintergrund',
          content:
            'Edsger W. Dijkstra prägte diesen Satz, um zu betonen, dass Computer lediglich die ausführenden Werkzeuge sind. Die mathematischen Konzepte (z. B. Algorithmen von Euklid, Boole\'sche Algebra oder Turing-Maschinen) existierten schon vor dem ersten elektronischen Rechenchip und bleiben universell gültig, unabhängig von der Technologie.'
        }
      ],
      examTraps: [
        'Klausurfalle: Verwechsle nicht „Angewandte Informatik“ (z. B. Medizin- oder Medieninformatik) mit „Praktischer Informatik“ (Compilerbau, Betriebssysteme, Software Engineering). In Multiple-Choice-Klausuren wird hier gerne gezielt nach der Abgrenzung gefragt!'
      ],
      bonusTips: [
        '1,0-Detail: Für die formale Definition der Information muss immer das Quartett genannt werden: **Darstellung**, **Speicherung**, **Verarbeitung** und **Übertragung**.'
      ],
      quickCheck: {
        id: 'qc-inf-01-s1',
        question: 'Zu welchem Teilgebiet der Informatik gehört die Entwicklung eines neuen Sortieralgorithmus oder eines Compilers?',
        options: [
          'Angewandte Informatik',
          'Praktische Informatik',
          'Technische Informatik',
          'Wirtschaftsinformatik'
        ],
        correctIndex: 1,
        explanation: 'Algorithmen, Datenstrukturen, Compiler und Programmiersprachen bilden den Kern der Praktischen Informatik.'
      },
      keyTakeaway: 'Die Theoretische Informatik bildet das mathematische Fundament, auf dem Technische und Praktische Informatik sowie die Angewandte Informatik aufbauen.'
    },
    {
      id: 'inf-01-s2',
      title: '2. Was ist ein Algorithmus? (Definition & 8 Eigenschaften)',
      badge: 'Kernaussage',
      intuitiveIntro:
        'Ein Algorithmus ist wie ein unmissverständliches Backrezept für einen Computer: Jeder Schritt muss präzise feststehen, keine Zutat darf unbestimmt sein, und der Ofen muss nach endlicher Zeit piepen — kein Dauerbacken!',
      content:
        '**Formale Definition:** Ein Algorithmus ist eine **geordnete Menge von eindeutigen, ausführbaren Schritten**, welcher nach einer **endlichen Anzahl von Schritten terminiert**.\n\n' +
        'Nicht jedes Computerprogramm ist ein Algorithmus (z. B. ein Betriebssystem oder ein Server-Loop, der endlos auf Anfragen wartet, terminiert nicht!). Damit eine Handlungsvorschrift als Algorithmus gilt, müssen folgende Eigenschaften erfüllt sein:',
      table: {
        headers: ['Eigenschaft', 'Prüfungsrelevante Bedeutung'],
        rows: [
          ['Allgemeinheit', 'Löst nicht nur ein Einzelproblem, sondern eine ganze Klasse gleichartiger Probleme (beschrieben durch Eingabedaten).'],
          ['Eindeutigkeit', 'Darf keine widersprüchlichen oder mehrdeutigen Anweisungen enthalten.'],
          ['Statische Finitheit', 'Die Beschreibung (der Programmcode/Text) des Algorithmus hat eine endliche Länge.'],
          ['Dynamische Finitheit', 'Bei der Abarbeitung wird zu jedem Zeitpunkt nur eine beschränkte Menge an Ressourcen (z. B. Speicher) genutzt.'],
          ['Ausführbarkeit', 'Jede einzelne Anweisung muss tatsächlich ausführbar sein (keine Division durch 0!).'],
          ['Determinismus', 'Die Abfolge der Anweisungen ist zu jedem Zeitpunkt eindeutig festgelegt (keine Wahlfreiheit im nächsten Schritt).'],
          ['Determiniertheit', 'Liefert bei gleichen Eingabewerten immer exakt dasselbe Ergebnis.'],
          ['Terminierung & Korrektheit', 'Endet nach endlich vielen Schritten (Terminierung) und löst die Aufgabenstellung korrekt (Korrektheit).']
        ]
      },
      deepDives: [
        {
          id: 'dd-inf-01-determinismus',
          title: 'Unterschied: Determinismus vs. Determiniertheit',
          badge: 'Deep-Dive',
          content:
            '**Determinismus** betrifft den **Weg** (den Kontrollfluss): Zu jedem Zustand gibt es höchstens einen eindeutigen Folgezustand.\n\n' +
            '**Determiniertheit** betrifft das **Ziel** (die Relation Eingabe $\\to$ Ausgabe): Zwei Läufe mit gleichen Eingaben liefern garantiert denselben Output — auch wenn der Weg intern parallelisiert oder randomisiert war!'
        }
      ],
      examTraps: [
        'Klausurfalle: „Ein Programm mit Zufallszahlen ist niemals determiniert.“ $\\to$ Falsch! Ein QuickSort-Algorithmus mit Random-Pivot ist **nicht-deterministisch** im Ablauf, liefert am Ende aber immer die exakt gleich sortierte Liste (ist also **determiniert**).'
      ],
      bonusTips: [
        '1,0-Frage: Was unterscheidet statische von dynamischer Finitheit? Antwort: Statisch = endlicher Quellcode-Text; Dynamisch = endlicher Speicherbedarf während der Laufzeit.'
      ],
      quickCheck: {
        id: 'qc-inf-01-s2',
        question: 'Welche Aussage beschreibt die Eigenschaft „Determiniertheit“ formal korrekt?',
        options: [
          'Der Algorithmus benötigt endlich viel Speicherplatz zur Laufzeit.',
          'Gleiche Eingabewerte führen immer zum exakt gleichen Endergebnis.',
          'Jeder Einzelschritt ist mechanisch durchführbar.',
          'Der Programmcode besteht aus endlich vielen Zeilen.'
        ],
        correctIndex: 1,
        explanation: 'Determiniertheit = Funktions-Eigenschaft (gleiche Eingabe -> gleiche Ausgabe). Determinismus = Ablauf-Eigenschaft.'
      },
      keyTakeaway: 'Klausur-Klassiker: Unterscheide präzise zwischen Determinismus (Weg/Ablauf ist eindeutig festgelegt) und Determiniertheit (Ergebnis bei gleicher Eingabe ist gleich)!'
    },
    {
      id: 'inf-01-s3',
      title: '3. Typische Klausurfalle: Welche Vorschrift verletzt welche Eigenschaft?',
      badge: 'Klausurfalle',
      content:
        'In der Vorlesung (Folien 37–39) wurden fünf Vorschriften daraufhin untersucht, ob sie ein Algorithmus sind. Solche Zuordnungsfragen sind extrem beliebt in der Klausur:\n\n' +
        '1. **„Ziehe von der gegebenen Zahl 3 ab, dann multipliziere mit 5!“** → **Gültiger Algorithmus** ($(x - 3) \\cdot 5$ ist immer ausführbar, eindeutig und endlich).\n' +
        '2. **„Ziehe von der gegebenen Zahl 32 ab, halbiere das Ergebnis, addiere 16, subtrahiere die Hälfte der ursprünglichen Zahl, teile 16 durch das Zwischenergebnis!“** → **Kein Algorithmus!** Verstößt gegen die **Ausführbarkeit**, denn das Zwischenergebnis ist $\\frac{x - 32}{2} + 16 - \\frac{x}{2} = \\frac{x}{2} - 16 + 16 - \\frac{x}{2} = 0$. Es kommt zwingend zu einer **Division durch $0$** ($16 / 0$).\n' +
        '3. **„Gehe zur Tür, dann zwei Schritte zurück, einen Schritt nach links!“** → Verstößt gegen die **Eindeutigkeit** („zur Tür“ ist mehrdeutig, wenn ein Raum mehrere Türen hat).\n' +
        '4. **„Gehe zur nächsten Tür, dann zwei Schritte zurück, einen Schritt nach links!“** → Verstößt ebenfalls gegen die **Eindeutigkeit** (mehrere Türen können exakt gleich weit vom Ausgangspunkt entfernt sein).\n' +
        '5. **„Besuche die Zimmer in Hilberts Hotel in der Reihenfolge der Zimmernummern!“** → Verstößt gegen die **Finitheit / Terminierung** (Hilberts Hotel hat unendlich viele Zimmer).'
    },
    {
      id: 'inf-01-s4',
      title: '4. Der Euklidische Algorithmus (ggT)',
      badge: 'Algorithmus',
      content:
        '**Problemstellung:** Finde für zwei ganze Zahlen $a$ und $b$ die größte ganze Zahl, die beide ohne Rest teilt — den **größten gemeinsamen Teiler $\\text{ggT}(a, b)$**.\n\n' +
        '- **Mathematische Beobachtung (Euklid, ca. 300 v. Chr.):** Vorzeichen sind für den ggT irrelevant ($a, b \\in \\mathbb{N} \\setminus \\{0\\}$). Wenn $a \\ge b$, gibt es $q, r \\in \\mathbb{N}$ mit $a = q \\cdot b + r$, wobei $r = \\text{mod}(a, b)$ der ganzzahlige Divisionsrest ist.\n' +
        '- Jede Zahl, die $a$ und $b$ teilt, teilt auch den Rest $r$. Daher gilt die fundamentale Reduktion:',
      formula: '\\text{ggT}(a, b) = \\text{ggT}(b, \\text{mod}(a, b))',
      codeBlocks: [
        {
          language: 'pseudocode',
          title: 'Euklidischer Algorithmus (Folie 44)',
          code: `function GGT(a, b)
  if |b| > |a| then
    swap(a, b)
  end

  while b > 0 do
    r <- mod(a, b)
    a <- b
    b <- r
  end

  return a
end`
        }
      ],
      table: {
        headers: ['Schritt i', 'a_i', 'b_i', 'r_i = mod(a_i, b_i)', 'Erklärung am Beispiel ggT(3054, 1002)'],
        rows: [
          ['0', '3054', '1002', '48', '3054 = 3 * 1002 + 48 -> b wird neues a (1002), r wird neues b (48)'],
          ['1', '1002', '48', '42', '1002 = 20 * 48 + 42 -> neues Paar (48, 42)'],
          ['2', '48', '42', '6', '48 = 1 * 42 + 6 -> neues Paar (42, 6)'],
          ['3', '42', '6', '0', '42 = 7 * 6 + 0 -> Rest 0 erreicht! Im nächsten Schritt ist b = 0, Rückgabe a = 6']
        ]
      },
      keyTakeaway: 'Sobald der Divisionsrest r = 0 wird, wird b im letzten Schleifendurchlauf auf 0 gesetzt. Die Schleife bricht ab (while b > 0) und gibt a zurück (den letzten Teiler ungleich 0).'
    },
    {
      id: 'inf-01-s5',
      title: '5. Effizienz & Komplexitätsklassen (Groß-Oh-Notation)',
      badge: 'Merksatz',
      content:
        'Neben Korrektheit und Terminierung entscheidet in der Praxis die **Effizienz** (Laufzeit und Speicherbedarf in Abhängigkeit von der Eingabegröße $n$).\n\n' +
        '- **Naiver ggT-Ansatz:** Alle Zahlen bis $b$ auf Teilereigenschaft prüfen $\\implies$ im Mittel $b + \\log b$ Schritte (linear in $b$, also exponentiell in der Anzahl der Ziffern!).\n' +
        '- **Euklidischer Algorithmus:** Benötigt im schlechtesten Fall nur $\\mathcal{O}(\\log(a \\cdot b))$ Schritte.\n\n' +
        '**Groß-Oh-Notation:** $f \\in \\mathcal{O}(g)$ bedeutet, dass $f$ asymptotisch (für große $n$, unter Vernachlässigung konstanter Faktoren und niederwertiger Terme) **im Wesentlichen nicht schneller wächst als $g$**.\n' +
        '- Beispiel aus der Vorlesung (Folie 51/52): Algorithmus A mit $t_A(n) = 37 \\cdot n^2 + n \\in \\mathcal{O}(n^2)$ vs. Algorithmus B mit $t_B(n) = 3700 \\cdot n \\cdot \\log(n) \\in \\mathcal{O}(n \\log n)$. Für große $n$ ist **Algorithmus B zu bevorzugen**!',
      table: {
        headers: ['Komplexitätsklasse', 'Praktische Relevanz', 'Typisches Beispiel (Folie 53)'],
        rows: [
          ['O(log n)', 'sehr effizient', 'Binäre Suche auf sortierten Daten, Euklidischer Algorithmus'],
          ['O(n)', 'effizient', 'Lineare Suche auf unsortierten Daten'],
          ['O(n log n)', 'effizient', 'Gutes Sortierverfahren (z. B. MergeSort, QuickSort)'],
          ['O(n^2)', 'weniger effizient', 'Naives Sortierverfahren (z. B. BubbleSort, InsertionSort)'],
          ['O(2^n)', 'unpraktikabel', 'Faktorisierung von Zahlen (n = Anzahl der Ziffern)'],
          ['O(n!)', 'unpraktikabel', 'Problem des Handlungsreisenden (Traveling Salesperson, Brute Force)']
        ]
      }
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-01-1',
      tag: 'Definition',
      question: 'Wie lautet die formale Definition eines Algorithmus laut Vorlesung?',
      answer: 'Ein Algorithmus ist eine **geordnete Menge von eindeutigen, ausführbaren Schritten**, welcher nach einer **endlichen Anzahl von Schritten terminiert**.'
    },
    {
      id: 'fc-inf-01-2',
      tag: 'Klausurfalle',
      question: 'Ist jedes Computerprogramm ein Algorithmus?',
      answer: '**Nein**, denn ein Algorithmus **terminiert immer** nach endlich vielen Schritten (viele Programme wie Betriebssysteme oder Webserver laufen potenziell unendlich lange).'
    },
    {
      id: 'fc-inf-01-3',
      tag: 'Eigenschaften',
      question: 'Worin liegt der genaue Unterschied zwischen Determinismus und Determiniertheit?',
      answer: '- **Determinismus:** Die *Abfolge der Anweisungen* ist zu jedem Zeitpunkt eindeutig festgelegt.\n- **Determiniertheit:** Bei *gleichen Eingabewerten* liefert der Algorithmus immer *dasselbe Ergebnis*.'
    },
    {
      id: 'fc-inf-01-4',
      tag: 'Eigenschaften',
      question: 'Was unterscheidet statische Finitheit von dynamischer Finitheit?',
      answer: '- **Statische Finitheit:** Die *Beschreibung* des Algorithmus (Text/Code) hat eine endliche Länge.\n- **Dynamische Finitheit:** Bei der *Ausführung* nutzt der Algorithmus nur eine beschränkte Menge an Ressourcen (z. B. Speicher).'
    },
    {
      id: 'fc-inf-01-5',
      tag: 'Euklid',
      question: 'Auf welcher mathematischen Gleichung beruht der Reduktionsschritt des Euklidischen Algorithmus und wie lautet seine Laufzeitkomplexität?',
      answer: 'Auf der Gleichung $\\text{ggT}(a, b) = \\text{ggT}(b, \\text{mod}(a, b))$.\nDie Laufzeitkomplexität beträgt im Worst-Case $\\mathcal{O}(\\log(a \\cdot b))$.'
    },
    {
      id: 'fc-inf-01-6',
      tag: 'Euklid',
      question: 'Berechne $\\text{ggT}(238, 35)$ mit dem Euklidischen Algorithmus Schritt für Schritt!',
      answer: '1. $238 = 6 \\cdot 35 + 28 \\implies r_0 = 28$\n2. $35 = 1 \\cdot 28 + 7 \\implies r_1 = 7$\n3. $28 = 4 \\cdot 7 + 0 \\implies r_2 = 0$\nErgebnis: $\\text{ggT}(238, 35) = 7$.'
    },
    {
      id: 'fc-inf-01-7',
      tag: 'Komplexität',
      question: 'In welchen Komplexitätsklassen liegen (a) binäre Suche, (b) gutes Sortieren, (c) naives Sortieren und (d) das Problem des Handlungsreisenden?',
      answer: '- (a) Binäre Suche: $\\mathcal{O}(\\log n)$\n- (b) Gutes Sortierverfahren: $\\mathcal{O}(n \\log n)$\n- (c) Naives Sortierverfahren: $\\mathcal{O}(n^2)$\n- (d) Handlungsreisender: $\\mathcal{O}(n!)$'
    }
  ],
  quiz: [
    {
      id: 'q-inf-01-1',
      question: 'Welche Eigenschaft eines Algorithmus besagt, dass bei gleichen Eingabewerten stets dasselbe Ergebnis geliefert wird?',
      options: [
        'Determinismus',
        'Determiniertheit',
        'Dynamische Finitheit',
        'Allgemeinheit'
      ],
      correctIndex: 1,
      explanation: 'Determiniertheit bezieht sich auf das Ergebnis (gleiche Eingabe -> gleiche Ausgabe). Determinismus hingegen bedeutet, dass die Abfolge der Schritte eindeutig festgelegt ist.'
    },
    {
      id: 'q-inf-01-2',
      question: 'Gegen welche Eigenschaft verstößt die Vorschrift: „Ziehe von der Zahl 32 ab, halbiere das Ergebnis, addiere 16, subtrahiere die Hälfte der ursprünglichen Zahl, teile 16 durch das Zwischenergebnis“?',
      options: [
        'Statische Finitheit',
        'Eindeutigkeit',
        'Ausführbarkeit (wegen Division durch 0)',
        'Allgemeinheit'
      ],
      correctIndex: 2,
      explanation: 'Für jede Eingabe x ergibt das Zwischenergebnis (x - 32)/2 + 16 - x/2 = 0. Der letzte Schritt „teile 16 durch das Zwischenergebnis“ führt immer zu 16 / 0 und ist damit nicht ausführbar.'
    },
    {
      id: 'q-inf-01-3',
      question: 'Welche Werte haben a und b unmittelbar nach dem 2. Schleifendurchlauf des Euklidischen Algorithmus für die Startwerte a = 3054 und b = 1002?',
      options: [
        'a = 1002, b = 48',
        'a = 48, b = 42',
        'a = 42, b = 6',
        'a = 6, b = 0'
      ],
      correctIndex: 1,
      explanation: '1. Durchlauf: r = mod(3054, 1002) = 48 -> a = 1002, b = 48. 2. Durchlauf: r = mod(1002, 48) = 42 -> a = 48, b = 42.'
    },
    {
      id: 'q-inf-01-4',
      question: 'Gegeben seien Algorithmus A mit t_A(n) = 37n² + n und Algorithmus B mit t_B(n) = 3700n · log(n). Welcher Algorithmus ist asymptotisch effizienter?',
      options: [
        'Algorithmus A, weil der konstante Faktor 37 viel kleiner ist als 3700.',
        'Algorithmus B, weil er in O(n log n) liegt und langsamer wächst als O(n²).',
        'Beide liegen in derselben Komplexitätsklasse.',
        'Keiner von beiden, da beide unpraktikabel (exponentiell) sind.'
      ],
      correctIndex: 1,
      explanation: 'In der Groß-Oh-Notation werden konstante Faktoren ignoriert. Da n log(n) für große n deutlich langsamer wächst als n², liegt B in der besseren Komplexitätsklasse O(n log n).'
    }
  ]
};
