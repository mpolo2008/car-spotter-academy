import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, AlertTriangle, ShieldCheck, Flame, Timer, Check, X, Award } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function SpotterGame({ cars, stats, updateStats }) {
  const [gameState, setGameState] = useState('menu'); // 'menu' | 'playing' | 'gameover'
  const [gameMode, setGameMode] = useState('visual'); // 'visual' | 'features'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentCar, setCurrentCar] = useState(null);
  const [choices, setChoices] = useState([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [shakeCard, setShakeCard] = useState(false);

  const timerRef = useRef(null);

  // Start new game session
  const startGame = (mode) => {
    playSound.click();
    setGameMode(mode);
    setGameState('playing');
    setScore(0);
    setCombo(0);
    setCorrectCount(0);
    setCurrentQuestionIndex(0);
    generateQuestion(0);
  };

  // Generate question with 4 multiple choice options
  const generateQuestion = (index) => {
    // Select a random car from the 105 car directory as the correct answer
    const randomIndex = Math.floor(Math.random() * cars.length);
    const correctOption = cars[randomIndex];
    setCurrentCar(correctOption);
    
    // Choose 3 distinct wrong options of similar category/brand
    const incorrectOptions = cars
      .filter(car => car.id !== correctOption.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
      
    // Combine and shuffle choices
    const allChoices = [correctOption, ...incorrectOptions]
      .sort(() => 0.5 - Math.random());
      
    setChoices(allChoices);
    setSelectedChoiceId(null);
    setIsAnswered(false);
    setTimeRemaining(15);
    
    // Reset timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAnswerSelect(null, true); // Auto-fail due to timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle user selecting an option
  const handleAnswerSelect = (choiceId, isTimeout = false) => {
    if (isAnswered) return;
    setIsAnswered(true);
    clearInterval(timerRef.current);
    setSelectedChoiceId(choiceId);

    const isCorrect = !isTimeout && choiceId === currentCar.id;

    if (isCorrect) {
      playSound.success();
      setCorrectCount(prev => prev + 1);
      
      // Calculate XP score: base 100 XP + combo modifier
      const newCombo = combo + 1;
      setCombo(newCombo);
      
      const multiplier = newCombo >= 6 ? 2.0 : newCombo >= 3 ? 1.5 : 1.0;
      const gainedXp = Math.round(100 * multiplier);
      setScore(prev => prev + gainedXp);
    } else {
      playSound.error();
      setCombo(0); // Break streak combo
      setShakeCard(true);
      setTimeout(() => setShakeCard(false), 300);
    }
  };

  const handleNextQuestion = () => {
    playSound.click();
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= totalQuestions) {
      // Game session complete
      setGameState('gameover');
      if (timerRef.current) clearInterval(timerRef.current);
      
      // Update global user stats (scores & streaks)
      const high = Math.max(stats.highscore || 0, score);
      const isRecord = score > (stats.highscore || 0);
      
      updateStats({
        score: stats.score + score,
        highscore: high,
        streak: stats.streak + 1 // Add to overall spotting activity streak
      });
    } else {
      setCurrentQuestionIndex(nextIndex);
      generateQuestion(nextIndex);
    }
  };

  // Clean timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      {/* MENU STATE */}
      {gameState === 'menu' && (
        <div className="game-container" style={{ textAlign: 'center' }}>
          <Award size={48} style={{ color: '#FF6700', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 8px hsl(var(--neon-orange) / 0.5))' }} />
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem', background: 'linear-gradient(to right, #fff, #FF6700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Spotter Challenge Arena
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '2.5rem', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Test your visual knowledge! Master high-speed recognition and identify visual clues. Prove your rank among the best in the academy.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', textAlign: 'left' }}>
            {/* Visual Identification Mode */}
            <div className="glass-card orange-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#FF6700' }}>Visual Identity Mode</h2>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                  Identify iconic cars from high-fidelity visual representations. Spot key outlines, spoilers, and styling lines under time pressure!
                </p>
              </div>
              <button className="nav-button active" style={{ width: '100%', justifyContent: 'center', background: 'rgba(255,103,0,0.1)', borderColor: '#FF6700', color: '#FF6700' }} onClick={() => startGame('visual')}>
                <Play size={18} />
                <span>Play Visual Guess</span>
              </button>
            </div>

            {/* Feature Outline Clues Mode */}
            <div className="glass-card blue-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#00E5FF' }}>Detail Spotter Mode</h2>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                  Read visual cues, spotting keys, and telemetry metrics (0-60, price, wing specs). Guess the car without seeing it directly!
                </p>
              </div>
              <button className="nav-button active" style={{ width: '100%', justifyContent: 'center', background: 'rgba(0,229,255,0.1)', borderColor: '#00E5FF', color: '#00E5FF' }} onClick={() => startGame('features')}>
                <Play size={18} />
                <span>Play Detail Guess</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PLAYING STATE */}
      {gameState === 'playing' && currentCar && (
        <div className={`game-container ${shakeCard ? 'shake-animation' : ''}`}>
          {/* Game HUD */}
          <div className="game-hud">
            <div className="game-hud-item">
              <span className="game-hud-label">Progress</span>
              <span className="game-hud-value" style={{ color: '#00E5FF' }}>
                {currentQuestionIndex + 1} / {totalQuestions}
              </span>
            </div>
            
            <div className="game-hud-item" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF6700' }}>
                <Flame size={20} className={combo > 2 ? 'pulse' : ''} />
                <span className="game-hud-value" style={{ color: '#FF6700' }}>{combo}x</span>
              </div>
              <span className="game-hud-label">Streak Multiplier</span>
            </div>

            <div className="game-hud-item" style={{ alignItems: 'flex-end' }}>
              <span className="game-hud-label">Gained XP</span>
              <span className="game-hud-value" style={{ color: '#39FF14' }}>+{score} XP</span>
            </div>
          </div>

          {/* Time Bar */}
          <div className="timer-bar">
            <div 
              className={`timer-fill ${timeRemaining <= 5 ? 'warning' : ''}`}
              style={{ width: `${(timeRemaining / 15) * 100}%` }}
            />
          </div>

          {/* Question Stage Panel */}
          {gameMode === 'visual' ? (
            <div className="game-visual-panel">
              <img src={currentCar.heroImage} alt="Guess the car" className="game-visual-img" />
              <div className="car-card-overlay" style={{ background: 'linear-gradient(to bottom, transparent, rgba(10,10,12,0.9))' }}></div>
            </div>
          ) : (
            <div className="game-clues-box">
              <h2 style={{ fontSize: '1.25rem', color: '#00E5FF', textTransform: 'uppercase', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>
                Vehicle Clues & Profile
              </h2>
              <ul style={{ color: 'hsl(var(--text-secondary))', paddingLeft: '1.25rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                {currentCar.spottingFeatures.map((feat, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem', fontSize: '1.05rem' }}>
                    {feat}
                  </li>
                ))}
              </ul>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', borderTop: '1px solid hsl(var(--border-glass))', paddingTop: '1.25rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>Engine:</span>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{currentCar.specs.engine}</div>
                </div>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>0-60 mph:</span>
                  <div style={{ fontWeight: 700, color: '#FF6700' }}>{currentCar.specs.zeroToSixty}</div>
                </div>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>V-Max Speed:</span>
                  <div style={{ fontWeight: 700, color: '#00E5FF' }}>{currentCar.specs.topSpeed}</div>
                </div>
              </div>
            </div>
          )}

          {/* Choices Grid */}
          <div className="game-choices">
            {choices.map(choice => {
              const isCorrectChoice = choice.id === currentCar.id;
              const isSelectedChoice = choice.id === selectedChoiceId;
              
              let btnClass = '';
              if (isAnswered) {
                if (isCorrectChoice) btnClass = 'correct';
                else if (isSelectedChoice) btnClass = 'incorrect';
              }

              return (
                <button
                  key={choice.id}
                  className={`choice-btn ${btnClass}`}
                  disabled={isAnswered}
                  onClick={() => handleAnswerSelect(choice.id)}
                >
                  <span>{choice.make} {choice.model}</span>
                  {isAnswered && isCorrectChoice && <Check size={18} />}
                  {isAnswered && isSelectedChoice && !isCorrectChoice && <X size={18} />}
                </button>
              );
            })}
          </div>

          {/* Next Button Overlay */}
          {isAnswered && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button className="filter-pill active" style={{ background: '#39FF14', color: '#000', fontWeight: 800, padding: '0.8rem 2rem' }} onClick={handleNextQuestion}>
                <span>{currentQuestionIndex + 1 >= totalQuestions ? 'Finish Challenge' : 'Next Challenge'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAMEOVER STATE */}
      {gameState === 'gameover' && (
        <div className="game-container" style={{ textAlign: 'center' }}>
          <Award size={64} style={{ color: '#39FF14', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 12px hsl(var(--neon-green) / 0.5))' }} />
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #39FF14)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Challenge Complete!
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '2.5rem' }}>
            Superb job, Spotter. Your visual senses are sharpening.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            <div className="glass-card green-accent">
              <span className="card-title">Correct Answers</span>
              <h2 className="card-value" style={{ color: '#39FF14' }}>
                {correctCount} <span style={{ fontSize: '1rem', color: 'hsl(var(--text-muted))' }}>/ {totalQuestions}</span>
              </h2>
            </div>
            
            <div className="glass-card orange-accent">
              <span className="card-title">Accuracy Rate</span>
              <h2 className="card-value" style={{ color: '#FF6700' }}>
                {Math.round((correctCount / totalQuestions) * 100)}%
              </h2>
            </div>

            <div className="glass-card blue-accent">
              <span className="card-title">Total XP Earned</span>
              <h2 className="card-value" style={{ color: '#00E5FF' }}>
                +{score} <span style={{ fontSize: '1rem', color: 'hsl(var(--text-muted))' }}>XP</span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="filter-pill" onClick={() => setGameState('menu')}>
              <RotateCcw size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Choose Another Mode
            </button>
            <button className="filter-pill active" style={{ background: '#39FF14', color: '#000' }} onClick={() => startGame(gameMode)}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
