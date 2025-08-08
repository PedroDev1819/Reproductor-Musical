import { useContext } from "react";
import { PlaylistContext } from "../contexts/PlayList.context";

export default function AgregarCancion() {
  const {
    subirArchivo,
    subiendo,
    setPosicion,
    insertarInicio,
    insertarFinal,
    insertarEnPosicion,
    posicion,
    url,
    nombre
  } = useContext(PlaylistContext);

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      subirArchivo(file);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">➕ Agregar Canción</h2>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-[#2CB5E0] rounded-xl p-6 text-center mb-6 text-gray-400 cursor-pointer hover:bg-[#2A3555] transition"
      >
        {subiendo ? "Subiendo archivo..." : "Arrastra un archivo aquí o selecciona uno"}
        <input
          type="file"
          accept="audio/*,video/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) subirArchivo(file);
          }}
          className="block mt-3 mx-auto text-sm text-gray-300"
        />
      </div>

      <h2 className="text-xl font-semibold mb-4">➕ Insertar en posición</h2>
      <div className="flex gap-3 mb-4">
        <input
          type="number"
          placeholder="Posición"
          value={posicion}
          onChange={(e) => setPosicion(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#2A3555] text-white border border-[#2CB5E0] focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={insertarInicio}
          disabled={!url || !nombre || subiendo}
          className="bg-gradient-to-r from-[#7F5AF0] to-[#2CB5E0] px-4 py-2 rounded-lg shadow hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Insertar al Inicio
        </button>
        <button
          onClick={insertarFinal}
          disabled={!url || !nombre || subiendo}
          className="bg-gradient-to-r from-[#7F5AF0] to-[#2CB5E0] px-4 py-2 rounded-lg shadow hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Insertar al Final
        </button>
        <button
          onClick={insertarEnPosicion}
          disabled={!url || !nombre || subiendo || !posicion}
          className="bg-gradient-to-r from-[#7F5AF0] to-[#2CB5E0] px-4 py-2 rounded-lg shadow hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Insertar en Posición
        </button>
      </div>
    </div>
  );
}