import type { Difficulty } from '../App';

interface MenuProps {
  onStartGame: (difficulty: Difficulty) => void;
  highScore: number;
}

function Menu({ onStartGame, highScore }: MenuProps) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border-4 border-yellow-400">
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-bold text-amber-600 mb-2">
          🌟 Таблица Умножения 🌟
        </h1>
        <p className="text-xl text-gray-600">Стань мастером математики!</p>
      </div>

      {highScore > 0 && (
        <div className="bg-gradient-to-r from-yellow-200 to-amber-200 rounded-2xl p-4 mb-6 text-center border-2 border-yellow-400">
          <p className="text-lg font-semibold text-amber-800">
            Твой рекорд: <span className="text-2xl font-bold">{highScore}</span> очков
          </p>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Выбери сложность:</h2>

        <button
          onClick={() => onStartGame('easy')}
          className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200 text-xl border-4 border-green-600"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">😊</span>
            <div className="text-left">
              <div>Легко</div>
              <div className="text-sm opacity-90">Таблица 1-5</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onStartGame('medium')}
          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200 text-xl border-4 border-yellow-600"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">🤔</span>
            <div className="text-left">
              <div>Средне</div>
              <div className="text-sm opacity-90">Таблица 1-8</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onStartGame('hard')}
          className="w-full bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200 text-xl border-4 border-red-600"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">🔥</span>
            <div className="text-left">
              <div>Сложно</div>
              <div className="text-sm opacity-90">Таблица 1-10</div>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-8 text-center text-gray-500">
        <p className="text-sm">⏱️ Время: 1 минута</p>
        <p className="text-sm">🎯 Решай примеры правильно и быстро!</p>
      </div>
    </div>
  );
}

export default Menu;
