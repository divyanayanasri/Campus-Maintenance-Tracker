from flask import Flask, render_template

from routes.post_routes import post_bp
from routes.get_routes import get_bp
from routes.patch_routes import patch_bp

app = Flask(__name__)

# Register API routes
app.register_blueprint(post_bp)
app.register_blueprint(get_bp)
app.register_blueprint(patch_bp)


# Frontend homepage
@app.route("/")
def home():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True)