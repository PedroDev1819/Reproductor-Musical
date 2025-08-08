import { useContext } from "react";
import { PlaylistContext } from "../contexts/PlayList.context";

export default function Player() {
  const { cancionReproduciendo } = useContext(PlaylistContext);

  return (
    <div className="relative bg-[#1F2947] rounded-3xl shadow-xl w-96 p-6">
      <div className="bg-gradient-to-r from-[#7F5AF0] to-[#2CB5E0] rounded-2xl h-40 flex flex-col items-center justify-center relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 19V6l12-2v13M9 19c-1.5 0-3-1-3-3s1.5-3 3-3 3 1 3 3-1.5 3-3 3z"
          />
        </svg>
      </div>

      <div className="text-center mt-6">
        <h2 className="text-lg font-semibold">{cancionReproduciendo.titulo}</h2>
        <p className="text-gray-400">Reproduciendo ahora</p>
      </div>

      <audio
        key={cancionReproduciendo.url}
        controls
        autoPlay
        className="w-full mt-4 accent-[#7F5AF0]"
      >
        <source src={cancionReproduciendo.url} type="audio/mp3" />
        Tu navegador no soporta el elemento de audio.
      </audio>

      <div className="flex justify-center items-center mt-8 space-x-6">
        <button className="text-gray-400 text-2xl hover:text-[#7F5AF0] transition">
          ⏮
        </button>
        <button className="bg-gradient-to-r from-[#7F5AF0] to-[#2CB5E0] text-white rounded-full p-4 text-3xl shadow-lg hover:scale-105 transition">
          ▶
        </button>
        <button className="text-gray-400 text-2xl hover:text-[#7F5AF0] transition">
          ⏭
        </button>
      </div>
    </div>
  );
}