import { ExamTopic } from '../types';

export const topic04FestGleitkomma: ExamTopic = {
  id: 'inf-04-festkomma-gleitkomma',
  number: 4,
  title: 'Rationale Zahlen: Festkomma & Gleitkomma (IEEE 754)',
  subtitle: 'Festkomma-Umrechnung, Normalisierung & Hidden Bit, IEEE 754 (HP16/Single/Double) & Rundungsfallen',
  sourcePdf: 'einf1-4-festkomma-gleitkomma (1).pdf & Hefteintrag/Lernzettel_ Darstellung rationaler Zahlen.pdf',
  slideRange: 'Folien 105–133 + Hefteintrag',
  estimatedMinutes: 65,
  summary:
    'Darstellung gebrochener Zahlen durch Festkommazahlen (fortlaufende Multiplikation mit 2, periodische Binärbrüche) und Gleitkommazahlen (Vorzeichen, Mantisse, Exponent, Hidden Bit), der IEEE 754 Standard (inkl. HP16-Umrechnung Schritt für Schritt) sowie numerische Probleme und verletzte Assoziativität in C.',
  sections: [
    {
      id: 'inf-04-s1',
      title: '1. Festkommazahlen (Fixed Point)',
      badge: 'Definition',
      content:
        'Erweitert man das Stellenwertsystem um $m$ Nachkommastellen (negative Exponenten $2^{-1} = 0{,}5$, $2^{-2} = 0{,}25$, $2^{-3} = 0{,}125$, $2^{-4} = 0{,}0625$, $\\dots$), erhält man eine **Festkommazahl** mit feststehender Kommaposition:',
      formula: 'a = \\sum_{i=-m}^{n} d_i \\cdot B^i',
      table: {
        headers: ['Umrechnungsrichtung', 'Verfahren', 'Vorlesungsbeispiel (Folie 108–111)'],
        rows: [
          ['Dezimal -> Dual (Nachkomma)', 'Fortlaufende Multiplikation des Nachkommaanteils mit 2; die Vorkomma-Ziffern (0 oder 1) von oben nach unten ablesen!', '4,8125_10: 4_10 = 100_2. Nachkomma: .8125*2 = 1.625 (1), .625*2 = 1.25 (1), .25*2 = 0.5 (0), .5*2 = 1.0 (1) => 100.1101_2'],
          ['Periodischer Binärbruch', 'Nicht jeder endliche Dezimalbruch ist binär endlich darstellbar!', '0,6_10 -> .6*2=1.2(1), .2*2=0.4(0), .4*2=0.8(0), .8*2=1.6(1) => 0,10011001..._2 = 0,\\overline{1001}_2'],
          ['Dual -> Dezimal (Gegenrichtung)', 'Zweierpotenzen 2^(-1), 2^(-2), ... hinter dem Komma aufsummieren', '0,10011_2 = 1*2^(-1) + 1*2^(-4) + 1*2^(-5) = 0,5 + 0,0625 + 0,03125 = 0,59375_10']
        ]
      },
      keyTakeaway: 'Klausurfalle: Dezimalbrüche wie 0,1 oder 0,6 sind im Binärsystem unendliche periodische Brüche! Bei endlicher Bitanzahl entstehen dadurch unvermeidbare Rundungsfehler (deshalb ist in C auch 1.0 - 0.1 - 0.1 - 0.1 - 0.1 - 0.1 == 0.5 FALSCH!).'
    },
    {
      id: 'inf-04-s2',
      title: '2. Gleitkommazahlen (Floating Point) & Normalisierung',
      badge: 'Kernaussage',
      content:
        'Bei **Gleitkommazahlen** „gleitet“ das Komma: Bei betragsmäßig kleinen Zahlen stehen mehr Nachkommastellen zur Verfügung, bei großen Zahlen weniger. **Die Präzision ist relativ zur Größe der Zahl.**\n\n' +
        '### Formale Darstellung & Normalisierung (Hidden Bit)\n' +
        '- Jede Gleitkommazahl hat die Form $s \\cdot d_0.d_1 d_2 \\dots d_n \\cdot B^e$ mit **Vorzeichen $s$ (signum)**, **Mantisse $m$** und **Exponent $e$**.\n' +
        '- **Normalisierung im Binärsystem:** Man wählt den Exponenten $e$ so, dass vor dem Komma immer genau eine `1` steht ($d_0 = 1$, also $1.\\text{xxx} \\cdot 2^e$).\n' +
        '- **Vorteil (Hidden Bit):** Da $d_0$ im Binärsystem bei jeder normalisierten Zahl $\\neq 0$ zwingend `1` ist, **muss $d_0$ nicht gespeichert werden**! Man gewinnt 1 zusätzliches Bit Genauigkeit für die Nachkommastellen der Mantisse.\n\n' +
        '### Erkenntnisse am 6-Bit-Gleitkommamodell (Folien 117–119)\n' +
        '- 1 Bit Vorzeichen, 3 Bit Mantisse, 2 Bit Exponent (verschoben): ergibt pro Vorzeichen $2^3 \\cdot 2^2 = 32$ Werte.\n' +
        '- Auf dem Zahlenstrahl erkennt man zwei fundamentale Eigenschaften:\n' +
        '  1. **Abnehmende absolute Präzision** (größer werdende Lücken zwischen darstellbaren Zahlen) mit wachsendem Betrag.\n' +
        '  2. **Lücke um die Null** (im 6-Bit-Modell zwischen $-0{,}25$ und $+0{,}25$) sowie **fehlende Kodierung der $0$**, sofern keine spezielle Sonderkodierung für $0$ reserviert wird.'
    },
    {
      id: 'inf-04-s3',
      title: '3. Der IEEE 754 Standard & Formate (inkl. KI-Minifloats)',
      badge: 'Merksatz',
      content:
        'Der **IEEE 754-2019** Standard (identisch mit ISO/IEC 60559:2020, ursprünglich von William Kahan bei Intel entwickelt) ist die weltweite Norm für Hardware-Gleitkommazahlen. Er definiert neben normalisierten Zahlen auch Spezialwerte wie **`+0`, `-0`, `+Inf`, `-Inf` und `NaN` (Not a Number)**.',
      table: {
        headers: ['IEEE 754 Typ', 'Gesamt Bits', 'Vorzeichen', 'Exponent (Bias = 2^(N-1)-1)', 'Mantisse (ohne Hidden Bit)', 'Ca. Dezimalstellen'],
        rows: [
          ['Half Precision (HP16)', '16 Bit', '1 Bit', '5 Bit (Bias = 15)', '10 Bit', 'ca. 3,3 Stellen'],
          ['Single Precision (float)', '32 Bit', '1 Bit', '8 Bit (Bias = 127)', '23 Bit', 'ca. 7,2 Stellen'],
          ['Double Precision (double)', '64 Bit', '1 Bit', '11 Bit (Bias = 1023)', '52 Bit', 'ca. 15,9 Stellen'],
          ['x86 Extended Precision', '80 Bit', '1 Bit', '15 Bit (Bias = 16383)', '64 Bit', 'ca. 19,2 Stellen'],
          ['Quad Precision', '128 Bit', '1 Bit', '15 Bit (Bias = 16383)', '112 Bit', 'ca. 34,0 Stellen']
        ]
      },
      keyTakeaway: 'Vorlesungs-Frage (Folie 122): Welches Format nutzt man gerne für KI-Berechnungen? -> Keines der genannten, sondern 8-Bit-Gleitkommazahlen (FP8), sogenannte Minifloats! Historischer Fakt (Folie 123): Die IBM 360/44 (1965–73) hatte am Bedienpult einen Drehknopf, mit dem man die Mantissenlänge (32, 40, 48 oder 56 Bit) per Hand zugunsten höherer Rechengeschwindigkeit herunterdrehen konnte.'
    },
    {
      id: 'inf-04-s4',
      title: '4. Schritt-für-Schritt: Dezimal ↔ IEEE 754 Half Precision (HP16)',
      badge: 'Algorithmus',
      content:
        'Diese 4 Schritte musst du in der Klausur im Schlaf beherrschen (Folie 125–129 & Hefteintrag):\n\n' +
        '1. **In Binärzahl wandeln:** Vorzeichen getrennt merken (`0` für $+$, `1` für $-$), Vorkomma- und Nachkommaanteil binär umrechnen.\n' +
        '2. **Mantisse normalisieren:** Komma so verschieben, dass die Form $1.\\text{xxx} \\cdot 2^e$ entsteht. Die Verschiebung liefert den wahren Exponenten $e$.\n' +
        '3. **Exponent verschieben (Bias addieren):** Bei $N$ Exponenten-Bits ist der Bias $B = 2^{N-1} - 1$. Bei **HP16 ($N = 5$)** ist der **Bias $= 2^4 - 1 = 15$**. Berechne $e_{\\text{gespeichert}} = e + 15$ und wandle ihn in 5-Bit-Binär um.\n' +
        '4. **Zusammenfügen:** `[1 Bit Vorzeichen] [5 Bit Exponent] [10 Bit Nachkommastellen der Mantisse ohne die führende 1, rechts mit 0 aufgefüllt]`.\n\n' +
        '### Vorlesungsbeispiel: $-10{,}375_{10} \\to \\text{HP16}$ (Folien 126–128)\n' +
        '- **Vorzeichen:** negativ $\\implies s = \\mathbf{1}$\n' +
        '- **Binär:** $10_{10} = 1010_2$ und $0{,}375_{10} = 0{,}25 + 0{,}125 = 0{,}011_2 \\implies 1010{,}011_2$\n' +
        '- **Normalisieren:** $1010{,}011_2 = 1{,}010011_2 \\cdot 2^3 \\implies$ wahrer Exponent $e = 3$\n' +
        '- **Exponent + Bias (15):** $3 + 15 = 18_{10} = \\mathbf{10010_2}$\n' +
        '- **Mantisse (10 Bit ohne führende 1):** $\\mathbf{0100110000}$\n' +
        '- **HP16-Ergebnis:** `1 10010 0100110000`',
      table: {
        headers: ['Übungsaufgabe (Folie 129)', 'Rechenweg', 'Lösung'],
        rows: [
          ['7,5_10 in HP16', '7,5 = 111,1_2 = 1,111_2 * 2^2 -> s=0, e=2+15=17 (10001_2), m=1110000000', '0 10001 1110000000'],
          ['42,3_10 in HP16 und zurück', '42,3 = 101010,0100110011..._2 = 1,0101001001... * 2^5 -> e=5+15=20 (10100_2), m gerundet 0101001001', '0 10100 0101001001 ≈ 42,1875_10 (Rundungsfehler!)'],
          ['10111011 00110011_HP16 in Dezimal', 's=1 (-), e=01110_2=14 -> wahrer Exp 14-15 = -1. Mantisse 1,1100110011_2 * 2^(-1) = 0,11100110011_2', '-0,89990234375_10 (ca. -0,9)']
        ]
      }
    },
    {
      id: 'inf-04-s5',
      title: '5. Rechnen mit Gleitkommazahlen & Nicht-Assoziativität in C',
      badge: 'Klausurfalle',
      content:
        '### Addition von Gleitkommazahlen (Folien 115–116)\n' +
        '1. **Auf gleichen Exponenten bringen** (Komma der kleineren Zahl verschieben)\n' +
        '2. **Mantissen addieren**\n' +
        '3. **Ergebnis wieder normalisieren**\n' +
        '- *Beispiel:* $0{,}987 \\cdot 10^3 + 0{,}321 \\cdot 10^2 = 9{,}870 \\cdot 10^2 + 0{,}321 \\cdot 10^2 = 10{,}191 \\cdot 10^2 = 0{,}10191 \\cdot 10^4$.\n\n' +
        '### Warum die Reihenfolge von Operationen in C entscheidend ist (Folien 130–133)\n' +
        'Bei Gleitkommazahlen gilt das **Assoziativgesetz $(a + b) + c = a + (b + c)$ NICHT**! Wenn man zu einer extrem großen Zahl (`a = 10e20`) eine kleine Zahl (`c = 19`) addiert, gehen die niederwertigen Stellen von `c` in der 23-Bit-Mantisse von `float` komplett verloren (**Auslöschung / Absorption**: `a + c == a`).',
      codeBlocks: [
        {
          language: 'c',
          title: 'Reihenfolge-Abhängigkeit & Rundungsfehler in C (Folie 131–133)',
          code: `#include <stdio.h>

int main() {
    float a = 10e20;
    float b = 10, c = 19, d = 120;

    // 1) a - a hebt sich zuerst zu 0 auf -> 0 + 19 - 10 + 120 = 129.00
    printf("a - a + c - b + d = %3.2f\\n", a - a + c - b + d); // 129.00

    // 2) a + c - b + d schluckt c, b, d wegen begrenzter Mantisse!
    // Auf x86_64 (SSE float, 32-Bit): 0.00
    // Auf i686 (x87 FPU intern 80-Bit Extended Precision!): 128.00
    printf("a + c - b + d - a = %3.2f\\n", a + c - b + d - a);

    // 3) 0.1 ist binär periodisch -> 1.0 - 5*0.1 ist NICHT exakt 0.5!
    printf("1.0-0.1-0.1-0.1-0.1-0.1 == 0.5? %d\\n",
           1.0 - 0.1 - 0.1 - 0.1 - 0.1 - 0.1 == 0.5); // Ausgabe: 0 (FALSCH!)
    printf("0.5 == 0.5? %d\\n", 0.5 == 0.5);           // Ausgabe: 1 (WAHR, da 0.5 = 2^-1 exakt!)
}`
        }
      ],
      keyTakeaway: 'Prüfe Gleitkommazahlen in C niemals mit == auf exakte Gleichheit (außer bei Zweierpotenzen wie 0.5), sondern prüfe |x - y| < epsilon! Und beachte: 32-Bit i686 Linux nutzt oft noch 80-Bit x87-FPU-Register für Zwischenergebnisse, weshalb dasselbe C-Programm dort 128.00 statt 0.00 ausgibt (Folie 132 vs. 133).'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-04-1',
      tag: 'Festkomma',
      question: 'Wie rechnet man den Nachkommaanteil einer Dezimalzahl (z. B. 0,8125₁₀) in eine Binärzahl um?',
      answer: 'Durch **fortlaufende Multiplikation mit 2**. Die Vorkommastelle (0 oder 1) jedes Schritts liefert von oben nach unten die Binärziffern hinter dem Komma:\n$0{,}8125 \\cdot 2 = \\mathbf{1}{,}625 \\to 0{,}625 \\cdot 2 = \\mathbf{1}{,}25 \\to 0{,}25 \\cdot 2 = \\mathbf{0}{,}5 \\to 0{,}5 \\cdot 2 = \\mathbf{1}{,}0 \\implies 0{,}1101_2$.'
    },
    {
      id: 'fc-inf-04-2',
      tag: 'Gleitkomma',
      question: 'Was versteht man unter Normalisierung und dem "Hidden Bit" bei binären Gleitkommazahlen?',
      answer: 'Bei der Normalisierung wird das Komma so verschoben, dass vor dem Komma genau eine Ziffer $\\neq 0$ steht ($1.\\text{xxx} \\cdot 2^e$). Da im Binärsystem die erste Ziffer $d_0$ immer **`1`** ist, muss sie nicht im Speicher abgelegt werden (**Hidden Bit**).'
    },
    {
      id: 'fc-inf-04-3',
      tag: 'IEEE 754',
      question: 'Wie sind die 16 Bits bei IEEE 754 Half Precision (HP16) aufgeteilt und wie groß ist der Bias?',
      answer: '- **1 Bit** Vorzeichen\n- **5 Bit** Exponent (Bias $= 2^{5-1} - 1 = \\mathbf{15}$)\n- **10 Bit** Mantisse (Nachkommastellen ohne Hidden Bit)'
    },
    {
      id: 'fc-inf-04-4',
      tag: 'IEEE 754',
      question: 'Wie sind die Bits bei IEEE 754 Single Precision (32 Bit) und Double Precision (64 Bit) aufgeteilt?',
      answer: '- **Single (32 Bit):** 1 Bit Vorzeichen, 8 Bit Exponent (Bias 127), 23 Bit Mantisse (~7,2 Dezimalstellen)\n- **Double (64 Bit):** 1 Bit Vorzeichen, 11 Bit Exponent (Bias 1023), 52 Bit Mantisse (~15,9 Dezimalstellen)'
    },
    {
      id: 'fc-inf-04-5',
      tag: 'Klausurfalle',
      question: 'Warum ergibt `1.0 - 0.1 - 0.1 - 0.1 - 0.1 - 0.1 == 0.5` in C den Wahrheitswert `0` (falsch), während `0.5 == 0.5` wahr (`1`) ergibt?',
      answer: 'Weil $0{,}1_{10}$ im Binärsystem ein **unendlicher periodischer Bruch** ($0{,}0\\overline{0011}_2$) ist und beim Speichern gerundet wird. Nach fünfmaliger Subtraktion weicht das Ergebnis minimal von $0{,}5$ ($= 2^{-1}$, exakt darstellbar!) ab.'
    },
    {
      id: 'fc-inf-04-6',
      tag: 'Klausurfalle',
      question: 'Warum liefert `a + c - b + d - a` für `float a = 10e20, b = 10, c = 19, d = 120` in C das Ergebnis `0.00` statt `129.00`?',
      answer: 'Wegen der beschränkten Mantissenlänge von `float` (23 Bit $\\approx 7$ Dezimalstellen): Beim Addieren von $10^{21} + 19$ gehen die kleinen Zahlen $c, b, d$ komplett in der Rundung unter ($a + c = a$). Am Ende bleibt $a - a = 0$.'
    }
  ],
  quiz: [
    {
      id: 'q-inf-04-1',
      question: 'Wie lautet die Binärdarstellung der Dezimalzahl 4,8125₁₀?',
      options: [
        '100,1101₂',
        '100,1011₂',
        '101,1101₂',
        '100,1110₂'
      ],
      correctIndex: 0,
      explanation: 'Vorkomma: 4₁₀ = 100₂. Nachkomma: 0,8125 = 0,5 (2⁻¹) + 0,25 (2⁻²) + 0,0625 (2⁻⁴) = 0,1101₂. Zusammen: 100,1101₂.'
    },
    {
      id: 'q-inf-04-2',
      question: 'Wie lautet die IEEE 754 Half Precision (16-Bit) Darstellung von +7,5₁₀ (Übung Folie 129)?',
      options: [
        '0 10001 1110000000',
        '0 00010 1110000000',
        '0 10001 1111000000',
        '1 10001 1110000000'
      ],
      correctIndex: 0,
      explanation: '+7,5₁₀ = 111,1₂ = 1,111₂ · 2². Vorzeichen s = 0. Exponent = 2 + Bias(15) = 17₁₀ = 10001₂. Mantisse (ohne führende 1!) = 1110000000. Ergebnis: 0 10001 1110000000.'
    },
    {
      id: 'q-inf-04-3',
      question: 'Welches Gleitkommaformat wird laut Vorlesung (Folie 122) heute bevorzugt für moderne KI-Berechnungen (Deep Learning / Transformer) eingesetzt?',
      options: [
        'IEEE 754 Quad Precision (128 Bit)',
        'x86 Extended Precision (80 Bit)',
        '8-Bit Gleitkommazahlen (FP8 / Minifloats)',
        'BCD-Festkommazahlen'
      ],
      correctIndex: 2,
      explanation: 'Für KI-Berechnungen werden heute speziell 8-Bit-Gleitkommazahlen (FP8, sogenannte Minifloats) eingesetzt, da sie Speicherbandbreite sparen und extrem schnelle Matrixmultiplikationen erlauben.'
    },
    {
      id: 'q-inf-04-4',
      question: 'Welche Beobachtung zeigt sich bei der Visualisierung des 6-Bit-Gleitkommamodells auf dem Zahlenstrahl (Folie 119)?',
      options: [
        'Die darstellbaren Zahlen sind über den gesamten Zahlenstrahl exakt gleichmäßig (äquidistant) verteilt.',
        'Mit zunehmendem Betrag der Werte nimmt die absolute Präzision zu (die Abstände werden kleiner).',
        'Mit zunehmendem Betrag der Werte nimmt die Präzision ab (die Lücken werden größer), und ohne Sonderkodierung klafft eine Lücke um die 0.',
        'Negative Zahlen haben doppelt so viele darstellbare Werte wie positive Zahlen.'
      ],
      correctIndex: 2,
      explanation: 'Bei Gleitkommazahlen ist die Präzision relativ zur Größe der Zahl: Nahe 0 liegen die Zahlen sehr dicht beieinander (ab 0,25), bei größeren Exponenten verdoppelt sich der Abstand von Stufe zu Stufe.'
    }
  ]
};
