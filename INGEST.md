# INGEST-Anleitung: Neue Vorlesungsskripte & Prüfungen einpflegen

Dieses System ist als **modulare Multi-Exam-Architektur** konzipiert. Du kannst jederzeit neue PDFs, Übungsblätter oder Notizen ablegen und automatisch in strukturierte Lernzettel, Karteikarten (Active Recall) und Klausur-Quizfragen umwandeln lassen.

---

## 1. Ordnerstruktur

```text
uni-exam-hub/
├── raw-scripts/                  # Rohdaten-Ablage (PDFs, Übungsblätter, Notizen)
│   ├── informatik/               # Prüfung 1: Informatik 1 (Prof. Dr.-Ing. Markus Wamser / J. Lorencka)
│   ├── pruefung-2/               # Prüfung 2: Lege hier neue PDFs ab
│   └── pruefung-3/               # Prüfung 3: Lege hier neue PDFs ab
├── src/
│   ├── content/                  # Generierte, typisierte Lernmodule
│   │   ├── types.ts              # Einheitliches Datenformat für alle Prüfungen
│   │   ├── index.ts              # Zentrale Registry aller Prüfungen
│   │   ├── informatik/           # Themen-Module Informatik (01 bis 10)
│   │   ├── pruefung-2/           # Themen-Module Prüfung 2
│   │   └── pruefung-3/           # Themen-Module Prüfung 3
├── scripts/
│   └── ingest-check.mjs          # CLI-Prüfskript für neue/unverarbeitete PDF-Dateien
└── .github/workflows/deploy.yml  # Automatischer Build & GitHub Pages Deployment bei git push
```

---

## 2. Neue Skripte per CLI / KI-Assistent einlesen (Workflow)

1. **PDF ablegen:**
   Lege deine neuen Vorlesungsfolien oder Übungsblätter in den passenden Ordner unter `raw-scripts/<fach>/` (z. B. `raw-scripts/informatik/` oder `raw-scripts/pruefung-2/`).

2. **Status prüfen (optional):**
   Führe im Terminal aus:
   ```bash
   npm run ingest
   ```
   Das Skript zeigt dir sofort an, welche PDFs in `raw-scripts/` liegen und welche davon bereits als Thema in `src/content/` verknüpft sind.

3. **Automatische Generierung durch deinen KI-Assistenten:**
   Gib mir (Antigravity / Claude) im Chat einfach folgenden Befehl:
   > *"Lies die neuen Skripte in `raw-scripts/<fach>/` aus, generiere daraus Lernzettel, Flashcards und Quizfragen nach dem Schema in `INGEST.md` und pushe das Update auf GitHub Pages."*

---

## 3. Datenformat eines Themas (`ExamTopic`)

Jedes Thema in `src/content/<fach>/` exportiert ein `ExamTopic`-Objekt (definiert in `src/content/types.ts`):

- **`id`**: Eindeutiger Slug (z. B. `'inf-01-algorithmen'`)
- **`number`**: Kapitelnummer (`1`, `2`, ...)
- **`title`** & **`subtitle`**: Haupttitel und Untertitel
- **`sourcePdf`**: Dateiname des Original-PDFs in `raw-scripts/<fach>/`
- **`estimatedMinutes`**: Geschätzte Lernzeit für den dynamischen Lernplan
- **`summary`**: Prägnante Kurzfassung für das Dashboard
- **`sections`**: Strukturierte Lernzettel-Abschnitte mit:
  - Markdown- & **LaTeX/KaTeX**-Formeln (`$...$` inline, `$$...$$` Block)
  - **Code-Blöcken** mit Syntax-Highlighting (`c`, `python`, `arm`, `pseudocode`)
  - **Merksätzen**, **Definitionen**, **Schritt-für-Schritt-Beispielen** und **typischen Klausurfallen**
- **`flashcards`**: Frage-Antwort-Karten für Active Recall (inkl. LaTeX-Unterstützung und Schwierigkeitsbewertung *Leicht / Mittel / Schwer* im `localStorage`)
- **`quiz`**: Multiple-Choice-Klausurfragen mit 4 Optionen, Index der richtigen Antwort und ausführlicher Erklärung.
