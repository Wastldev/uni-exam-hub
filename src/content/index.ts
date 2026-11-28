import { ExamSubject } from './types';
import { topic01Algorithmen } from './informatik/topic01-algorithmen';
import { topic02Informationsdarstellung } from './informatik/topic02-informationsdarstellung';
import { topic03NegativeZahlen } from './informatik/topic03-negative-zahlen';
import { topic04FestGleitkomma } from './informatik/topic04-festkomma-gleitkomma';
import { topic05HalbleiterTransistor } from './informatik/topic05-halbleiter-transistor';
import { topic06BoolescheAlgebra } from './informatik/topic06-boolesche-algebra';
import { topic07SchaltwerkeSequentiell } from './informatik/topic07-schaltwerke-sequentiell';
import { topic08Rechnerarchitektur } from './informatik/topic08-rechnerarchitektur';
import { topic09SpeicherPeripherie } from './informatik/topic09-speicher-peripherie';
import { topic10FormaleSprachenAutomaten } from './informatik/topic10-formale-sprachen-automaten';

export const examSubjects: ExamSubject[] = [
  {
    id: 'informatik',
    slug: 'informatik',
    name: 'Informatik 1 (INF1)',
    shortName: 'Informatik 1',
    professor: 'Prof. Dr.-Ing. Markus Wamser & Joanna Lorencka',
    institution: 'Technische Hochschule Ingolstadt (THI)',
    semester: 'WS 2026/27',
    defaultExamDate: '2027-01-25',
    accentColor: 'indigo',
    description:
      'Vollständiges Prüfungsmodul zu Einführung in die Informatik 1: Algorithmen & Komplexität, Zahlensysteme & IEEE 754, Halbleiter & CMOS, Boolesche Algebra & KV-Diagramme, Schaltwerke & FPGAs, Rechnerarchitektur & ARM-Thumb Assembler, Speicherhierarchie sowie Formale Sprachen & Automatentheorie.',
    topics: [
      topic01Algorithmen,
      topic02Informationsdarstellung,
      topic03NegativeZahlen,
      topic04FestGleitkomma,
      topic05HalbleiterTransistor,
      topic06BoolescheAlgebra,
      topic07SchaltwerkeSequentiell,
      topic08Rechnerarchitektur,
      topic09SpeicherPeripherie,
      topic10FormaleSprachenAutomaten
    ]
  },
  {
    id: 'pruefung-2',
    slug: 'pruefung-2',
    name: 'Prüfung 2 (Modular erweiterbar)',
    shortName: 'Prüfung 2',
    professor: 'Skripte in /raw-scripts/pruefung-2/ ablegen',
    institution: 'Technische Hochschule Ingolstadt (THI)',
    semester: 'WS 2026/27',
    defaultExamDate: '2027-02-01',
    accentColor: 'emerald',
    description:
      'Platzhalter für deine zweite Abschlussprüfung. Lege deine PDF-Skripte in den Ordner /raw-scripts/pruefung-2/ und lass dir per CLI oder Chat-Befehl automatisch Lernzettel, Karteikarten und Quizfragen generieren (siehe INGEST.md).',
    isPlaceholder: true,
    topics: []
  },
  {
    id: 'pruefung-3',
    slug: 'pruefung-3',
    name: 'Prüfung 3 (Modular erweiterbar)',
    shortName: 'Prüfung 3',
    professor: 'Skripte in /raw-scripts/pruefung-3/ ablegen',
    institution: 'Technische Hochschule Ingolstadt (THI)',
    semester: 'WS 2026/27',
    defaultExamDate: '2027-02-08',
    accentColor: 'amber',
    description:
      'Platzhalter für deine dritte Abschlussprüfung. Lege deine PDF-Skripte in den Ordner /raw-scripts/pruefung-3/ und lass dir per CLI oder Chat-Befehl automatisch Lernzettel, Karteikarten und Quizfragen generieren (siehe INGEST.md).',
    isPlaceholder: true,
    topics: []
  }
];

export const subjects = examSubjects;
