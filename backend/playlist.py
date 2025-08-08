import random
import os

class Playlist:
    def __init__(self):
        self.lista = []

    def insertar_inicio(self, cancion):
        self.lista.insert(0, cancion)
        return {"mensaje": "Canción insertada al inicio."}

    def insertar_final(self, cancion):
        self.lista.append(cancion)
        return {"mensaje": "Canción insertada al final."}

    def insertar_en_posicion(self, posicion, cancion):
        if posicion < 0 or posicion > len(self.lista):
            return {"mensaje": "Posición fuera de rango."}, 400
        self.lista.insert(posicion, cancion)
        return {"mensaje": f"Canción insertada en la posición {posicion}."}, 200

    def obtener_lista(self):
        return {"canciones": self.lista}

    def esta_vacia(self):
        if not self.lista:
            return {"mensaje": "La lista está vacía."}
        return {"mensaje": f"Numero de canciones: {len(self.lista)}."}

    def eliminar(self, posicion):
        if posicion < 0 or posicion >= len(self.lista):
            return {"error": "Posición inválida."}, 400
        eliminada = self.lista.pop(posicion)
        archivo = eliminada.get("titulo")
        ruta_archivo = os.path.join('uploads', archivo)
        os.remove(ruta_archivo)
        return {"mensaje": f"Canción eliminada de la posición {posicion}.", "cancion": eliminada}, 200
    
    def desordenar(self):
        if not self.lista:
            return {"mensaje": "La lista está vacía, no se puede desordenar."}, 400

        random.shuffle(self.lista)
        return {"mensaje": "La lista fue desordenada exitosamente.", "canciones": self.lista}, 200