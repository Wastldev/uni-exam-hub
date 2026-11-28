import { ExamTopic } from '../types';

export const topic10FormaleSprachenAutomaten: ExamTopic = {
  id: 'inf-10-formale-sprachen-automaten',
  number: 10,
  title: 'Theoretische Informatik: Formale Sprachen & Automatentheorie',
  subtitle: 'Chomsky-Hierarchie (Typ 0–3), Wortproblem, NEA/DEA, Potenzautomaten (Myhill), Minimalautomat, Mealy/Moore & Kellerautomaten',
  sourcePdf: 'einf1-9-formale-sprachen.pdf & einf1-10-automaten.pdf',
  slideRange: 'Folien 335–419',
  estimatedMinutes: 85,
  summary:
    'Formale Sprachen und Regelsysteme (noethersch/terminierend, konfluent), Chomsky-Grammatiken G=(V,Σ,P,S) und Syntaxbäume, die Chomsky-Hierarchie (Typ 0 bis Typ 3) und das Wortproblem, Endliche Automaten (NEA vs. DEA, ε-Elimination, Fangzustand TRAP), Potenzautomatenkonstruktion nach Myhill, Minimalautomaten-Algorithmus, Mealy- vs. Moore-Automaten sowie Kellerautomaten (PDA) für kontextfreie Sprachen.',
  sections: [
    {
      id: 'inf-10-s1',
      title: '1. Formale Sprachen, Regelsysteme & Chomsky-Grammatiken',
      badge: 'Definition',
      content:
        '### Grundbegriffe (Folien 337–347)\n' +
        '- **Alphabet $\\mathcal{A}$ bzw. $\\Sigma$:** Endlicher Zeichenvorrat. Das **leere Wort** wird mit **$\\varepsilon$** bezeichnet.\n' +
        '- **Formale Sprache $L \\subseteq \\Sigma^*$:** Eine Teilmenge der Wörter über einem Alphabet $\\Sigma$.\n' +
        '- **Zwei Ansätze für Regelsysteme (Produktionen $\\mathcal{P}$):**\n' +
        '  1. **Induktiver Ansatz (Erzeugung):** Ausgehend von einem Startsymbol werden durch Regeln gültige Wörter der Sprache erzeugt (Grammatiken).\n' +
        '  2. **Reduktiver Ansatz (Erkennung):** Ein gegebenes Wort wird durch Regeln schrittweise auf $\\varepsilon$ reduziert (z. B. Klammerprüfung $\\mathcal{P} = \\{() \\to \\varepsilon\\}$ oder Zeichenzählen $\\mathcal{P} = \\{OL \\to \\varepsilon, LO \\to \\varepsilon\\}$).\n' +
        '- **Zwei zentrale Eigenschaften von Regelsystemen (Folie 347):**\n' +
        '  - **Noethersch (terminierend, nach Emmy Noether):** Es gibt **keine unendliche Ableitungsfolge** $u_0 \\Rightarrow u_1 \\Rightarrow u_2 \\Rightarrow \\dots$ (jede Ersetzung kommt nach endlich vielen Schritten zum Ende).\n' +
        '  - **Konfluent (Determiniertheit des Ergebnisses):** Wenn aus einem Wort $u$ auf verschiedenen Wegen $u \\stackrel{*}{\\Rightarrow} v$ und $u \\stackrel{*}{\\Rightarrow} w$ abgeleitet werden kann, existiert immer ein gemeinsames Wort $x$ mit $v \\stackrel{*}{\\Rightarrow} x$ und $w \\stackrel{*}{\\Rightarrow} x$ (die Reihenfolge der Regelanwendungen ist für das Endergebnis egal!).\n\n' +
        '### Formale Definition: Chomsky-Grammatik (Folie 351)\n' +
        'Eine **Chomsky-Grammatik** (Phrasenstrukturgrammatik) ist ein **4-Tupel $G = (V, \\Sigma, \\mathcal{P}, S)$**:\n' +
        '- **$V$:** Endliche Menge der **Nonterminale (Variablen / Hilfszeichen)**, meist Großbuchstaben $A, B, C, S$.\n' +
        '- **$\\Sigma$:** Endliches **Terminalalphabet** mit **$V \\cap \\Sigma = \\emptyset$** (aus Terminalen bestehen die fertigen Wörter).\n' +
        '- **$\\mathcal{P} \\subseteq (V \\cup \\Sigma)^+ \\times (V \\cup \\Sigma)^*$:** Endliche Menge von **Produktionen (Regeln)**.\n' +
        '- **$S \\in V$:** **Startsymbol (Axiom)**.',
      keyTakeaway: 'Klausurfalle Syntaxbaum & Punkt-vor-Strich (Folien 352–355): Die kontextfreie Grammatik P = {S -> (S+S) | S+S | (S*S) | S*S | a} ist zwar noethersch, aber mehrdeutig! Für das Wort (a+a)*a+a existieren zwei verschiedene Ableitungsbäume (einmal wird zuerst + und dann * gerechnet, einmal umgekehrt), weil die einfache Regel S -> S+S die Operatorpräzedenz („Punkt vor Strich“) nicht erzwingt!'
    },
    {
      id: 'inf-10-s2',
      title: '2. Die Chomsky-Hierarchie (Typ 0 bis Typ 3) & das Wortproblem',
      badge: 'Kernaussage',
      content:
        'Es gilt die echte Teilmengenbeziehung: **$\\text{Typ 3} \\subsetneq \\text{Typ 2} \\subsetneq \\text{Typ 1} \\subsetneq \\text{Typ 0}$**.\n' +
        '*(Notation: $A, B \\in V$, $u \\in \\Sigma^*$, $\\alpha, \\beta, \\gamma \\in (V \\cup \\Sigma)^*$)*\n' +
        '> **Leitsatz (Folie 365):** *Grammatiken erzeugen (die Wörter einer) Sprache — Automaten verarbeiten/konsumieren (die Wörter einer) Sprache.*',
      table: {
        headers: ['Typ', 'Name der Sprache / Grammatik', 'Erlaubte Regelform(en)', 'Zugehöriger Automat', 'Entscheidbarkeit des Wortproblems (Folie 363)'],
        rows: [
          ['Typ 3', 'Regulär', 'Rechtslinear: A -> uB oder A -> u (bzw. linkslinear: A -> Bu oder A -> u). Fast-buchstabierend: u ∈ Σ ∪ {ε}', 'Endlicher Automat (DEA / NEA)', 'In O(n) mit konstantem Platz O(1) entscheidbar!'],
          ['Typ 2', 'Kontextfrei', 'A -> α (linke Seite ist immer genau EIN Nonterminal A ∈ V, unabhängig vom Kontext)', 'Kellerautomat (PDA, Endlicher Automat + Stack)', 'In O(n^3) (CYK) bzw. O(n^2.4) (Valiant) entscheidbar'],
          ['Typ 1', 'Kontextsensitiv (1b) / Monoton (1a)', '1a Monoton: α -> β mit |α| <= |β| (Wort wird nie kürzer!). 1b Kontextsensitiv: αAβ -> αγβ mit |γ| >= 1 (Ausnahme: S -> ε falls S nie rechts steht)', 'Linear beschränkter Automat (LBA)', 'Entscheidbar, aber sehr komplex (PSPACE)'],
          ['Typ 0', 'Rekursiv aufzählbar (Phrasenstruktur)', 'Beliebige Regeln α -> β (insb. αAβ -> γ, auch Verkürzungen erlaubt)', 'Turing-Maschine (TM)', 'Im Allgemeinen UNENTSCHEIDBAR (Halteproblem)!']
        ]
      },
      keyTakeaway: 'Praxis-Beobachtung zu Programmiersprachen (Folie 362/364): Das Wortproblem (= Parserproblem) fragt: „Ist das Wort w in L(G) enthalten?“ (z. B. „Ist p ein gültiges C-Programm?“). Programmiersprachen haben zwar kontextsensitive Aspekte (z. B. muss eine Variable vor ihrer Nutzung deklariert sein), da Typ-1-Grammatiken aber unhandlich und langsam sind, nutzen Compiler kontextfreie Grammatiken (Typ 2) + ein paar Zusatzregeln!'
    },
    {
      id: 'inf-10-s3',
      title: '3. Endliche Automaten: NEA, DEA, ε-Elimination & Potenzautomat (Myhill)',
      badge: 'Algorithmus',
      content:
        '### Formale Definition: Endlicher Automat (Folie 371 & 380)\n' +
        'Ein **(nichtdeterministischer) endlicher Automat (NEA / EA)** ist ein **5-Tupel $A = (Q, \\Sigma, \\delta, q_0, F)$**:\n' +
        '- **$Q$:** Endliche Menge von Zuständen | **$\\Sigma$:** Eingabealphabet | **$q_0 \\in Q$:** Startzustand | **$F \\subseteq Q$:** Menge der akzeptierenden Endzustände (im Diagramm: **Doppelkreis**).\n' +
        '- **$\\delta \\subseteq Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\times Q$:** Übergangsrelation.\n' +
        '- **Akzeptierte Sprache:** $L(A) = \\{w \\in \\Sigma^* \\mid \\exists q \\in F \\text{ mit } (q_0, w, q) \\in \\delta^*\\}$.\n' +
        '- **Buchstabierend:** Ein EA **ohne Spontanübergänge ($\\varepsilon$-Übergänge)** heißt *buchstabierend*.\n' +
        '  - *Elimination von $\\varepsilon$-Übergängen (Folie 378):* Wenn $p \\stackrel{\\varepsilon}{\\to} r \\stackrel{a}{\\to} s$, fügt man direkt die Kante $p \\stackrel{a}{\\to} s$ hinzu. Wenn von einem Zustand $q$ über reine $\\varepsilon$-Kanten ein Endzustand erreichbar ist, wird **$q$ selbst ebenfalls zum Endzustand**!\n' +
        '- **Deterministischer Endlicher Automat (DEA, Folie 380):** Buchstabierend, und $\\delta: Q \\times \\Sigma \\to Q$ ist eine (partielle) Funktion (pro Zustand und Zeichen **höchstens ein** Folgezustand). Ist $\\delta$ total definiert (für jedes Paar $(q, a)$ existiert genau ein Übergang), heißt der DEA **vollständig**. Unvollständige DEAs macht man durch Einfügen eines **Fangzustands $X$ („TRAP“)** vollständig, in den alle fehlenden Pfeile zeigen.\n\n' +
        '### Potenzautomatenkonstruktion nach Myhill (NEA $\\to$ DEA, Folien 384–390)\n' +
        '**Hauptsatz:** Zu jeder regulären Sprache (und jedem NEA $A\'$) gibt es einen äquivalenten vollständigen DEA $A$ mit $L(A) = L(A\')$.\n' +
        '- **Idee:** Jeder Zustand des neuen DEA $A$ ist eine **Teilmenge von $Q\'$** (ein Element der Potenzmenge $\\mathfrak{P}(Q\')$), die alle Zustände enthält, in denen der NEA nach Lesen der bisherigen Eingabe gleichzeitig sein kann.\n' +
        '- **Tabellen-Algorithmus (Folien 388–390):**\n' +
        '  1. Starte in Zeile 1 mit der Menge $\\{q_0\'\\}$ der Anfangszustände.\n' +
        '  2. Trage für jedes Eingabezeichen $a, b \\in \\Sigma$ die Vereinigungsmenge aller von der aktuellen Zeilenmenge aus mit $a$ bzw. $b$ erreichbaren Zustände ein.\n' +
        '  3. Jede neu entstehende Zustandsmenge (auch die leere Menge $\\{\\} = \\text{TRAP}$) wird als neue Zeile angefügt, bis keine neuen Mengen mehr entstehen.\n' +
        '  4. **Endzustände von $A$:** Alle Teilmengen $P \\subseteq Q\'$, die **mindestens einen alten Endzustand aus $F\'$ enthalten** ($P \\cap F\' \\neq \\emptyset$).',
      table: {
        headers: ['DEA-Zustand (Teilmenge von Q\')', 'Übergang bei a', 'Übergang bei b', 'Endzustand? (F\' = {q4\'})'],
        rows: [
          ['q0 = {q0\'} (Start)', '{q1\', q3\'} (= q1)', '{} (TRAP)', 'Nein'],
          ['q1 = {q1\', q3\'}', '{} (TRAP)', '{q2\', q3\', q4\'} (= q2)', 'Nein'],
          ['q2 = {q2\', q3\', q4\'}', '{q4\'} (= q3)', '{q4\'} (= q3)', 'JA! (enthält q4\')'],
          ['q3 = {q4\'}', '{} (TRAP)', '{} (TRAP)', 'JA! (enthält q4\')']
        ]
      }
    },
    {
      id: 'inf-10-s4',
      title: '4. Mealy- vs. Moore-Automaten & Minimalautomaten-Algorithmus',
      badge: 'Algorithmus',
      content:
        '### A) Automaten mit Ausgabe (Transduktoren): Mealy vs. Moore (Folien 391–397)\n' +
        'Ein Automat mit Ausgabe $A = (Q, \\Sigma, \\delta, q_0, F, \\Gamma, g)$ übersetzt eine Eingabezeichenkette in eine Ausgabezeichenkette über $\\Gamma$:\n' +
        '- **Mealy-Automat:** Die Ausgabe hängt vom **aktuellen Zustand UND vom gelesenen Eingabezeichen** ab: **$g: Q \\times \\Sigma \\to \\Gamma$** (Ausgabe steht an den **Pfeilen/Kanten**, z. B. $a / \\gamma_0$).\n' +
        '- **Moore-Automat:** Die Ausgabe hängt **NUR vom aktuellen Zustand** ab: **$g: Q \\to \\Gamma$** (Ausgabe steht **im Zustandskreis**, z. B. $q_0 / \\gamma_0$).\n' +
        '- **Umwandlung Moore $\\to$ Mealy (Folie 395):** Struktur bleibt gleich; das Ausgabesymbol jedes Zielzustands wird einfach in alle in ihn **eingehenden Übergänge (Kanten)** verschoben.\n' +
        '- **Umwandlung Mealy $\\to$ Moore (Folie 396/397):** Hat ein Zustand mehrere eingehende Pfeile mit *unterschiedlichen* Ausgabesymbolen (z. B. $q_1$ wird sowohl mit $/\\gamma_0$ als auch mit $/\\gamma_2$ erreicht), muss er **in mehrere Zustände ($q_1 / \\gamma_0$ und $q_1\' / \\gamma_2$) aufgespalten** werden! Anschließend wird die Ausgabe von der Kante in den Zielzustand verschoben.\n\n' +
        '### B) Algorithmus zur Konstruktion des Minimalautomaten (Folien 398–404)\n' +
        'Ein **Minimalautomat** ist ein vollständiger DEA, von dem kein Zustand mehr entfernt/verschmolzen werden kann, ohne die akzeptierte Sprache zu ändern:\n' +
        '1. **Halbmatrix (Treppentabelle) aufstellen:** Für alle ungleichen Zustandspaare $(z, z\')$ mit $z \\neq z\'$.\n' +
        '2. **Basismarkierung (Schritt 2):** Markiere (`✗`) alle Paare $(z, z\')$, bei denen **genau einer ein Endzustand ist und der andere nicht** ($z \\in F \\land z\' \\notin F$ oder umgekehrt).\n' +
        '3. **Iteratives Markieren (Schritt 3):** Prüfe für jedes noch **unmarkierte** Paar $(z, z\')$ und jedes Zeichen $a \\in \\Sigma$, ob das Folgepaar $\\{\\delta(z, a), \\delta(z\', a)\\}$ in der Tabelle **bereits markiert (`✗`)** ist. Wenn ja, markiere auch $(z, z\')$! Wiederhole dies, bis keine neue Markierung mehr hinzukommt.\n' +
        '4. **Verschmelzen (Schritt 4):** Alle am Ende **unmarkiert gebliebenen Paare** sind äquivalent und werden jeweils zu einem einzigen Zustand verschmolzen!\n' +
        '   - *Vorlesungsbeispiel (Folien 399–404):* Im 5-Zustands-Automaten für $L = \\{x \\in \\{0,1\\}^* \\mid 00 \\text{ kommt in } x \\text{ vor}\\}$ bleiben am Ende genau die Paare **$(q_0, q_2)$** und **$(q_1, q_3)$** unmarkiert $\\implies$ Verschmelzung liefert den Minimalautomaten mit nur **3 Zuständen** ($p_{0a} = \\{q_0, q_2\\}$, $p_{0b} = \\{q_1, q_3\\}$, $p_1 = \\{q_4\\}$).'
    },
    {
      id: 'inf-10-s5',
      title: '5. Grenzen von DEAs & Kellerautomaten (Pushdown Automata)',
      badge: 'Klausurfalle',
      content:
        '### Warum reicht ein DEA nicht für alle Sprachen? (Folien 406–408)\n' +
        'Ein DEA hat nur ein **endliches Gedächtnis** (beschränkt durch die feste Zahl seiner Zustände $|Q|$).\n' +
        '- **$L_A = \\{w \\in \\{a\\}^* \\mid w \\text{ enthält gerade Anzahl von } a\\}$:** **Regulär (Typ 3)!** Ein DEA mit nur **2 Zuständen** ($q_0$ = gerade, $q_1$ = ungerade) reicht völlig, da man nur $\\text{mod } 2$ mitzählen muss.\n' +
        '- **$L_B = \\{w \\in \\{a, b\\}^* \\mid w \\text{ enthält gleiche Anzahl von } a \\text{ und } b\\}$** (oder beliebig tief verschachtelte Klammern $[\\dots]$): **NICHT regulär (sondern Typ 2, kontextfrei)!** Man müsste sich beliebig viele vorangegangene $a$ merken, was jedes endliche Zustandsgedächtnis sprengt (*Pumping-Lemma*).\n\n' +
        '### Formale Definition: Kellerautomat (PDA, Folien 409–418)\n' +
        'Man erweitert den endlichen Automaten um einen unbegrenzten **Stack (Keller / Stapelspeicher, LIFO)**:\n' +
        '$$K = (Q, \\Sigma, \\Gamma, \\delta, q_0, \\$, F)$$\n' +
        '- **$\\Gamma$:** Kelleralphabet | **$\\$ \\in \\Gamma$** (oft auch $\\#$): **Kellerbodenzeichen** (liegt zu Beginn allein im Keller).\n' +
        '- **Übergang $(q, a, x, q\', y) \\in \\delta$:** Wenn der Automat im Zustand $q$ ist, das Eingabezeichen $a \\in \\Sigma \\cup \\{\\varepsilon\\}$ liest UND das **oberste Kellerzeichen (links!) gleich $x \\in \\Gamma$** ist, konsumiert er $a$ und $x$, wechselt nach $q\'$ und legt das Wort $y \\in \\Gamma^*$ oben (links) auf den Keller. *(Wichtig: Auch bei $\\varepsilon$-Übergängen wird das oberste Kellerzeichen gelesen; ist der Keller komplett leer, stoppt der Automat!)*\n' +
        '- **Konfiguration $(q, w, \\gamma)$:** Aktueller Gesamtzustand aus **(1) Zustand $q \\in Q$**, **(2) noch zu lesendem Restwort $w \\in \\Sigma^*$** und **(3) aktuellem Kellerinhalt $\\gamma \\in \\Gamma^*$**.\n' +
        '- **Zwei äquivalente Akzeptanzarten (Folie 414/415):**\n' +
        '  1. **Akzeptanz mit Endzustand $L_f(K)$:** Eingabe ist komplett gelesen ($\\varepsilon$) und Automat steht in einem Endzustand $q\' \\in F$ (Kellerinhalt egal).\n' +
        '  2. **Akzeptanz mit leerem Keller $L_s(K)$:** Eingabe ist komplett gelesen ($\\varepsilon$) und im Keller liegt nur noch das Bodenzeichen $\\$$ (bzw. Keller ist geleert, Zustand $q \\in Q$ egal). Beide Akzeptanzarten lassen sich ineinander umwandeln und akzeptieren genau die **kontextfreien Sprachen (Typ 2)**!',
      codeBlocks: [
        {
          language: 'text',
          title: 'Vorlesungsbeispiel (Folien 417/418): Klammerprüfung mit Kellerautomat K',
          code: `Regeln: δ = { (q, '[', γ, q, '['γ),   // Öffnende Klammer '[' auf den Keller legen (Push)
              (q, ']', '[', q, ε) }   // Schließende Klammer ']' löscht '[' vom Keller (Pop)

1) Eingabe "[[[][[]]]]" -> WIRD AKZEPTIERT (am Ende w = ε und Keller = $):
   (q, [[[][[]]]], $) ⊢³ (q, ][[]]]], [[[$) ⊢ (q, [[]]]], [[$) ⊢² (q, ]]]], [[[[$) ⊢⁴ (q, ε, $) ✓

2) Eingabe "[[[]][]" -> ABGELEHNT (Eingabe zu Ende, aber noch '[' im Keller!):
   (q, [[[]][], $) ⊢³ (q, ]][], [[[$) ⊢² (q, [], [$) ⊢ (q, ], [[$) ⊢ (q, ε, [$) ✗

3) Eingabe "[[]]][" -> ABGELEHNT (Keller ist bei '$' angelangt, obwohl noch '][]' übrig ist!):
   (q, [[]]][], $) ⊢² (q, ]]][], [[$) ⊢² (q, ][], $) ✗ (blockiert, da ']' ein '[' im Keller verlangt!)`
        }
      ]
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-10-1',
      tag: 'Formale Sprachen',
      question: 'Wann heißt ein Regelsystem (a) noethersch (terminierend) und wann (b) konfluent?',
      answer: '- **(a) Noethersch (terminierend):** Es existiert **keine unendliche Ableitungsfolge** $u_0 \\Rightarrow u_1 \\Rightarrow u_2 \\Rightarrow \\dots$\n- **(b) Konfluent:** Wenn $u \\stackrel{*}{\\Rightarrow} v$ und $u \\stackrel{*}{\\Rightarrow} w$, dann existiert immer ein gemeinsames Wort $x$ mit $v \\stackrel{*}{\\Rightarrow} x$ und $w \\stackrel{*}{\\Rightarrow} x$ (Reihenfolge der Regelanwendung ist egal).'
    },
    {
      id: 'fc-inf-10-2',
      tag: 'Chomsky-Hierarchie',
      question: 'Nenne die 4 Typen der Chomsky-Hierarchie mit Sprachname, Regelform, zugehörigem Automaten und Entscheidbarkeit des Wortproblems!',
      answer: '- **Typ 3 (regulär):** $A \\to uB \\mid u$ | **Endlicher Automat (DEA/NEA)** | Wortproblem in $\\mathcal{O}(n)$ mit $\\mathcal{O}(1)$ Platz\n- **Typ 2 (kontextfrei):** $A \\to \\alpha$ | **Kellerautomat (PDA)** | Wortproblem in $\\mathcal{O}(n^3)$ bzw. $\\mathcal{O}(n^{2,4})$\n- **Typ 1 (kontextsensitiv/monoton):** $|\\alpha| \\le |\\beta|$ bzw. $\\alpha A \\beta \\to \\alpha \\gamma \\beta$ | **Linear beschränkter Automat** | entscheidbar, sehr komplex\n- **Typ 0 (rekursiv aufzählbar):** beliebige Regeln | **Turing-Maschine** | im Allgemeinen **unentscheidbar**'
    },
    {
      id: 'fc-inf-10-3',
      tag: 'Endliche Automaten',
      question: 'Welche Sprache akzeptiert der Automat auf Folie 375 (q0 --a--> q1 (Schleife a) --b--> q2 <--b--> q3 (Endzustand))?',
      answer: '$$L(A) = \\{a^n b^{2m} \\mid n, m \\ge 1\\}$$\n(Mindestens ein $a$, gefolgt von einer positiven **geraden** Anzahl von $b$s, da $q_2$ für ungerade viele $b$ und der Endzustand $q_3$ für gerade viele $b$ steht.)'
    },
    {
      id: 'fc-inf-10-4',
      tag: 'Potenzautomat',
      question: 'Wozu dient die Potenzautomatenkonstruktion nach Myhill und welche Zustände des neuen DEA werden zu Endzuständen?',
      answer: 'Sie wandelt jeden buchstabierenden **NEA $A\'$** konstruktiv in einen **äquivalenten DEA $A$** mit $L(A) = L(A\')$ um.\nDie Zustände von $A$ sind Teilmengen $P \\subseteq Q\'$. **Endzustände von $A$** sind alle Teilmengen $P$, die **mindestens einen Endzustand des NEA $A\'$ enthalten** ($P \\cap F\' \\neq \\emptyset$).'
    },
    {
      id: 'fc-inf-10-5',
      tag: 'Mealy & Moore',
      question: 'Worin unterscheiden sich Mealy- und Moore-Automaten formal und was muss man bei der Umwandlung Mealy -> Moore beachten?',
      answer: '- **Mealy:** Ausgabe hängt von **Zustand UND Eingabe** ab ($g: Q \\times \\Sigma \\to \\Gamma$, steht an den **Kanten**).\n- **Moore:** Ausgabe hängt **nur vom Zustand** ab ($g: Q \\to \\Gamma$, steht **im Zustand**).\n- **Mealy $\\to$ Moore:** Hat ein Zustand eingehende Pfeile mit *verschiedenen* Ausgabesymbolen, muss er in mehrere Zustände (einen pro Ausgabesymbol) **aufgespalten** werden!'
    },
    {
      id: 'fc-inf-10-6',
      tag: 'Minimalautomat',
      question: 'Wie funktioniert der Tabellen-Algorithmus zur Konstruktion eines Minimalautomaten in 4 Schritten?',
      answer: '1. Tabelle aller Zustandspaare $(z, z\')$ mit $z \\neq z\'$ aufstellen (DEA muss vollständig sein).\n2. Alle Paare mit **genau einem Endzustand** markieren (`✗`).\n3. Iterativ jedes unmarkierte Paar $(z, z\')$ markieren, das mit irgendeinem $a \\in \\Sigma$ in ein **bereits markiertes Paar** $\\{\\delta(z,a), \\delta(z\',a)\\}$ übergeht.\n4. Alle am Ende **unmarkierten Paare** jeweils zu einem Zustand **verschmelzen**.'
    },
    {
      id: 'fc-inf-10-7',
      tag: 'Kellerautomat',
      question: 'Woraus besteht eine Konfiguration (q, w, γ) eines Kellerautomaten und warum kann ein DEA die Sprache L_B = {w ∈ {a,b}^* | #a = #b} nicht erkennen, ein Kellerautomat aber schon?',
      answer: '- **Konfiguration $(q, w, \\gamma)$:** Aktueller Zustand $q$, noch zu lesende Eingabe $w$, aktueller Kellerinhalt $\\gamma$ (oberstes Element steht links).\n- Ein DEA hat nur endlich viele Zustände und kann nicht beliebig weit zählen. Ein **Kellerautomat** nutzt seinen unbegrenzten **Stack (Keller)** als Zähler.'
    }
  ],
  quiz: [
    {
      id: 'q-inf-10-1',
      question: 'Welche Aussage zur Chomsky-Hierarchie und dem Wortproblem ist laut Vorlesung (Folien 357–363) KORREKT?',
      options: [
        'Für Typ-0-Grammatiken ist das Wortproblem immer in O(n) entscheidbar.',
        'Es gilt Typ 0 ⊊ Typ 1 ⊊ Typ 2 ⊊ Typ 3.',
        'Für reguläre Grammatiken (Typ 3) ist das Wortproblem in O(n) mit konstantem Platz entscheidbar, für kontextfreie Grammatiken (Typ 2) in O(n³) bzw. O(n²·⁴).',
        'Bei einer kontextfreien Grammatik (Typ 2) dürfen auf der linken Regelseite beliebig viele Terminale und Nonterminale stehen.'
      ],
      correctIndex: 2,
      explanation: 'Es gilt Typ 3 ⊊ Typ 2 ⊊ Typ 1 ⊊ Typ 0. Typ-3-Sprachen werden von endlichen Automaten in Linearzeit O(n) mit konstantem Speicher O(1) erkannt; Typ-2-Sprachen (linke Seite genau ein Nonterminal A -> α) in O(n³) (CYK) bzw. O(n^2.4) (Valiant).'
    },
    {
      id: 'q-inf-10-2',
      question: 'Welche der Wörter {a, b, ab, abc, abba, acab, acac, acaba, ababbaab} akzeptiert der Automat auf Folie 376 (Start q0 --a--> q1 --b--> q3(Endzustand); zusätzlich q1 --c--> q0, q3 --a--> q2, q2 --c--> q0 und q2 --a,b--> q1)?',
      options: [
        'Nur "a" und "b"',
        '"ab", "acab" und "ababbaab"',
        '"abc", "abba" und "acac"',
        'Gar keines der genannten Wörter'
      ],
      correctIndex: 1,
      explanation: 'Prüfung am Graphen von Folie 376: (1) "ab": q0 -a-> q1 -b-> q3 (Endzustand!). (2) "acab": q0 -a-> q1 -c-> q0 -a-> q1 -b-> q3 (Endzustand!). (3) "ababbaab": q0 -a-> q1 -b-> q3 -a-> q2 -b-> q1 -b-> q3 -a-> q2 -a-> q1 -b-> q3 (Endzustand!). Alle anderen enden nicht in q3.'
    },
    {
      id: 'q-inf-10-3',
      question: 'Welche Ausgabe produziert der Mealy-Automat auf Folie 393 (q0 -a/γ0-> q1, q0 -b/γ2-> q1; q1 -a/γ1-> q2, q1 -b/γ0-> q0; q2 -a/γ0-> q0, q2 -b/γ1-> q2) ab Startzustand q0 für das Eingabewort "abba"?',
      options: [
        'γ₀ γ₀ γ₂ γ₁ (Endzustand q₂)',
        'γ₁ γ₁ γ₀ γ₂ (Endzustand q₀)',
        'γ₀ γ₁ γ₁ γ₀ (Endzustand q₁)',
        'γ₂ γ₀ γ₀ γ₁ (Endzustand q₂)'
      ],
      correctIndex: 0,
      explanation: 'Schrittweise Verfolgung ab q0 für "abba": 1) "a" in q0 -> wechselt nach q1, Ausgabe γ₀. 2) "b" in q1 -> wechselt nach q0, Ausgabe γ₀. 3) "b" in q0 -> wechselt nach q1, Ausgabe γ₂. 4) "a" in q1 -> wechselt nach q2, Ausgabe γ₁. Gesamtausgabe: γ₀ γ₀ γ₂ γ₁.'
    },
    {
      id: 'q-inf-10-4',
      question: 'Warum akzeptiert der Klammer-Kellerautomat von Folie 417/418 die Eingabe "[[]]][" NICHT?',
      options: [
        'Weil am Ende noch öffnende Klammern im Keller übrig bleiben.',
        'Weil nach dem Lesen des Präfixes "[[]]" der Keller bereits wieder auf das Bodenzeichen "$" geleert ist und für das nächste Zeichen "]" kein "[" mehr im Keller liegt (der Automat blockiert bei Restwort "][]").',
        'Weil ein Kellerautomat grundsätzlich maximal 4 Zeichen verarbeiten kann.',
        'Weil das Wort ungerade Länge hat.'
      ],
      correctIndex: 1,
      explanation: 'Laut Folie 418 ergibt sich: (q, [[]]][], $) ⊢² (q, ]]][], [[$) ⊢² (q, ][], $). An dieser Stelle ist das oberste Kellerzeichen "$", aber für "]" existiert nur die Regel (q, ], [, q, ε). Der Automat stoppt vorzeitig, obwohl noch "][]" zu lesen wäre.'
    }
  ]
};
