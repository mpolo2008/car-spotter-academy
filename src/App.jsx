import React, { useState, useEffect } from 'react';
import { Gauge, Compass, BookOpen, Trophy, Car, Sparkles, Globe } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Catalog from './components/Catalog';
import Flashcards from './components/Flashcards';
import SpotterGame from './components/SpotterGame';
import Hotspots from './components/Hotspots';
import { cars } from './data/cars';
import { playSound } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [gameCars, setGameCars] = useState(cars);
  const [stats, setStats] = useState({
    score: 0,
    highscore: 0,
    cardsLearned: [],
    flashcardsMastered: 0,
    spotterLevel: 1,
    streak: 0
  });

  // Sync state from localStorage on load
  useEffect(() => {
    const savedStats = localStorage.getItem('car_spotter_stats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error("Failed to parse saved stats:", e);
      }
    }
  }, []);

  // Update stats helper
  const updateStats = (newStats) => {
    const updated = { ...stats, ...newStats };
    setStats(updated);
    localStorage.setItem('car_spotter_stats', JSON.stringify(updated));
  };

  const handleTabChange = (tabName) => {
    playSound.click();
    setActiveTab(tabName);
    if (tabName !== 'game') {
      setGameCars(cars); // Reset custom filtered games when navigating away
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand-logo">
          <Car size={32} />
          <span>Spotter Academy</span>
        </div>

        <nav className="nav-links">
          <button 
            className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleTabChange('dashboard')}
          >
            <Gauge />
            <span>Dashboard</span>
          </button>
          
          <button 
            className={`nav-button ${activeTab === 'catalog' ? 'active' : ''}`}
            onClick={() => handleTabChange('catalog')}
          >
            <Compass />
            <span>Spotter Directory</span>
          </button>
          
          <button 
            className={`nav-button ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => handleTabChange('flashcards')}
          >
            <BookOpen />
            <span>Flashcards</span>
          </button>
          
          <button 
            className={`nav-button ${activeTab === 'hotspots' ? 'active' : ''}`}
            onClick={() => handleTabChange('hotspots')}
          >
            <Globe />
            <span>Hotspot Guides</span>
          </button>
          
          <button 
            className={`nav-button ${activeTab === 'game' ? 'active' : ''}`}
            onClick={() => handleTabChange('game')}
          >
            <Trophy />
            <span>Spotter Game</span>
          </button>
        </nav>

        {/* Sidebar Level & XP HUD */}
        <div className="sidebar-footer">
          <div className="stats-card-mini">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Sparkles size={16} style={{ color: '#39FF14' }} />
              <span className="label">Spotter Rank Level</span>
            </div>
            <div className="value">
              Lvl {Math.floor(stats.score / 800) + 1}
            </div>
            
            {/* Level XP Progress Bar */}
            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '0.75rem', overflow: 'hidden' }}>
              <div 
                style={{ 
                  height: '100%', 
                  background: '#39FF14', 
                  width: `${((stats.score % 800) / 800) * 100}%`,
                  boxShadow: '0 0 8px #39FF14'
                }} 
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'hsl(var(--text-muted))', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
              <span>{stats.score % 800} XP</span>
              <span>800 XP</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard stats={stats} setTab={setActiveTab} cars={cars} />
        )}
        {activeTab === 'catalog' && (
          <Catalog cars={cars} />
        )}
        {activeTab === 'flashcards' && (
          <Flashcards cars={cars} stats={stats} updateStats={updateStats} />
        )}
        {activeTab === 'hotspots' && (
          <Hotspots 
            cars={cars} 
            onStartCustomGame={(filtered) => {
              setGameCars(filtered);
              setActiveTab('game');
            }} 
          />
        )}
        {activeTab === 'game' && (
          <SpotterGame cars={gameCars} stats={stats} updateStats={updateStats} />
        )}
      </main>
    </div>
  );
}
