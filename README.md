# Pig Game Project

This repository contains a Python implementation of the classic "Pig" dice game, along with a supplementary web-based user interface.

## Core Project: Python Pig Game (`pigProject.py`)

The primary focus of this project is the Python script `pigProject.py`. This is a console-based application that handles the complete game logic, including:
- Random dice rolling.
- Player turn management (2-4 players).
- Score tracking and win condition validation.

### How to Run (Python)
Ensure you have Python installed, then run the script from your terminal:
```bash
python pigProject.py
```

---

## By-Project: Web UI (`pig-game-web`)

As a visual enhancement to the original Python logic, a secondary project was created in the `pig-game-web` directory.

### Relationship between Python and Web
It is important to note how these two projects are connected:
- **Python as the Blueprint**: The Python code served as the original source of truth for the game's rules and mechanics.
- **JavaScript Translation**: To make the game work in a web browser, the Python logic was **translated into JavaScript** inside the `pig-game-web` project.
- **Independent Execution**: The web version runs entirely in the browser using HTML/CSS/JS (Vite) and does not require the Python script to be running. It was built specifically to showcase how a simple console game can be transformed into a premium visual experience.

### Technical Stack (Web)
- **HTML5/CSS3**: For the modern "Glassmorphism" UI.
- **Vanilla JavaScript**: The game logic ported from Python.
- **Vite**: The development server and build tool.

## Game Rules
1. Roll the die:
   - Roll a **2-6**: Add points to your current turn total.
   - Roll a **1**: Lose all points for that turn and end your turn.
2. **Hold**: Add your turn total to your bank and pass the turn.
3. First player to reach the winning score (default 50) wins!
