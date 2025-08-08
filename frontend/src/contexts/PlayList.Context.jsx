import { createContext, useState, useEffect } from "react";

const PlaylistContext = createContext();

function PlaylistProviderWrapper(props) {
  const [lista, setLista] = useState([]);
  const [estado, setEstado] = useState("");
  const [nombre, setNombre] = useState("");
  const [posicion, setPosicion] = useState("");
  const [posicionEliminar, setPosicionEliminar] = useState("");
  const [url, setUrl] = useState("");
  const [subiendo, setSubiendo] = useState(false);
  const [cancionReproduciendo, setCancionReproduciendo] = useState(null);

  const api = "http://127.0.0.1:5000";

  const obtenerLista = async () => {
    try {
      const res = await fetch(`${api}/lista`);
      const data = await res.json();
      setLista(data.canciones || []);
    } catch (error) {
      alert(error);
    }
    
  };

  const verificarEstado = async () => {
    try {
      const res = await fetch(`${api}/lista/estado`);
      const data = await res.json();
      setEstado(data.mensaje);
    } catch (error) {
      alert(error);
    }
    
  };

  const insertarInicio = async () => {
    try {
      const res = await fetch(`${api}/lista/inicio`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion: { titulo: nombre, url: url } }),
      });
      const data = await res.json();
      alert(data.mensaje)
      obtenerLista();
      setUrl("");
    } catch (error) {
      alert(error)
    }
  };

  const insertarFinal = async () => {
    try {
      const res = await fetch(`${api}/lista/final`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cancion: { titulo: nombre, url: url } }),
      });
      const data = await res.json();
      alert(data.mensaje)
      obtenerLista();
      setUrl("");
    } catch (error) {
      alert(error)
    }
    
  };

  const insertarEnPosicion = async () => {
    try {
      const res = await fetch(`${api}/lista/posicion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        posicion: parseInt(posicion),
        cancion: { titulo: nombre, url: url },}),
      });
      const data = await res.json();
      alert(data.mensaje)
      obtenerLista();
      setUrl("");
      setPosicion("")
    } catch (error) {
      alert(error)
    }
    
  };

  const eliminarCancion = async () => {
    try {
      const res = await fetch(`${api}/lista/eliminar/${posicionEliminar}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        obtenerLista(); // refresca la lista
        alert(data.mensaje);
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert("Error al eliminar canción: " + err.message);
    }
  };

  const desordenarLista = async () => {
  try {
    const res = await fetch(`${api}/lista/desordenar`, {
      method: "POST",
    });
    const data = await res.json();
    console.log(data);
    if (res.ok) {
      obtenerLista(); // actualiza la lista en pantalla
      alert(data.mensaje);
    } else {
      alert(data.error || "Error al desordenar.");
    }
  } catch (err) {
    alert("Error de red al desordenar: " + err.message);
  }
};


  const subirArchivo = async (file) => {
    setSubiendo(true);
    const formData = new FormData();
    formData.append("archivo", file);

    try {
      const res = await fetch(`${api}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setUrl(`${api}${data.url}`);
        setNombre(file.name);
        alert("Archivo subido con éxito.");
      } else {
        alert("Error al subir archivo: " + data.error);
      }
    } catch (error) {
      alert("Error al subir archivo: " + error.message);
    }
    setSubiendo(false);
  };

  useEffect(() => {
    const storedPlaylist = localStorage.getItem("playlist");
    if (storedPlaylist) {
      setLista(JSON.parse(storedPlaylist));
    } else {
      obtenerLista(); // solo si no hay en localStorage
    }
  }, []);

  useEffect(() => {
    verificarEstado();
  }, [lista]);

  useEffect(() => {
    localStorage.setItem("playlist", JSON.stringify(lista));
  }, [lista]);

  return (
    <PlaylistContext.Provider
      value={{
        lista,
        estado,
        nombre,
        setNombre,
        posicion,
        setPosicion,
        url,
        subiendo,
        subirArchivo,
        insertarInicio,
        insertarFinal,
        insertarEnPosicion,
        cancionReproduciendo,
        setCancionReproduciendo,
        posicionEliminar,
        setPosicionEliminar,
        eliminarCancion,
        desordenarLista
      }}
    >
      {props.children}
    </PlaylistContext.Provider>
  );
}

export { PlaylistContext, PlaylistProviderWrapper };