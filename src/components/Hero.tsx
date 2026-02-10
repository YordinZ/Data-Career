import { Github } from "lucide-react";
import { MarioCoinIcon } from "./MarioCoinIcon";

export function CatEasterEgg() {
  return (
    <a
      href="https://yordinz.github.io/PORTFOLIO/#projects"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Go to portfolio projects"
      className="relative group p-2 bg-white/10 hover:bg-yellow-400/30 
                 rounded-lg transition-all duration-300 hover:scale-110"
    >
      <MarioCoinIcon size={24} />

      {/* GATO — hover */}
      <img
        src={`${import.meta.env.BASE_URL}assets/cat.gif`}
        alt="Cat easter egg"
        className="
          pointer-events-none
          absolute top-12 right-0 w-24 rounded-lg shadow-lg
          opacity-0 scale-95
          group-hover:opacity-100 group-hover:scale-100
          transition-all duration-300
        "
      />
    </a>
  );
}

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex gap-3">
            <CatEasterEgg />

            <a
              href="https://github.com/YordinZ/Data-Career"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="p-2 bg-white/10 hover:bg-white/20 
                         rounded-lg transition-all duration-300 hover:scale-105"
            >
              <Github size={24} />
            </a>
          </div>
        </div>

        {/* CONTENT */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 
                         bg-gradient-to-r from-white to-slate-300 
                         bg-clip-text text-transparent">
            Carrera de Datos
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-6 max-w-3xl mx-auto">
            Juego de tablero interactivo desarrollado en Python
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <span className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              Python
            </span>
            <span className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              Estructuras de Datos
            </span>
            <span className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              Lógica de Juego
            </span>
            <span className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              Validación de Archivos
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
