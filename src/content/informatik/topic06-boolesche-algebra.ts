import { ExamTopic } from '../types';

export const topic06BoolescheAlgebra: ExamTopic = {
  id: 'inf-06-boolesche-algebra',
  number: 6,
  title: 'Boolesche Algebra, Aussagenlogik & KV-Diagramme',
  subtitle: 'Aussagenlogik, Axiome & Theoreme (De Morgan, Absorption), KDNF/KKNF, Gray-Code & KV-Minimierung',
  sourcePdf: 'einf1-6-digitaltechnik-schaltungen.pdf (Teil 1) & 01_INF_FFI_Übungsblatt_Logik_26.pdf',
  slideRange: 'Folien 156–224 + Übungsblatt Logik',
  estimatedMinutes: 75,
  summary:
    'Aussagenlogik und Wahrheitstabellen (Negation, Konjunktion, Disjunktion, Implikation, Äquivalenz, XOR), Schaltalgebra-Axiome und Beweise (Idempotenz, Absorption, De Morgan), CMOS-Gatteraufbau (NAND/NOR), kanonische Normalformen (KDNF/Minterme & KKNF/Maxterme), Gray-Code und Schaltungsminimierung mit Karnaugh-Veitch-Diagrammen (KV-Maps) inklusive sämtlicher Lösungen zum Übungsblatt Logik.',
  sections: [
    {
      id: 'inf-06-s1',
      title: '1. Aussagenlogik & die 16 zweistelligen Booleschen Funktionen',
      badge: 'Definition',
      content:
        'In der zweiwertigen Booleschen Algebra (Aussagenlogik) hat jede Variable nur die Werte **WAHR (`1`)** oder **FALSCH (`0`)**.\n' +
        '- Eine **$n$-stellige Boolesche Funktion** $f: B^n \\to B$ mit $B = \\{0, 1\\}$ hat in ihrer Wahrheitstabelle genau **$2^n$ Zeilen (Einträge)**.\n' +
        '- Da in jeder der $2^n$ Zeilen entweder `0` oder `1` als Ergebnis stehen kann, gibt es genau **$2^{(2^n)}$ verschiedene $n$-stellige Boolesche Funktionen**!\n' +
        '  - $n = 0$ (Konstanten `0` und `1`): $2^{2^0} = 2$ Funktionen\n' +
        '  - $n = 1$ (`0`, `1`, Identität $a$, Negation $\\neg a$): $2^{2^1} = 4$ Funktionen\n' +
        '  - $n = 2$: $2^{2^2} = 2^4 = \\mathbf{16}$ Funktionen\n' +
        '  - $n = 3$: $2^{2^3} = 2^8 = \\mathbf{256}$ Funktionen | $n = 4$: $2^{16} = \\mathbf{65536}$ Funktionen',
      table: {
        headers: ['a', 'b', 'Konjunktion (a ∧ b)', 'Disjunktion (a ∨ b)', 'Implikation (a ⇒ b)', 'Äquivalenz (a ⇔ b)', 'Exklusiv-Oder (a ⊕ b)'],
        rows: [
          ['0', '0', '0', '0', '1', '1', '0'],
          ['0', '1', '0', '1', '1', '0', '1'],
          ['1', '0', '0', '1', '0', '0', '1'],
          ['1', '1', '1', '1', '1', '1', '0']
        ]
      },
      keyTakeaway: 'Klausur-Merksatz zur Implikation (a => b = ¬a ∨ b): „Wenn der Dozent krank ist (a), fällt die Vorlesung aus (b).“ Die Aussage a => b ist NUR DANN FALSCH (0), wenn die Voraussetzung a WAHR (1) ist, die Folgerung b aber FALSCH (0) ist! Aus etwas Falschem (a=0) darf Beliebiges folgen (Aussage bleibt wahr = 1).'
    },
    {
      id: 'inf-06-s2',
      title: '2. Axiome, Theoreme & Algebraische Beweise',
      badge: 'Merksatz',
      content:
        'Durch das **Dualitätsprinzip** erhält man aus jedem Gesetz das komplementäre Gesetz, indem man $\\land$ und $\\lor$ (bzw. $\\cdot$ und $+$) sowie $0$ und $1$ vertauscht.',
      table: {
        headers: ['Gesetz / Regel', 'UND-Form (Konjunktion)', 'ODER-Form (Disjunktion)'],
        rows: [
          ['Kommutativität (Axiom)', 'a ∧ b = b ∧ a', 'a ∨ b = b ∨ a'],
          ['Distributivität (Axiom)', 'a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c)', 'a ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c)'],
          ['Identität / Neutralelement (Axiom)', 'a ∧ 1 = a', 'a ∨ 0 = a'],
          ['Komplement (Axiom)', 'a ∧ ¬a = 0', 'a ∨ ¬a = 1'],
          ['Assoziativität (Theorem)', 'a ∧ (b ∧ c) = (a ∧ b) ∧ c', 'a ∨ (b ∨ c) = (a ∨ b) ∨ c'],
          ['Idempotenz (Theorem)', 'a ∧ a = a', 'a ∨ a = a'],
          ['Absorption (Theorem)', 'a ∧ (a ∨ b) = a', 'a ∨ (a ∧ b) = a'],
          ['De Morgansche Gesetze (Theorem)', '¬(a ∧ b) = ¬a ∨ ¬b', '¬(a ∨ b) = ¬a ∧ ¬b'],
          ['Involution / Doppelte Negation', '¬(¬a) = a', '—']
        ]
      },
      codeBlocks: [
        {
          language: 'text',
          title: 'Vorlesungsbeweise (Folien 173 & 174): Idempotenz & 1. Absorptionsgesetz',
          code: `Beweis Idempotenz (a ∧ a = a):
  a ∧ a = (a ∧ a) ∨ 0            [Identität / Neutralelement]
        = (a ∧ a) ∨ (a ∧ ¬a)     [Komplement: 0 = a ∧ ¬a]
        = a ∧ (a ∨ ¬a)           [Distributivgesetz]
        = a ∧ 1                  [Komplement: a ∨ ¬a = 1]
        = a                      [Identität]

Beweis 1. Absorptionsgesetz (a ∨ (a ∧ b) = a):
  a ∨ (a ∧ b) = (a ∧ 1) ∨ (a ∧ b)          [Identität]
              = a ∧ (1 ∨ b)                [Distributivgesetz]
              = a ∧ ((b ∨ ¬b) ∨ b)         [Komplement: 1 = b ∨ ¬b]
              = a ∧ ((b ∨ b) ∨ ¬b)         [Kommutativ- & Assoziativgesetz]
              = a ∧ (b ∨ ¬b)               [Idempotenz: b ∨ b = b]
              = a ∧ 1 = a                  [Komplement & Identität]`
        }
      ]
    },
    {
      id: 'inf-06-s3',
      title: '3. Logikgatter in CMOS: NAND, NOR & Vollständigkeit',
      badge: 'Kernaussage',
      content:
        '- **Schaltsymbole (Folie 179):** Nach **IEC** steht im Rechteck `1` für Puffer/NOT (mit Kreis), `&` für AND, `≥1` für OR und `=1` für XOR.\n' +
        '- **CMOS-Aufbauregel (Folien 187–189):**\n' +
        '  - **CMOS-NAND (4 Transistoren):** Oben (an $V_{DD}$) zwei **p-MOS parallel**, unten (an $\\text{GND}$) zwei **n-MOS in Reihe (seriell)**. Ausgang ist nur dann `0`, wenn $A=1$ UND $B=1$ (beide n-MOS leiten).\n' +
        '  - **CMOS-NOR (4 Transistoren):** Oben zwei **p-MOS in Reihe (seriell)**, unten zwei **n-MOS parallel**.\n' +
        '  - **Wichtig:** Standard-CMOS („n-MOS unten“) ist **immer invertierend**! Ein `AND`-Gatter wird in CMOS daher als **`NAND` + nachgeschaltetes `NOT`** (6 Transistoren) gebaut.\n' +
        '- **Universalgatter:** **NAND allein** (oder **NOR allein**) bildet ein vollständiges System, mit dem man **alle** anderen Gatter konstruieren kann:\n' +
        '  - `NOT(a)` $= a \\text{ NAND } a$ (beide Eingänge verbinden, da $a \\land a = a$)\n' +
        '  - `AND(a, b)` $= \\text{NOT}(a \\text{ NAND } b)$\n' +
        '  - `OR(a, b)` $= (\\text{NOT } a) \\text{ NAND } (\\text{NOT } b)$ (nach De Morgan: $\\overline{\\bar{a} \\cdot \\bar{b}} = a + b$)'
    },
    {
      id: 'inf-06-s4',
      title: '4. Kanonische Normalformen: KDNF (Minterme) & KKNF (Maxterme)',
      badge: 'Algorithmus',
      content:
        'Jede beliebige Wahrheitstabelle lässt sich systematisch als Boolesche Formel ablesen (Folien 200–206):\n\n' +
        '### 1. Kanonische Disjunktive Normalform (KDNF) — „Summe von Produkten“\n' +
        '- Man betrachtet alle Zeilen der Wahrheitstabelle, in denen das Ergebnis **`1` (WAHR)** ist.\n' +
        '- Für jede `1`-Zeile bildet man einen **Minterm** (UND-Verknüpfung aller $n$ Variablen): Steht in der Zeile eine `1`, nimmt man die Variable normal ($x$); steht dort eine `0`, nimmt man sie negiert ($\\bar{x}$).\n' +
        '- Alle Minterme werden mit **ODER ($+$ bzw. $\\lor$)** verknüpft.\n\n' +
        '### 2. Kanonische Konjunktive Normalform (KKNF, Shannons Satz) — „Produkt von Summen“\n' +
        '- Man betrachtet alle Zeilen der Wahrheitstabelle, in denen das Ergebnis **`0` (FALSCH)** ist.\n' +
        '- Für jede `0`-Zeile bildet man einen **Maxterm** (ODER-Verknüpfung aller $n$ Variablen): **Achtung, genau umgekehrt zur KDNF!** Steht in der Zeile eine **`0`**, nimmt man die Variable **nicht-negiert ($x$)**; steht dort eine **`1`**, nimmt man sie **negiert ($\\bar{x}$)** (damit der Maxterm für genau diese Belegung `0` wird!).\n' +
        '- Alle Maxterme werden mit **UND ($\\cdot$ bzw. $\\land$)** verknüpft.\n\n' +
        '**Vorlesungsbeispiel (Folien 200–201):** $f(a,b,c)$ ist `1` bei $(0,1,1), (1,0,1), (1,1,1)$:\n' +
        '- **KDNF (3 Minterme):** $f(a,b,c) = \\bar{a}bc + a\\bar{b}c + abc$\n' +
        '- **KKNF (5 Maxterme für die fünf `0`-Zeilen):** $f(a,b,c) = (a+b+c)(a+b+\\bar{c})(a+\\bar{b}+c)(\\bar{a}+b+c)(\\bar{a}+\\bar{b}+c)$'
    },
    {
      id: 'inf-06-s5',
      title: '5. Gray-Code & Karnaugh-Veitch-Diagramme (KV-Maps)',
      badge: 'Algorithmus',
      content:
        '### Gray-Code (Folien 208–209)\n' +
        'Beim **Gray-Code** (Frank Gray, 1953) sind alle Binärzahlen einer Länge $n$ so sortiert, dass sich von einer Zahl zur nächsten **immer genau ein einziges Bit ändert**.\n' +
        '- **2-Bit Gray-Code:** `00, 01, 11, 10` (Achtung: `11` steht VOR `10`!)\n' +
        '- **3-Bit Gray-Code (Spiegelungsmethode):** Nimm den 2-Bit-Code mit `0` davor (`000, 001, 011, 010`) und hänge den rückwärts gelesenen 2-Bit-Code mit `1` davor an (`110, 111, 101, 100`).\n\n' +
        '### KV-Diagramm-Minimierung (Folien 210–224)\n' +
        'Da die Achsen eines KV-Diagramms im **Gray-Code (`00, 01, 11, 10`)** beschriftet sind, unterscheiden sich benachbarte Felder (auch **über den linken/rechten sowie oberen/unteren Rand hinweg!**) nur in einer Variablen.\n' +
        '1. Trage alle `1`-Einträge (Minterme der KDNF) in das KV-Diagramm ein.\n' +
        '2. Bilde **möglichst große, rechteckige Blöcke** aus `1`en, deren **Seitenlängen Zweierpotenzen ($1, 2, 4, \\dots$)** sind. Blöcke dürfen sich überlappen und über die Ränder „herumwickeln“.\n' +
        '3. **Goldene Formel (Folie 222):** Ein Block der Größe **$2^k$** eliminiert genau $k$ Variablen und ergibt bei einer $n$-Input-Funktion einen Produktterm mit **$n - k$ Variablen** (es bleiben nur die Variablen stehen, die innerhalb des gesamten Blocks ihren Wert *nicht* ändern).\n' +
        '4. Die ODER-Verknüpfung aller Blöcke liefert die **minimierte DNF (minDNF)**. Klammert man anschließend noch über das Distributivgesetz aus (z. B. $b\\bar{c} + ab = b(\\bar{c} + a)$), spart man ein weiteres Gatter, verlässt aber die Normalform!',
      table: {
        headers: ['Vorlesungsbeispiel KV-Map', 'Gegebene Minterme (1-Felder)', 'Blöcke & Minimierte DNF (minDNF)'],
        rows: [
          ['Folie 219 (3 Variablen)', 'm(0,1,1) + m(1,0,1) + m(1,1,1) = a̅bc + ab̅c + abc', '2er-Block {011, 111} -> bc; 2er-Block {111, 101} -> ac => f = bc + ac'],
          ['Folie 221 (4 Variablen)', 'ab=01,11 bei cd=00 & cd=10 (4er-Block über Rand!) + ab=00,10 bei cd=01 (2er-Block über Rand!)', 'Roter 4er-Block (2^2=4 -> 4-2=2 Var.): b·d̅. Grüner 2er-Block (2^1=2 -> 3 Var.): b̅·c̅·d => f = bd̅ + b̅c̅d'],
          ['Folie 223/224 (Übung)', 'f(a,b,c) = a̅bc̅ + abc + abc̅ -> 1en bei (0,1,0), (1,1,1), (1,1,0)', 'Grüner 2er-Block {(0,1,0),(1,1,0)} = bc̅; Roter 2er-Block {(1,1,0),(1,1,1)} = ab => minDNF: bc̅ + ab = b(c̅ + a)']
        ]
      }
    },
    {
      id: 'inf-06-s6',
      title: '6. Komplettlösungen zum Übungsblatt „Aussagenlogik Teil 1“ (J. Lorencka)',
      badge: 'Übung',
      content:
        'Hier sind die vollständigen Musterlösungen zu deinem Datei-Upload `01_INF_FFI_Übungsblatt_Logik_26.pdf`:\n\n' +
        '### Aufgabe 1 ($A$: „Es ist eiskalt“, $B$: „Es schneit“)\n' +
        '- **a)** „Es ist nicht eiskalt und es schneit nicht.“ $\\implies \\neg A \\land \\neg B$ (oder $\\neg(A \\lor B)$)\n' +
        '- **b)** „Es ist eiskalt, aber es schneit nicht.“ („aber“ entspricht logisch „und“!) $\\implies A \\land \\neg B$\n' +
        '- **c)** „Entweder ist es eiskalt oder es schneit.“ (Ausschließendes Oder / XOR) $\\implies (A \\land \\neg B) \\lor (\\neg A \\land B)$ bzw. $A \\oplus B$ bzw. $\\neg(A \\leftrightarrow B)$\n' +
        '- **d)** „Es ist nicht eiskalt, wenn es schneit.“ (Achtung Satzstellung: „Wenn $B$, dann $\\neg A$“) $\\implies B \\to \\neg A$ (äquivalent zu $\\neg B \\lor \\neg A$)\n\n' +
        '### Aufgabe 2 (Aussagen $A, B, C$ formalisieren)\n' +
        '- **a) Alle drei gelten:** $A \\land B \\land C$\n' +
        '- **b) Mindestens eins gilt:** $A \\lor B \\lor C$\n' +
        '- **c) Keine gilt:** $\\neg A \\land \\neg B \\land \\neg C \\equiv \\neg(A \\lor B \\lor C)$\n' +
        '- **d) Genau eines gilt:** $(A \\land \\neg B \\land \\neg C) \\lor (\\neg A \\land B \\land \\neg C) \\lor (\\neg A \\land \\neg B \\land C)$\n' +
        '- **e) Von $A, B$ gelten entweder beide oder keine:** $(A \\land B) \\lor (\\neg A \\land \\neg B) \\equiv A \\leftrightarrow B$\n\n' +
        '### Aufgabe 3 (Text in Formeln)\n' +
        '- **a)** $S$: Server fällt aus, $B$: Backup existiert, $D$: Datenverlust $\\implies (S \\land \\neg B) \\to D$\n' +
        '- **b)** $A$: Programm stürzt ab, $L$: Speicherleck, $V$: RAM voll $\\implies A \\leftrightarrow (L \\lor V)$\n' +
        '- **c)** $E$: User eingeloggt, $R$: hat Berechtigung $\\implies \\neg(E \\land \\neg R) \\equiv \\neg E \\lor R \\equiv E \\to R$\n\n' +
        '### Aufgabe 4: Wahrheitstabelle für $E = (A \\land \\neg B) \\lor (B \\leftrightarrow C)$\n' +
        'Wann ist $E$ **falsch (`0`)**? Eine ODER-Verknüpfung ist nur falsch, wenn **beide** Teilterme `0` sind: $(A \\land \\neg B) = 0$ UND $(B \\leftrightarrow C) = 0$ (also $B \\neq C$). Das liefert genau **3 Belegungen, für die $E$ falsch ist**:\n' +
        '1. **$(A=0, B=0, C=1)$:** $A \\land \\neg B = 0$, $B \\leftrightarrow C = 0 \\implies E = 0$\n' +
        '2. **$(A=0, B=1, C=0)$:** $A \\land \\neg B = 0$, $B \\leftrightarrow C = 0 \\implies E = 0$\n' +
        '3. **$(A=1, B=1, C=0)$:** $A \\land \\neg B = 0$, $B \\leftrightarrow C = 0 \\implies E = 0$\n' +
        '*(Für alle anderen 5 der 8 Zeilen in der Wahrheitstabelle ist $E = 1$.)*\n\n' +
        '### Aufgabe 5: Schritt-für-Schritt-Beweis $\\neg(A \\lor (B \\land \\neg A)) \\equiv \\neg A \\land \\neg B$',
      codeBlocks: [
        {
          language: 'text',
          title: 'Lösung zu Aufgabe 5 (Code-Optimierung mit De Morgan & Distributivgesetz)',
          code: `¬(A ∨ (B ∧ ¬A))
  ≡ ¬A ∧ ¬(B ∧ ¬A)             [1. De Morgansches Gesetz auf äußeres ODER]
  ≡ ¬A ∧ (¬B ∨ ¬(¬A))          [2. De Morgansches Gesetz auf inneres UND]
  ≡ ¬A ∧ (¬B ∨ A)              [Involution / Doppelte Negation: ¬(¬A) ≡ A]
  ≡ (¬A ∧ ¬B) ∨ (¬A ∧ A)       [Distributivgesetz]
  ≡ (¬A ∧ ¬B) ∨ 0              [Komplementgesetz: ¬A ∧ A ≡ 0 (Falsch)]
  ≡ ¬A ∧ ¬B                    [Identitätsgesetz / Neutralelement: X ∨ 0 ≡ X]  q.e.d.`
        }
      ]
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-06-1',
      tag: 'Boolesche Funktionen',
      question: 'Wie viele Zeilen hat die Wahrheitstabelle einer n-stelligen Booleschen Funktion und wie viele verschiedene n-stellige Boolesche Funktionen gibt es?',
      answer: '- Anzahl der Zeilen in der Wahrheitstabelle: **$2^n$**\n- Anzahl verschiedener Boolescher Funktionen: **$2^{(2^n)}$** (z. B. für $n=2$: $16$, für $n=3$: $256$, für $n=4$: $65536$).'
    },
    {
      id: 'fc-inf-06-2',
      tag: 'Theoreme',
      question: 'Wie lauten die beiden De Morganschen Gesetze und die beiden Absorptionsgesetze?',
      answer: '- **De Morgan:** $\\overline{a \\lor b} = \\bar{a} \\land \\bar{b}$ und $\\overline{a \\land b} = \\bar{a} \\lor \\bar{b}$\n- **Absorption:** $a \\lor (a \\land b) = a$ und $a \\land (a \\lor b) = a$'
    },
    {
      id: 'fc-inf-06-3',
      tag: 'CMOS-Gatter',
      question: 'Wie sind die p-MOS- und n-MOS-Transistoren in einem CMOS-NAND-Gatter bzw. einem CMOS-NOR-Gatter verschaltet?',
      answer: '- **CMOS-NAND:** p-MOS (oben) **parallel**, n-MOS (unten) **seriell (in Reihe)**.\n- **CMOS-NOR:** p-MOS (oben) **seriell (in Reihe)**, n-MOS (unten) **parallel**.'
    },
    {
      id: 'fc-inf-06-4',
      tag: 'Normalformen',
      question: 'Worin liegt der Unterschied beim Ablesen von KDNF (Mintermen) und KKNF (Maxtermen) aus einer Wahrheitstabelle?',
      answer: '- **KDNF:** Man nimmt alle **`1`-Zeilen**. In jedem Minterm (UND) steht `1` für $x$ und `0` für $\\bar{x}$. Verknüpfung der Minterme mit **ODER ($+$)**.\n- **KKNF:** Man nimmt alle **`0`-Zeilen**. In jedem Maxterm (ODER) steht **`0` für $x$** und **`1` für $\\bar{x}$**. Verknüpfung der Maxterme mit **UND ($\\cdot$)**.'
    },
    {
      id: 'fc-inf-06-5',
      tag: 'Gray-Code & KV',
      question: 'Wie lautet der 2-Bit-Gray-Code an den Achsen eines KV-Diagramms und wie viele Variablen hat der Term eines Blocks der Größe 2^k bei n Variablen?',
      answer: '- **2-Bit-Gray-Code:** `00, 01, 11, 10` (immer nur 1 Bit Änderung!).\n- Ein Block der Größe **$2^k$** eliminiert $k$ Variablen und ergibt einen Ausdruck mit **$n - k$ Variablen**.'
    },
    {
      id: 'fc-inf-06-6',
      tag: 'Übungsblatt Logik',
      question: 'Zu welchem einfachen Ausdruck lässt sich ¬(A ∨ (B ∧ ¬A)) vereinfachen (Aufgabe 5, Übungsblatt Logik)?',
      answer: 'Zu **`¬A ∧ ¬B`** (mit De Morgan: $\\neg A \\land (\\neg B \\lor A) = (\\neg A \\land \\neg B) \\lor (\\neg A \\land A) = \\neg A \\land \\neg B$).'
    }
  ],
  quiz: [
    {
      id: 'q-inf-06-1',
      question: 'Wie viele verschiedene dreistellige Boolesche Funktionen f(a, b, c) gibt es (Folie 198)?',
      options: [
        '8',
        '16',
        '64',
        '256'
      ],
      correctIndex: 3,
      explanation: 'Bei n = 3 Eingängen hat die Wahrheitstabelle 2³ = 8 Zeilen. Daher gibt es 2^(2³) = 2⁸ = 256 verschiedene dreistellige Boolesche Funktionen.'
    },
    {
      id: 'q-inf-06-2',
      question: 'Wie lautet der Maxterm der KKNF für die Zeile (a = 1, b = 0, c = 1), in der f(1, 0, 1) = 0 gilt?',
      options: [
        '(a + b̅ + c)',
        '(a̅ + b + c̅)',
        '(a · b̅ · c)',
        '(a̅ · b · c̅)'
      ],
      correctIndex: 1,
      explanation: 'Bei der KKNF (Produkt von Summen) werden die 0-Zeilen betrachtet und Variablen mit dem Wert 1 negiert, damit die Summe für genau diese Belegung 0 ergibt: (1, 0, 1) -> (a̅ + b + c̅).'
    },
    {
      id: 'q-inf-06-3',
      question: 'In einem KV-Diagramm für n = 4 Variablen fassen Sie 4 benachbarte Einsen zu einem 4er-Block zusammen. Aus wie vielen Variablen besteht der resultierende Produktterm?',
      options: [
        '4 Variablen',
        '3 Variablen',
        '2 Variablen',
        '1 Variable'
      ],
      correctIndex: 2,
      explanation: 'Ein Block der Größe 2^k = 4 = 2² (also k = 2) eliminiert genau k = 2 Variablen. Es bleiben n - k = 4 - 2 = 2 Variablen übrig.'
    },
    {
      id: 'q-inf-06-4',
      question: 'Für wie viele der 8 möglichen Belegungen von (A, B, C) ist die Formel E = (A ∧ ¬B) ∨ (B ↔ C) aus Aufgabe 4 des Logik-Übungsblatts FALSCH (0)?',
      options: [
        'Für genau 1 Belegung',
        'Für genau 2 Belegungen',
        'Für genau 3 Belegungen: (0,0,1), (0,1,0) und (1,1,0)',
        'Für genau 4 Belegungen'
      ],
      correctIndex: 2,
      explanation: 'Damit das ODER falsch ist, muss B ≠ C gelten (4 Kandidaten mit B ↔ C = 0) und gleichzeitig A ∧ ¬B = 0 sein. Von den 4 Kandidaten fällt (1,0,1) weg, weil dort A ∧ ¬B = 1 ist. Es bleiben genau 3 falsche Belegungen: (0,0,1), (0,1,0) und (1,1,0).'
    }
  ]
};
