from flask import Flask
from flask_cors import CORS

from routes.auth import auth_bp
from routes.documents import documents_bp
from routes.search import search_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(auth_bp)
app.register_blueprint(documents_bp)
app.register_blueprint(search_bp)

@app.route("/")
def home():
    return {
        "message":"Industrial Knowledge Intelligence Backend Running"
    }

if __name__=="__main__":
    app.run(debug=True)