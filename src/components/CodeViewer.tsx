import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { pythonCode, tableroConfig } from '../data/sourceCode';

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<'python' | 'config'>('python');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const code = activeTab === 'python' ? pythonCode : tableroConfig;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentCode = activeTab === 'python' ? pythonCode : tableroConfig;
  const fileName = activeTab === 'python' ? 'proyecto.py' : 'tablero.txt';

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('python')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'python'
                ? 'bg-slate-700 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            proyecto.py
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'config'
                ? 'bg-slate-700 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            tablero.txt
          </button>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-300 hover:shadow-lg"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copiado
            </>
          ) : (
            <>
              <Copy size={16} />
              Copiar
            </>
          )}
        </button>
      </div>

      <div className="bg-slate-900 text-slate-100 p-6 overflow-x-auto max-h-[600px] overflow-y-auto">
        <div className="flex items-center gap-2 mb-4 text-slate-400 text-sm">
          <span className="font-mono">{fileName}</span>
        </div>
        <pre className="text-sm leading-relaxed">
          <code className="font-mono">{currentCode}</code>
        </pre>
      </div>

      <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
        <div className="flex flex-wrap gap-6 text-sm text-slate-600">
          <div>
            <span className="font-semibold">Lenguaje:</span> Python 3
          </div>
          <div>
            <span className="font-semibold">Líneas:</span>{' '}
            {currentCode.split('\n').length}
          </div>
          <div>
            <span className="font-semibold">Conceptos:</span> Estructuras de datos, validación,
            manejo de archivos
          </div>
        </div>
      </div>
    </div>
  );
}
