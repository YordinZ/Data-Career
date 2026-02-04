import { useState, useEffect } from 'react';
import { Dices, Play, RotateCcw } from 'lucide-react';

interface Player {
  name: string;
  position: number;
  color: string;
}

interface SpecialCell {
  position: number;
  action: string;
  value: number;
}

const BOARD_SIZE = 20;
const SPECIAL_CELLS: SpecialCell[] = [
  { position: 5, action: 'AVANZA', value: 2 },
  { position: 10, action: 'RETROCEDE', value: 3 },
  { position: 15, action: 'PIERDE_TURNO', value: 1 },
  { position: 20, action: 'AVANZA', value: 4 },
  { position: 6, action: 'AVANZA', value: 1 },
  { position: 11, action: 'RETROCEDE', value: 2 },
  { position: 16, action: 'PIERDE_TURNO', value: 1 },
];

export default function GameDemo() {
  const [players, setPlayers] = useState<Player[]>([
    { name: 'Jugador 1', position: 0, color: 'bg-blue-500' },
    { name: 'Jugador 2', position: 0, color: 'bg-emerald-500' },
  ]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [gameLog, setGameLog] = useState<string[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const rollDice = () => {
    if (isRolling || winner) return;

    setIsRolling(true);
    setDiceValue(null);

    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;

      if (rolls >= 10) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setTimeout(() => {
          movePlayer(finalValue);
          setIsRolling(false);
        }, 300);
      }
    }, 100);
  };

  const movePlayer = (dice: number) => {
    const player = players[currentPlayer];
    let newPosition = player.position + dice;
    let logMessage = `${player.name} sacó ${dice}`;

    const specialCell = SPECIAL_CELLS.find((cell) => cell.position === newPosition);
    if (specialCell) {
      if (specialCell.action === 'AVANZA') {
        newPosition += specialCell.value;
        logMessage += ` y avanza ${specialCell.value} casillas más`;
      } else if (specialCell.action === 'RETROCEDE') {
        newPosition -= specialCell.value;
        logMessage += ` y retrocede ${specialCell.value} casillas`;
      } else if (specialCell.action === 'PIERDE_TURNO') {
        logMessage += ` y pierde turno`;
      }
    }

    if (newPosition < 0) newPosition = 0;

    const updatedPlayers = [...players];
    updatedPlayers[currentPlayer].position = newPosition;
    setPlayers(updatedPlayers);

    setGameLog((prev) => [`${logMessage} → Posición: ${newPosition}`, ...prev.slice(0, 9)]);

    if (newPosition >= BOARD_SIZE) {
      setWinner(player.name);
      return;
    }

    setCurrentPlayer((currentPlayer + 1) % players.length);
  };

  const resetGame = () => {
    setPlayers(
      players.map((p) => ({ ...p, position: 0 }))
    );
    setCurrentPlayer(0);
    setDiceValue(null);
    setGameLog([]);
    setWinner(null);
  };

  const getCellColor = (position: number) => {
    const special = SPECIAL_CELLS.find((cell) => cell.position === position);
    if (!special) return 'bg-white border-slate-200';

    switch (special.action) {
      case 'AVANZA':
        return 'bg-emerald-50 border-emerald-300';
      case 'RETROCEDE':
        return 'bg-red-50 border-red-300';
      case 'PIERDE_TURNO':
        return 'bg-amber-50 border-amber-300';
      default:
        return 'bg-white border-slate-200';
    }
  };

  const getCellIcon = (position: number) => {
    const special = SPECIAL_CELLS.find((cell) => cell.position === position);
    if (!special) return null;

    const baseClass = 'text-xs font-semibold';
    switch (special.action) {
      case 'AVANZA':
        return <span className={`${baseClass} text-emerald-600`}>+{special.value}</span>;
      case 'RETROCEDE':
        return <span className={`${baseClass} text-red-600`}>-{special.value}</span>;
      case 'PIERDE_TURNO':
        return <span className={`${baseClass} text-amber-600`}>⏸</span>;
      default:
        return null;
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Tablero de Juego</h2>
            <button
              onClick={resetGame}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Reiniciar juego"
            >
              <RotateCcw size={20} />
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2 mb-6">
            {Array.from({ length: BOARD_SIZE + 1 }, (_, i) => (
              <div
                key={i}
                className={`relative aspect-square border-2 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${getCellColor(
                  i
                )} ${i === BOARD_SIZE ? 'bg-gradient-to-br from-yellow-200 to-amber-300 border-amber-400' : ''}`}
              >
                <span className="text-xs font-semibold text-slate-600 mb-1">{i}</span>
                {getCellIcon(i)}
                {i === BOARD_SIZE && (
                  <span className="text-xs font-bold text-amber-700">META</span>
                )}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {players.map((player, idx) =>
                    player.position === i ? (
                      <div
                        key={idx}
                        className={`w-3 h-3 ${player.color} rounded-full border-2 border-white shadow-lg transform transition-all duration-500 hover:scale-125`}
                      ></div>
                    ) : null
                  )}
                </div>
              </div>
            ))}
          </div>

          {winner ? (
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-amber-300 rounded-xl p-6 text-center">
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                ¡{winner} ha ganado!
              </h3>
              <button
                onClick={resetGame}
                className="mt-4 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors shadow-lg"
              >
                Jugar de Nuevo
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <button
                onClick={rollDice}
                disabled={isRolling}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold transition-all duration-300 shadow-lg ${
                  isRolling
                    ? 'bg-slate-400 cursor-not-allowed'
                    : 'bg-slate-800 hover:bg-slate-700 hover:shadow-xl transform hover:-translate-y-1'
                }`}
              >
                {isRolling ? (
                  <>
                    <Dices className="animate-spin" size={24} />
                    Lanzando...
                  </>
                ) : (
                  <>
                    <Play size={24} />
                    Lanzar Dado ({players[currentPlayer].name})
                  </>
                )}
              </button>
              {diceValue && (
                <div className="w-20 h-20 bg-white rounded-xl shadow-xl flex items-center justify-center border-4 border-slate-800 animate-bounce">
                  <span className="text-3xl font-bold text-slate-800">{diceValue}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Jugadores</h3>
          <div className="space-y-3">
            {players.map((player, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg transition-all duration-300 ${
                  currentPlayer === idx && !winner
                    ? 'bg-slate-800 text-white shadow-lg scale-105'
                    : 'bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 ${player.color} rounded-full`}></div>
                    <span className="font-semibold">{player.name}</span>
                  </div>
                  <span className="text-lg font-bold">
                    {player.position}/{BOARD_SIZE}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Registro de Jugadas</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {gameLog.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-4">
                No hay jugadas aún
              </p>
            ) : (
              gameLog.map((log, idx) => (
                <div
                  key={idx}
                  className="text-sm p-3 bg-slate-50 rounded-lg border border-slate-200 transition-all duration-300 hover:bg-slate-100"
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-3">Casillas Especiales</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-400 rounded"></div>
              <span>Avanza casillas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-400 rounded"></div>
              <span>Retrocede casillas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-400 rounded"></div>
              <span>Pierde turno</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
