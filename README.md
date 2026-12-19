# GAMEZONE - Flask Gaming Website

## Features
- Five separate game pages: Tic Tac Toe, Chess, Driving Simulator, Pool and Carromboard.
- Shared scoreboard backed by `scores.json`.
- Responsive dark gaming UI.
- Flask routes and JSON score API.

## Run on Windows (VS Code)
1. Extract this ZIP and open the `gamezone_website` folder in VS Code.
2. Open Terminal > New Terminal.
3. Create a virtual environment (optional but recommended):
   `python -m venv venv`
4. Activate it:
   `venv\Scripts\activate`
5. Install Flask:
   `pip install -r requirements.txt`
6. Start:
   `python app.py`
7. Open `http://127.0.0.1:5000` in your browser.

## Notes
- Chess uses the chess.js library from a CDN, so the chess page needs an internet connection to load the rules engine.
- Driving Simulator, Pool and Carromboard use HTML Canvas + JavaScript for interactive gameplay. JavaScript is required for browser-side game controls; Python/Flask handles pages and scoreboard storage.
- Scores are submitted when the player presses **Save score** on a game page.
- Keep `scores.json` in the same folder as `app.py`.
