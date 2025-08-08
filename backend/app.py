from flask import Flask, request, jsonify, send_from_directory
from playlist import Playlist
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)
playlist = Playlist()

# Carpeta para guardar archivos subidos
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True) # Crear la carpeta si no existe
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route("/lista", methods=["GET"])
def ver_lista(): # Devuelve la lista actual de canciones
    return jsonify(playlist.obtener_lista())

@app.route("/lista/estado", methods=["GET"])
def estado_lista(): # Dice si la lista está vacía o cuántas canciones tiene
    return jsonify(playlist.esta_vacia())

@app.route("/lista/inicio", methods=["POST"])
def insertar_inicio():
    data = request.json
    return jsonify(playlist.insertar_inicio(data["cancion"]))

@app.route("/lista/final", methods=["POST"])
def insertar_final():
    data = request.json
    return jsonify(playlist.insertar_final(data["cancion"]))

@app.route("/lista/posicion", methods=["POST"])
def insertar_en_posicion():
    data = request.json
    resultado, codigo = playlist.insertar_en_posicion(data["posicion"], data["cancion"]);
    return jsonify(resultado), codigo

@app.route('/lista/eliminar/<int:posicion>', methods=['DELETE'])
def eliminar_cancion(posicion):
    resultado, codigo = playlist.eliminar(posicion)
    return jsonify(resultado), codigo

@app.route('/lista/desordenar', methods=['POST'])
def desordenar_lista():
    resultado, codigo = playlist.desordenar()
    return jsonify(resultado), codigo

# endpoint: subir archivo MP3
@app.route("/upload", methods=["POST"])
def subir_archivo():
    if 'archivo' not in request.files:
        return jsonify({"error": "No se encontró el archivo."}), 400
    archivo = request.files['archivo']
    if archivo.filename == '':
        return jsonify({"error": "Nombre de archivo vacío."}), 400
    if archivo:
        ruta_guardado = os.path.join(app.config['UPLOAD_FOLDER'], archivo.filename) # Construye la ruta del archivo 'uploads/cancion.mp3'
        archivo.save(ruta_guardado) # Se guarda fisicamente el archivo en el disco, en la ruta que se creo anteriormente
        url_archivo = f"/uploads/{archivo.filename}"
        return jsonify({"mensaje": "Archivo subido correctamente.", "url": url_archivo}), 200

# endpoint: servir archivos subidos
@app.route('/uploads/<path:filename>')
def servir_archivo(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename) # Busca el archivo filename en el directorio uploads y lo devuelve al navegador

if __name__ == "__main__":
    app.run(debug=True)
