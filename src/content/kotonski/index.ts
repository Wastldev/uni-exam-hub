import { ExamSubject } from '../types';
import { topic01Grundlagen } from './topic01-grundlagen';
import { topic02Funktionen } from './topic02-funktionen';
import { topic03Folgen } from './topic03-folgen';
import { topic04Reihen } from './topic04-reihen';
import { topic05GrenzwerteStetigkeit } from './topic05-grenzwerte-stetigkeit';
import { topic06Differentialrechnung1 } from './topic06-differentialrechnung1';
import { topic07Differentialrechnung2 } from './topic07-differentialrechnung2';
import { kotonskiFormulas } from './formulas';

export const kotonskiSubject: ExamSubject = {
  id: 'kotonski',
  slug: 'kotonski',
  name: 'Mathematische Grundlagen 1 (Kotonski)',
  shortName: 'Kotonski',
  professor: 'Dr. Julia Kotonski',
  institution: 'Technische Hochschule Ingolstadt (THI)',
  semester: 'Wintersemester 2026/27',
  defaultExamDate: '2027-02-05',
  accentColor: '#0ea5e9', // Sky blue
  description:
    'Analysis, Folgen & Reihen, Grenzwerte, Stetigkeit und Differentialrechnung nach den Vorlesungsskripten und Übungen von Dr. Julia Kotonski.',
  topics: [
    topic01Grundlagen,
    topic02Funktionen,
    topic03Folgen,
    topic04Reihen,
    topic05GrenzwerteStetigkeit,
    topic06Differentialrechnung1,
    topic07Differentialrechnung2,
  ],
  formulas: kotonskiFormulas,
};
