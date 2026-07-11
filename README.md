# CodeAlpha_FlashcardQuizApp

A clean flashcard study app built for the **CodeAlpha App Development Internship**.

## Features
- Each flashcard has a question on the front and an answer on the back
- "Show Answer" flips the card with a smooth 3D flip animation; "Show Question" flips it back
- Navigate between cards using **Previous** and **Next** buttons (wraps around at the ends)
- **Add** new flashcards through the form at the bottom
- **Edit** the currently displayed flashcard
- **Delete** the currently displayed flashcard (with a confirmation prompt)
- All flashcards persist in the browser via `localStorage` — refreshing the page keeps your cards
- Comes with 3 starter flashcards so the app isn't empty on first load

## Tech Stack
- HTML5
- CSS3 (custom 3D flip animation, no frameworks)
- Vanilla JavaScript
- Browser `localStorage` for persistence (no backend required)

## Project Structure
```
CodeAlpha_FlashcardQuizApp/
├── index.html   # page structure (card, nav, add/edit form)
├── style.css    # styling, theme, flip animation
├── script.js    # state management + all app logic
└── README.md
```

## How to Run
No installation or build step needed.
1. Download / clone this repository
2. Open `index.html` directly in any web browser

## How It Works
- Flashcards are stored as an array of `{ id, question, answer }` objects
- The array is saved to and loaded from `localStorage` under the key `flashcard_quiz_cards`
- `render()` updates the DOM to show the card at `currentIndex`
- `nextCard()` / `prevCard()` move `currentIndex` and re-render
- The same form is reused for both **Add** and **Edit** — an `editingId` variable tracks whether you're creating a new card or updating an existing one
- Deleting a card removes it from the array, saves, and re-renders

## Possible Future Improvements
- Add categories/decks (e.g. separate JavaScript deck vs. History deck)
- Track how many times each card was answered correctly for spaced repetition
- Shuffle mode

---
Built as part of the CodeAlpha App Development Internship — Task 1.