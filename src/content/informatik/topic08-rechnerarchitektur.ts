import { ExamTopic } from '../types';

export const topic08Rechnerarchitektur: ExamTopic = {
  id: 'inf-08-rechnerarchitektur',
  number: 8,
  title: 'Rechnerarchitektur & ARM-Thumb Maschinensprache',
  subtitle: 'Von-Neumann vs. Harvard, Fetch-Decode-Execute, Pipelining, ARM-Thumb Disassemblierung, Adressierungsarten & Spezialregister',
  sourcePdf: 'einf1-7-rechnerarchitektur-maschinensprache.pdf',
  slideRange: 'Folien 258–300',
  estimatedMinutes: 70,
  summary:
    'Von-Neumann- und Harvard-Architektur (inkl. L1-Cache & NX-Flag), Aufbau der CPU (ALU, Steuerwerk, Register), Fetch-Decode-Execute-Zyklus und Pipelining, ARM-Thumb Maschinenbefehle (Binär-Kodierung & Disassemblierung), die 6 Speicheradressierungsarten sowie Spezialregister (PC, LR, SP, PSW/APSR).',
  sections: [
    {
      id: 'inf-08-s1',
      title: '1. Von-Neumann-Architektur vs. Harvard-Architektur',
      badge: 'Definition',
      content:
        '### A) Von-Neumann-Architektur (John von Neumann, 1945, Grundlage: Universelle Turing-Maschine 1936)\n' +
        'Besteht aus **4 zentralen Komponenten**, die über einen **gemeinsamen Systembus (Daten-, Adress- und Steuerbus)** verbunden sind:\n' +
        '1. **Steuerwerk (Control Unit)** in der CPU\n' +
        '2. **Rechenwerk (ALU — Arithmetic Logic Unit)** + **Register** in der CPU\n' +
        '3. **Speicherwerk (Memory):** Ein **gemeinsamer Speicher für Programme UND Daten**! (Computer sind nicht mehr fest verdrahtet, sondern speichern ihre Befehle wie Daten im Hauptspeicher.)\n' +
        '4. **Ein-/Ausgabeeinheiten (I/O)**\n\n' +
        '### B) Harvard-Architektur (Folien 264–265)\n' +
        '- Besitzt **streng getrennte Speicher und getrennte Busse** für **Programmdaten (Befehle)** und **Nutzdaten**.\n' +
        '- **Wie arbeiten moderne Prozessoren heute? (Klausur-Lieblingsfrage, Folie 265):**\n' +
        '  - **Intern (1st-Level-Caches: L1i für Instruktionen, L1d für Daten):** **Harvard-Architektur** (erlaubt gleichzeitiges Laden von Befehl und Daten ohne Buskonflikt).\n' +
        '  - **Extern (CPU + Hauptspeicher/RAM):** **Von-Neumann-Architektur** (ein gemeinsamer RAM).\n' +
        '  - **NX-Flag (*No-Execute*-Bit):** Moderne CPUs markieren Datenbereiche im Arbeitsspeicher als „nicht ausführbar“ $\\implies$ verhindert das Ausführen eingeschleuster Daten (Buffer-Overflow-Schutz, *Harvard-ähnliche Trennung*).'
    },
    {
      id: 'inf-08-s2',
      title: '2. Steuerwerk, Fetch-Decode-Execute-Zyklus & Pipelining',
      badge: 'Kernaussage',
      content:
        'Das **Steuerwerk (Control Unit)** arbeitet intern mit Zustandsautomaten und nutzt zwei zentrale Spezialregister:\n' +
        '- **Programmzähler (`PC`, *Program Counter*):** Enthält die Speicheradresse des **nächsten** auszuführenden Befehls.\n' +
        '- **Befehlsregister (`IR`, *Instruction Register*):** Enthält den **aktuell** geladenen Maschinenbefehl.\n\n' +
        '### Der Befehlszyklus (Fetch – Decode – Execute, Folien 277–280)\n' +
        '1. **Fetch (Holen):** Nächste Instruktion an der Adresse `PC` aus dem Speicher in das `IR` laden und **`PC` erhöhen** (bei 16-Bit ARM-Thumb um $+2$, z. B. von `0x42` auf `0x44`).\n' +
        '2. **Decode (Dekodieren):** Befehl im `IR` in Opcode (Funktion) und Parameter (Register/Konstanten) zerlegen; Multiplexer und ALU-Eingänge passend schalten.\n' +
        '3. **Dispatch & Execute (Ausführen):** Instruktion an die passende Einheit (`ALU`, `FPU`, `AVX`, `TPU`) senden, im nächsten Takt berechnen und Ergebnis zurückschreiben (**Store**).\n\n' +
        '### Pipelining (Folie 281)\n' +
        '- Ohne Pipeline würde die ALU nur jeden 3. Takt arbeiten.\n' +
        '- Beim **Pipelining (z. B. 3-stufig)** wird während der Ausführung (*Execute*) von Befehl 1 bereits Befehl 2 dekodiert (*Decode*) und Befehl 3 aus dem Speicher geholt (*Prefetch*).\n' +
        '- **Klausurfalle bei Sprüngen:** Bei einem bedingten Sprungbefehl müssen die bereits in der Pipeline befindlichen Zwischenwerte ggf. **verworfen** werden (*Pipeline Flush* $\\implies$ erfordert **Sprungvorhersage / Branch Prediction**). Extrembeispiel: Der Intel Pentium 4 hatte eine 31-stufige Pipeline!'
    },
    {
      id: 'inf-08-s3',
      title: '3. Maschinenbefehle & ARM-Thumb Disassemblierung (16-Bit)',
      badge: 'Beispiel',
      content:
        'Ein Maschinenbefehl besteht aus einem **Opcode** (menschenlesbares Kürzel: **Mnemonic**, z. B. `ADD`, `SUB`, `MOV`, `LDR`, `STR`, `LSL`, `CMP`, `BNE`) sowie Ziel- und Quelladressen (bei Intel meist 2 Adressen `OPCODE ADDR1 ADDR2`, bei ARM 3 Operanden `OPCODE DEST SRC1 SRC2`).\n\n' +
        '### Die 3 ARM-Thumb-Befehlsformate aus der Vorlesung (Folien 271–274)\n' +
        '1. **`ADD r4, r3, #5` $\\to$ `0x1D5C` (`00011 1 0 101 011 100`)**\n' +
        '   - Bits 15..11 (`00011`): Add/Subtract-Format | Bit 10 (`I = 1`): Immediate-Operand (`0` = Register) | Bit 9 (`Op = 0`): `0` für `ADD`, `1` für `SUB` | Bits 8..6 (`101` = `#5`): 3-Bit Immediate oder Register `Rn` | Bits 5..3 (`011` = `r3`): Source `Rs` | Bits 2..0 (`100` = `r4`): Destination `Rd`.\n' +
        '2. **`STRB R3, [R2, R6]` $\\to$ `0x5593` (`0101 0 1 0 110 010 011`)**\n' +
        '   - Speichere das **Byte** (`B=1` Byte, `B=0` Word; `L=0` Store, `L=1` Load) aus `R3` (`011`) an der Speicheradresse `R2 + R6` (Base `010`, Offset `110`).\n' +
        '3. **`LDR r7, [PC, #844]` $\\to$ `0x4FD3` (`01001 111 11010011`)**\n' +
        '   - **Wichtige Klausurfalle (Folie 274):** Der Offset `#844` muss **word-aligned** (durch 4 teilbar) sein! Im 8-Bit-Feld `Word8` werden nur die oberen 8 Bit ($844 / 4 = 211_{10} = \\text{0xD3} = 11010011_2$) gespeichert!',
      table: {
        headers: ['Hex-Code', '16-Bit Binär (Gruppiert)', 'Disassemblierter ARM-Thumb Befehl', 'Bedeutung (Vorlesungsübung Folie 275/276)'],
        rows: [
          ['C9E0', '1100 1 001 11100000', 'LDMIA R1!, {R5-R7}', 'Fülle Register R5 bis R7 (Bits 5,6,7 = 11100000) aus Speicher ab Adresse R1, aktualisiere danach R1'],
          ['19AD', '00011 0 0 110 101 101', 'ADD R5, R5, R6', 'Addiere R5 (101) und R6 (110), speichere Ergebnis in R5 (101) (I=0 Register, Op=0 ADD)'],
          ['1BED', '00011 0 1 111 101 101', 'SUB R5, R5, R7', 'Subtrahiere R7 (111) von R5 (101), speichere Ergebnis in R5 (101) (I=0 Register, Op=1 SUB)'],
          ['00AE', '000 00 00010 101 110', 'LSL R6, R5, #2', 'Shifte Wert in R5 (101) um 2 Bit nach links (= Multiplikation mit 4!), Ergebnis in R6 (110)'],
          ['9601', '1001 0 110 00000001', 'STR R6, [SP, #4]', 'Speichere R6 (110) auf dem Stack mit 1 Wortlänge (= 4 Byte!) Offset zum Stack Pointer SP']
        ]
      }
    },
    {
      id: 'inf-08-s4',
      title: '4. Die 6 Speicheradressierungsarten (Folien 291–295)',
      badge: 'Merksatz',
      content:
        'In der Klausur musst du anhand eines Assembler-Befehls sofort erkennen, welche der **6 Adressierungsarten** vorliegt:',
      table: {
        headers: ['Adressierungsart', 'Funktionsprinzip', 'Vorlesungsbeispiel (Folien 291–295)'],
        rows: [
          ['1. Register-Adressierung', 'Quelle oder Ziel ist direkt ein CPU-Register.', 'ADD R1, R2, R3 (Addiere R2 und R3 -> R1)'],
          ['2. Unmittelbare Adressierung (Immediate)', 'Der Operand (die Konstante) steht unmittelbar selbst im Befehlswort.', 'ADD R1, R2, #1 (Addiere Konstante 1 zu R2 -> R1)'],
          ['3. Direkte Adressierung', 'Der Operand wird über eine fest im Befehl stehende Speicheradresse angesprochen.', 'MOV R1, [0x8001024] (Lade Inhalt von Adresse 0x8001024)'],
          ['4. Indirekte Adressierung', 'Die Speicheradresse steht in einem Register (wirkt wie ein Pointer in C!).', 'MOV R5, 0x8001024; MOV R1, [R5]'],
          ['5. Indizierte Adressierung', 'Basisadresse in einem Register + Offset-Addition (ideal für C-Arrays und Stackframes).', 'MOV R1, [R5+6] (Lade Inhalt 6 Bytes nach Adresse in R5)'],
          ['6. Relative Adressierung', 'Wie indiziert, aber ausgehend von einem impliziten Spezialregister (z. B. PC bei relativen Sprüngen oder SP).', '10002308: JNZ, -4 (Springe PC - 4 Bytes zurück zu 10002304)']
        ]
      }
    },
    {
      id: 'inf-08-s5',
      title: '5. Spezialregister, Sprungbefehle & Funktionsaufrufe (Stack / LR)',
      badge: 'Klausurfalle',
      content:
        '### Die 4 wichtigsten Spezialregister (Folien 296–300)\n' +
        '1. **Program Counter (`PC`, Programmzähler / Befehlszähler):** Zeigt immer auf den **nächsten** auszuführenden Befehl. Wird nach jedem Fetch erhöht (bei variabler Befehlslänge erst nach dem Decode); bei Sprüngen wird die Zieladresse in den `PC` geladen.\n' +
        '2. **Link Register (`LR`, typisch für ARM):** Speichert bei einem Funktionsaufruf mit `BL` (*Branch and Link*) die **Rücksprungadresse** (den alten `PC`). Das spart bei einfachen Funktionsaufrufen (Blattfunktionen wie `inner()` auf Folie 290) den langsamen Stack-Zugriff! Rücksprung erfolgt dann einfach per `bx lr`. **Wichtig:** Bei *verschachtelten* Funktionsaufrufen (`outer` $\\to$ `middle` $\\to$ `inner`) muss `LR` mit `push {r7, lr}` auf dem Stack gesichert werden (Rücksprung dann direkt über `pop {r7, pc}`).\n' +
        '3. **Stack Pointer (`SP`, Stapelzeiger):** Zeigt auf das Ende des vom Stack (**LIFO-Speicher**, *Last-In-First-Out*) belegten Speicherbereichs. `PUSH` und `POP` legen Daten ab bzw. holen sie und passen den `SP` automatisch an. Die **MMU (*Memory Management Unit*)** überwacht die vom Betriebssystem gesetzten Stack-Grenzen (Stack Overflow $\\to$ Exception).\n' +
        '4. **Prozessorstatuswort (`PSW` / `PSR` / bei ARM Cortex-M4: `APSR`):** Speichert den Betriebsmodus (z. B. User vs. Hypervisor/Exception Level) sowie die **Statusflags (Condition Codes)** des letzten Befehls für bedingte Sprünge (`BEQ`, `BNE`, `BGE`, `BGT`, `BLE`):\n' +
        '   - **`N` (Bit 31, Negative flag):** Letztes Ergebnis war negativ (MSB = 1).\n' +
        '   - **`Z` (Bit 30, Zero flag):** Letztes Ergebnis war `0x00` (z. B. nach `CMP r2, r3`, wenn $r_2 == r_3$).\n' +
        '   - **`C` (Bit 29, Carry/Borrow flag):** Übertrag bei unsigned Arithmetik.\n' +
        '   - **`V` (Bit 28, Overflow flag):** Vorzeichen-Überlauf im Zweierkomplement.\n' +
        '   - **`Q` (Bit 27):** DSP Overflow / Saturation Flag.',
      codeBlocks: [
        {
          language: 'arm',
          title: 'Verschachtelte Funktionsaufrufe & Compiler-Optimierung (Folien 284–290)',
          code: `; 1) Mit Compiler-Optimierung (-O1/-O2/-O3) berechnet GCC die Schleife
;    von 42 bis 47 (42+43+44+45+46+47 = 267) schon zur Compile-Zeit!
doSum():
    movw r0, #267
    bx   lr

; 2) Verschachtelter Aufruf (Folie 290): Parameter wird in r0 übergeben,
;    Rückgabewert steht ebenfalls in r0!
middle:
    push {r7, lr}      ; LR auf Stack sichern, weil middle selbst inner() aufruft!
    ...
    bl   inner         ; setzt LR = Rücksprungadresse in middle
    ...
    pop  {r7, pc}      ; lädt gesichertes LR direkt in den PC -> Rücksprung!`
        }
      ]
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-08-1',
      tag: 'Architektur',
      question: 'Worin unterscheiden sich Von-Neumann- und Harvard-Architektur, und wie kombinieren moderne CPUs beide Konzepte?',
      answer: '- **Von-Neumann:** **Ein gemeinsamer Speicher** und ein gemeinsamer Bus für Programme und Daten.\n- **Harvard:** **Getrennte Speicher und Busse** für Programme und Daten.\n- **Moderne CPUs:** Nutzen **intern** (L1-Caches) eine **Harvard-Architektur**, **extern** (CPU + RAM) eine **Von-Neumann-Architektur** (ergänzt um **NX-Flags** für Datenseiten).'
    },
    {
      id: 'fc-inf-08-2',
      tag: 'CPU-Steuerwerk',
      question: 'Welche Aufgaben haben die Register PC (Program Counter) und IR (Instruction Register) im Fetch-Decode-Execute-Zyklus?',
      answer: '- **PC (Programmzähler):** Hält die Speicheradresse des **nächsten** zu holenden Befehls (wird beim Fetch erhöht).\n- **IR (Befehlsregister):** Hält den **aktuell geladenen** Maschinenbefehl während er dekodiert und ausgeführt wird.'
    },
    {
      id: 'fc-inf-08-3',
      tag: 'ARM-Thumb',
      question: 'Warum wird beim ARM-Thumb-Befehl `STR R6, [SP, #4]` (Maschinencode `0x9601`) als Offset im Binärcode `00000001` statt `00000100` gespeichert?',
      answer: 'Weil Wort-Zugriffe auf dem Stack und relativ zum `PC` **word-aligned** (Vielfache von 4 Byte) sind! Im Befehlswort wird der Offset daher in **Wortlängen** ($4\\,\\text{Byte} / 4 = 1$) gespeichert, um den 8-Bit-Wertebereich viermal besser auszunutzen.'
    },
    {
      id: 'fc-inf-08-4',
      tag: 'Adressierung',
      question: 'Nenne und erkläre die 6 Speicheradressierungsarten aus der Vorlesung mit jeweils einem kurzen Beispiel!',
      answer: '1. **Register:** `ADD R1, R2, R3` (Operanden in Registern)\n2. **Unmittelbar (Immediate):** `ADD R1, R2, #1` (Konstante im Befehl)\n3. **Direkt:** `MOV R1, [0x8001024]` (Speicheradresse im Befehl)\n4. **Indirekt:** `MOV R1, [R5]` (Adresse steht im Register wie ein Pointer)\n5. **Indiziert:** `MOV R1, [R5+6]` (Register-Basisadresse + Offset)\n6. **Relativ:** `JNZ, -4` (Offset relativ zu implizitem Spezialregister wie `PC`)'
    },
    {
      id: 'fc-inf-08-5',
      tag: 'Spezialregister',
      question: 'Wozu dient das Link Register (LR) bei ARM-Prozessoren und wann reicht es allein NICHT mehr aus?',
      answer: 'Bei einem Funktionsaufruf mit `BL` (*Branch and Link*) speichert die CPU die **Rücksprungadresse direkt im `LR`**, was einen langsamen Stack-Zugriff spart.\nBei **verschachtelten Funktionsaufrufen** (Funktion ruft weitere Funktion auf) würde `LR` überschrieben werden und muss deshalb per `push {..., lr}` auf dem **Stack (LIFO)** gesichert werden.'
    },
    {
      id: 'fc-inf-08-6',
      tag: 'Statusregister',
      question: 'Wofür stehen die Statusflags N, Z, C, V im ARM-Prozessorstatusregister (APSR / PSW, Folie 300)?',
      answer: '- **N (Negative):** Ergebnis ist negativ (MSB = 1)\n- **Z (Zero):** Ergebnis ist Null (`0x00`)\n- **C (Carry):** Übertrag / Borrow bei unsigned Operationen\n- **V (Overflow):** Vorzeichen-Überlauf im Zweierkomplement'
    }
  ],
  quiz: [
    {
      id: 'q-inf-08-1',
      question: 'Welche Adressierungsart liegt bei der Befehlsfolge "MOV R5, 0x8001024" gefolgt von "MOV R1, [R5]" im zweiten Befehl vor (Folie 293)?',
      options: [
        'Unmittelbare Adressierung (Immediate)',
        'Direkte Adressierung',
        'Indirekte Adressierung (Register R5 wirkt wie ein Pointer in C)',
        'Relative Adressierung über den Program Counter'
      ],
      correctIndex: 2,
      explanation: 'Bei MOV R1, [R5] steht die Zieladresse in einem Register (R5). Das nennt man indirekte Adressierung (entspricht der Dereferenzierung eines Pointers *p in C).'
    },
    {
      id: 'q-inf-08-2',
      question: 'Was berechnet der ARM-Thumb-Befehl "LSL R6, R5, #2" (Maschinencode 0x00AE aus der Disassemblierungs-Übung Folie 275/276)?',
      options: [
        'Er addiert 2 zu R5 und speichert das Ergebnis in R6.',
        'Er verschiebt die Bits in R5 um 2 Stellen nach links (entspricht einer Multiplikation mit 4) und speichert das Ergebnis in R6.',
        'Er lädt 2 Bytes aus dem Speicher ab Adresse R5 nach R6.',
        'Er teilt R5 durch 2 und speichert den Rest in R6.'
      ],
      correctIndex: 1,
      explanation: 'LSL steht für Logical Shift Left. Ein Links-Shift um k = 2 Bits multipliziert den Wert mit 2² = 4 und legt das Ergebnis in R6 ab.'
    },
    {
      id: 'q-inf-08-3',
      question: 'Nach welchem Prinzip arbeitet der Stack (Stapelspeicher), der über den Stack Pointer (SP) verwaltet wird (Folie 288)?',
      options: [
        'FIFO (First-In-First-Out)',
        'LIFO (Last-In-First-Out)',
        'Random Access mit Hash-Tabellen',
        'Ringpuffer mit Lese- und Schreibzeiger'
      ],
      correctIndex: 1,
      explanation: 'Der Stack arbeitet als LIFO-Speicher (Last-In-First-Out): Das zuletzt mit PUSH abgelegte Element (z. B. Rücksprungadresse der innersten Funktion) wird mit POP als erstes wieder vom Stapel genommen.'
    },
    {
      id: 'q-inf-08-4',
      question: 'Was macht der GCC-Compiler bei aktivierter Optimierung (-O1, -O2, -O3) aus der Funktion doSum(), die in einer Schleife die Zahlen von 42 bis 47 aufaddiert (Folie 284–286)?',
      options: [
        'Er rollt die Schleife in 6 einzelne ADD-Befehle aus.',
        'Er ersetzt die gesamte Schleife zur Compile-Zeit durch das konstante Ergebnis: "movw r0, #267" gefolgt von "bx lr".',
        'Er lagert die Berechnung auf die FPU aus.',
        'Er wirft einen Compiler-Fehler, weil die Startvariable in der for-Schleife leer ist.'
      ],
      correctIndex: 1,
      explanation: 'Da Startwert (42) und Endwert (47) zur Compile-Zeit bekannt sind, führt der optimierende Compiler Constant Folding durch und lädt direkt den Ergebniswert 267 in das Rückgaberegister r0.'
    }
  ]
};
