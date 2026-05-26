import React, { useState, useEffect } from 'react';
import { Compass, RotateCw, CheckCircle, RefreshCw, Eye, BookOpen } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function Flashcards({ cars, stats, updateStats }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [revealImage, setRevealImage] = useState(false);
  const [learnedList, setLearnedList] = useState(stats.cardsLearned || []);

  // Sync learned state with stats
  const activeCar = cars[currentIndex];

  const handleFlip = () => {
    playSound.click();
    setIsFlipped(!isFlipped);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    playSound.click();
    setIsFlipped(false);
    setRevealImage(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cars.length);
    }, 200);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    playSound.click();
    setIsFlipped(false);
    setRevealImage(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cars.length) % cars.length);
    }, 200);
  };

  const handleMarkLearned = (e) => {
    e.stopPropagation();
    playSound.success();
    
    if (!learnedList.includes(activeCar.id)) {
      const newList = [...learnedList, activeCar.id];
      setLearnedList(newList);
      
      // Update global states
      updateStats({
        score: stats.score + 50,
        flashcardsMastered: stats.flashcardsMastered + 1,
        cardsLearned: newList
      });
    }

    // Advance
    handleNext(e);
  };

  const handleNeedsPractice = (e) => {
    e.stopPropagation();
    playSound.click();
    
    if (learnedList.includes(activeCar.id)) {
      const newList = learnedList.filter(id => id !== activeCar.id);
      setLearnedList(newList);
      
      updateStats({
        flashcardsMastered: Math.max(0, stats.flashcardsMastered - 1),
        cardsLearned: newList
      });
    }

    // Advance
    handleNext(e);
  };

  const handleToggleReveal = (e) => {
    e.stopPropagation();
    playSound.click();
    setRevealImage(!revealImage);
  };

  const isAlreadyLearned = learnedList.includes(activeCar.id);

  return (
    <div className="flashcards-container" style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <header style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #39FF14)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Spotter Academy Training
        </h1>
        <p style={{ color: 'hsl(var(--text-secondary))' }}>
          Analyze visual outlines, clues, and details. Flip the cards to review the car profiles.
        </p>
      </header>

      {/* Stats Counter */}
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
        <div>
          <span style={{ color: 'hsl(var(--text-muted))' }}>Study Stack: </span>
          <span>{currentIndex + 1} / {cars.length}</span>
        </div>
        <div>
          <span style={{ color: 'hsl(var(--text-muted))' }}>Mastered: </span>
          <span style={{ color: '#39FF14' }}>{stats.flashcardsMastered}</span>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className={`flashcard-stage ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
        <div className="flashcard-inner">
          
          {/* Card Front: Clues and Details */}
          <div className={`flashcard-face flashcard-front ${revealImage ? 'reveal-image' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge-tag blue">{activeCar.category}</span>
            </div>

            {/* Silhouette / Zoom Hint */}
            <div className="hint-image-container">
              <img src={activeCar.heroImage} alt="Car Silhouette" />
              <div className="hint-blur-overlay">
                <button className="filter-pill active" onClick={handleToggleReveal} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Eye size={16} />
                  <span>Reveal Outline</span>
                </button>
              </div>
            </div>

            {/* Visual Clues */}
            <div>
              <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={16} />
                <span>Spotting Visual Clues</span>
              </h3>
              <ul style={{ color: 'hsl(var(--text-secondary))', paddingLeft: '1.25rem', lineHeight: '1.5', fontSize: '0.9rem' }}>
                {activeCar.spottingFeatures.map((feat, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem' }}>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ textAlign: 'center', color: 'hsl(var(--text-muted))', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <RotateCw size={14} />
              <span>Tap card to reveal make and model</span>
            </div>
          </div>

          {/* Card Back: The Answer */}
          <div className="flashcard-face flashcard-back">
            <div>
              <span className="badge-tag green" style={{ marginBottom: '1rem' }}>Identified</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.1 }}>
                {activeCar.make}
              </h1>
              <h2 style={{ fontSize: '1.5rem', color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
                {activeCar.model}
              </h2>
              
              {/* specs grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px', border: '1px solid hsl(var(--border-glass))', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>Engine:</span>
                  <div style={{ color: '#fff', fontWeight: 700 }}>{activeCar.specs.engine}</div>
                </div>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>Power:</span>
                  <div style={{ color: '#fff', fontWeight: 700 }}>{activeCar.specs.hp} hp</div>
                </div>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>0-60:</span>
                  <div style={{ color: '#FF6700', fontWeight: 700 }}>{activeCar.specs.zeroToSixty}</div>
                </div>
                <div>
                  <span style={{ color: 'hsl(var(--text-muted))' }}>Est. Price:</span>
                  <div style={{ color: '#39FF14', fontWeight: 700 }}>{activeCar.price}</div>
                </div>
              </div>

              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', lineHeight: '1.4' }}>
                {activeCar.funFacts[0]}
              </p>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button 
                className="filter-pill" 
                style={{ flex: 1, padding: '0.75rem', background: 'rgba(255,0,0,0.1)', borderColor: 'rgba(255,0,0,0.3)', color: '#FF0033' }}
                onClick={handleNeedsPractice}
              >
                <RefreshCw size={16} style={{ display: 'inline', marginRight: '6px' }} />
                Practice
              </button>
              
              <button 
                className="filter-pill active" 
                style={{ flex: 1, padding: '0.75rem', background: 'rgba(0,255,85,0.15)', borderColor: '#39FF14', color: '#39FF14' }}
                onClick={handleMarkLearned}
              >
                <CheckCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />
                {isAlreadyLearned ? 'Mastered!' : 'Master'}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Navigation Controls */}
      <div style={{ display: 'flex', gap: '1.5rem', width: '100%', justifyContent: 'center' }}>
        <button className="filter-pill" onClick={handlePrev}>
          Previous Card
        </button>
        <button className="filter-pill" onClick={handleNext}>
          Next Card
        </button>
      </div>
    </div>
  );
}
