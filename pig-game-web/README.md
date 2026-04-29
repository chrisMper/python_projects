# Pig Game Web UI

This project is a modern web-based user interface for the classic "Pig" dice game, built with Vanilla JavaScript, HTML, and CSS (Vite). It replaces the console-based Python script with a rich, interactive, and beautifully designed application.

## Features

- **Customizable Players**: Play with 2 to 4 players.
- **Configurable Win Score**: Choose the score needed to win (default is 50).
- **Premium UI/UX**: Features glassmorphism, dynamic gradients, and modern typography (Outfit font).
- **Smooth Animations**: Includes a rolling die animation, hover effects, and smooth state transitions.

## How to Play the Pig Game

1. On a turn, a player rolls the die repeatedly. The goal is to accumulate as many points as possible, adding up the numbers rolled on the die.
2. If a player rolls a **1**, their current turn score is lost (reset to 0), and their turn ends immediately.
3. If a player chooses to **Hold**, their current turn score is added to their overall score, and their turn ends.
4. The first player to reach or exceed the winning score wins the game.

## Tech Stack

- **HTML5** (Semantic structure)
- **CSS3** (Variables, Flexbox, Animations, Glassmorphism)
- **Vanilla JavaScript** (Game logic, DOM manipulation)
- **Vite** (Fast build tool and dev server)

## Running the Application Locally

1. Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd pig-game-web
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173/`).
