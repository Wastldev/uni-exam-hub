import { ExamTopic } from '../types';

export const topic07SchaltwerkeSequentiell: ExamTopic = {
  id: 'inf-07-schaltwerke-sequentiell',
  number: 7,
  title: 'Digitaltechnik II: Schaltnetzwerke, Flip-Flops & FPGAs',
  subtitle: 'Multiplexer, Halb-/Volladdierer, Carry-Select-Adder, RS- & D-Flip-Flop, Register, HDL & FPGA',
  sourcePdf: 'einf1-6-digitaltechnik-schaltungen.pdf (Teil 2)',
  slideRange: 'Folien 225–257',
  estimatedMinutes: 60,
  summary:
    'Kombinatorische Schaltnetzwerke (Multiplexer als Universalbaustein, 2-Bit-Komparator, Halb-/Volladdierer, Ripple-Carry vs. Carry-Select-Adder, ALU TI74181) sowie sequentielle Logik mit Speicher und Takt (RS-Flip-Flop, pegel- und flankengetriggertes D-Flip-Flop, Register, Verilog/VHDL und FPGA-LUTs).',
  sections: [
    {
      id: 'inf-07-s1',
      title: '1. Multiplexer (MUX) als Universalbaustein & FPGA-Grundlage',
      badge: 'Kernaussage',
      content:
        'Ein **Multiplexer** ist ein Schaltnetzwerk zur Auswahl zwischen zwei oder mehr Eingängen anhand eines Steuersignals (Selektors $s$).\n' +
        '- **2-zu-1-Multiplexer (Eingänge $a, b$, Selektor $s$):** Bei $s = 0$ ist $z = a$, bei $s = 1$ ist $z = b$.\n' +
        '  - **Schaltfunktion:** $f(a, b, s) = (a \\land \\neg s) \\lor (b \\land s) = a\\bar{s} + bs$.\n' +
        '- **Klausurfrage (Folie 226):** *Warum ist eine naive 2-Transistor-CMOS-Schaltung (nur 1 p-MOS an $a$ und 1 n-MOS an $b$) für den Multiplexer wenig praktikabel?*\n' +
        '  1. Umschalten von $s$ führt möglicherweise zu mehrfachen Pegelwechseln (Glitches) bei $z$.\n' +
        '  2. Beim Umschalten ist kurzzeitig ein **direkter Stromfluss zwischen den Eingängen $a$ und $b$** möglich.\n' +
        '  3. **Keine CMOS-typische Signalverstärkung** (keine Verbindung zu $V_{DD}$/$\\text{GND}$), der Pegel bei $z$ **degradiert**!\n' +
        '- **Vollständigkeit des 2-zu-1-MUX (Folie 229):** Ein 2-Input-Multiplexer (mit Konstanten `0` und `1`) bildet bereits einen **vollständigen Satz** für alle Booleschen Funktionen!\n' +
        '  - **`AND(a, b)`:** Eingang `0` $= 0$, Eingang `1` $= b$, Selektor $= a \\implies z = 0\\cdot\\bar{a} + b\\cdot a = ab$.\n' +
        '  - **`OR(a, b)`:** Eingang `0` $= b$, Eingang `1` $= 1$, Selektor $= a \\implies z = b\\bar{a} + 1\\cdot a = a + b$.\n' +
        '  - **`NOT(a)`:** Eingang `0` $= 1$, Eingang `1` $= 0$, Selektor $= a \\implies z = 1\\cdot\\bar{a} + 0\\cdot a = \\bar{a}$.\n' +
        '- **$2^k$-zu-1-Multiplexer (Folie 227):** Mit $k$ Selektoreingängen ($s_0 \\dots s_{k-1}$) wählt man aus **$2^k$ Dateneingängen** aus. Belegt man die $2^k$ Eingänge fest mit den `0`/`1`-Werten einer Wahrheitstabelle, lässt sich **jede beliebige Boolesche Funktion mit $k$ Variablen** realisieren $\\implies$ **Grundprinzip der Look-Up-Tables (LUTs) in FPGAs**!'
    },
    {
      id: 'inf-07-s2',
      title: '2. Kombinatorische Schaltkreise: Halbaddierer, Volladdierer & Carry-Select-Adder',
      badge: 'Algorithmus',
      content:
        '### A) Halbaddierer (HA) vs. Volladdierer (FA) (Folie 233)\n' +
        '- **Halbaddierer (HA):** Addiert zwei Bits $a$ und $b$ (ohne eingehenden Übertrag!).\n' +
        '  - **Summe:** $s = a \\oplus b$ (**1 XOR-Gatter**)\n' +
        '  - **Übertrag (Carry):** $c = a \\land b$ (**1 AND-Gatter**)\n' +
        '- **Volladdierer (FA):** Addiert zwei Bits $a, b$ **und einen eingehenden Übertrag $c_{in}$** (besteht aus **2 Halbaddierern + 1 OR-Gatter**):\n' +
        '  - **Summe:** $s = (a \\oplus b) \\oplus c_{in}$\n' +
        '  - **Ausgehender Übertrag:** $c_{out} = (a \\land b) \\lor ((a \\oplus b) \\land c_{in})$\n\n' +
        '### B) 8-Bit Ripple-Carry-Adder vs. Carry-Select-Adder (Folien 234–237)\n' +
        '- Beim einfachen **8-Bit-Addierer** (1 HA für Bit 0 + 7 FAs für Bits 1..7) muss das Carry-Signal nacheinander durch alle Addierer durchgeschleift werden $\\implies$ **lange Signallaufzeit** bei breiten Registern (z. B. 64 Bit).\n' +
        '- **Abhilfe: Carry-Select-Adder (Folien 235–237):**\n' +
        '  1. Das $N$-Bit-Register wird in zwei Hälften à $N/2$ Bit geteilt.\n' +
        '  2. Für die **obere Hälfte** werden **zwei parallele $N/2$-Bit-Addierer** bereitgestellt: Einer rechnet spekulativ mit $c_{N/2} = 0$, der andere gleichzeitig mit $c_{N/2} = 1$.\n' +
        '  3. Sobald der Addierer der **unteren Hälfte** fertig ist, schaltet sein tatsächliches Carry-Out-Bit $c_{N/2}$ über **Multiplexer** sofort das richtige der beiden schon fertig berechneten oberen Ergebnisse durch!\n' +
        '  - **Vorteil:** Deutlich kürzere Laufzeit des Carry-Signals (fast doppelt so schnell).\n' +
        '  - **Nachteil:** Es werden **ca. 50 % mehr Gatter** benötigt (zusätzlicher $N/2$-Addierer + Multiplexer).\n' +
        '- *Historischer Meilenstein (Folie 238/239):* Der **TI 74181 (1970)** war das erste vollständige Rechenwerk (**ALU**) auf einem einzigen Chip (16 logische + 16 arithmetische Funktionen auf $2 \\times 4$ Bit).'
    },
    {
      id: 'inf-07-s3',
      title: '3. Sequentielle Logik: RS-Flip-Flop, D-Flip-Flop & Register',
      badge: 'Definition',
      content:
        '- **Kombinatorische Logik:** Ausgangswerte hängen **nur** von den aktuell anliegenden Eingangssignalen ab.\n' +
        '- **Sequentielle Logik:** Ausgangswerte hängen auch von der **Eingangshistorie** (früheren Eingängen) ab.\n\n' +
        '> **Merksatz (Folie 241):** *Sequentielle Logik ist eine kombinatorische Logik mit Speicher (Register) und Taktsignal (Clock).*',
      table: {
        headers: ['Speicherbaustein', 'Aufbau & Eingänge', 'Verhalten & Besonderheiten (Folien 244–253)'],
        rows: [
          ['RS-Flip-Flop (RS-FF)', '2 rückgekoppelte NOR-Gatter; Eingänge S (Set) und R (Reset)', 'S=0, R=0: speichern (keine Änderung) | S=1, R=0: Q=1 (Set) | S=0, R=1: Q=0 (Reset) | S=1, R=1: UNGÜLTIG! Problem: Schaltet sofort bei jedem Glitch am Eingang.'],
          ['Pegelgetriggertes D-Flip-Flop (Latch)', 'Eingang D (Data) + Takteingang CLK vor einem RS-FF', 'Übernimmt den Eingang D auf Q solange der Taktpegel positiv ist (CLK = 1). Bei CLK = 0 ist der Zustand eingefroren.'],
          ['Flankengetriggertes D-Flip-Flop (Edge-Triggered DFF)', 'D-FF + Verzögerungselement (delay element) aus ungerader Anzahl (>= 3) von NOT-Gattern am CLK', 'Sample-and-Hold-Prinzip: Öffnet nur für ein winziges Zeitfenster (sample time) unmittelbar nach der steigenden Taktflanke (rising clock edge)!'],
          ['n-Bit-Register', 'n parallele D-Flip-Flops an einer gemeinsamen Taktleitung (CLK)', 'Speichert ein n-Bit-Datenwort (z. B. 32-Bit CPU-Register wie eax, ebx) exakt synchron zur Taktflanke.']
        ]
      },
      keyTakeaway: 'Timing & Pipelining (Folie 252): Die Signallaufzeit durch die kombinatorische Logik zwischen zwei D-Flip-Flops muss zwingend kürzer sein als eine Taktperiode! Durch Einfügen von D-Flip-Flops zerlegt man lange Kombinatorik in kleinere Stufen -> Auswertung braucht mehr Takte, aber es ist eine viel höhere Taktfrequenz möglich (Pipelining).'
    },
    {
      id: 'inf-07-s4',
      title: '4. Hardwarebeschreibungssprachen (HDLs) & FPGAs',
      badge: 'Merksatz',
      content:
        '- **HDLs (*Hardware Description Languages*, Folie 254):** Moderne Schaltungen werden in **Verilog** oder **VHDL** (*Very High Speed Integrated Circuit HDL*) auf **RTL-Ebene (*Register Transfer Logic*)** geschrieben (man definiert Register und die verbindende Kombinatorik). Ein Compiler synthetisiert daraus Gatter für **ASICs** oder **FPGAs**.\n' +
        '- **Aufbau einer FPGA-Logikzelle (LUT4, Folie 255):** Besteht aus einem **16x1-Bit-Speicher** für die Wahrheitstabelle, einem **16-zu-1-Multiplexer** (gesteuert durch die 4 Eingänge $x_0 \\dots x_3$), einem nachgeschalteten **D-Flip-Flop** und einem **2-zu-1-Multiplexer** (mit Konfigurationsbit zur Wahl zwischen *synchronem/getaktetem* und *asynchronem/kombinatorischem* Ausgang).\n' +
        '- **FPGA-Vor- und Nachteile (Folien 256–257):**\n' +
        '  - **Vorteile:** Hohe Energieeffizienz, massiver Grad an Parallelverarbeitung, flexibel rekonfigurierbar (auch im Feld über Netzwerk via $\\mu\\text{C}$), kurze *Time-to-Market*, präzises/kalkulierbares Timing für **Echtzeitanwendungen** und **Rapid Prototyping**.\n' +
        '  - **Nachteil:** Höhere Stückkosten ($10\\,\\text{€}$ bis $>1000\\,\\text{€}$) als ein für Millionenstückzahlen gefertigter **ASIC**.'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-07-1',
      tag: 'Multiplexer',
      question: 'Wie lautet die Boolesche Schaltfunktion eines 2-zu-1-Multiplexers mit den Eingängen a, b und dem Selektor s?',
      answer: '$$f(a, b, s) = (a \\land \\neg s) \\lor (b \\land s) = a\\bar{s} + bs$$\n(Bei $s=0$ wird $a$ durchgeschaltet, bei $s=1$ wird $b$ durchgeschaltet.)'
    },
    {
      id: 'fc-inf-07-2',
      tag: 'Addierer',
      question: 'Wie unterscheidet sich ein Halbaddierer (HA) von einem Volladdierer (FA) und wie funktioniert ein Carry-Select-Adder?',
      answer: '- **Halbaddierer:** Addiert 2 Bits ($a, b$) ohne Carry-In ($s = a \\oplus b$, $c = a \\land b$).\n- **Volladdierer:** Addiert 3 Bits ($a, b, c_{in}$), aufgebaut aus 2 HAs + 1 OR-Gatter.\n- **Carry-Select-Adder:** Teilt $N$ Bit in zwei $N/2$-Hälften und berechnet die obere Hälfte parallel zweimal (einmal für $C=0$, einmal für $C=1$). Ein Multiplexer wählt anschließend sofort das passende Ergebnis aus (**Vorteil:** kürzere Carry-Laufzeit, **Nachteil:** ~50 % mehr Gatter).'
    },
    {
      id: 'fc-inf-07-3',
      tag: 'Flip-Flops',
      question: 'Wie lautet die Wahrheitstabelle eines RS-Flip-Flops (aus 2 NOR-Gattern) und warum ist es ohne Takt problematisch?',
      answer: '- $R=0, S=0$: **Keine Änderung** (Speichern)\n- $R=0, S=1$: **$Q = 1$** (Set)\n- $R=1, S=0$: **$Q = 0$** (Reset)\n- $R=1, S=1$: **Ungültiger Zustand**\n*Problem:* Schaltet asynchron bei jedem Zwischenwechsel (Glitch) der vorgeschalteten Kombinatorik.'
    },
    {
      id: 'fc-inf-07-4',
      tag: 'D-Flip-Flop',
      question: 'Wie wird beim flankengetriggerten D-Flip-Flop (Folie 250–251) technisch erreicht, dass nur genau bei der steigenden Taktflanke geschaltet wird?',
      answer: 'Durch ein **Verzögerungselement (*delay element*)** aus einer **ungeraden Anzahl ($\\ge 3$) von NOT-Gattern** in der Clock-Zuleitung.\nNur für das kurze Verzögerungszeitfenster (*sample time*) unmittelbar nach der steigenden Taktflanke sind `CLK` und der verzögerte invertierte Ausgang gleichzeitig `1`, sodass die Eingangs-AND-Gatter kurz öffnen (*Sample-and-Hold*).'
    },
    {
      id: 'fc-inf-07-5',
      tag: 'FPGA & HDL',
      question: 'Aus welchen Komponenten besteht eine LUT4-Zelle in einem FPGA (Folie 255) und wann setzt man FPGAs statt ASICs ein?',
      answer: '- **LUT4-Aufbau:** 16x1-Bit-Speicher (für die Wahrheitstabelle) + 16-zu-1-Multiplexer + D-Flip-Flop + 2-zu-1-Multiplexer (synchron/asynchron-Wahlbit).\n- **Einsatz:** Kleine Stückzahlen, Rapid Prototyping, Echtzeitanwendungen mit präzisem Timing und hohe Parallelverarbeitung.'
    }
  ],
  quiz: [
    {
      id: 'q-inf-07-1',
      question: 'Wie müssen die Eingänge (0, 1) und der Selektor eines 2-zu-1-Multiplexers beschaltet werden, damit er die Funktion OR(a, b) berechnet (Folie 229)?',
      options: [
        'Eingang 0 = 0, Eingang 1 = b, Selektor = a',
        'Eingang 0 = b, Eingang 1 = 1, Selektor = a',
        'Eingang 0 = 1, Eingang 1 = 0, Selektor = a',
        'Eingang 0 = a, Eingang 1 = b, Selektor = 0'
      ],
      correctIndex: 1,
      explanation: 'Mit Eingang 0 = b, Eingang 1 = 1 und Selektor = a lautet die Multiplexer-Funktion: f = b·a̅ + 1·a = a + b = OR(a, b).'
    },
    {
      id: 'q-inf-07-2',
      question: 'Was ist laut Vorlesung (Folie 235/236) der zentrale Trade-off eines Carry-Select-Adders gegenüber einem einfachen Ripple-Carry-Adder?',
      options: [
        'Er spart 50 % der Gatter ein, benötigt dafür aber doppelt so viele Taktzyklen.',
        'Er verkürzt die Laufzeit des Carry-Signals erheblich, benötigt dafür aber ca. 50 % mehr Gatter (zusätzlicher N/2-Addierer + Multiplexer).',
        'Er kann nur positive Zahlen addieren und funktioniert nicht im Zweierkomplement.',
        'Er benötigt keinen Strom, arbeitet aber nur bis 4 Bit.'
      ],
      correctIndex: 1,
      explanation: 'Beim Carry-Select-Adder wird die obere Registerhälfte gleichzeitig mit C=0 und C=1 berechnet und per MUX ausgewählt -> viel kürzere Carry-Laufzeit, aber rund 50 % mehr Gatteraufwand.'
    },
    {
      id: 'q-inf-07-3',
      question: 'Woraus besteht das Verzögerungselement (delay element) in einem flankengetriggerten D-Flip-Flop laut Folie 250?',
      options: [
        'Aus einer geraden Anzahl von OR-Gattern',
        'Aus einer Kette von NOT-Gattern mit ungerader Anzahl (≥ 3)',
        'Aus einem 16-zu-1-Multiplexer',
        'Aus einer Spule und einem Relais'
      ],
      correctIndex: 1,
      explanation: 'Eine Kette aus einer ungeraden Anzahl (≥ 3) von NOT-Gattern invertiert das Taktsignal UND verzögert es um die Gatterlaufzeit. Dadurch sind CLK und das verzögerte invertierte Signal genau nach der steigenden Flanke kurzzeitig beide 1.'
    },
    {
      id: 'q-inf-07-4',
      question: 'Welcher Zustand ist bei einem klassischen RS-Flip-Flop aus zwei NOR-Gattern verboten bzw. ungültig (Folie 245)?',
      options: [
        'R = 0 und S = 0',
        'R = 0 und S = 1',
        'R = 1 und S = 0',
        'R = 1 und S = 1'
      ],
      correctIndex: 3,
      explanation: 'Bei R = 0, S = 0 speichert das RS-Flip-Flop den alten Zustand. Bei R = 1 und S = 1 (gleichzeitiges Setzen und Zurücksetzen) werden beide Ausgänge Q und Q̅ auf 0 gezwungen, was die Invers-Bedingung verletzt (ungültiger Zustand).'
    }
  ]
};
