import { useContext } from "react";
import { PlaylistContext } from "../contexts/PlayList.context";

export default function ListaCanciones() {
  const { lista, setCancionReproduciendo } = useContext(PlaylistContext);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-white">Lista de Canciones</h2>
      <ul className="space-y-3">
        {lista.map((c, index) => (
          <li
            key={index}
            onClick={() => setCancionReproduciendo(c)}
            className="bg-[#2A3555] hover:bg-[#36446B] cursor-pointer p-3 rounded-xl flex justify-between items-center shadow transition-colors duration-300"
          >
            <span className="text-white font-medium">
              {index + 1}. {c.titulo}
            </span>
            <span className="text-[#2CB5E0] font-bold">▶</span>
          </li>
        ))}
      </ul>
    </div>
  );
}