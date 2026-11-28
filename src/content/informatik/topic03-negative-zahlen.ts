import { ExamTopic } from '../types';

export const topic03NegativeZahlen: ExamTopic = {
  id: 'inf-03-negative-zahlen',
  number: 3,
  title: 'Darstellung negativer Zahlen & Zweierkomplement',
  subtitle: 'Vorzeichenbit, Bias/Versatz, Zweierkomplement, 4-Bit-Addierer/Subtrahierer & Integer-Overflow',
  sourcePdf: 'einf1-3-negative-zahlen (2).pdf',
  slideRange: 'Folien 89–104',
  estimatedMinutes: 45,
  summary:
    'Die 3 Verfahren zur Darstellung negativer Zahlen bei fester Stellenanzahl (Vorzeichenbit, Wertebereich verschieben / Bias, Zweierkomplement), Subtraktion durch Addition im Hardware-Addierwerk, Wertebereich bei n Bit und Sicherheitslücken durch Integer-Überlauf (C vs. Python).',
  sections: [
    {
      id: 'inf-03-s1',
      title: '1. Die 3 Verfahren für negative Zahlen (feste Stellenanzahl!)',
      badge: 'Definition',
      content:
        'Alle drei Verfahren in der Vorlesung basieren zwingend auf einer **Darstellung mit fester Stellenanzahl ($n$ Bit)**:\n\n' +
        '1. **Vorzeichen setzen (Sign-Magnitude):** Ein Bit wird als Vorzeichen reserviert (`0` = $+$, `1` = $-$), die restlichen Bits geben den Betrag an. Wird im Alltag und bei **Gleitkommazahlen (IEEE 754)** genutzt, ist aber für Ganzzahl-Addierwerke unpraktisch (und hat zwei Darstellungen für $+0$ und $-0$).\n' +
        '2. **Wertebereich verschieben (Bias / Offset):** Zahlen werden mit einem festen Versatz interpretiert (Werte werden ab dem kleinsten negativen Wert durchnummeriert).\n' +
        '   - Oft symmetrisch: **$\\text{Versatz} = 2^{n-1} - 1$** bei $n$ Bit (z. B. bei 8 Bit: Versatz $127$, genau wie beim Exponenten in IEEE 754 Single Precision!).\n' +
        '   - **Umrechnung Dezimal $\\to$ Binär mit Versatz:** Erst den Versatz auf die Zahl addieren, dann die resultierende positive Zahl binär umwandeln.\n' +
        '   - *Beispiel (Folie 91):* $-25_{10}$ als 8-Bit-Zahl mit Versatz $127$: $-25 + 127 = 102_{10} = 64 + 32 + 4 + 2 = 01100110_2$.\n' +
        '3. **Zweierkomplement (Two\'s Complement):** Standard für **negative Ganzzahlen** in allen modernen CPUs (eingeführt durch John von Neumann, 1945).'
    },
    {
      id: 'inf-03-s2',
      title: '2. Das Zweierkomplement: Hin- und Rückumwandlung',
      badge: 'Algorithmus',
      content:
        'Im Zweierkomplement gibt es nur **eine einzige Darstellung für die Null** ($+0 = -0 = 00000000_2$). Das höchstwertige Bit (MSB, ganz links) zeigt das Vorzeichen an (`0` = nicht-negativ, `1` = negativ) und hat bei $n$ Bit das **negative Stellenwertgewicht $-2^{n-1}$**.\n\n' +
        '### Algorithmus: Negative Zahl $\\to$ Zweierkomplement (und zurück!)\n' +
        '1. **Betrag ohne Vorzeichen** als positive Zahl mit fester Bitbreite ($n$ Bit, führende Nullen auffüllen!) in Binär umwandeln.\n' +
        '2. **Alle Bits invertieren** (aus `0` wird `1`, aus `1` wird `0` — das sog. **Einerkomplement**).\n' +
        '3. **Eins ($+1$) addieren**.\n\n' +
        '**Clou für die Rückrichtung (Folie 95):** Wenn eine Binärzahl im Zweierkomplement negativ ist (MSB = `1`), findet man ihren positiven Betrag durch **exakt dieselben Schritte** (alle Bits invertieren, dann $+1$ addieren — statt mühsam erst $1$ abzuziehen)!',
      table: {
        headers: ['Schritt', '25_10 -> -25_10 (8-Bit)', 'Rückrichtung: 11100111_2 -> Dezimal'],
        rows: [
          ['1. Ausgangszahl (8-Bit)', '25_10 = 0001 1001_2', '1110 0111_2 (MSB=1 -> Zahl ist negativ!)'],
          ['2. Alle Bits invertieren (1er-Kompl.)', '1110 0110_2', '0001 1000_2'],
          ['3. Eins addieren (+1)', '1110 0111_2 (= -25_10)', '0001 1001_2 = +25_10 => also -25_10']
        ]
      },
      keyTakeaway: 'Wertebereich des n-Bit Zweierkomplements: von -2^(n-1) bis +2^(n-1) - 1. Bei 8 Bit also von -128 (10000000_2) bis +127 (01111111_2).'
    },
    {
      id: 'inf-03-s3',
      title: '3. Rechnen im Zweierkomplement & 4-Bit-Addierer/Subtrahierer',
      badge: 'Kernaussage',
      content:
        '**Warum nutzt jede CPU das Zweierkomplement?**\n' +
        '- Die **Subtraktion** kann vollständig durch eine **Addition mit dem Zweierkomplement** ersetzt werden: $25 - 17 = 25 + (-17)$.\n' +
        '- Es genügt **ein einziges Addierrechenwerk** für Addition und Subtraktion $\\implies$ spart Schaltelemente, Chipfläche, Energie und Geld!\n\n' +
        '### Tafelbild (Folie 98): Kombiniertes 4-Bit-Addier-/Subtrahierwerk\n' +
        '- Man schaltet **4 Volladdierer** in Reihe.\n' +
        '- Vor den zweiten Eingang ($B_i$) jedes Volladdierers wird ein **XOR-Gatter** geschaltet, dessen zweiter Eingang mit dem Steuersignal `sub` verbunden ist.\n' +
        '- **Fall `sub = 0` (Addition):** $B_i \\oplus 0 = B_i$ (Bits bleiben unverändert), Carry-In des untersten Addierers ist `sub = 0` $\\implies$ berechnet $A + B$.\n' +
        '- **Fall `sub = 1` (Subtraktion):** $B_i \\oplus 1 = \\overline{B_i}$ (alle Bits von $B$ werden durch die XOR-Gatter invertiert = Einerkomplement!), und das Signal `sub = 1` am **Carry-In ($C_{in}$) des niederwertigsten Volladdierers** addiert die fehlende $+1$ $\\implies$ berechnet $A + \\overline{B} + 1 = A - B$!'
    },
    {
      id: 'inf-03-s4',
      title: '4. Überlauf (Overflow), Sicherheitslücken & C vs. Python',
      badge: 'Klausurfalle',
      content:
        'Liegt das mathematisch korrekte Ergebnis außerhalb des darstellbaren Bereichs $[-2^{n-1}, +2^{n-1}-1]$, kommt es zum **Überlauf (Overflow)** bzw. **Unterlauf (Underflow)**.\n\n' +
        '### Sicherheitsrelevantes Praxisbeispiel (Folie 100): Buffer Overflow durch Integer-Wraparound\n' +
        '- Ein Programm verwaltet Speicherblöcke mit einem **8-Bit-Zähler**.\n' +
        '- Es werden $70$ Blöcke für interne Daten benötigt; der Benutzer fordert $2^8 - 20 = 236$ Blöcke an.\n' +
        '- Im 8-Bit-Arithmetik-Überlauf gilt: $70 + 236 = 306 \\equiv 306 - 256 = \\mathbf{50} \\pmod{2^8}$ (bzw. im 8-Bit-Zweierkomplement entspricht das Bitmuster von $236$ der Zahl $-20$, also $70 + (-20) = 50$).\n' +
        '- Das Programm reserviert insgesamt **nur 50 Blöcke**, schreibt aber 236 Benutzerblöcke $\\implies$ **fremde Speicherbereiche werden überschrieben**!\n\n' +
        '### Vergleich: C (`32-Bit int`) vs. Python (`arbitrary precision`)',
      codeBlocks: [
        {
          language: 'c',
          title: 'Überlauf in C (Folie 101) — 32-Bit int',
          code: `#include <stdio.h>

int main() {
    int x = 2;
    int i = 0;
    while (i < 5) {
        x = x * x;
        printf("%d\\n", x);
        i += 1;
    }
}
/* Ausgabe in C:
   4
   16
   256
   65536
   0       <-- Überlauf bei 65536^2 = 2^32 (untere 32 Bit sind alle 0!)
*/`
        },
        {
          language: 'python',
          title: 'Kein Überlauf in Python (Folie 102)',
          code: `x = 2
i = 0
while (i < 6):
    x = x * x
    print(x)
    i += 1
# Ausgabe: 4, 16, 256, 65536, 4294967296, 18446744073709551616
# Kein Überlauf, da Python beliebig große Ganzzahlen in Software verwaltet
# (Nachteil: langsamer, da kein nativer CPU-Datentyp; Limit = RAM).`
        }
      ],
      keyTakeaway: 'Gegenmaßnahmen gegen Overflow (Folie 103): (1) Damit leben (wenn Wertebereich bekannt/Effekt gewünscht), (2) Argumente vorher prüfen, (3) Hardware mit Overflow-Erkennung/Alarm, (4) Saturierende Arithmetik (klemmt am Maximum/Minimum fest, statt umzuschlagen), (5) Ausweichen auf Gleitkommazahlen (größerer Wertebereich auf Kosten der Genauigkeit).'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-03-1',
      tag: 'Zweierkomplement',
      question: 'Welchen Wertebereich hat eine n-Bit-Zahl im Zweierkomplement (allgemein und für n = 8 Bit)?',
      answer: '- **Allgemein:** $-2^{n-1}$ bis $+2^{n-1} - 1$\n- **Für $n = 8$ Bit:** $-2^7 = -128$ bis $+2^7 - 1 = +127$'
    },
    {
      id: 'fc-inf-03-2',
      tag: 'Zweierkomplement',
      question: 'Wie bildet man das 8-Bit-Zweierkomplement von -25₁₀?',
      answer: '1. $+25_{10}$ in 8-Bit Binär: `0001 1001`\n2. Alle Bits invertieren (Einerkomplement): `1110 0110`\n3. Eins addieren ($+1$): **`1110 0111`**'
    },
    {
      id: 'fc-inf-03-3',
      tag: 'Hardware',
      question: 'Wie erweitert man vier 1-Bit-Volladdierer mit minimalem Aufwand zu einem kombinierten 4-Bit-Addierer/Subtrahierer?',
      answer: 'Man schaltet vor jeden $B$-Eingang ein **XOR-Gatter** mit dem Steuersignal `sub` und legt `sub` zusätzlich an den **Carry-In ($C_{in}$) des niederwertigsten Volladdierers**.\nBei `sub = 1` invertieren die XOR-Gatter alle Bits von $B$ (Einerkomplement) und $C_{in} = 1$ addiert $+1$ (Zweierkomplement).'
    },
    {
      id: 'fc-inf-03-4',
      tag: 'Überlauf',
      question: 'Warum gibt das C-Programm auf Folie 101 bei wiederholtem Quadrieren von x = 2 nach 65536 den Wert 0 aus?',
      answer: 'Weil $65536 = 2^{16}$ ist und beim nächsten Quadrieren $(2^{16})^2 = 2^{32}$ entsteht. In einem 32-Bit-Integer (`int`) liegt Bit 32 außerhalb des Registers, die unteren 32 Bits sind alle `0`.'
    },
    {
      id: 'fc-inf-03-5',
      tag: 'Gegenmaßnahmen',
      question: 'Nenne 5 Gegenmaßnahmen gegen Integer-Überlauf (Overflow) laut Folie 103!',
      answer: '1. Damit leben (wenn Wertebereich garantiert ausreicht oder Effekt gewünscht)\n2. Argumente **vor** der Rechnung prüfen\n3. Hardware nutzen, die Overflows erkennt und Alarm schlägt\n4. **Saturierende Arithmetik** verwenden\n5. Auf **Gleitkommazahlen** ausweichen (größerer Wertebereich auf Kosten der Genauigkeit)'
    }
  ],
  quiz: [
    {
      id: 'q-inf-03-1',
      question: 'Wie lautet die 8-Bit-Binärdarstellung von -25₁₀ bei einer Wertebereichsverschiebung (Bias) um 127 (Folie 91)?',
      options: [
        '11100111₂',
        '01100110₂',
        '10011001₂',
        '00011001₂'
      ],
      correctIndex: 1,
      explanation: 'Mit Versatz 127 rechnet man zuerst: -25 + 127 = 102₁₀. Als 8-Bit-Binärzahl ist 102 = 64 + 32 + 4 + 2 = 01100110₂.'
    },
    {
      id: 'q-inf-03-2',
      question: 'Welcher Dezimalzahl entspricht die 8-Bit-Zweierkomplementzahl 11100111₂?',
      options: [
        '-103₁₀',
        '-24₁₀',
        '-25₁₀',
        '+231₁₀'
      ],
      correctIndex: 2,
      explanation: 'Da das höchste Bit 1 ist, ist die Zahl negativ. Invertieren aller Bits ergibt 00011000₂, plus 1 ergibt 00011001₂ = 16 + 8 + 1 = 25. Also repräsentiert 11100111₂ den Wert -25₁₀.'
    },
    {
      id: 'q-inf-03-3',
      question: 'Welche Rolle spielt das Steuersignal "sub = 1" am Carry-In des niederwertigsten Volladdierers im 4-Bit-Addierer/Subtrahierer?',
      options: [
        'Es setzt alle Register auf 0 zurück.',
        'Es vervollständigt zusammen mit den XOR-Gattern (die das Einerkomplement bilden) die Umwandlung des zweiten Operanden ins Zweierkomplement (+1).',
        'Es deaktiviert den Überlauf-Schutz.',
        'Es schaltet die ALU von Binär- auf Hexadezimalbetrieb um.'
      ],
      correctIndex: 1,
      explanation: 'Die XOR-Gatter mit sub=1 invertieren alle Bits des zweiten Arguments (Einerkomplement). Für das Zweierkomplement fehlt noch +1 — genau diese Eins wird über den Carry-In des ersten Volladdierers eingespeist.'
    },
    {
      id: 'q-inf-03-4',
      question: 'Was versteht man unter "saturierender Arithmetik" als Gegenmaßnahme gegen Überläufe?',
      options: [
        'Bei Überschreitung des Maximalwerts springt der Wert auf die kleinste negative Zahl um.',
        'Bei Überschreitung des Wertebereichs bleibt das Ergebnis am darstellbaren Maximal- bzw. Minimalwert "kleben" (Sättigung), statt überzulaufen.',
        'Die Bitbreite wird zur Laufzeit im RAM verdoppelt.',
        'Das Programm bricht mit einem Segmentation Fault ab.'
      ],
      correctIndex: 1,
      explanation: 'Saturierende Arithmetik (z. B. in DSPs oder SIMD-Befehlen) begrenzt Ergebnisse bei Über-/Unterlauf auf die Bereichsgrenzen (z. B. 120 + 20 = 127 bei 8-Bit signed), statt auf einen negativen Wert umzuschlagen.'
    }
  ]
};
