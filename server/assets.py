
from storyboardgenerator import everything

from flask import Flask, send_from_directory, request
import os.path

app = Flask(__name__)


app.config.from_envvar('ASSETS_SETTINGS')


@app.route("/")
@app.route('/ui/<filename>')
def serve_ui(filename="index.html"):
    return send_from_directory(app.config['UI_PATH'], filename)


@app.route("/render", methods=['POST'])
def render():
    data = everything(request.data.decode())


    response = app.response_class(
        response=data,
        status=200,
        mimetype='application/json',
        headers={
            'Access-Control-Allow-Origin': '*',
            "Access-Control-Allow-Methods": "OPTIONS, GET, POST, PUT, PATCH, DELETE",
            "Access-Control-Allow-Headers": "Content-Type, Authorization",
        }
    )
    return response


@app.route('/asset/<filename>')
def asset(filename):
    return send_from_directory(app.config['ASSET_PATH'], filename)


@app.route('/asset/<directory>/<filename>')
def asset_from_directory(directory, filename):
    return send_from_directory(os.path.join(app.config['ASSET_PATH'], directory), filename)

"""
@app.route('/asset/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['ASSET_PATH'], filename)
"""

if __name__ == "__main__":
    app.run()
