from flask import Flask, render_template, request, redirect, url_for, jsonify

app = Flask(__name__)

# ---------------- Song Data ----------------
songs = [
    {"id": 0, "title": "WHAT DID I MISS", "artist": "DRAKE", "file": "Drake1.mp3", "cover": "whatDidimiss.jpg"},
    {"id": 1, "title": "Passionfruit", "artist": "DRAKE", "file": "Passionfruit.mp3", "cover": "poster2.jpg"},
    {"id": 2, "title": "Party Next Door", "artist": "P.N.D", "file": "partynextdoor.mp3", "cover": "poster.jpg"},
    {"id": 3, "title": "Zoo York", "artist": "Lil Tjay", "file": "liltjay.mp3", "cover": "LilTjay.jpg"},
    {"id": 4, "title": "War", "artist": "Pop Smoke", "file": "popsmoke.mp3", "cover": "war.jpg"},
    {"id": 5, "title": "All Day Live", "artist": "Kanye West", "file": "KanyWest.mp3", "cover": "allday.jpg"}
]

# ---------------- User Data ----------------
# This is just in memory. In production, use a database.
user_data = {
    "favorites": set(),
    "playlists": {
        "Chill Vibes": set(),
        "Workout Mix": set()
    }
}

# ---------------- Routes ----------------
@app.route('/')
def index():
    return render_template('index.html', songs=songs, favorites=user_data["favorites"])

@app.route('/library')
def library():
    return render_template('library.html', songs=songs, favorites=user_data["favorites"])

@app.route('/favorites')
def favorites():
    fav_songs = [song for song in songs if song["id"] in user_data["favorites"]]
    return render_template('favorites.html', songs=fav_songs)

@app.route('/playlists')
def playlists():
    return render_template('playlists.html', songs=songs, playlists=user_data["playlists"])

@app.route('/settings')
def settings():
    return render_template('settings.html')

# ---------------- API Endpoints ----------------
@app.route('/api/favorite', methods=['POST'])
def favorite_song():
    data = request.json
    song_id = data.get("song_id")
    action = data.get("action")
    if song_id is not None:
        if action == "add":
            user_data["favorites"].add(song_id)
        elif action == "remove":
            user_data["favorites"].discard(song_id)
        return jsonify({"success": True})
    return jsonify({"success": False, "error": "Invalid song ID"}), 400

@app.route('/api/playlist/add', methods=['POST'])
def add_to_playlist():
    data = request.json
    song_id = data.get("song_id")
    playlist_name = data.get("playlist")
    if song_id is not None and playlist_name in user_data["playlists"]:
        user_data["playlists"][playlist_name].add(song_id)
        return jsonify({"success": True})
    return jsonify({"success": False, "error": "Invalid data"}), 400

# ---------------- Run app ----------------
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
