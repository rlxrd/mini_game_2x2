interface ResultsProps {
  score: number;
  highScore: number;
  onReturnToMenu: () => void;
}

function Results({ score, highScore, onReturnToMenu }: ResultsProps) {
  const isNewRecord = score === highScore && score > 0;
  const answersCorrect = score / 10;

  const getPerformanceMessage = () => {
    if (score >= 100) return { emoji: '🏆', text: 'Невероятно! Ты настоящий математический гений!', color: 'text-yellow-600' };
    if (score >= 50) return { emoji: '🌟', text: 'Отлично! Ты молодец!', color: 'text-green-600' };
    if (score >= 20) return { emoji: '👍', text: 'Хорошо! Продолжай тренироваться!', color: 'text-blue-600' };
    return { emoji: '💪', text: 'Не сдавайся! С каждым разом будет лучше!', color: 'text-purple-600' };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border-4 border-yellow-400">
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-bold text-amber-600 mb-4">
          Игра окончена!
        </h1>

        {isNewRecord && (
          <div className="bg-gradient-to-r from-yellow-300 to-amber-400 rounded-2xl p-6 mb-6 animate-bounce border-4 border-yellow-500">
            <p className="text-3xl font-bold text-white">
              🎉 НОВЫЙ РЕКОРД! 🎉
            </p>
          </div>
        )}

        <div className="bg-gradient-to-r from-yellow-200 to-amber-200 rounded-3xl p-8 mb-6 border-4 border-yellow-400">
          <p className="text-6xl font-bold text-amber-700 mb-2">{score}</p>
          <p className="text-2xl text-gray-700">очков</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-2xl p-4 border-2 border-green-400">
            <p className="text-xl font-semibold text-green-800">
              ✅ Правильных ответов: {answersCorrect}
            </p>
          </div>

          {highScore > 0 && !isNewRecord && (
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl p-4 border-2 border-blue-400">
              <p className="text-xl font-semibold text-blue-800">
                🏆 Твой рекорд: {highScore}
              </p>
            </div>
          )}
        </div>

        <div className="mb-8">
          <p className="text-4xl mb-3">{performance.emoji}</p>
          <p className={`text-2xl font-bold ${performance.color}`}>
            {performance.text}
          </p>
        </div>
      </div>

      <button
        onClick={onReturnToMenu}
        className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200 text-2xl border-4 border-amber-600"
      >
        Играть снова
      </button>
    </div>
  );
}

export default Results;
