import { ExamTopic } from '../types';

export const topic02Informationsdarstellung: ExamTopic = {
  id: 'inf-02-informationsdarstellung',
  number: 2,
  title: 'Informationsdarstellung & Zahlensysteme',
  subtitle: 'Stellenwertsysteme, Dual-/Oktal-/Hexadezimalsystem, Umrechnung, ASCII & UTF-8',
  sourcePdf: 'einf1-2-informationsdarstellung (2).pdf',
  slideRange: 'Folien 54–88',
  estimatedMinutes: 55,
  summary:
    'Historische Entwicklung (Leibniz, Boole, Shannon, Zuse), Darstellung ganzer Zahlen in Stellenwertsystemen zur Basis B, Umrechnungsverfahren (fortlaufende Division & Potenzsummen), Nibble-Gruppierung zwischen Binär und Hexadezimal sowie Textcodierung mit ASCII und UTF-8.',
  sections: [
    {
      id: 'inf-02-s1',
      title: '1. Historische Meilensteine & Informationseinheiten',
      badge: 'Kernaussage',
      content:
        '- **Gottfried Wilhelm Leibniz (1646–1716):** Stellte Zahlen erstmals als Folgen von $0$ und $1$ dar, um Gegensätze (Ja/Nein, Hell/Dunkel) und den Zusammenhang zwischen Logik und Mathematik zu untersuchen.\n' +
        '- **George Boole (1815–1864):** Schuf ein zweiwertiges logisches System (*Wahr/Falsch*), um die „Gesetze des Denkens“ mathematisch zu fassen.\n' +
        '- **Claude Shannon (1916–2001):** Erkannte, dass sich Boolesche Logik direkt durch elektronische Schaltungen (Transistoren/Relais) realisieren lässt (Mitbegründer der Informationstheorie).\n' +
        '- **Konrad Zuse (1910–1995):** Entwickelte den ersten frei programmierbaren Binärrechner **Z1** (und später die relaisbasierte **Z3**).\n' +
        '- *Historische Ausnahme:* Die sowjetischen Rechner **Setun (1958)** und **Setun-70 (1970)** arbeiteten mit einer **ternären Logik** (Basis 3, *trits* und *trytes*).',
      table: {
        headers: ['Zahlensystem', 'Basis B', 'Kleinste Einheit (1 Stelle)', 'Informationsgehalt (bei Gleichverteilung)'],
        rows: [
          ['Dualsystem (Binär)', '2', 'bit (binary digit)', '1 Bit bzw. 1 Sh (Shannon)'],
          ['Ternärsystem', '3', 'trit (trinary digit)', 'log_2(3) ≈ 1,585 Bit'],
          ['Dezimalsystem', '10', 'dit (decimal digit)', '1 Dit bzw. 1 Hart (Hartley) ≈ 3,322 Bit']
        ]
      }
    },
    {
      id: 'inf-02-s2',
      title: '2. Das allgemeine Stellenwertsystem',
      badge: 'Definition',
      content:
        'Eine natürliche Zahl $a$ wird in einem Stellenwertsystem zur Basis $B$ durch ihre Ziffern $d_i$ ($0 \\le d_i < B$) an der Position $i$ dargestellt als:',
      formula: 'a = \\sum_{i=0}^{n} d_i \\cdot B^i',
      table: {
        headers: ['System', 'Basis B', 'Ziffernvorrat', 'Präfix in Programmiersprachen'],
        rows: [
          ['Dual (Binär)', '2', '{0, 1}', '0b (z. B. 0b10001011) — Achtung: C11 kennt KEINE Binärkonstanten!'],
          ['Oktal', '8', '{0, 1, 2, 3, 4, 5, 6, 7}', '0 (in C führende Null, z. B. 060015)'],
          ['Dezimal', '10', '{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}', 'kein Präfix (z. B. 24589)'],
          ['Hexadezimal', '16', '{0..9, A=10, B=11, C=12, D=13, E=14, F=15}', '0x (z. B. 0x600D)']
        ]
      },
      keyTakeaway: 'Klausurfalle in C (Folie 69): Der C11-Standard (§6.4.4.1) kennt keine Binärzahlen als Konstanten — nur dezimal, oktal und hexadezimal! Zudem: Mit n Bits (z. B. 10 Fingern) kann man von 0 bis 2^n - 1 zählen (bei 10 Fingern bis 2^10 - 1 = 1023, bei einer Hand 2^5 - 1 = 31).'
    },
    {
      id: 'inf-02-s3',
      title: '3. Umrechnung zwischen Dezimal, Dual und Hexadezimal',
      badge: 'Beispiel',
      content:
        '### A) Dezimal $\\to$ neue Basis $B$ (Methode der fortlaufenden Division)\n' +
        'Teile die Dezimalzahl fortlaufend ganzzahlig durch die neue Basis $B$, bis das Ergebnis $0$ erreicht ist. Die **Divisionsreste** ergeben von **unten nach oben gelesen** (der erste Rest ist das niederwertigste Bit $d_0$, der letzte Rest ist immer $\\neq 0$) die Zahl in der neuen Basis.\n\n' +
        '**Beispiel aus der Vorlesung (Folie 68): $139_{10} \\to \\text{Dual}$**\n' +
        '- $139 : 2 = 69 \\text{ Rest } \\mathbf{1} \\ (d_0)$\n' +
        '- $69 : 2 = 34 \\text{ Rest } \\mathbf{1} \\ (d_1)$\n' +
        '- $34 : 2 = 17 \\text{ Rest } \\mathbf{0} \\ (d_2)$\n' +
        '- $17 : 2 = 8 \\text{ Rest } \\mathbf{1} \\ (d_3)$\n' +
        '- $8 : 2 = 4 \\text{ Rest } \\mathbf{0} \\ (d_4)$\n' +
        '- $4 : 2 = 2 \\text{ Rest } \\mathbf{0} \\ (d_5)$\n' +
        '- $2 : 2 = 1 \\text{ Rest } \\mathbf{0} \\ (d_6)$\n' +
        '- $1 : 2 = 0 \\text{ Rest } \\mathbf{1} \\ (d_7)$\n' +
        '$\\implies 139_{10} = 10001011_2$.\n\n' +
        '### B) Dual / Hexadezimal $\\to$ Dezimal (Potenzen aufsummieren)\n' +
        '- $1000101_2 = 1\\cdot 2^6 + 0\\cdot 2^5 + 0\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = 64 + 4 + 1 = 69_{10}$\n' +
        '- $\\text{1AF}_{16} = 1 \\cdot 16^2 + 10 \\cdot 16^1 + 15 \\cdot 16^0 = 256 + 160 + 15 = 431_{10}$\n\n' +
        '### C) Schnell-Umrechnung Dual $\\leftrightarrow$ Hexadezimal / Oktal\n' +
        'Weil $16 = 2^4$ (und $8 = 2^3$), fasst man von der **niederwertigsten Stelle (rechts)** her jeweils **4 Bits zu einer Hex-Ziffer** (bzw. 3 Bits zu einer Oktal-Ziffer) zusammen:',
      table: {
        headers: ['Vorlesungsaufgabe (Folie 70–78)', 'Rechenweg', 'Ergebnis'],
        rows: [
          ['78_10 in Dual', '64 + 8 + 4 + 2 = 2^6 + 2^3 + 2^2 + 2^1', '1001110_2 (bzw. 0100 1110_2 = 4E_16)'],
          ['10011101_2 in Dezimal', '128 + 16 + 8 + 4 + 1', '157_10 (Hex: 9D_16)'],
          ['2413_10 = 1001 0110 1101_2 in Hex', '1001=9, 0110=6, 1101=13(D)', '96D_16'],
          ['AB_16 in Dezimal', '10 * 16^1 + 11 * 16^0 = 160 + 11', '171_10'],
          ['ABBA_16 in Dezimal', '10*4096 + 11*256 + 11*16 + 10 = 40960 + 2816 + 176 + 10', '43962_10'],
          ['24589_10 in Hex / Dual / Oktal', 'Hex: 600D_16 | 4er-Blöcke: 0110 0000 0000 1101_2', 'Hex: 600D | Dual: 0110000000001101 | Oktal: 60015']
        ]
      }
    },
    {
      id: 'inf-02-s4',
      title: '4. Codierung von Text: ASCII, CP-1252, Unicode & UTF-8',
      badge: 'Merksatz',
      content:
        'Computer speichern Text als Zahlenfolgen (Codepoints).\n\n' +
        '- **ASCII (1963):** 7-Bit-Kodierung mit $2^7 = 128$ Zeichen (`0x00` bis `0x7F`), plus 1 Steuer-/Paritätsbit bei frühen Datenpaketen.\n' +
        '  - **`0x00`–`0x1F` sowie `0x7F` (DEL):** Nicht-druckbare **Steuerzeichen** (z. B. `0x08` = `BS` Backspace, `0x0A` = `LF` Line Feed, `0x0D` = `CR` Carriage Return).\n' +
        '  - **`0x20`:** Leerzeichen (Space).\n' +
        '  - **`0x30`–`0x39`:** Ziffern `\'0\'` bis `\'9\'` (Beobachtung: Das untere Halbbyte entspricht direkt dem Zahlenwert $0..9$!).\n' +
        '  - **`0x41`–`0x5A`:** Großbuchstaben `\'A\'` bis `\'Z\'`.\n' +
        '  - **`0x61`–`0x7A`:** Kleinbuchstaben `\'a\'` bis `\'z\'`.\n' +
        '- **Wichtige Beobachtung in der ASCII-Tabelle (Folie 81/85):** Groß- und Kleinbuchstaben unterscheiden sich um exakt **`0x20` ($32_{10}$, also nur das 6. Bit!)**. Aus `\'A\'` (`0x41`) wird durch Addition von `0x20` (bzw. Bit-Oder mit `0x20`) das kleine `\'a\'` (`0x61`).\n' +
        '- **Klausur-Rätsel von Folie 83/84:** Was gibt die Bytefolge `0x4E 0x75 0x64 0x65 0x6C 0x73 0x75 0x62 0x08 0x70 0x70 0x65` auf einem Terminal aus?\n' +
        '  - Zeichenweise übersetzt: `N u d e l s u b [BS] p p e`. Da `0x08` (**BS = Backspace**) den Cursor um ein Zeichen zurücksetzt, wird das fehlerhafte `b` durch das folgende `p` überschrieben $\\implies$ Ausgabe: **„Nudelsuppe“**!\n\n' +
        '### UTF-8 & Auszeichnungssprachen\n' +
        '- **8-Bit-Erweiterungen (ANSI, ISO 8859-1, Windows CP-1252)** nutzten das 8. Bit für europäische Sonderzeichen, führten aber weltweit zu Inkompatibilitäten.\n' +
        '- **Unicode & UTF-8 (*Unicode Transformation Format – 8-bit*):** Kodiert über 154.998 Zeichen (Unicode 16.0) inklusive Emojis mit **variabler Bitbreite (1 bis 4 Bytes)**.\n' +
        '  - Häufige Zeichen haben kürzere Kodierung (platzsparend).\n' +
        '  - Zeichen `0x00` bis `0x7F` (1 Byte, höchstes Bit `0`) sind **100 % abwärtskompatibel zu ASCII**!\n' +
        '  - Ist das höchste Bit `1`, signalisiert dies in UTF-8: *Es folgen weitere Bytes*.\n' +
        '- **Formatierungen** (fett, kursiv) sind **nicht** Teil der Zeichenkodierung, sondern werden durch **Auszeichnungssprachen** wie Markdown, (X)HTML, LaTeX oder Typst realisiert (wobei LaTeX und Typst gleichzeitig Turing-vollständige Programmiersprachen sind).'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-02-1',
      tag: 'Zahlensysteme',
      question: 'Wie weit kann man im Dualsystem mit zwei Händen (10 Fingern) zählen?',
      answer: 'Von $0$ bis $2^{10} - 1 = 1023$ (insgesamt $2^{10} = 1024$ verschiedene Zustände). Mit einer Hand (5 Fingern) bis $2^5 - 1 = 31$.'
    },
    {
      id: 'fc-inf-02-2',
      tag: 'Informationstheorie',
      question: 'Wie heißt die kleinste Informationseinheit im Dual-, Ternär- und Dezimalsystem?',
      answer: '- Dualsystem (Basis 2): **bit** (1 Bit / 1 Shannon)\n- Ternärsystem (Basis 3): **trit**\n- Dezimalsystem (Basis 10): **dit** (1 Dit / 1 Hartley)'
    },
    {
      id: 'fc-inf-02-3',
      tag: 'ASCII',
      question: 'Wie viele Bit nutzt der klassische ASCII-Code und wie unterscheiden sich Groß- und Kleinbuchstaben binär/hexadezimal?',
      answer: 'ASCII nutzt **7 Bit** ($2^7 = 128$ Zeichen, `0x00` bis `0x7F`).\nGroß- und Kleinbuchstaben unterscheiden sich um exakt **`0x20` ($32_{10}$)**, also nur in einem einzigen Bit (`\'A\' = 0x41`, `\'a\' = 0x61`).'
    },
    {
      id: 'fc-inf-02-4',
      tag: 'ASCII',
      question: 'Welche ASCII-Hex-Codes haben das Leerzeichen (Space), die Ziffer \'0\', der Buchstabe \'A\' und der Buchstabe \'a\'?',
      answer: '- Leerzeichen (`Space`): `0x20` ($32_{10}$)\n- Ziffer `\'0\'`: `0x30` ($48_{10}$)\n- Großbuchstabe `\'A\'`: `0x41` ($65_{10}$)\n- Kleinbuchstabe `\'a\'`: `0x61` ($97_{10}$)'
    },
    {
      id: 'fc-inf-02-5',
      tag: 'UTF-8',
      question: 'Wie viele Bytes verwendet UTF-8 pro Zeichen und wie erkennt ein UTF-8-Decoder, ob ein Zeichen aus mehr als einem Byte besteht?',
      answer: 'UTF-8 nutzt eine **variable Breite von 1 bis 4 Bytes**.\nDie Zeichen `0x00` bis `0x7F` (höchstes Bit = `0`) entsprechen exakt ASCII (1 Byte). Ist das **höchste Bit = `1`**, signalisiert dies, dass weitere Bytes folgen.'
    },
    {
      id: 'fc-inf-02-6',
      tag: 'Umrechnung',
      question: 'Wie wandelt man eine Binärzahl direkt in eine Hexadezimalzahl oder Oktalzahl um?',
      answer: 'Man gruppiert die Binärziffern **von rechts (der niederwertigsten Stelle) beginnend**:\n- Für **Hexadezimal ($16 = 2^4$)**: jeweils **4 Bits** zu einer Hex-Ziffer.\n- Für **Oktal ($8 = 2^3$)**: jeweils **3 Bits** zu einer Oktal-Ziffer.'
    }
  ],
  quiz: [
    {
      id: 'q-inf-02-1',
      question: 'Welcher Dezimalzahl entspricht die Hexadezimalzahl 1AF₁₆?',
      options: [
        '415₁₀',
        '431₁₀',
        '447₁₀',
        '271₁₀'
      ],
      correctIndex: 1,
      explanation: '1AF₁₆ = 1 · 16² + 10 · 16¹ + 15 · 16⁰ = 256 + 160 + 15 = 431₁₀.'
    },
    {
      id: 'q-inf-02-2',
      question: 'Welche Aussage zu Binärkonstanten und Zahlensystemen in C (Standard C11) ist laut Vorlesung korrekt?',
      options: [
        'C11 unterstützt nur Binär- und Dezimalkonstanten, aber kein Oktal.',
        'C11 kennt laut Standard (§6.4.4.1) keine Binärzahlen als Konstanten, sondern nur dezimal, oktal und hexadezimal.',
        'Hexadezimalzahlen werden in C mit dem Suffix h gekennzeichnet.',
        'Oktalzahlen werden in C mit dem Präfix 0x eingeleitet.'
      ],
      correctIndex: 1,
      explanation: 'Folie 69 betont ausdrücklich: C11 (§6.4.4.1) kennt keine Binärzahlen als Konstanten (nur dezimal, oktal mit führender 0 und hexadezimal mit 0x).'
    },
    {
      id: 'q-inf-02-3',
      question: 'Was bewirkt das Byte 0x08 in der ASCII-Zeichenkette "Nudelsub\\x08ppe"?',
      options: [
        'Es erzeugt einen Zeilenumbruch (Line Feed).',
        'Es beendet den String wie ein Null-Byte (NUL).',
        'Es ist das Steuerzeichen Backspace (BS), wodurch das "b" beim Ausgeben durch "p" überschrieben wird ("Nudelsuppe").',
        'Es schaltet auf UTF-8 Mehrbyte-Kodierung um.'
      ],
      correctIndex: 2,
      explanation: 'In der ASCII-Tabelle steht 0x08 für BS (Backspace). Auf einem Terminal bewegt BS den Cursor um eine Position nach links, sodass die nachfolgenden Zeichen "ppe" das "b" zu "Nudelsuppe" überschreiben.'
    },
    {
      id: 'q-inf-02-4',
      question: 'Wie lautet die korrekte Darstellung der Dezimalzahl 24589₁₀ im Hexadezimal- und Oktalsystem (Übung Folie 78)?',
      options: [
        'Hex: 600D₁₆ | Oktal: 60015₈',
        'Hex: 5F0D₁₆ | Oktal: 57415₈',
        'Hex: 600D₁₆ | Oktal: 30015₈',
        'Hex: 6013₁₆ | Oktal: 60015₈'
      ],
      correctIndex: 0,
      explanation: '24589₁₀ = 0110 0000 0000 1101₂. In 4er-Gruppen (Hex): 0110=6, 0000=0, 0000=0, 1101=D -> 600D₁₆. In 3er-Gruppen von rechts (Oktal): 110=6, 000=0, 000=0, 001=1, 101=5 -> 60015₈.'
    }
  ]
};
