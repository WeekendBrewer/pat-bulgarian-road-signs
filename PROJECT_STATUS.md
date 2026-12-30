# ПЪТ · Milestone 3 · 2026-12-30
Standalone HTML, GitHub Pages PWA and development package complete. This development archive is also checkpoint 3. No account, tracking, build step or network needed to study from the HTML.

209 entries from sign ordinance annexes 1–8. Counts by Cyrillic group are А 44, Б 6, В 34, Г 23, Д 32, Е 26, Ж 24, Т 20. Six temporary or incident examples reuse existing entries. 157 vector illustrations including traced pictograms, 52 small official diagrams embedded in SVG. Some text or icons on those diagrams lose detail when enlarged. See SOURCES.md for grouping choices and boundaries.

Three display modes, optional reading aids, speech where supported, word list of 128 items, saved signs, scheduled flashcards, 13 comparisons, 7 question types, missed-item retry, 20 scenarios and 20 sign combinations, 12 driving topics, local statistics and JSON backup. Examples and US comparisons are selective. Check the live rules before driving.

QA in headless Chrome on Windows
- Node syntax checks, unique IDs, codes, English labels and paired actions. All 209 images decoded. 4,389 localized question checks covering generated choices with one keyed answer and distinct rendered choices. Semantic review was selective, not independent legal certification.
- 441 page and language layout probes across 320×568, 390×844, 412×915, 768×1024, 1440×900, 844×390 and 1024×768. No horizontal overflow detected. Representative home, library, quiz and flashcard screenshots inspected. Long bilingual text may need vertical scrolling.
- Exercised search, bookmarks, themes, language change during a quiz, rating, progress reload, navigation, comparison, exam, vocabulary marks, export, reset and import.
- Service worker tested under a localhost subpath. Six cached resources. With networking disabled, both entry URLs, quiz answers and reload worked.
- No physical Android or iOS testing, installed Bulgarian voice check, live publishing or real-device installation. Storage and speech capabilities vary by browser.
