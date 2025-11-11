from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy

# -----------------------
# Windows / VS Code Setup
# -----------------------
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'  # Database lokalt
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# -----------------------
# Database-modell
# -----------------------
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)

# Opprett database-tabell hvis den ikke finnes
with app.app_context():
    db.create_all()

# -----------------------
# Flask-ruter
# -----------------------

# Hovedside / login + register
@app.route('/')
def home():
    return render_template('index.html')

# Registrering
@app.route('/register', methods=['POST'])
def register():
    username = request.form['username']
    password = request.form['password']
    if User.query.filter_by(username=username).first():
        return "Bruker finnes allerede!"
    new_user = User(username=username, password=password)
    db.session.add(new_user)
    db.session.commit()
    # Send til musikkspiller etter registrering
    return render_template('player.html', username=username)

# Login
@app.route('/login', methods=['POST'])
def login():
    username = request.form['username']
    password = request.form['password']
    user = User.query.filter_by(username=username, password=password).first()
    if user:
        # Send til musikkspiller etter login
        return render_template('player.html', username=username)
    else:
        return "Feil brukernavn eller passord"

# -----------------------
# Kjør app
# -----------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
