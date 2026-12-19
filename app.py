from flask import Flask, render_template, request, jsonify
import json, os
from datetime import datetime

app = Flask(__name__)
SCORE_FILE = os.path.join(app.root_path, "scores.json")

def load_scores():
    if not os.path.exists(SCORE_FILE):
        return []
    try:
        with open(SCORE_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        return []

def save_scores(scores):
    with open(SCORE_FILE, "w", encoding="utf-8") as f:
        json.dump(scores, f, indent=2, ensure_ascii=False)

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/scoreboard")
def scoreboard():
    return render_template("scoreboard.html")

@app.get("/game/<game_name>")
def game(game_name):
    games = {
        "tic-tac-toe": ("Tic Tac Toe", "tic_tac_toe.html"),
        "chess": ("Chess", "chess.html"),
        "driving-simulator": ("Driving Simulator", "driving.html"),
        "pool": ("Pool", "pool.html"),
        "carromboard": ("Carromboard", "carrom.html"),
    }
    if game_name not in games:
        return "Game not found", 404
    title, template = games[game_name]
    return render_template("games/" + template, title=title, game_name=game_name)

@app.get("/api/scores")
def get_scores():
    return jsonify(sorted(load_scores(), key=lambda x: x.get("points", 0), reverse=True)[:100])

@app.post("/api/scores")
def add_score():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "Player")).strip()[:24] or "Player"
    game_name = str(data.get("game", "Game"))[:40]
    points = data.get("points", 0)
    try:
        points = max(0, min(1000000, int(points)))
    except (TypeError, ValueError):
        return jsonify({"error": "Points must be a number"}), 400
    scores = load_scores()
    scores.append({
        "name": name,
        "game": game_name,
        "points": points,
        "date": datetime.now().strftime("%Y-%m-%d %H:%M")
    })
    save_scores(scores)
    return jsonify({"message": "Score saved", "score": scores[-1]})

if __name__ == "__main__":
    app.run(debug=True)
