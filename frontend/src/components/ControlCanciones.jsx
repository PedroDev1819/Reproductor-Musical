import { useContext } from "react";
import { PlaylistContext } from "../contexts/PlayList.context";

function ControlCanciones() {
  const {
    posicionEliminar,
    setPosicionEliminar,
    eliminarCancion,
    desordenarLista,
  } = useContext(PlaylistContext);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">🎛 Control de Canciones</h2>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* Input para posición */}
        <input
          type="number"
          placeholder="Posición a eliminar"
          value={posicionEliminar}
          onChange={(e) => setPosicionEliminar(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg bg-[#2A3555] text-white border border-[#2CB5E0] focus:outline-none"
        />

        {/* Botón Eliminar */}
        <button
          onClick={eliminarCancion}
          disabled={!posicionEliminar}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg shadow text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          🗑 Eliminar
        </button>

        {/* Botón Desordenar */}
        <button
          onClick={desordenarLista}
          className="bg-gradient-to-r from-[#2CB5E0] to-[#7F5AF0] px-4 py-2 rounded-lg shadow text-white hover:opacity-90"
        >
          🔀 Desordenar Lista
        </button>
      </div>
    </div>
  );
}

export default ControlCanciones;
