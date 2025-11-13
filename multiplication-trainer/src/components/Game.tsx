import { useState, useEffect, useRef } from 'react';
import type { GameSettings } from '../App';

interface GameProps {
  settings: GameSettings;
  onGameEnd: (score: number) => void;
}

interface Question {
  num1: number;
  num2: number;
  answer: number;
}

function Game({ settings, onGameEnd }: GameProps) {
  const [timeLeft, setTimeLeft] = useState(settings.timeLimit);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getDifficultyRange = () => {
    switch (settings.difficulty) {
      case 'easy':
        return { min: 1, max: 5 };
      case 'medium':
        return { min: 1, max: 8 };
      case 'hard':
        return { min: 1, max: 10 };
    }
  };

  const generateQuestion = (): Question => {
    const range = getDifficultyRange();
    const num1 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    const num2 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    return { num1, num2, answer: num1 * num2 };
  };

  useEffect(() => {
    setCurrentQuestion(generateQuestion());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onGameEnd(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [score, onGameEnd]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [currentQuestion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentQuestion || userAnswer.trim() === '') return;

    const isCorrect = parseInt(userAnswer, 10) === currentQuestion.answer;

    if (isCorrect) {
      setScore((prev) => prev + 10);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      setFeedback(null);
      setUserAnswer('');
      setCurrentQuestion(generateQuestion());
    }, 800);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentQuestion) return null;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border-4 border-yellow-400">
      <div className="flex justify-between items-center mb-8">
        <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-xl shadow-lg border-2 border-blue-600">
          ⏱️ {formatTime(timeLeft)}
        </div>
        <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-white px-6 py-3 rounded-xl font-bold text-xl shadow-lg border-2 border-amber-600">
          ⭐ {score}
        </div>
      </div>

      <div className="text-center mb-8">
        <div className={`inline-block bg-gradient-to-r from-yellow-200 to-amber-200 rounded-3xl p-12 shadow-xl border-4 border-yellow-400 transition-all duration-300 ${
          feedback === 'correct' ? 'scale-110 border-green-500 bg-gradient-to-r from-green-200 to-green-300' :
          feedback === 'incorrect' ? 'scale-95 border-red-500 bg-gradient-to-r from-red-200 to-red-300' : ''
        }`}>
          <p className="text-6xl md:text-7xl font-bold text-gray-800">
            {currentQuestion.num1} × {currentQuestion.num2} = ?
          </p>
        </div>
      </div>

      {feedback === 'correct' && (
        <div className="text-center mb-4">
          <span className="text-5xl animate-bounce inline-block">✅</span>
        </div>
      )}

      {feedback === 'incorrect' && (
        <div className="text-center mb-4">
          <span className="text-5xl animate-bounce inline-block">❌</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            ref={inputRef}
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            className="w-full text-4xl md:text-5xl font-bold text-center p-6 border-4 border-yellow-400 rounded-2xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-yellow-300 bg-yellow-50"
            placeholder="?"
            disabled={feedback !== null}
          />
        </div>

        <button
          type="submit"
          disabled={feedback !== null || userAnswer.trim() === ''}
          className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-6 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200 text-2xl border-4 border-amber-600 disabled:border-gray-500"
        >
          Ответить
        </button>
      </form>

      <div className="mt-6 text-center text-gray-500">
        <p className="text-sm">Нажми Enter для быстрого ответа</p>
      </div>
    </div>
  );
}

export default Game;
