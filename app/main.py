from flask import Flask, render_template, flash, redirect, url_for, request
from flask_bcrypt import Bcrypt
from flask_bootstrap import Bootstrap5
from flask_login import LoginManager, login_user, logout_user

import keyboard

from database import db
from form import SignIn, SignUp
from model import User, UserText

app = Flask(__name__)
app.config["SECRET_KEY"] = "top secret"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///disappearing_text_writing_app_db.db"
bootstrap = Bootstrap5(app)

db.init_app(app)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = "sign-in"

bcrypt = Bcrypt(app)

with app.app_context():
    db.drop_all()
    db.create_all()


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, user_id)


@app.route("/")
def get_home():
    return render_template("index.html")


@app.route("/sign-in", methods=["GET", "POST"])
def get_sign_in():
    form = SignIn()

    if form.validate_on_submit():

        user = db.session.execute(db.select(User).where(User.email == form.email.data)).scalar()

        if user and bcrypt.check_password_hash(user.password, form.password.data):
            login_user(user)
            flash("Login successful")

            return redirect(url_for("get_home"))
        else:
            flash("Invalid username or password")

    return render_template("sign-in.html", form=form)


@app.route("/sign-up", methods=["GET", "POST"])
def get_sign_up():
    form = SignUp()

    if form.validate_on_submit():

        if form.password.data != form.confirm_password.data:
            flash("Invalid username or password")

        else:
            user = User(
                None,
                form.email.data,
                form.username.data,
                bcrypt.generate_password_hash(form.password.data).decode('utf-8'),
            )

            db.session.add(user)
            db.session.commit()

            return redirect(url_for("get_sign_in"))

    return render_template("sign-up.html", form=form)


@app.route("/sign-out")
def do_sign_out():
    logout_user()

    return redirect(url_for("get_sign_in"))


if __name__ == "__main__":
    app.run(debug=True)
