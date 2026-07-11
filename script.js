const STORAGE_KEY = 'flashcard_quiz_cards';

// Starter cards shown the first time the app is opened
const defaultCards = [
  { id: crypto.randomUUID(), question: "What is a closure in JavaScript?", answer: "A function bundled together with its surrounding (lexical) scope." },
  { id: crypto.randomUUID(), question: "What does HTML stand for?", answer: "HyperText Markup Language." },
  { id: crypto.randomUUID(), question: "What is the time complexity of binary search?", answer: "O(log n)." },
];

let cards = loadCards();
let currentIndex = 0;
let editingId = null;

// ---- DOM references ----
const flipCard = document.getElementById('flipCard');
const questionText = document.getElementById('questionText');
const answerText = document.getElementById('answerText');
const progress = document.getElementById('progress');
const showAnswerBtn = document.getElementById('showAnswerBtn');
const hideAnswerBtn = document.getElementById('hideAnswerBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const editBtn = document.getElementById('editBtn');
const deleteBtn = document.getElementById('deleteBtn');
const cardForm = document.getElementById('cardForm');
const questionInput = document.getElementById('questionInput');
const answerInput = document.getElementById('answerInput');
const formTitle = document.getElementById('formTitle');
const saveBtn = document.getElementById('saveBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

// ---- Storage helpers ----
function loadCards() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCards));
  return defaultCards;
}

function saveCards() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

// ---- Render ----
function render() {
  flipCard.classList.remove('flipped');

  if (cards.length === 0) {
    questionText.textContent = 'No flashcards yet — add one below!';
    answerText.textContent = '';
    progress.textContent = 'Card 0 of 0';
    return;
  }

  if (currentIndex >= cards.length) currentIndex = cards.length - 1;
  if (currentIndex < 0) currentIndex = 0;

  const current = cards[currentIndex];
  questionText.textContent = current.question;
  answerText.textContent = current.answer;
  progress.textContent = `Card ${currentIndex + 1} of ${cards.length}`;
}

// ---- Navigation ----
function nextCard() {
  if (cards.length === 0) return;
  currentIndex = (currentIndex + 1) % cards.length;
  render();
}

function prevCard() {
  if (cards.length === 0) return;
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  render();
}

// ---- Flip ----
showAnswerBtn.addEventListener('click', () => flipCard.classList.add('flipped'));
hideAnswerBtn.addEventListener('click', () => flipCard.classList.remove('flipped'));

prevBtn.addEventListener('click', prevCard);
nextBtn.addEventListener('click', nextCard);

// ---- Add / Edit form ----
cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();
  if (!question || !answer) return;

  if (editingId) {
    // update existing card
    const card = cards.find(c => c.id === editingId);
    card.question = question;
    card.answer = answer;
    exitEditMode();
  } else {
    // add new card
    cards.push({ id: crypto.randomUUID(), question, answer });
    currentIndex = cards.length - 1; // jump to the new card
  }

  saveCards();
  cardForm.reset();
  render();
});

function enterEditMode(card) {
  editingId = card.id;
  questionInput.value = card.question;
  answerInput.value = card.answer;
  formTitle.textContent = 'Edit This Flashcard';
  saveBtn.textContent = 'Save Changes';
  cancelEditBtn.hidden = false;
  questionInput.focus();
}

function exitEditMode() {
  editingId = null;
  formTitle.textContent = 'Add a New Flashcard';
  saveBtn.textContent = 'Add Flashcard';
  cancelEditBtn.hidden = true;
}

cancelEditBtn.addEventListener('click', () => {
  exitEditMode();
  cardForm.reset();
});

editBtn.addEventListener('click', () => {
  if (cards.length === 0) return;
  enterEditMode(cards[currentIndex]);
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
});

deleteBtn.addEventListener('click', () => {
  if (cards.length === 0) return;
  const confirmDelete = confirm('Delete this flashcard? This cannot be undone.');
  if (!confirmDelete) return;

  cards.splice(currentIndex, 1);
  saveCards();
  if (editingId === cards[currentIndex]?.id) exitEditMode();
  render();
});

// ---- Init ----
render();