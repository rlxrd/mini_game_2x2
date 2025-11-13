import { useState, useEffect } from 'react';
import Menu from './components/Menu';
import Game from './components/Game';
import Results from './components/Results';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameSettings {
  difficulty: Difficulty;
  timeLimit: number;
}

function App() {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'results'>('menu');
  const [settings, setSettings] = useState<GameSettings>({ difficulty: 'easy', timeLimit: 60 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('highScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const startGame = (difficulty: Difficulty) => {
    setSettings({ difficulty, timeLimit: 60 });
    setScore(0);
    setGameState('playing');
  };

  const endGame = (finalScore: number) => {
    setScore(finalScore);
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('highScore', finalScore.toString());
    }
    setGameState('results');
  };

  const returnToMenu = () => {
    setGameState('menu');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-yellow-200 to-amber-300 flex items-center justify-center p-4">
      {gameState === 'menu' && <Menu onStartGame={startGame} highScore={highScore} />}
      {gameState === 'playing' && <Game settings={settings} onGameEnd={endGame} />}
      {gameState === 'results' && (
        <Results score={score} highScore={highScore} onReturnToMenu={returnToMenu} />
      )}
    </div>
  );
}

export default App;