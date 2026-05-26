import React, { useState, useEffect } from 'react';
import { Award, Zap, Compass, Flame, Play, BookOpen } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function Dashboard({ stats, setTab, cars }) {
  const [dailyCar, setDailyCar] = useState(null);

  // Derive Daily Challenge car deterministically from today's date
  useEffect(() => {
    if (cars && cars.length > 0) {
      const today = new Date();
      const index = (today.getFullYear() + today.getMonth() + today.getDate()) % cars.length;
      setDailyCar(cars[index]);
    }
  }, [cars]);

  // Calculate spotting rank based on score
  const getRank = (score) => {
    if (score < 200) return { title: "Rookie Car Spotter", color: "#8A8A93" };
    if (score < 600) return { title: "Club Car Spotter", color: "#39FF14" };
    if (score < 1500) return { title: "Trackday Marshall", color: "#00E5FF" };
    if (score < 3000) return { title: "Supercar Spotter Pro", color: "#FF6700" };
    return { title: "Hypercar Guru & Historian", color: "#FF0033" };
  };

  const rank = getRank(stats.score);

  // Speedometer circular gauge math
  // Circumference = 2 * PI * r = 2 * 3.14159 * 70 = ~439.8
  const maxScore = 5000;
  const fillPercentage = Math.min(stats.score / maxScore, 1);
  const strokeDashoffset = 439.8 - (fillPercentage * 439.8);

  const handleStartGame = () => {
    playSound.click();
    setTab('game');
  };

  const handleStartFlashcards = () => {
    playSound.click();
    setTab('flashcards');
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #39FF14)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Spotter Control Panel
        </h1>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1.1rem' }}>
          Welcome back, Spotter. Tune your senses and master the streets.
        </p>
      </header>

      {/* Stats Widgets */}
      <div className="dashboard-grid">
        {/* Speedometer Score Gauge */}
        <div className="glass-card green-accent speedometer-widget">
          <div>
            <h3 className="card-title">Accumulated Spotting XP</h3>
            <h2 className="card-value" style={{ fontSize: '2.75rem', marginBottom: '0.75rem', color: '#39FF14' }}>
              {stats.score} <span style={{ fontSize: '1.25rem', color: 'hsl(var(--text-muted))' }}>XP</span>
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: rank.color, fontWeight: 700 }}>
              <Award size={18} />
              <span>{rank.title}</span>
            </div>
            <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.85rem', marginTop: '1rem', lineHeight: '1.4' }}>
              Gain XP by successfully passing Spotter Games and reviewing Flashcards. Reach 5,000 XP for Ultimate Rank!
            </p>
          </div>

          <div className="gauge-container">
            <svg className="gauge-svg">
              <circle className="gauge-bg" cx="90" cy="90" r="70" />
              <circle 
                className="gauge-fill" 
                cx="90" 
                cy="90" 
                r="70" 
                style={{ strokeDashoffset }}
              />
            </svg>
            <div className="gauge-text">
              <span className="number">{Math.round(fillPercentage * 100)}%</span>
              <span className="unit">Mastery</span>
            </div>
          </div>
        </div>

        {/* Level Stats Panel */}
        <div className="glass-card blue-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="card-header-icon">
              <h3 className="card-title">Flashcards Mastered</h3>
              <div className="card-icon-wrapper">
                <BookOpen size={22} />
              </div>
            </div>
            <h2 className="card-value" style={{ color: '#00E5FF', marginBottom: '0.5rem' }}>
              {stats.flashcardsMastered} <span style={{ fontSize: '1rem', color: 'hsl(var(--text-muted))' }}>/ 105</span>
            </h2>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', lineHeight: '1.5' }}>
              You have memorized and approved {stats.flashcardsMastered} iconic designs in the academy directory.
            </p>
          </div>
          <button className="nav-button active" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }} onClick={handleStartFlashcards}>
            <Compass size={18} />
            <span>Open Flashcards</span>
          </button>
        </div>

        {/* Streak & Game Panel */}
        <div className="glass-card orange-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="card-header-icon">
              <h3 className="card-title">Spotting Streak</h3>
              <div className="card-icon-wrapper">
                <Flame size={22} />
              </div>
            </div>
            <h2 className="card-value" style={{ color: '#FF6700', marginBottom: '0.5rem' }}>
              {stats.streak} <span style={{ fontSize: '1rem', color: 'hsl(var(--text-muted))' }}>Days</span>
            </h2>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Test your mechanical eye! Correct answers in the Spotter Game build multi-game score multiplier streaks.
            </p>
          </div>
          <button className="nav-button active" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center', background: 'rgba(255, 103, 0, 0.08)', borderColor: 'rgba(255, 103, 0, 0.2)', color: '#FF6700' }} onClick={handleStartGame}>
            <Play size={18} />
            <span>Launch Spotter Game</span>
          </button>
        </div>
      </div>

      {/* Daily Challenge Card */}
      {dailyCar && (
        <div className="glass-card daily-challenge-panel" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'center' }}>
          <div style={{ height: '180px', borderRadius: '12px', overflow: 'hidden', border: '1px solid hsl(var(--border-glass))' }}>
            <img src={dailyCar.heroImage} alt={dailyCar.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <span className="badge-tag orange">Daily Spotlight</span>
              <span className="badge-tag green">{dailyCar.category}</span>
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              {dailyCar.make} {dailyCar.model}
            </h2>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.25rem' }}>
              {dailyCar.description} Focus on recognizing its <strong>{dailyCar.spottingFeatures[0]}</strong> today on the streets!
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'hsl(var(--text-muted))' }}>Engine: </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{dailyCar.specs.engine}</span>
              </div>
              <div>
                <span style={{ color: 'hsl(var(--text-muted))' }}>Power: </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{dailyCar.specs.hp} hp</span>
              </div>
              <div>
                <span style={{ color: 'hsl(var(--text-muted))' }}>0-60 mph: </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{dailyCar.specs.zeroToSixty}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
