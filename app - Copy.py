from flask import Flask, render_template, request, redirect, url_for, session
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.secret_key = "supersecret"
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
db = SQLAlchemy(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True)
    password = db.Column(db.String(50))
    points = db.Column(db.Integer, default=0)

class Quiz(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    question = db.Column(db.String(200))
    option1 = db.Column(db.String(100))
    option2 = db.Column(db.String(100))
    option3 = db.Column(db.String(100))
    option4 = db.Column(db.String(100))
    correct = db.Column(db.String(100))

# Routes
@app.route('/')
def index():
    return render_template("index.html")

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        user = User.query.filter_by(username=request.form['username'],
                                    password=request.form['password']).first()
        if user:
            session['user'] = user.username
            return redirect(url_for("dashboard"))
    return render_template("login.html")

@app.route('/dashboard')
def dashboard():
    if "user" not in session:
        return redirect(url_for("login"))
    user = User.query.filter_by(username=session['user']).first()
    return render_template("dashboard.html", user=user)

@app.route('/quiz', methods=['GET', 'POST'])
def quiz():
    questions = Quiz.query.all()
    score = 0
    if request.method == 'POST':
        for q in questions:
            answer = request.form.get(str(q.id))
            if answer == q.correct:
                score += 10
        user = User.query.filter_by(username=session['user']).first()
        user.points += score
        db.session.commit()
        return redirect(url_for("dashboard"))
    return render_template("quiz.html", questions=questions)

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
