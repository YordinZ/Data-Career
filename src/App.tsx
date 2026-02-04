import { useState } from 'react';
import Hero from './components/Hero';
import GameDemo from './components/GameDemo';
import CodeViewer from './components/CodeViewer';

function App() {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowCode(!showCode)}
            className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {showCode ? 'Ver Demo Interactiva' : 'Ver Código Fuente'}
          </button>
        </div>

        {showCode ? <CodeViewer /> : <GameDemo />}
      </main>

      <footer className="py-8 text-center text-slate-600 text-sm">
        <p>Desarrollado como proyecto académico de programación en Python</p>
      </footer>
    </div>
  );
}

export default App;
