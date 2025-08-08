import { useContext } from "react";
import ListaCanciones from "./components/ListaCanciones";
import AgregarCancion from "./components/AgregarCancion";
import Player from "./components/Player";
import { PlaylistContext } from "./contexts/PlayList.context";
import ControlCanciones from "./components/ControlCanciones";

function App() {
  const { estado, cancionReproduciendo } = useContext(PlaylistContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0F1A] to-[#151C30] text-white flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">🎵 Reproductor de Canciones</h1>

      <p className="mb-6 text-gray-400">
        <strong>Estado:</strong> {estado}
      </p>

      {/* Player, Lista y Agregar en fila */}
      <div
        className={`flex flex-col lg:flex-row w-full max-w-6xl mb-6 gap-6 ${
          cancionReproduciendo ? "justify-between" : "justify-center"
        }`}
      >
        {/* Player (si hay canción) */}
        {cancionReproduciendo && (
          <div className="flex-1 max-w-md">
            <Player />
          </div>
        )}

        {/* Lista de canciones */}
        <div className="flex-1 bg-[#1F2947] rounded-2xl p-6 shadow-xl">
          <ListaCanciones />
        </div>

        {/* Agregar canción */}
        <div className="flex-1 bg-[#1F2947] rounded-2xl p-6 shadow-xl">
          <AgregarCancion />
        </div>
      </div>

      {/* Control canciones ABAJO */}
      <div className="w-full max-w-3xl bg-[#1F2947] rounded-2xl p-6 shadow-xl">
        <ControlCanciones />
      </div>
    </div>
  );
}

export default App;