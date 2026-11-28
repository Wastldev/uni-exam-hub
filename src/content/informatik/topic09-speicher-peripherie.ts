import { ExamTopic } from '../types';

export const topic09SpeicherPeripherie: ExamTopic = {
  id: 'inf-09-speicher-peripherie',
  number: 9,
  title: 'Speicherhierarchie, SRAM/DRAM & Peripherie (I/O)',
  subtitle: 'Systembus, Speicherpyramide, FIFO/LIFO, 6T-SRAM vs. 1T1C-DRAM (Banking), Flash/HDD & Memory-Mapped I/O',
  sourcePdf: 'einf1-8-speicher-peripherie.pdf',
  slideRange: 'Folien 301–333',
  estimatedMinutes: 55,
  summary:
    'Systembus (Adress-, Daten-, Steuerbus, Master/Follower), Speicherpyramide (Primär- vs. Sekundärspeicher), Organisationsformen (Direkt, Dual-Port, Schieberegister, FIFO, LIFO), detaillierter Schaltungsaufbau von 6T-SRAM und 1T1C-DRAM (zerstörendes Lesen, Refresh, Burst-Mode, Banking), nichtflüchtige Speicher (EEPROM, Flash, HDD) und Peripherie-Anbindung (DR, CSR, Memory-Mapped I/O).',
  sections: [
    {
      id: 'inf-09-s1',
      title: '1. Systembus & die Speicherpyramide',
      badge: 'Definition',
      content:
        '### A) Der Systembus (Folien 303–305)\n' +
        'Besteht aus parallelen Leitungen, die CPU, Hauptspeicher und Peripherie-Controller verbinden, aufgeteilt in:\n' +
        '1. **Adressbus:** Wählt die Speicheradresse / das Gerät aus.\n' +
        '2. **Datenbus:** Überträgt die eigentlichen Nutzdaten.\n' +
        '3. **Steuerbus (Steuerleitungen):** Z. B. Taktsignal (`clk`) und `not read/write` (Lese-/Schreibsignal).\n' +
        '- **Master-Follower-Prinzip:** Ein **Busmaster / Buscontroller** (z. B. CPU) gibt Adresse und `read/write`-Kommando vor; das **Device (Follower, früher Slave)** liefert beim synchronen Lesen die Daten bzw. übernimmt sie beim synchronen Schreiben zur Taktflanke.\n\n' +
        '### B) Primärspeicher vs. Sekundärspeicher & Speicherpyramide (Folien 306–309)\n' +
        '- **Primärspeicher (Hauptspeicher / Arbeitsspeicher):** Direkt über physische Speicheradressen durch die CPU adressierbar. Entweder flüchtig (**RAM**: SRAM, DRAM) oder dauerhaft (**ROM**: Flash, MRAM, EEPROM).\n' +
        '- **Sekundärspeicher:** Nur **indirekt über I/O-Schnittstellen-Hardware und Software (Dateisystem)** adressierbar, immer **persistent** (SSD/Flash, Magnetfestplatte HDD, Magnetbänder wie LTO-10 mit 40 TB/Cartridge, optische Medien).',
      table: {
        headers: ['Stufe der Speicherpyramide', 'Flüchtigkeit', 'Typische Zugriffszeit (Folie 309)', 'Eigenschaften (Geschwindigkeit vs. Kosten)'],
        rows: [
          ['1. CPU-Register', 'volatil (flüchtig)', '1 – 5 ns (< 1 ns)', 'Am schnellsten, am teuersten pro Bit, kleinste Kapazität'],
          ['2. CPU-Cache (L1/L2/L3, SRAM)', 'volatil (flüchtig)', '1 – 10 ns', 'Extrem schnell, auf dem CPU-Die integriert'],
          ['3. Hauptspeicher (DRAM)', 'volatil (flüchtig)', '10 – 100 ns (ca. 30 ns)', 'Guter Kompromiss für Arbeitsspeicher (Gigabyte-Bereich)'],
          ['4. Solid State Disk (SSD, Flash)', 'persistent (dauerhaft)', '0,1 – 1 ms', 'Schneller Sekundärspeicher ohne bewegliche Teile'],
          ['5. Magnetische Festplatte (HDD)', 'persistent (dauerhaft)', '1 – 10 ms', 'Mechanische rotierende Scheiben (CHS-Adressierung)'],
          ['6. Bandlaufwerke / Optische Speicher', 'persistent (dauerhaft)', '0,1 – 100 s', 'Am langsamsten, aber extrem günstig pro Terabyte (Archiv)']
        ]
      }
    },
    {
      id: 'inf-09-s2',
      title: '2. Speicherorganisation: Direkt, Dual-Port, Schieberegister, FIFO & LIFO',
      badge: 'Kernaussage',
      content:
        'Je nach Anwendungsfall werden Speicher unterschiedlich adressiert und organisiert (Folien 310–314):',
      table: {
        headers: ['Organisationsform', 'Funktionsprinzip', 'Typische Anwendung'],
        rows: [
          ['Direkt adressierbarer Speicher', '2D-Matrix mit Reihen- und Spaltendekodierer; pro Zeiteinheit wird genau 1 Element per Adresse gewählt.', 'Klassischer RAM (SRAM / DRAM)'],
          ['Mehrport-Speicher (Dual-Ported)', 'Mehrere Adress-/Datenbusse erlauben gleichzeitige Zugriffe (erfordert Schutz gegen Lese-/Schreib-Inkonsistenzen!).', 'CPU-Register, auf die CPU und Peripherie gleichzeitig zugreifen; Video-RAM'],
          ['Schieberegisterspeicher', 'Bitmuster wird taktweise bitweise hinein- oder herausgeschoben.', 'Wandlung zwischen parallelen Daten und seriellen Bitströmen (USB, SATA), Gray-Code/Funk'],
          ['FIFO-Speicher (First-In, First-Out)', 'Zuerst geschriebenes Element wird zuerst gelesen (Warteschlange / Puffer).', 'Implementiert als Ringspeicher mit zwei Zeigern: Schreibzeiger (nächster freier Platz) & Lesezeiger'],
          ['LIFO-Speicher (Last-In, First-Out)', 'Zuletzt geschriebenes Element wird zuerst gelesen (Stapelspeicher / Stack).', 'Programm-Stack mit nur einem Zeiger auf das letzte Element (Stack Pointer SP)']
        ]
      }
    },
    {
      id: 'inf-09-s3',
      title: '3. Statisches RAM (6T-SRAM) vs. Dynamisches RAM (1T1C-DRAM)',
      badge: 'Klausurfalle',
      content:
        'Der detaillierte Vergleich zwischen **SRAM** und **DRAM** (Folien 315–326) ist ein absolutes Kernthema der Klausur:\n\n' +
        '### A) Statisches RAM (SRAM) — Die 6-Transistor-Zelle (6T-Zelle in CMOS)\n' +
        '- **Aufbau:** Ein rückgekoppelter **Kreislauf aus 2 CMOS-Invertern** ($M_1, M_2$ und $M_3, M_4$, speichert `1 Bit` stabil durch die regenerative Eigenschaft von CMOS) plus **2 Auswahl-Transistoren ($M_5, M_6$)**, die über die **Wordline (`WL`)** geschaltet werden und die Zelle mit den komplementären **Bitlines (`BL` und `$\\overline{\\text{BL}}$`)** verbinden.\n' +
        '- **Auslesen aus SRAM (Folie 317, Beispiel $Q = 1$):**\n' +
        '  1. Beide Bitlines (`BL` und `$\\overline{\\text{BL}}$`) werden auf $\\frac{V_{DD}}{2}$ vorgeladen.\n' +
        '  2. Wordline `WL` wird geschaltet $\\implies M_5$ und $M_6$ öffnen.\n' +
        '  3. Da $Q = 1$ und $\\bar{Q} = 0$, ist $M_1$ offen und entlädt `$\\overline{\\text{BL}} \\to 0$`, während $M_4$ offen ist und `BL` auf `$V_{DD}$` lädt.\n' +
        '  4. Ein **Leseverstärker** wertet die Spannungsdifferenz zwischen `BL` und `$\\overline{\\text{BL}}$` aus.\n' +
        '- **Schreiben in SRAM (Folie 318):** `BL` und `$\\overline{\\text{BL}}$` werden von außen hart auf $V_{DD}$ bzw. $0$ getrieben, `WL` öffnet $M_5, M_6$ und überschreibt den Inverter-Zustand. **Wichtig:** Damit das Überschreiben gelingt, müssen **$M_5, M_6$ größer dimensioniert sein als $M_1 \\dots M_4$**!\n\n' +
        '### B) Dynamisches RAM (DRAM) — Die 1T1C-Zelle & Banking\n' +
        '- **Aufbau:** Nur **1 Transistor + 1 Kondensator (1T1C-Zelle)** $\\implies$ Flächenbedarf **$< 10\\%$ einer SRAM-Zelle**!\n' +
        '- **Problem 1 (Selbstentladung):** Der Kondensator entlädt sich von selbst $\\implies$ erfordert **aktiven Refresh alle $10\\,\\text{ms}$ bis $100\\,\\text{ms}$**.\n' +
        '- **Problem 2 (Zerstörendes Lesen!, Folie 322/323):** Beim Aktivieren der Wordline fließt die winzige Kondensatorladung in die Bitline ab — **der Lesezugriff zerstört die gespeicherten Daten in der gesamten Zeile**!\n' +
        '  - **Lösung:** Es wird immer eine **ganze Zeile** auf einmal ausgelesen, in einem schnellen **SRAM-Zeilenpuffer** zwischengespeichert und sofort wieder in die DRAM-Zeile **zurückgeschrieben**.\n' +
        '  - **Positiver Nebeneffekt:** Aufeinanderfolgende Adressen derselben Zeile stehen bereits im schnellen SRAM-Puffer bereit $\\implies$ **schnelles Lesen im Burst-Mode**!\n' +
        '- **DRAM-Banking (Folien 325/326):** DRAM ist in unabhängige **Bänke** unterteilt. Während eine Bank durch Precharge, Auslesen und Zurückschreiben für viele Takte **blockiert** ist, kann parallel auf eine *andere* Bank zugegriffen werden. In **Steuergeräten (Embedded)** legt man unterschiedliche Programme gezielt in verschiedene Bänke, um Interferenzen zu minimieren!',
      table: {
        headers: ['Merkmal', 'SRAM (Static RAM)', 'DRAM (Dynamic RAM)', 'EEPROM / Flash'],
        rows: [
          ['Speicherzelle', '6 Transistoren (6T, 2 CMOS-Inverter)', '1 Transistor + 1 Kondensator (1T1C)', 'Floating-Gate / isolierte Ladungszelle'],
          ['Zugriffszeit', '< 1 ns (sehr schnell)', 'ca. 30 ns', 'ms (Schreiben) / µs (Lesen)'],
          ['Flüchtigkeit / Refresh', 'Flüchtig, hält Daten solange Strom anliegt (kein Refresh nötig)', 'Flüchtig, braucht aktiven Refresh alle 10–100 ms', 'Nichtflüchtig (persistent ohne Strom)'],
          ['Lesevorgang', 'Zerstörungsfrei', 'Zerstörend! (Ganze Zeile in SRAM puffern & zurückschreiben)', 'Zerstörungsfrei'],
          ['Zellalterung', 'Keine Alterung durch Lesen/Schreiben', 'Keine Alterung durch Lesen/Schreiben', 'ALTERUNG beim Schreiben/Löschen (Ladung durch Isolationsschicht)!'],
          ['Einsatzgebiet', 'CPU-Register, L1/L2/L3-Cache, On-Chip-RAM', 'Hauptspeicher (Arbeitsspeicher)', 'Firmware, SSDs, USB-Sticks (Flash: blockweise!)']
        ]
      }
    },
    {
      id: 'inf-09-s4',
      title: '4. Nichtflüchtige Speicher & Peripherie-Anbindung (Memory-Mapped I/O)',
      badge: 'Merksatz',
      content:
        '### Nichtflüchtige Speicher (Folien 327–328)\n' +
        '- **EEPROM (*Electrically Erasable Programmable Read-Only Memory*):** Speichert Ladung in einer elektrisch isolierten Schicht. Da beim Löschen/Schreiben Ladungsträger **durch die Isolationsschicht** transportiert werden, **altert die Zelle** bei jedem Schreib-/Löschzyklus (begrenzte Zyklenfestigkeit!).\n' +
        '- **Flash-Speicher:** Sonderform des EEPROM, bei der nicht byteweise, sondern immer **ein ganzer Block von Zellen gemeinsam gelöscht/geschrieben** wird.\n' +
        '- **Magnetfestplatten (HDD):** Rotierende magnetisierbare Scheiben, zirkuläre Spuren und Sektoren (**CHS-Adressierung**: *Cylinder, Head, Sector*), Auslesen über Magnetfeldmessung (**Hall-Effekt**), Aufzeichnungsverfahren: PMR, SMR, HAMR.\n\n' +
        '### Peripherie und I/O-Controller (Folien 330–333)\n' +
        'Die CPU greift auf Peripheriegeräte (Tastatur, Drucker, USB, Netzwerk) **nicht direkt**, sondern über einen **I/O-Controller** mit zwei Registern zu:\n' +
        '1. **I/O Datenregister (`DR`):** Zwischenspeicher (Puffer) für Nutzdaten; kompensiert die unterschiedlichen Geschwindigkeiten von CPU und Peripherie und wandelt zwischen parallelen und seriellen Signalen.\n' +
        '2. **Control und Status Register (`CSR`):** Konfiguriert den Gerätemodus (Read/Write) und meldet den aktuellen Gerätestatus (bereit, beschäftigt/busy, Fehler).\n' +
        '- **Memory-Mapped I/O (Folie 333):** Die Register (`DR`, `CSR`) der I/O-Einheiten erhalten **reguläre Adressen im allgemeinen Speicheradressraum** (überlappen aber nicht mit dem RAM). Vorteil: Die Software nutzt **exakt dieselben Maschinenbefehle** (`LDR`, `STR`, `MOV`) für I/O-Geräte wie für normale Speicherzugriffe!'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-09-1',
      tag: 'Systembus &FIFO/LIFO',
      question: 'Aus welchen 3 Teilbussen besteht der Systembus und wie wird ein FIFO-Speicher typischerweise implementiert?',
      answer: '- **Systembus:** **Adressbus**, **Datenbus** und **Steuerbus** (Steuerleitungen wie `clk`, `not read/write`).\n- **FIFO-Implementierung:** Als **Ringspeicher** mit zwei Zeigern (**Schreibzeiger** auf nächsten freien Platz und **Lesezeiger** auf nächstes zu lesendes Element).'
    },
    {
      id: 'fc-inf-09-2',
      tag: 'SRAM vs. DRAM',
      question: 'Wie ist eine 6T-SRAM-Zelle im Vergleich zu einer 1T1C-DRAM-Zelle aufgebaut und warum müssen bei SRAM die Transistoren M5 und M6 größer dimensioniert sein?',
      answer: '- **6T-SRAM:** 2 kreuzgekoppelte CMOS-Inverter ($M_1..M_4$) + 2 Auswahltransistoren ($M_5, M_6$) an der Wordline.\n- **1T1C-DRAM:** 1 Auswahltransistor + 1 Kondensator ($<10\\%$ Fläche von SRAM).\n- **$M_5, M_6$ größer bei SRAM:** Damit beim **Schreiben** der von den Bitlines eingeprägte Pegel stark genug ist, den bestehenden Zustand der beiden Inverter zu überschreiben.'
    },
    {
      id: 'fc-inf-09-3',
      tag: 'DRAM',
      question: 'Warum zerstört ein Lesezugriff beim DRAM die Daten und wie löst die Hardware dieses Problem (inkl. positivem Nebeneffekt)?',
      answer: 'Beim Öffnen der Wordline entlädt sich der Kondensator in die Bitline (**zerstörendes Lesen**).\n**Lösung:** Es wird immer die **gesamte Zeile** ausgelesen, in einem schnellen **SRAM-Puffer** zwischengespeichert und sofort wieder zurückgeschrieben.\n**Positiver Nebeneffekt:** Aufeinanderfolgende Daten der Zeile liegen schon im schnellen SRAM bereit (**Lesen im Burst-Mode**).'
    },
    {
      id: 'fc-inf-09-4',
      tag: 'Flash & EEPROM',
      question: 'Warum altern EEPROM- und Flash-Speicherzellen im Gegensatz zu SRAM/DRAM, und was unterscheidet Flash von klassischem EEPROM?',
      answer: '- **Alterung:** Beim Schreiben und Löschen muss elektrische Ladung **durch die Isolationsschicht** der Speicherzelle transportiert werden, was die Schicht physisch abnutzt.\n- **Unterschied:** Bei **Flash** wird immer ein **ganzer Block** von Zellen gleichzeitig gelöscht/geschrieben.'
    },
    {
      id: 'fc-inf-09-5',
      tag: 'Peripherie & I/O',
      question: 'Welche Aufgaben haben DR (Data Register) und CSR (Control and Status Register) in einem I/O-Controller und was bedeutet Memory-Mapped I/O?',
      answer: '- **DR (Datenregister):** Puffert Daten zur Geschwindigkeitsanpassung zwischen CPU und Gerät und konvertiert parallel/seriell.\n- **CSR (Control & Status Register):** Konfiguriert den Modus und liefert Statusbits (bereit, beschäftigt, Fehler).\n- **Memory-Mapped I/O:** I/O-Register liegen im normalen Adressraum der CPU und werden mit denselben `LDR`/`STR`-Befehlen wie der Hauptspeicher angesprochen.'
    }
  ],
  quiz: [
    {
      id: 'q-inf-09-1',
      question: 'Welche Aussage zum Vergleich von SRAM und DRAM ist KORREKT?',
      options: [
        'DRAM benötigt 6 Transistoren pro Bit und ist schneller als SRAM.',
        'SRAM speichert Daten in einem Kondensator und muss alle 10–100 ms aufgefrischt (refreshed) werden.',
        'Beim DRAM zerstört das Aktivieren der Wordline die gespeicherte Ladung der Zeile, weshalb immer eine ganze Zeile in einen SRAM-Puffer gelesen und zurückgeschrieben wird.',
        'Sowohl SRAM als auch DRAM altern nach ca. 10.000 Schreibzyklen durch Abnutzung der Isolationsschicht.'
      ],
      correctIndex: 2,
      explanation: 'DRAM nutzt eine 1T1C-Zelle (1 Transistor + 1 Kondensator). Das Auslesen entlädt den Kondensator (zerstörendes Lesen), weshalb zeilenweise in einen SRAM-Puffer gelesen und zurückgeschrieben wird (was zugleich den Burst-Mode ermöglicht).'
    },
    {
      id: 'q-inf-09-2',
      question: 'Wie nutzt man DRAM-Banking in eingebetteten Steuergeräten (Embedded Systems), um die Systemleistung und Vorhersagbarkeit zu optimieren (Folie 326)?',
      options: [
        'Man deaktiviert alle Bänke bis auf eine, um Strom zu sparen.',
        'Man speichert unterschiedliche Funktionen/Programme gezielt in verschiedenen Bänken, damit Zugriffe parallel ohne Bank-Blockade erfolgen und Interferenzen minimiert werden.',
        'Man nutzt DRAM-Bänke als nichtflüchtigen Ersatz für Flash-Speicher.',
        'Man schaltet alle Bänke als Schieberegister in Reihe.'
      ],
      correctIndex: 1,
      explanation: 'Während eine DRAM-Bank durch Precharge/Read/Writeback blockiert ist, können andere Bänke parallel bedient werden. Durch Aufteilen verschiedener Funktionen auf getrennte Bänke vermeidet man gegenseitige Blockaden (Interferenz).'
    },
    {
      id: 'q-inf-09-3',
      question: 'Welcher Speichertyp eignet sich am besten zur Umwandlung zwischen parallelen Daten (interner Bus) und seriellen Bitströmen wie bei USB oder SATA (Folie 312)?',
      options: [
        'Schieberegisterspeicher',
        'LIFO-Stapelspeicher',
        'Magnetband (LTO-10)',
        'ROM'
      ],
      correctIndex: 0,
      explanation: 'Ein Schieberegisterspeicher kann ein Datenwort parallel über einen Port laden und anschließend Takt für Takt bitweise seriell über einen Pin ausgeben (und umgekehrt).'
    },
    {
      id: 'q-inf-09-4',
      question: 'Was ist das charakteristische Merkmal von "Memory-Mapped I/O" (Folie 333)?',
      options: [
        'Peripheriegeräte können nur über spezielle optische Busse angesprochen werden.',
        'Die Register der I/O-Einheiten (DR, CSR) sind in den allgemeinen Adressraum integriert, sodass die Software dieselben Maschinenbefehle wie für normale Speicherzugriffe nutzt.',
        'Die Festplatte wird direkt als L1-Cache in die CPU eingeblendet.',
        'Jedes I/O-Gerät überschreibt die Adresse 0x00000000 im RAM.'
      ],
      correctIndex: 1,
      explanation: 'Bei Memory-Mapped I/O überwacht jedes I/O-Gerät den Adressbus auf ihm fest zugewiesene Adressen (die nicht mit dem RAM überlappen). Die CPU greift mit normalen Load/Store-Befehlen darauf zu.'
    }
  ]
};
