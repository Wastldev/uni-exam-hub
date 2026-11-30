import { ExamTopic } from '../types';

export const topic02Funktionen: ExamTopic = {
  id: 'kotonski-02-funktionen',
  number: 2,
  title: 'Funktionen & Umkehrbarkeit',
  subtitle: 'Abbildungen, Injektiv/Surjektiv/Bijektiv, Komposition, Umkehrfunktion und reelle Grundfunktionen',
  sourcePdf: 'INF_FFI_CSI_Mathe1_Analysis_Handout_v_24_11.pdf',
  slideRange: 'Folien 22–38',
  estimatedMinutes: 50,
  summary:
    'Mathematischer Funktionsbegriff $f: D \\to Z$, Nachweis von Injektivität, Surjektivität und Bijektivität, Rechnen mit Umkehrfunktionen $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ und Eigenschaften reeller Grundfunktionen.',
  sections: [
    {
      id: 'k2-sec1',
      title: 'Funktionsbegriff, Injektivität, Surjektivität & Bijektivität',
      badge: 'Definition',
      content:
        'Eine Funktion $f: D \\to Z$ ordnet **jedem** $x \\in D$ genau ein $y = f(x) \\in Z$ zu.\n\n- **Injektiv („höchstens ein Urbild“):** Verschiedene Urbilder haben stets verschiedene Bilder:\n$$f(x_1) = f(x_2) \\implies x_1 = x_2 \\quad \\forall x_1, x_2 \\in D$$\nGeometrisch: Jede Parallele zur x-Achse schneidet den Funktionsgraphen **höchstens einmal**.\n\n- **Surjektiv („mindestens ein Urbild“):** Jedes Element der Zielmenge wird mindestens einmal getroffen:\n$$\\forall y \\in Z \\; \\exists x \\in D: \\; f(x) = y \\quad (\\text{Bild}(f) = Z)$$\nGeometrisch: Jede Parallele zur x-Achse schneidet den Graphen **mindestens einmal**.\n\n- **Bijektiv:** $f$ ist gleichzeitig injektiv und surjektiv (jedes $y \\in Z$ wird **genau einmal** getroffen).',
      keyTakeaway: 'Nur bijektive Funktionen besitzen eine eindeutige Umkehrfunktion $f^{-1}: Z \\to D$!',
    },
    {
      id: 'k2-sec2',
      title: 'Kochrezept: Injektivität & Umkehrfunktion bestimmen',
      badge: 'Kochrezept',
      content:
        '**A) Injektivität formal nachweisen:**\n1. Setze $f(x_1) = f(x_2)$ an.\n2. Forme rein algebraisch um.\n3. Wenn daraus zwingend $x_1 = x_2$ folgt (ohne Fallunterscheidung $\\pm$), ist die Funktion injektiv.\n*Tipp für reelle Funktionen:* Streng monotone Funktionen sind immer injektiv!\n\n**B) Umkehrfunktion $f^{-1}(y)$ konstruieren:**\n1. Schreibe $y = f(x)$.\n2. Löse die Gleichung schrittweise nach $x$ auf $\\implies x = f^{-1}(y)$.\n3. *(Optional in der Schulmathematik: Variablen tauschen)* An der Uni gibt $f^{-1}(y)$ direkt die Umkehrfunktion mit Definitionsbereich $D_{f^{-1}} = Z_f$ an.',
      formula: 'f^{-1}(f(x)) = x \\quad \\forall x \\in D, \\qquad f(f^{-1}(y)) = y \\quad \\forall y \\in Z',
      keyTakeaway: 'Für die Umkehrung einer Hintereinanderausführung gilt: $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ (Reihenfolge dreht sich um!).',
    },
    {
      id: 'k2-sec3',
      title: 'Reelle Grundfunktionen im Überblick',
      badge: 'Kernaussage',
      content:
        '| Funktion | Vorschrift | Maximaler Definitionsbereich $D$ | Eigenschaften |\n| :--- | :--- | :--- | :--- |\n| **Polynom** | $P(x) = \\sum_{i=0}^n a_i x^i$ | $\\mathbb{R}$ | Stetig auf $\\mathbb{R}$ |\n| **Rationale Funktion** | $\\frac{p(x)}{q(x)}$ | $\\mathbb{R} \\setminus \\{x \\mid q(x) = 0\\}$ | Polstellen an Nullstellen von $q$ |\n| **Wurzel** | $\\sqrt{x}$ | $[0, \\infty)$ | Streng monoton wachsend |\n| **Exponentialfunktion** | $a^x$ bzw. $e^x$ | $\\mathbb{R}$ ($Z = (0, \\infty)$) | $e^{x+y} = e^x e^y$, immer $> 0$ |\n| **Logarithmus** | $\\ln(x)$ | $(0, \\infty)$ ($Z = \\mathbb{R}$) | $\\ln(xy) = \\ln x + \\ln y$, $\\ln(1) = 0$ |\n| **Sinus / Kosinus** | $\\sin(x), \\cos(x)$ | $\\mathbb{R}$ ($Z = [-1, 1]$) | $2\\pi$-periodisch, $\\sin^2 x + \\cos^2 x = 1$ |',
      keyTakeaway: 'Da $\\sin(x)$ periodisch ist, ist sie auf ganz $\\mathbb{R}$ nicht injektiv. Für $\\arcsin$ schränkt man den Bereich auf $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ ein.',
    },
    {
      id: 'k2-sec4',
      title: 'Monotonie, Symmetrie & Beschränktheit',
      badge: 'Definition',
      content:
        '- **Monoton wachsend:** $x_1 < x_2 \\implies f(x_1) \\le f(x_2)$ (streng: $<$ statt $\\le$).\n- **Monoton fallend:** $x_1 < x_2 \\implies f(x_1) \\ge f(x_2)$ (streng: $>$ statt $\\ge$).\n- **Gerade Funktion (achsensymmetrisch zur y-Achse):** $f(-x) = f(x)$ für alle $x$.\n- **Ungerade Funktion (punktsymmetrisch zum Ursprung):** $f(-x) = -f(x)$ für alle $x$.\n- **Beschränkt:** Es existiert ein $K > 0$, sodass $|f(x)| \\le K$ für alle $x \\in D$.',
      keyTakeaway: 'Kosinus ist gerade ($\\cos(-x) = \\cos(x)$), Sinus ist ungerade ($\\sin(-x) = -\\sin(x)$).',
    },
  ],
  flashcards: [
    {
      id: 'k2-fc1',
      question: 'Wann ist eine Funktion bijektiv?',
      answer: 'Wenn sie gleichzeitig injektiv (höchstens ein Urbild pro Bild) und surjektiv (mindestens ein Urbild pro Element des Zielbereichs) ist.',
      tag: 'Abbildungen',
    },
    {
      id: 'k2-fc2',
      question: 'Wie lautet die Umkehrregel für eine Funktionskomposition $(g \\circ f)^{-1}$?',
      answer: '$(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ (die Reihenfolge der Funktionen vertauscht sich).',
      tag: 'Komposition',
    },
    {
      id: 'k2-fc3',
      question: 'Auf welches Intervall wird der Definitionsbereich von $\\sin(x)$ eingeschränkt, um die Umkehrfunktion $\\arcsin(x)$ zu definieren?',
      answer: 'Auf das Intervall $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, da der Sinus dort streng monoton wachsend und bijektiv auf $[-1, 1]$ ist.',
      tag: 'Trigonometrie',
    },
  ],
  quiz: [
    {
      id: 'k2-q1',
      question: 'Ist die Funktion $f: \\mathbb{R} \\to \\mathbb{R}, f(x) = x^2$ injektiv?',
      options: [
        'Ja, weil jedem x ein Funktionswert zugeordnet wird',
        'Nein, da z. B. f(-2) = f(2) = 4 (zwei Urbilder für denselben Funktionswert)',
        'Ja, weil sie stetig ist',
        'Nein, weil sie keine Nullstelle besitzt',
      ],
      correctIndex: 1,
      explanation: 'Wegen $f(-x) = f(x)$ ist $f$ nicht injektiv auf ganz $\\mathbb{R}$. Sie wäre erst auf $[0, \\infty)$ injektiv.',
    },
  ],
  mathProblems: [
    {
      id: 'k2-p1',
      title: 'Umkehrfunktion einer gebrochen-rationalen Funktion bestimmen',
      difficulty: 'Klausurniveau',
      question:
        'Gegeben sei die bijektive Funktion $f: \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{1\\}$ mit:\n$$f(x) = \\frac{x + 3}{x - 2}$$\nBestimme die Vorschrift der Umkehrfunktion $f^{-1}(y)$.',
      hints: {
        approach: 'Setze $y = \\frac{x+3}{x-2}$ und multipliziere mit dem Nenner $(x-2)$, um alle Terme mit $x$ auf eine Seite zu bringen.',
        intermediateStep: 'Ausmultiplizieren: $y(x - 2) = x + 3 \\iff yx - 2y = x + 3$. Bringe $x$-Terme nach links: $yx - x = 2y + 3$.',
        fullSolution: 'Klammere $x$ aus: $x(y - 1) = 2y + 3$. Teile durch $(y - 1)$ (da $y \\neq 1$): $x = \\frac{2y + 3}{y - 1}$.',
        finalResult: 'Die Umkehrfunktion lautet $f^{-1}(y) = \\frac{2y + 3}{y - 1}$ (für $y \\neq 1$).',
      },
    },
    {
      id: 'k2-p2',
      title: 'Injektivitätsnachweis durchführen',
      difficulty: 'Grundlagen',
      question:
        'Beweise formal anhand der Definition, dass $f: \\mathbb{R} \\to \\mathbb{R}$ mit $f(x) = 4x - 7$ injektiv ist.',
      hints: {
        approach: 'Wähle zwei beliebige Elemente $x_1, x_2 \\in \\mathbb{R}$ und setze $f(x_1) = f(x_2)$ an. Zeige, dass daraus $x_1 = x_2$ folgt.',
        intermediateStep: 'Ansatz: $4x_1 - 7 = 4x_2 - 7$. Addiere auf beiden Seiten $7$.',
        fullSolution: 'Es folgt: $4x_1 = 4x_2$. Division durch 4 liefert unmittelbar: $x_1 = x_2$. Damit ist $f$ nach Definition injektiv.',
        finalResult: 'Da aus $f(x_1) = f(x_2)$ zwingend $x_1 = x_2$ folgt, ist $f$ injektiv.',
      },
    },
  ],
};
