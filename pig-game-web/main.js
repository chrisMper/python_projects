import './style.css';

// State
let players = 2;
let maxScore = 50;
let scores = [];
let currentTurnScore = 0;
let activePlayer = 0;
let isRolling = false;

// DOM Elements
const instructionsScreen = document.getElementById('instructions-screen');
const setupScreen = document.getElementById('setup-screen');
const gameScreen = document.getElementById('game-screen');
const winnerScreen = document.getElementById('winner-screen');

const toSetupBtn = document.getElementById('to-setup-btn');
const startBtn = document.getElementById('start-btn');
const numPlayersInput = document.getElementById('num-players');
const winScoreInput = document.getElementById('win-score');

const currentPlayerDisplay = document.getElementById('current-player-display');
const currentTurnScoreDisplay = document.getElementById('current-turn-score');
const dieDisplay = document.getElementById('die');
const rollBtn = document.getElementById('roll-btn');
const holdBtn = document.getElementById('hold-btn');
const playersContainer = document.getElementById('players-container');

const winnerDisplay = document.getElementById('winner-display');
const restartBtn = document.getElementById('restart-btn');

// Dice Faces
const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

// Initialize Game
function initGame() {
  players = parseInt(numPlayersInput.value, 10);
  maxScore = parseInt(winScoreInput.value, 10);
  
  if (players < 2 || players > 4) players = 2;
  if (maxScore < 10) maxScore = 50;

  scores = new Array(players).fill(0);
  currentTurnScore = 0;
  activePlayer = 0;
  
  dieDisplay.textContent = '🎲';

  renderPlayerCards();
  updateUI();

  setupScreen.classList.add('hidden');
  winnerScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
}

// Render Player Cards
function renderPlayerCards() {
  playersContainer.innerHTML = '';
  for (let i = 0; i < players; i++) {
    const card = document.createElement('div');
    card.classList.add('player-card');
    card.id = `player-card-${i}`;
    if (i === activePlayer) card.classList.add('active');
    
    card.innerHTML = `
      <h4>Player ${i + 1}</h4>
      <div class="player-score" id="score-${i}">0</div>
    `;
    playersContainer.appendChild(card);
  }
}

// Update UI
function updateUI() {
  currentPlayerDisplay.textContent = `Player ${activePlayer + 1}'s Turn`;
  currentTurnScoreDisplay.textContent = currentTurnScore;

  // Update active state
  document.querySelectorAll('.player-card').forEach((card, idx) => {
    if (idx === activePlayer) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });

  // Update scores
  scores.forEach((score, idx) => {
    document.getElementById(`score-${idx}`).textContent = score;
  });
}

// Roll logic
async function roll() {
  if (isRolling) return;
  isRolling = true;
  rollBtn.disabled = true;
  holdBtn.disabled = true;

  // Animation
  dieDisplay.classList.add('rolling');
  
  // Fake delay for effect
  await new Promise(r => setTimeout(r, 600));
  
  const value = Math.floor(Math.random() * 6) + 1;
  dieDisplay.classList.remove('rolling');
  dieDisplay.textContent = diceFaces[value - 1];

  if (value === 1) {
    currentTurnScore = 0;
    updateUI();
    // Short pause to see the 1
    await new Promise(r => setTimeout(r, 800));
    nextPlayer();
  } else {
    currentTurnScore += value;
    updateUI();
  }

  isRolling = false;
  rollBtn.disabled = false;
  holdBtn.disabled = false;
}

// Hold logic
function hold() {
  if (isRolling) return;
  
  scores[activePlayer] += currentTurnScore;
  
  if (scores[activePlayer] >= maxScore) {
    showWinner();
  } else {
    currentTurnScore = 0;
    nextPlayer();
  }
}

// Next Player
function nextPlayer() {
  activePlayer = (activePlayer + 1) % players;
  dieDisplay.textContent = '🎲';
  updateUI();
}

// Show Winner
function showWinner() {
  gameScreen.classList.add('hidden');
  winnerScreen.classList.remove('hidden');
  winnerDisplay.textContent = `Player ${activePlayer + 1} wins with ${scores[activePlayer]}!`;
}

// Event Listeners
toSetupBtn.addEventListener('click', () => {
  instructionsScreen.classList.add('hidden');
  setupScreen.classList.remove('hidden');
});

startBtn.addEventListener('click', initGame);
rollBtn.addEventListener('click', roll);
holdBtn.addEventListener('click', hold);
restartBtn.addEventListener('click', () => {
  winnerScreen.classList.add('hidden');
  setupScreen.classList.remove('hidden');
});
