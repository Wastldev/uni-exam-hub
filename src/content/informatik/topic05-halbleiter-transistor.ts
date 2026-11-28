import { ExamTopic } from '../types';

export const topic05HalbleiterTransistor: ExamTopic = {
  id: 'inf-05-halbleiter-transistor',
  number: 5,
  title: 'Digitaltechnik I: Halbleiter, Transistoren & CMOS',
  subtitle: 'Bändermodell, n-/p-Dotierung, Diode, BJT, MOSFET (Betriebsbereiche) & CMOS-Inverter',
  sourcePdf: 'einf1-5-digitaltechnik-transistor.pdf',
  slideRange: 'Folien 134–155',
  estimatedMinutes: 50,
  summary:
    'Von Babbage und Zuse zum integrierten Schaltkreis (IC), physikalisches Bändermodell (Valenzband, Leitungsband, Bandlücke), n- und p-Dotierung, p-n-Übergang (Diode), Bipolartransistor (BJT), Aufbau und 3 Betriebsbereiche des MOSFET sowie das energieeffiziente CMOS-Prinzip.',
  sections: [
    {
      id: 'inf-05-s1',
      title: '1. Historischer Rückblick: Vom Relais zum IC',
      badge: 'Kernaussage',
      content:
        '- **19. Jhd.:** *Analytical Engine* von **Charles Babbage** (mechanisch, nie fertiggestellt, aber funktionsfähig); **Ada Lovelace** entwickelte dafür den Berechnungsplan für die Bernoulli-Zahlen (**erstes Computerprogramm der Geschichte**).\n' +
        '- **1941:** **Zuse Z3** von Konrad Zuse (600 Relais für Rechenwerk, 1400 Relais für Speicherwerk).\n' +
        '- **1945:** Relais durch Vakuumröhren ersetzt (**ENIAC**).\n' +
        '- **1948:** Entwicklung des **Transistors** (Bell Labs: Bardeen, Brattain, Shockley).\n' +
        '- **1958:** Entwicklung des ersten **Integrierten Schaltkreises (IC)** durch **Jack Kilby**.'
    },
    {
      id: 'inf-05-s2',
      title: '2. Halbleiterphysik: Bändermodell, Dotierung & Diode',
      badge: 'Definition',
      content:
        'In Kristallstrukturen verschmelzen die diskreten Energieniveaus der Elektronen durch Wechselwirkungen zu Energiebereichen, sogenannten **Bändern**:\n' +
        '- **Valenzband (VB):** Das höchste Band, das im Grundzustand mit Ladungsträgern (Elektronen) besetzt ist.\n' +
        '- **Leitungsband (LB):** Das Band darüber (das niedrigste unbesetzte Band).\n' +
        '- **Grundregel für Stromfluss:** Ein Band darf **weder komplett unbesetzt** (keine Ladungsträger) **noch voll besetzt** (keine Bewegungsmöglichkeit) sein!',
      table: {
        headers: ['Materialklasse', 'Bändermodell (Valenz- vs. Leitungsband)', 'Leitfähigkeit'],
        rows: [
          ['Metalle (Leiter)', 'Valenz- und Leitungsband berühren oder überlappen sich (bzw. VB ist nur halbbesetzt).', 'Immer elektrisch leitend'],
          ['Isolatoren', 'Sehr großer Abstand (große Bandlücke) zwischen VB und LB -> Elektronen können Band nicht wechseln.', 'Nicht leitend'],
          ['Halbleiter (z. B. Silizium)', 'Sehr kleine Bandlücke -> durch äußere Anregung (Licht, Wärme, elektrisches Feld) wechseln Elektronen ins LB.', 'Steuerbar leitend']
        ]
      },
      keyTakeaway: 'Dotierung (Folie 140–141): Durch gezieltes Einbringen von Fremdatomen ins Kristallgitter erzeugt man Elektronenüberschuss (n-Dotierung, freie negative Elektronen) oder Elektronenmangel (p-Dotierung, positive „Löcher“ / Defektelektronen). Kombiniert man n- und p-Halbleiter (Diode), entsteht an der Grenzschicht durch Rekombination eine isolierende Verarmungszone (Sperrschicht). Polung (+ an n, - an p) verstärkt die Sperre; umgekehrte Polung (- an n, + an p) hebt die Sperre auf -> Stromfluss!'
    },
    {
      id: 'inf-05-s3',
      title: '3. Bipolartransistor (BJT) vs. Feldeffekttransistor (FET / MOSFET)',
      badge: 'Kernaussage',
      content:
        '### A) Grenzflächen-Transistor / Bipolartransistor (BJT, Folie 142–143)\n' +
        '- Besteht aus drei dotierten Schichten (**n-p-n** oder **p-n-p**), also einem Paar gegengerichteter Dioden, mit den Anschlüssen **Emitter (E)**, **Basis (B)** und **Kollektor (C)**.\n' +
        '- Dotierungsstärke: **Emitter höher dotiert als Basis, Basis höher dotiert als Kollektor** ($n^{++} - p - n^+$).\n' +
        '- Ohne Spannung an der Basis sperrt der Übergang. Legt man zwischen **Basis (+) und Emitter (-)** eine Spannung $> 0{,}7\\,\\text{V}$ (bei Silizium) an, öffnet die Grenze: Da die Basis extrem dünn ist, „überspringen“ die Elektronen den p-Bereich und es fließt ein großer Strom zwischen Kollektor und Emitter.\n\n' +
        '### B) Feldeffekttransistor (FET / IGFET / MOSFET, Folie 144–147)\n' +
        '- **MOSFET** = *Metal-Oxide-Semiconductor Field-Effect Transistor* (heute meist Polysilizium statt Metall für das Gate, Name wurde beibehalten). Auch **IGFET** (*Isolated Gate FET*), da das **Gate durch eine Oxidschicht ($\text{SiO}_2$) elektrisch isoliert** ist und wie ein Kondensator wirkt.\n' +
        '- Anschlüsse: **Source (S, Quelle)**, **Gate (G, Steuerelektrode)**, **Drain (D, Abfluss)** und **Bulk (Substrat)**.\n' +
        '- **n-MOSFET:** Zwei $n^+$-Gebiete in einem **p-dotierten Substrat** (Ladungsträger im Kanal: Elektronen).\n' +
        '- **p-MOSFET:** Zwei $p^+$-Gebiete in einem **n-dotierten Substrat** (Ladungsträger im Kanal: Löcher).\n' +
        '- **Zwei Kanaltypen:**\n' +
        '  1. **Anreicherungstyp (Enhancement Mode, selbstsperrend):** Im Normalzustand ($U_{GS} = 0$) **sperrend**. Erst durch Anlegen einer Gate-Spannung entsteht ein leitender Kanal.\n' +
        '  2. **Verarmungstyp (Depletion Mode, selbstleitend):** Im Normalzustand **leitend**. Durch Anlegen einer Gate-Spannung werden Ladungsträger verdrängt und der Kanal sperrt.'
    },
    {
      id: 'inf-05-s4',
      title: '4. Die 3 Betriebszustände des MOSFET & CMOS-Technik',
      badge: 'Klausurfalle',
      content:
        'Am Beispiel eines **n-MOS-Transistors (Anreicherungstyp)** unterscheidet man 3 Betriebszustände (Folien 148–154):',
      table: {
        headers: ['Betriebszustand', 'Bedingung (Spannungen)', 'Physikalisches Verhalten & Einsatzgebiet'],
        rows: [
          ['1. „Aus“ (Sperrbereich)', 'U_GS < U_th (unter Schwellwert)', 'Verarmungszone sperrt den Bereich zwischen Source und Drain. Kein Stromfluss.'],
          ['2. Linearer / Ohmscher Bereich', 'U_GS >= U_th und U_DS < U_GS - U_th', 'Inversionsschicht (leitender Kanal) entsteht. Strom I_DS steigt nahezu linear mit U_DS (verhält sich wie ein Widerstand -> analoge Verstärker).'],
          ['3. Sättigungsbereich (Pinch-off)', 'U_GS >= U_th und U_DS >= U_GS - U_th (= U_DS,sat)', 'Abschnürung (pinch-off) des Kanals an der Drain-Seite. Strom I_DS steigt mit U_DS nicht weiter, sondern wird fast allein von U_GS gesteuert (Digitaltechnik: An/Aus-Schalter!).']
        ]
      },
      keyTakeaway: 'CMOS (Complementary Metal Oxide Semiconductor, Folie 155): Kombiniert p-MOS (oben an U_DD, leitet bei Eingang 0) und n-MOS (unten an GND, leitet bei Eingang 1). Durch das gegensätzliche Schaltverhalten ist im statischen Zustand immer einer der beiden Transistoren gesperrt -> verhindert dauerhaften Querstrom zwischen U_DD und GND!'
    }
  ],
  flashcards: [
    {
      id: 'fc-inf-05-1',
      tag: 'Halbleiter',
      question: 'Wie unterscheiden sich Metalle, Isolatoren und Halbleiter im Bändermodell?',
      answer: '- **Metalle:** Valenz- und Leitungsband berühren/überlappen sich (immer leitend).\n- **Isolatoren:** Große Bandlücke zwischen Valenz- und Leitungsband (nicht leitend).\n- **Halbleiter:** Kleine Bandlücke; durch äußere Anregung (Licht, Wärme, el. Feld) oder Dotierung wechseln Elektronen ins Leitungsband.'
    },
    {
      id: 'fc-inf-05-2',
      tag: 'Halbleiter',
      question: 'Was versteht man unter n-Dotierung und p-Dotierung und wann leitet eine p-n-Diode?',
      answer: '- **n-Dotierung:** Fremdatome erzeugen **Elektronenüberschuss** (negative Ladungsträger).\n- **p-Dotierung:** Fremdatome erzeugen **Elektronenmangel / Löcher** (positive Ladungsträger).\n- **Diode leitet (Durchlassrichtung):** `−` an n-Kristall und `+` an p-Kristall (Verarmungszone wird abgebaut). Bei `+` an n und `−` an p wird die Sperrschicht verstärkt.'
    },
    {
      id: 'fc-inf-05-3',
      tag: 'MOSFET',
      question: 'Worin besteht der Unterschied zwischen einem MOSFET vom Anreicherungstyp und einem vom Verarmungstyp?',
      answer: '- **Anreicherungstyp (selbstsperrend):** Ohne Gate-Spannung ($U_{GS}=0$) nicht-leitend; wird erst durch Anlegen einer Gate-Spannung leitend.\n- **Verarmungstyp (selbstleitend):** Ohne Gate-Spannung leitend; Anlegen einer Gate-Spannung verdrängt die Ladungsträger und sperrt den Kanal.'
    },
    {
      id: 'fc-inf-05-4',
      tag: 'MOSFET',
      question: 'Nenne die 3 Betriebszustände eines n-Kanal-MOSFET (Anreicherungstyp) mit ihren Spannungsbedingungen!',
      answer: '1. **„Aus“ (Sperrbereich):** $U_{GS} < U_{th}$\n2. **Linearer / Ohmscher Bereich:** $U_{GS} \\ge U_{th}$ und $U_{DS} < U_{GS} - U_{th}$ (wirkt wie Widerstand)\n3. **Sättigungsbereich (Abschnürung / Pinch-off):** $U_{GS} \\ge U_{th}$ und $U_{DS} \\ge U_{GS} - U_{th}$ (Strom hängt nur noch von $U_{GS}$ ab)'
    },
    {
      id: 'fc-inf-05-5',
      tag: 'CMOS',
      question: 'Wofür steht CMOS, wie ist ein CMOS-NOT-Gatter (Inverter) aufgebaut und was ist sein entscheidender Vorteil?',
      answer: '**CMOS** = *Complementary Metal Oxide Semiconductor*.\nAufbau: **p-MOS oben** (an $U_{DD}$) und **n-MOS unten** (an $\\text{GND}$).\nVorteil: Da p-MOS und n-MOS gegensätzlich schalten, fließt im Ruhezustand (statisch `0` oder `1`) **kein direkter Strom zwischen $U_{DD}$ und $\\text{GND}$** (extrem geringer Energieverbrauch).'
    }
  ],
  quiz: [
    {
      id: 'q-inf-05-1',
      question: 'Wie muss eine p-n-Diode gepolt werden, damit die Verarmungszone aufgehoben wird und Strom fließt (Folie 141)?',
      options: [
        '+ an den n-Kristall und − an den p-Kristall',
        '− an den n-Kristall und + an den p-Kristall',
        'Beide Seiten auf Masse (GND) legen',
        'Eine Diode leitet unabhängig von der Polung immer in beide Richtungen'
      ],
      correctIndex: 1,
      explanation: 'Legt man − an den n-Kristall und + an den p-Kristall (Durchlassrichtung), werden Elektronen und Löcher über die Grenzschicht getrieben, die Verarmungszone verschwindet und Strom fließt.'
    },
    {
      id: 'q-inf-05-2',
      question: 'Wie verhalten sich die Dotierungsstärken von Emitter (E), Basis (B) und Kollektor (C) beim Bipolartransistor (Folie 143)?',
      options: [
        'Kollektor höher dotiert als Basis, Basis höher dotiert als Emitter',
        'Alle drei Schichten sind exakt gleich stark dotiert',
        'Emitter höher dotiert als Basis, Basis höher dotiert als Kollektor (ab ~0,7V zwischen B(+) und E(-) öffnet der Silizium-Transistor)',
        'Die Basis ist überhaupt nicht dotiert (Isolator)'
      ],
      correctIndex: 2,
      explanation: 'Laut Folie 143 ist die Emitter-Seite (E) höher dotiert als die Basis (B) und die Basis höher dotiert als der Kollektor (C). Ab > 0,7 V (bei Silizium) zwischen B(+) und E(-) öffnet die Grenze.'
    },
    {
      id: 'q-inf-05-3',
      question: 'Was passiert beim n-MOSFET am Übergang in den Sättigungsbereich (U_DS >= U_GS - U_th, Folie 152/153)?',
      options: [
        'Das Gate-Oxid schmilzt durch und der Transistor wird zerstört.',
        'An der Drain-Seite tritt eine Abschnürung (pinch-off) des Kanals auf; der Strom I_DS steigt bei weiterer Erhöhung von U_DS nicht weiter an, sondern wird fast allein von U_GS bestimmt.',
        'Der Transistor schaltet komplett ab und I_DS fällt auf 0 A.',
        'Der Strom fließt rückwärts vom Gate zur Source.'
      ],
      correctIndex: 1,
      explanation: 'Bei U_DS >= U_GS - U_th schnürt sich der Kanal an der Drain-Seite ab (pinch-off). Der Drain-Strom bleibt danach über U_DS nahezu konstant (Sättigung) und wird nur durch U_GS gesteuert.'
    },
    {
      id: 'q-inf-05-4',
      question: 'Wie sind p-MOS und n-MOS in einem klassischen CMOS-Inverter (NOT-Gatter) angeordnet (Folie 155)?',
      options: [
        'n-MOS oben an U_DD, p-MOS unten an GND',
        'p-MOS oben an U_DD, n-MOS unten an GND',
        'Zwei n-MOS-Transistoren parallel zwischen Eingang und Ausgang',
        'Ein p-MOS und ein Bipolartransistor in Reihe'
      ],
      correctIndex: 1,
      explanation: 'In CMOS liegt das Pull-Up-Netzwerk aus p-MOS-Transistoren immer oben an der Versorgungsspannung U_DD (leitet bei Eingang 0), während das Pull-Down-Netzwerk aus n-MOS-Transistoren unten an GND liegt (leitet bei Eingang 1).'
    }
  ]
};
